"""Extra sound effects: clap, bird chirp, crowd boo, thunder, rain, chop.
Usage: python scripts/sfx_extra.py   (writes public/sfx/*.wav, 48 kHz mono 16-bit)"""

import os
import wave

import numpy as np

SR = 48000
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "sfx")
rng = np.random.default_rng(7)


def save(name, x, peak=0.85):
    x = np.asarray(x, dtype=np.float64)
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(os.path.join(OUT, name + ".wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def t(sec):
    return np.arange(int(sec * SR)) / SR


def lp(x, a):  # one-pole low-pass
    y = np.zeros_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc += a * (v - acc)
        y[i] = acc
    return y


def env(n, att, dec):
    tt = np.arange(n) / SR
    return np.minimum(1, tt / max(att, 1e-4)) * np.exp(-tt / dec)


# clap: two quick noise bursts, band-limited
n = int(0.35 * SR)
noise = rng.standard_normal(n)
hp = noise - lp(noise, 0.25)
clap = hp * env(n, 0.001, 0.035)
clap[int(0.012 * SR) :] += hp[: n - int(0.012 * SR)] * env(n - int(0.012 * SR), 0.001, 0.05) * 0.8
save("clap", clap)

# bird chirp echo: descending sweep with flutter, three repeats fading
tt = t(0.9)
chirp = np.zeros_like(tt)
for k, (st, g) in enumerate([(0.0, 1.0), (0.22, 0.6), (0.44, 0.35)]):
    m = (tt >= st) & (tt < st + 0.18)
    u = tt[m] - st
    f = 2600 - 1500 * (u / 0.18) ** 0.7
    ph = 2 * np.pi * np.cumsum(f) / SR
    chirp[m] += g * np.sin(ph) * (1 + 0.4 * np.sin(2 * np.pi * 38 * u)) * np.sin(np.pi * u / 0.18)
save("chirp", chirp, 0.7)

# crowd boo: many detuned low "ooo" voices with slow swell
tt = t(2.2)
boo = np.zeros_like(tt)
for k in range(28):
    f0 = rng.uniform(110, 190)
    vib = 1 + 0.02 * np.sin(2 * np.pi * rng.uniform(4, 6) * tt + rng.uniform(0, 6))
    ph = 2 * np.pi * np.cumsum(f0 * vib) / SR
    v = np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)
    st = rng.uniform(0, 0.25)
    e = np.clip((tt - st) / 0.25, 0, 1) * np.clip((2.2 - tt) / 0.6, 0, 1)
    boo += v * e
boo = lp(boo, 0.12) + 0.15 * lp(rng.standard_normal(len(tt)), 0.05)
save("boo", boo, 0.8)

# thunder: crack + long rumble
n = int(3.5 * SR)
w = rng.standard_normal(n)
rumble = lp(lp(w, 0.01), 0.02) * np.exp(-np.arange(n) / SR / 1.3)
crack = (w - lp(w, 0.3)) * env(n, 0.002, 0.08)
save("thunder", rumble * 6 + crack * 0.8)

# rain loop: filtered noise + random droplets
n = int(4.0 * SR)
w = rng.standard_normal(n)
rain = lp(w, 0.35) - lp(w, 0.05)
for _ in range(900):
    p = rng.integers(0, n - 400)
    rain[p : p + 400] += (
        rng.uniform(0.3, 1.0)
        * np.sin(2 * np.pi * rng.uniform(2000, 5000) * np.arange(400) / SR)
        * np.exp(-np.arange(400) / 60)
    )
fade = int(0.05 * SR)
rain[:fade] *= np.linspace(0, 1, fade)
rain[-fade:] *= np.linspace(1, 0, fade)
save("rain", rain, 0.6)

# chop into foliage: thump + leafy swish
n = int(0.45 * SR)
w = rng.standard_normal(n)
thump = np.sin(2 * np.pi * 90 * np.arange(n) / SR) * env(n, 0.001, 0.06)
swish = (lp(w, 0.5) - lp(w, 0.08)) * env(n, 0.01, 0.12)
save("chop", thump * 0.9 + swish * 0.7)

print("extra sfx written")
