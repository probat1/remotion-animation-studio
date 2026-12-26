"""
Static sync check: every wf / pf / pe / cutAt / g() word or phrase used in the
scenes must exist in the measured timing (scripts/cache/timing.json), so a typo
fails here instead of crashing mid-render. Also checks caption/voice bounds and
that scene durations sum to TOTAL_FRAMES.

Usage: python scripts/check_sync.py
"""

from __future__ import annotations

import glob
import json
import os
import re
import sys
import wave

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tm = json.load(open(os.path.join(ROOT, "scripts", "cache", "timing.json"), encoding="utf-8"))
scenes = {s["id"]: s for s in tm["scenes"]}
norm = lambda w: re.sub(r"[^a-z0-9']", "", w.lower())

errors, checked = [], 0


def has_phrase(sid: str, phrase: str, nth: int = 1, single: bool = False) -> bool:
    words = [norm(w["w"]) for w in scenes[sid]["words"]]
    parts = [norm(p) for p in phrase.split()]
    if single:
        return words.count(parts[0]) >= nth
    return any(words[i : i + len(parts)] == parts for i in range(len(words) - len(parts) + 1))


files = glob.glob(os.path.join(ROOT, "src", "**", "*.tsx"), recursive=True)
call = re.compile(r"\b(wf|pf|pe|cutAt)\(\s*sc\s*,\s*\"([^\"]+)\"(?:\s*,\s*(\d+))?")
gcall = re.compile(r"\bg\(\s*\"(s\d+_[a-z]+)\"\s*,\s*\"([^\"]+)\"(?:\s*,\s*(\d+))?")
for f in files:
    src = open(f, encoding="utf-8").read()
    # split by useScene("id") blocks
    marks = [(m.start(), m.group(1)) for m in re.finditer(r"useScene\(\"([^\"]+)\"\)", src)]
    for m in call.finditer(src):
        owner = None
        for pos, sid in marks:
            if pos < m.start():
                owner = sid
        if owner is None:
            continue
        fn, phrase, nth = m.group(1), m.group(2), int(m.group(3) or 1)
        checked += 1
        if owner not in scenes:
            errors.append(f"{os.path.basename(f)}: unknown scene {owner}")
        elif not has_phrase(owner, phrase, nth, single=(fn == "wf")):
            errors.append(
                f"{os.path.basename(f)}: {fn}(\"{phrase}\"{', ' + str(nth) if nth > 1 else ''}) not in {owner}"
            )
    for m in gcall.finditer(src):
        checked += 1
        sid, w, nth = m.group(1), m.group(2), int(m.group(3) or 1)
        if sid not in scenes or not has_phrase(sid, w, nth, single=True):
            errors.append(f'{os.path.basename(f)}: g("{sid}", "{w}") not found')

total = sum(s["durationFrames"] for s in tm["scenes"])
if total != tm["total_frames"]:
    errors.append(f"scene durations sum {total} != TOTAL_FRAMES {tm['total_frames']}")
last = tm["words"][-1]["e"]
# The voiceover is not stored in the repo, so a fresh clone does not have it yet.
# Then the video's own length stands in for it, and the word checks still run.
voice_path = os.path.join(ROOT, "public", "voiceover.wav")
if os.path.exists(voice_path):
    with wave.open(voice_path, "rb") as w:
        vo = w.getnframes() / w.getframerate()
else:
    vo = tm["total_frames"] / tm.get("fps", 60)
    print(
        "note: public/voiceover.wav is missing; run `npm run audio` to check against the real voice"
    )
if not (last <= vo):
    errors.append(f"last word {last:.3f}s beyond voiceover {vo:.3f}s")
caps = open(os.path.join(ROOT, "src", "captions.ts"), encoding="utf-8").read()
ends = [float(x) for x in re.findall(r'"endSec": ([0-9.]+)', caps)]
if ends and ends[-1] > vo:
    errors.append(f"final caption endSec {ends[-1]} > voiceover {vo:.3f}")
if "\u2014" in caps:
    errors.append("captions contain an em dash")

print(f"checked {checked} timing lookups across {len(files)} files")
print(
    f"voiceover {vo:.3f}s · last word ends {last:.3f}s · final caption ends {ends[-1] if ends else 0:.3f}s · frames {tm['total_frames']} = sum of scenes {total}"
)
if errors:
    print("SYNC ERRORS:")
    for e in errors:
        print("  -", e)
    sys.exit(1)
print("SYNC OK")
