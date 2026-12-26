"""
Audio-first pipeline for a vertical video (1080x1920, 60 FPS).

1. Synthesizes every scene of scripts/script.json with neural TTS at its own rate
   setting (never ffmpeg atempo), capturing the engine's native word boundaries.
   Cached per scene: key = voice + rate + text hash.
2. Decodes each clip to 48 kHz, trims only dead leading/trailing silence
   (70 ms pre-roll / 160 ms tail) and shifts word times by the exact trim.
3. Assembles the master (<=0.1 s lead-in, 0.3 s beat gaps, short tail), runs ONE
   linear two-pass loudnorm (I=-14, TP=-1.5, LRA=11), exports lossless
   public/voiceover.wav.
4. Writes src/timing.ts, src/captions.ts and scripts/cache/timing.json from the
   measured data, mapped back onto the script's own tokens.

Provider-agnostic: swap `synth()` for another TTS that returns audio + word
boundaries, run `npm run audio`, and every caption and animation re-times.

Usage: python scripts/build_audio.py
"""

from __future__ import annotations

import asyncio
import hashlib
import json
import os
import re
import subprocess
import sys
import wave

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "scripts", "cache")
PUBLIC = os.path.join(ROOT, "public")
SRC = os.path.join(ROOT, "src")


def _find_ffmpeg() -> str:
    """Remotion's bundled ffmpeg for this platform, else one on PATH."""
    import glob, shutil

    hits = glob.glob(os.path.join(ROOT, "node_modules", "@remotion", "compositor-*", "ffmpeg*"))
    hits = [h for h in hits if os.path.basename(h) in ("ffmpeg", "ffmpeg.exe")]
    found = hits[0] if hits else shutil.which("ffmpeg")
    if not found:
        raise SystemExit("ffmpeg not found. Run `npm ci` first, or install ffmpeg.")
    return found


FFMPEG = _find_ffmpeg()
SR = 48000
FPS = 60

LEAD_IN = 0.06  # first word lands within 0.1 s of frame 0
GAP = 0.3  # breath between beats
TAIL = 1.4  # end-card hold after the last word
VISUAL_LEAD = 0.07  # scenes cut in ~4 frames before their first word
CUE_WORDS = 3
CUE_CHARS = 18

os.makedirs(CACHE, exist_ok=True)


# ----------------------------------------------------------------------------- TTS
async def synth(text: str, voice: str, rate: str, mp3_path: str, json_path: str) -> None:
    import edge_tts

    comm = edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary")
    bounds = []
    with open(mp3_path, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                bounds.append(
                    {
                        "s": chunk["offset"] / 1e7,
                        "e": (chunk["offset"] + chunk["duration"]) / 1e7,
                        "t": chunk["text"],
                    }
                )
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(bounds, f)


def decode(path: str) -> np.ndarray:
    tmp = path + ".48k.wav"
    subprocess.run(
        [
            FFMPEG,
            "-v",
            "error",
            "-y",
            "-i",
            path,
            "-ac",
            "1",
            "-ar",
            str(SR),
            "-c:a",
            "pcm_s16le",
            tmp,
        ],
        check=True,
    )
    with wave.open(tmp, "rb") as w:
        pcm = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2")
    os.remove(tmp)
    return pcm.astype(np.float32) / 32768.0


def find_trim(x: np.ndarray) -> tuple[int, int]:
    win = int(0.01 * SR)
    n = len(x) // win
    rms = np.sqrt(np.mean(x[: n * win].reshape(n, win) ** 2, axis=1) + 1e-12)
    loud = np.where(20 * np.log10(rms) > -48)[0]
    if len(loud) == 0:
        return 0, len(x)
    return max(0, loud[0] * win - int(0.07 * SR)), min(
        len(x), (loud[-1] + 1) * win + int(0.16 * SR)
    )


# ----------------------------------------------------------------------------- alignment
def norm(t: str) -> str:
    return re.sub(r"[^a-z0-9]", "", t.lower())


def align(script_text: str, bounds: list[dict]) -> list[dict]:
    """Map measured synthesizer boundaries onto the script's own tokens (exact spelling + punctuation)."""
    subs = []
    for b in bounds:
        parts = b["t"].split()
        if not parts:
            continue
        total = sum(max(1, len(norm(p))) for p in parts)
        t, dur = b["s"], b["e"] - b["s"]
        for p in parts:
            frac = max(1, len(norm(p))) / total
            subs.append({"s": t, "e": t + dur * frac, "n": norm(p)})
            t += dur * frac
    words, j = [], 0
    for tok in script_text.split():
        nt = norm(tok)
        if not nt:
            continue
        match = None
        for k in range(j, min(j + 4, len(subs))):
            sn = subs[k]["n"]
            if sn == nt or (sn and (sn.startswith(nt) or nt.startswith(sn))):
                match = k
                break
        if match is None:
            match = min(j, len(subs) - 1)
        sub = subs[match]
        end, acc, k2 = sub["e"], sub["n"], match
        while acc != nt and k2 + 1 < len(subs) and nt.startswith(acc + subs[k2 + 1]["n"]):
            k2 += 1
            acc += subs[k2]["n"]
            end = subs[k2]["e"]
        words.append({"s": sub["s"], "e": end, "w": tok})
        j = k2 + 1
    for i in range(1, len(words)):
        if words[i]["s"] < words[i - 1]["s"]:
            words[i]["s"] = words[i - 1]["e"]
        if words[i]["e"] < words[i]["s"]:
            words[i]["e"] = words[i]["s"] + 0.05
    return words


# ----------------------------------------------------------------------------- captions
def make_hl(gold: set[str], red: set[str]):
    def hl(word: str) -> str:
        n = word.lower().strip(".,?!'\"")
        if word.lower() in red or n in red:
            return "red"
        if re.search(r"\d", word) or n in gold or word.lower() in gold:
            return "gold"
        return ""

    return hl


def build_cues(words: list[dict]) -> list[dict]:
    cues, cur = [], []

    def flush():
        if cur:
            cues.append(
                {
                    "startSec": round(cur[0]["s"], 3),
                    "endSec": round(cur[-1]["e"], 3),
                    "text": " ".join(w["w"] for w in cur),
                    "words": [dict(w) for w in cur],
                }
            )
            cur.clear()

    for i, w in enumerate(words):
        cur.append(w)
        chars = len(" ".join(x["w"] for x in cur))
        nxt = words[i + 1] if i + 1 < len(words) else None
        gap = (nxt["s"] - w["e"]) if nxt else 9
        nxt_len = len(nxt["w"]) + 1 if nxt else 0
        if (
            w["w"][-1] in ".?!"
            or gap > 0.4
            or len(cur) >= CUE_WORDS
            or chars + nxt_len > CUE_CHARS
            or (w["w"][-1] in ",;:" and len(cur) >= 2)
        ):
            flush()
    flush()
    for i, c in enumerate(cues):
        nxt = cues[i + 1]["startSec"] if i + 1 < len(cues) else c["endSec"] + 1.0
        c["endSec"] = round(min(max(c["endSec"] + 0.1, c["startSec"] + 0.35), nxt), 3)
    return cues


def sentences_of(words: list[dict]) -> list[dict]:
    out, cur = [], []
    for w in words:
        cur.append(w)
        if w["w"][-1] in ".?!":
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return [
        {"text": " ".join(x["w"] for x in s), "startSec": s[0]["s"], "endSec": s[-1]["e"]}
        for s in out
    ]


def write_wav(path: str, x: np.ndarray) -> None:
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


# ----------------------------------------------------------------------------- main
def main() -> None:
    with open(os.path.join(ROOT, "scripts", "script.json"), encoding="utf-8") as f:
        spec = json.load(f)
    voice, rate = spec["voice"], spec["rate"]
    hl = make_hl(set(spec.get("gold", [])), set(spec.get("red", [])))

    clips = []
    for sc in spec["scenes"]:
        key = hashlib.sha1((voice + rate + sc["text"]).encode()).hexdigest()[:12]
        mp3 = os.path.join(CACHE, f"{sc['id']}_{key}.mp3")
        js = os.path.join(CACHE, f"{sc['id']}_{key}.json")
        if not (os.path.exists(mp3) and os.path.exists(js)):
            print("synth", sc["id"])
            for attempt in range(5):
                try:
                    asyncio.run(synth(sc["text"], voice, rate, mp3, js))
                    break
                except Exception as exc:  # network hiccup: retry
                    print("  retry", attempt, exc)
            else:
                sys.exit("TTS failed for " + sc["id"])
        with open(js, encoding="utf-8") as f:
            bounds = json.load(f)
        x = decode(mp3)
        s, e = find_trim(x)
        words = align(sc["text"], bounds)
        off = s / SR
        for w in words:
            w["s"] = round(max(0.0, w["s"] - off), 3)
            w["e"] = round(max(w["s"] + 0.04, w["e"] - off), 3)
        clips.append({"scene": sc, "audio": x[s:e], "words": words})

    parts = [np.zeros(int(LEAD_IN * SR), dtype=np.float32)]
    t = LEAD_IN
    scenes_out, all_words = [], []
    for i, c in enumerate(clips):
        if i > 0:
            gap = c["scene"].get("gap", GAP)
            parts.append(np.zeros(int(gap * SR), dtype=np.float32))
            t += int(gap * SR) / SR
        start = t
        for w in c["words"]:
            all_words.append(
                {"s": round(w["s"] + start, 3), "e": round(w["e"] + start, 3), "w": w["w"]}
            )
        parts.append(c["audio"])
        t += len(c["audio"]) / SR
        scenes_out.append(
            {
                "sc": c["scene"],
                "audioStart": start,
                "audioEnd": t,
                "words": all_words[-len(c["words"]) :],
            }
        )
    parts.append(np.zeros(int(TAIL * SR), dtype=np.float32))
    master = np.concatenate(parts)
    total_frames = int(np.ceil(len(master) / SR * FPS))
    want = int(round(total_frames / FPS * SR))
    master = np.pad(master, (0, max(0, want - len(master))))[:want]
    total_sec = len(master) / SR

    raw = os.path.join(CACHE, "voiceover_raw.wav")
    write_wav(raw, master)
    meas = subprocess.run(
        [
            FFMPEG,
            "-hide_banner",
            "-i",
            raw,
            "-af",
            "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
    ).stderr
    m = json.loads(meas[meas.rindex("{") : meas.rindex("}") + 1])
    af = (
        "loudnorm=I=-14:TP=-1.5:LRA=11:"
        f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
        f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000"
    )
    out_wav = os.path.join(PUBLIC, "voiceover.wav")
    subprocess.run(
        [
            FFMPEG,
            "-v",
            "error",
            "-y",
            "-i",
            raw,
            "-af",
            af,
            "-ar",
            "48000",
            "-ac",
            "1",
            "-c:a",
            "pcm_s16le",
            out_wav,
        ],
        check=True,
    )
    with wave.open(out_wav, "rb") as w:
        got = w.getnframes() / w.getframerate()
    print(f"voiceover.wav {got:.3f}s (target {total_sec:.3f}s)")

    frame_starts = [
        0 if i == 0 else int(round((so["audioStart"] - VISUAL_LEAD) * FPS))
        for i, so in enumerate(scenes_out)
    ]
    frame_starts.append(total_frames)
    scenes_ts = []
    for i, so in enumerate(scenes_out):
        f0 = frame_starts[i]
        scenes_ts.append(
            {
                "id": so["sc"]["id"],
                "title": so["sc"]["title"],
                "act": so["sc"]["act"],
                "startFrame": f0,
                "durationFrames": frame_starts[i + 1] - f0,
                "audioStartFrame": int(round(so["audioStart"] * FPS)) - f0,
                "audioEndFrame": int(round(so["audioEnd"] * FPS)) - f0,
                "sentences": [
                    {
                        "text": s["text"],
                        "from": int(round(s["startSec"] * FPS)) - f0,
                        "to": int(round(s["endSec"] * FPS)) - f0,
                    }
                    for s in sentences_of(so["words"])
                ],
                "words": [
                    {
                        "w": w["w"],
                        "f": int(round(w["s"] * FPS)) - f0,
                        "t": int(round(w["e"] * FPS)) - f0,
                    }
                    for w in so["words"]
                ],
            }
        )

    cues = build_cues(all_words)
    for c in cues:
        for w in c["words"]:
            w["h"] = hl(w["w"])

    nwords = len(all_words)
    speech = sum(so["audioEnd"] - so["audioStart"] for so in scenes_out)
    print(
        f"words={nwords} speech={speech:.1f}s WPM={nwords / speech * 60:.1f} total={total_sec:.2f}s ({int(total_sec // 60)}:{total_sec % 60:05.2f}) frames={total_frames}"
    )
    print(f"first word at {all_words[0]['s']:.3f}s, last word ends {all_words[-1]['e']:.3f}s")

    with open(os.path.join(SRC, "timing.ts"), "w", encoding="utf-8") as f:
        f.write(
            "// AUTO-GENERATED by scripts/build_audio.py from the measured 48 kHz voiceover master. Do not edit.\n\n"
        )
        f.write("export const FPS = 60;\n")
        f.write(f"export const TOTAL_DURATION_SEC = {total_sec:.4f};\n")
        f.write(f"export const TOTAL_FRAMES = {total_frames};\n")
        f.write(f"export const VOICE_LAST_WORD_END_SEC = {all_words[-1]['e']:.3f};\n\n")
        f.write(
            "export interface SentenceTiming { text: string; from: number; to: number }\n"
            "export interface WordTiming { w: string; f: number; t: number }\n"
            "export interface SceneTiming {\n  id: string;\n  title: string;\n  act: 1 | 2 | 3 | 4;\n"
            "  startFrame: number;\n  durationFrames: number;\n  audioStartFrame: number;\n  audioEndFrame: number;\n"
            "  sentences: SentenceTiming[];\n  words: WordTiming[];\n}\n\n"
        )
        f.write("export const SCENES: SceneTiming[] = " + json.dumps(scenes_ts, indent=1) + ";\n\n")
        f.write(
            "export const sceneById = (id: string): SceneTiming => {\n  const s = SCENES.find((x) => x.id === id);\n  if (!s) throw new Error(`Unknown scene ${id}`);\n  return s;\n};\n"
        )

    with open(os.path.join(SRC, "captions.ts"), "w", encoding="utf-8") as f:
        f.write(
            "// AUTO-GENERATED by scripts/build_audio.py from measured word boundaries. Do not edit.\n\n"
        )
        f.write('export type Highlight = "" | "gold" | "red";\n')
        f.write("export interface CaptionWord { s: number; e: number; w: string; h: Highlight }\n")
        f.write(
            "export interface CaptionCue { startSec: number; endSec: number; text: string; words: CaptionWord[] }\n\n"
        )
        f.write("export const CAPTIONS: CaptionCue[] = [\n")
        for c in cues:
            f.write("  " + json.dumps(c, ensure_ascii=False) + ",\n")
        f.write("];\n")

    with open(os.path.join(CACHE, "timing.json"), "w", encoding="utf-8") as f:
        json.dump(
            {
                "total_sec": total_sec,
                "total_frames": total_frames,
                "words": all_words,
                "scenes": scenes_ts,
            },
            f,
        )


if __name__ == "__main__":
    main()
