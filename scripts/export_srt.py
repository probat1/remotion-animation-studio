"""
Export an upload-ready English SRT from the measured word timings.
Cues: <= 42 characters a line, at most 2 lines, broken at sentence ends,
commas and natural pauses. No em dashes.

Usage: python scripts/export_srt.py <out.srt>
"""

from __future__ import annotations

import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tm = json.load(open(os.path.join(ROOT, "scripts", "cache", "timing.json"), encoding="utf-8"))
words = tm["words"]
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "upload", "captions.en.srt")

MAX_LINE, MAX_CUE = 42, 84


def ts(t: float) -> str:
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def wrap(text: str) -> str:
    if len(text) <= MAX_LINE:
        return text
    toks = text.split()
    best, bi = 1e9, 1
    for i in range(1, len(toks)):
        a, b = " ".join(toks[:i]), " ".join(toks[i:])
        if len(a) <= MAX_LINE and len(b) <= MAX_LINE:
            score = abs(len(a) - len(b))
            if score < best:
                best, bi = score, i
    return " ".join(toks[:bi]) + "\n" + " ".join(toks[bi:])


cues, cur = [], []
for i, w in enumerate(words):
    cur.append(w)
    text = " ".join(x["w"] for x in cur)
    nxt = words[i + 1] if i + 1 < len(words) else None
    gap = (nxt["s"] - w["e"]) if nxt else 9
    end_sentence = w["w"].endswith((".", "?", "!"))
    soft = w["w"].endswith((",", ";", ":"))
    nxt_len = len(text) + 1 + len(nxt["w"]) if nxt else 999
    if end_sentence or gap > 0.35 or nxt_len > MAX_CUE or (soft and len(text) > 34):
        cues.append(cur)
        cur = []
if cur:
    cues.append(cur)

with open(out, "w", encoding="utf-8") as f:
    for n, c in enumerate(cues, 1):
        start = c[0]["s"]
        nxt_start = cues[n][0]["s"] if n < len(cues) else c[-1]["e"] + 1.2
        end = min(c[-1]["e"] + 0.35, nxt_start - 0.02)
        text = " ".join(x["w"] for x in c).replace("\u2014", ", ")
        f.write(f"{n}\n{ts(start)} --> {ts(end)}\n{wrap(text)}\n\n")
print(f"wrote {len(cues)} cues -> {out}")
