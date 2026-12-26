"""One sound per collision for the falls in src/physics.json, plus the combo counter's chime.
Usage: python scripts/sfx_physics.py   (writes public/sfx/fall_*.wav and combo_hit.wav, 48 kHz mono 16-bit)
Start each sound on the same frame as its fall and every hit is heard when it is seen."""

import json
import os
import wave

import numpy as np

SR = 48000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rng = np.random.default_rng(11)


def save(name, x, peak=0.85):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(os.path.join(ROOT, "public", "sfx", name + ".wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())


def ring(sec, parts):
    t = np.arange(int(sec * SR)) / SR
    return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, a, d in parts)


def band(x, lo, hi):
    f = np.maximum(np.fft.rfftfreq(len(x), 1 / SR), 1)
    return np.fft.irfft(np.fft.rfft(x) / (1 + (lo / f) ** 4) / (1 + (f / hi) ** 4), len(x))


def glass(i):
    f = 2600 + (i * 733) % 2600
    return ring(0.09, [(f, 1, 0.012), (f * 1.7, 0.5, 0.008)])


def paper(i):
    t = np.arange(int(0.16 * SR)) / SR
    noise = rng.standard_normal(len(t))
    return band(noise, 90 + i % 5 * 12, 700) * np.exp(-t / 0.03) + 0.35 * band(
        noise, 1500, 6000
    ) * np.exp(-t / 0.018)


def fall(hits, one):
    out = np.zeros(int((hits[-1][0] / 60 + 0.4) * SR))
    for frame, force, i in hits:
        x = one(i)
        k = int(frame / 60 * SR)
        out[k : k + len(x)] += x[: len(out) - k] * min(1, force / 9) ** 1.3
    return out


with open(os.path.join(ROOT, "src", "physics.json"), encoding="utf-8") as f:
    falls = json.load(f)
save("fall_marbles", fall(falls["marbles"]["hits"], glass))
save("fall_money", fall(falls["money"]["hits"], paper))
save("fall_trapdoor", fall(falls["trapdoor"]["hits"], paper))

chime = np.zeros(int(0.5 * SR))
for at, x, v in (
    (0, ring(0.12, [(660, 1, 0.05), (1320, 0.4, 0.03)]), 0.8),
    (0.07, ring(0.4, [(990, 1, 0.12), (1980, 0.4, 0.06)]), 1),
):
    k = int(at * SR)
    chime[k : k + len(x)] += x * v
save("combo_hit", chime, 0.7)
print("Wrote fall_marbles, fall_money, fall_trapdoor and combo_hit")
