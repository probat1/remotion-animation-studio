"""
Procedurally synthesizes the everyday sound-effect library (public/sfx/*.wav, 48 kHz).

Usage: python scripts/sfx_everyday.py
"""

from __future__ import annotations

import json
import os
import subprocess
import wave

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, "public")
SFX = os.path.join(PUBLIC, "sfx")
SR = 48000
RNG = np.random.default_rng(1974)
os.makedirs(SFX, exist_ok=True)


# ============================================================================ utils
def t_axis(dur: float) -> np.ndarray:
    return np.arange(int(dur * SR)) / SR


def env_adsr(n: int, a=0.005, d=0.1, s=0.6, r=0.2) -> np.ndarray:
    a_n, d_n, r_n = int(a * SR), int(d * SR), int(r * SR)
    s_n = max(0, n - a_n - d_n - r_n)
    e = np.concatenate(
        [
            np.linspace(0, 1, a_n, endpoint=False),
            np.linspace(1, s, d_n, endpoint=False),
            np.full(s_n, s),
            np.linspace(s, 0, r_n),
        ]
    )
    return np.pad(e, (0, max(0, n - len(e))))[:n]


def exp_env(n: int, tau: float) -> np.ndarray:
    return np.exp(-np.arange(n) / SR / tau)


def noise(n: int) -> np.ndarray:
    return RNG.standard_normal(n)


def onepole_lp(x: np.ndarray, fc: float) -> np.ndarray:
    """Vectorized-ish one-pole lowpass via FFT-free recursion using lfilter equivalent."""
    a = np.exp(-2 * np.pi * fc / SR)
    # use frequency-domain approximation for speed on long arrays
    n = len(x)
    if n == 0:
        return x
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / SR)
    H = (1 - a) / (1 - a * np.exp(-2j * np.pi * f / SR))
    return np.fft.irfft(X * H, n)


def bandpass(x: np.ndarray, lo: float, hi: float) -> np.ndarray:
    n = len(x)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / SR)
    m = 1 / (1 + (lo / np.maximum(f, 1)) ** 4) * 1 / (1 + (f / hi) ** 4)
    return np.fft.irfft(X * m, n)


def highpass(x: np.ndarray, fc: float) -> np.ndarray:
    n = len(x)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / SR)
    return np.fft.irfft(X * (1 / (1 + (fc / np.maximum(f, 1)) ** 4)), n)


def lowpass(x: np.ndarray, fc: float) -> np.ndarray:
    n = len(x)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / SR)
    return np.fft.irfft(X * (1 / (1 + (f / fc) ** 4)), n)


def norm(x: np.ndarray, peak=0.89) -> np.ndarray:
    m = np.max(np.abs(x)) + 1e-9
    return x / m * peak


def stereo(x: np.ndarray, width=0.0, mono_below=250.0) -> np.ndarray:
    """Widen a mono sound by delaying the right channel (Haas effect).

    Only content above `mono_below` Hz is delayed; the bass stays identical in
    both channels. A ~5 ms delay is half a cycle near 100 Hz, so delaying the
    bass too made thuds and hums cancel when played back in mono (phone speakers).
    """
    if x.ndim == 2:
        return x
    if width <= 0:
        return np.stack([x, x], axis=1)
    d = min(len(x), int(width * 0.012 * SR))
    low = lowpass(x, mono_below)
    high = x - low
    high_late = np.concatenate([np.zeros(d), high[: len(x) - d]])
    return np.stack([x, low + high_late * 0.92 + high * 0.08], axis=1)


def write(path: str, x: np.ndarray) -> None:
    x = stereo(x)
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def sfx(name: str, x: np.ndarray, peak=0.85, width=0.4) -> None:
    fade = min(len(x), int(0.01 * SR))
    x = x.copy()
    x[-fade:] *= np.linspace(1, 0, fade)
    write(os.path.join(SFX, name + ".wav"), stereo(norm(x, peak), width))


def tone(f, dur, kind="sine"):
    t = t_axis(dur)
    if kind == "sine":
        return np.sin(2 * np.pi * f * t)
    if kind == "saw":
        return 2 * ((f * t) % 1) - 1
    if kind == "square":
        return np.sign(np.sin(2 * np.pi * f * t))
    if kind == "tri":
        return 2 * np.abs(2 * ((f * t) % 1) - 1) - 1
    raise ValueError(kind)


def sweep(f0, f1, dur, kind="sine"):
    t = t_axis(dur)
    f = f0 * (f1 / f0) ** (t / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) if kind == "sine" else np.sign(np.sin(ph))


def concat(*xs):
    return np.concatenate(xs)


def silence(d):
    return np.zeros(int(d * SR))


def place(buf, x, at):
    i = int(at * SR)
    j = min(len(buf), i + len(x))
    if j > i:
        buf[i:j] += x[: j - i]


# ============================================================================ SFX
def build_sfx() -> None:
    # --- whooshes / transitions
    n = int(0.55 * SR)
    w = bandpass(noise(n), 300, 4000) * np.sin(np.linspace(0, np.pi, n)) ** 2
    sfx("whoosh", w, 0.7)
    n = int(0.9 * SR)
    w = bandpass(noise(n), 150, 2200) * np.sin(np.linspace(0, np.pi, n)) ** 3
    sfx("whoosh_soft", w, 0.5)
    n = int(0.45 * SR)
    w = bandpass(noise(n), 1200, 9000) * np.sin(np.linspace(0, np.pi, n)) ** 2
    sfx("swoosh_bright", w + 0.3 * sweep(600, 2400, 0.45) * exp_env(n, 0.2), 0.6)

    # --- pops & clicks
    n = int(0.12 * SR)
    sfx(
        "pop", sweep(900, 260, 0.12) * exp_env(n, 0.03) + 0.2 * noise(n) * exp_env(n, 0.004), 0.6, 0
    )
    n = int(0.08 * SR)
    sfx(
        "thumbtack",
        sweep(2400, 900, 0.08) * exp_env(n, 0.012) + 0.4 * noise(n) * exp_env(n, 0.002),
        0.55,
        0,
    )
    n = int(0.05 * SR)
    sfx("click", highpass(noise(n), 2000) * exp_env(n, 0.003), 0.5, 0)
    sfx(
        "pen_click",
        concat(
            highpass(noise(n), 3000) * exp_env(n, 0.002),
            silence(0.07),
            highpass(noise(n), 2500) * exp_env(n, 0.003),
        ),
        0.5,
        0,
    )

    # --- paper
    n = int(0.35 * SR)
    p = highpass(noise(n), 1800) * exp_env(n, 0.09) * (0.6 + 0.4 * np.sin(np.linspace(0, 40, n)))
    sfx("paper_flip", p, 0.55)
    n = int(1.2 * SR)
    p = np.zeros(n)
    for k in range(14):
        place(
            p,
            highpass(noise(int(0.12 * SR)), 2200)
            * exp_env(int(0.12 * SR), 0.03)
            * RNG.uniform(0.4, 1),
            k * 0.075,
        )
    sfx("paper_flutter", p, 0.5)
    n = int(0.25 * SR)
    sfx(
        "newspaper_snap",
        highpass(noise(n), 800) * exp_env(n, 0.05)
        + 0.5 * bandpass(noise(n), 200, 800) * exp_env(n, 0.02),
        0.6,
    )
    n = int(0.5 * SR)
    sfx("easel_flip", highpass(noise(n), 900) * np.sin(np.linspace(0, np.pi, n)) ** 2 * 0.7, 0.5)

    # --- impacts
    n = int(0.9 * SR)
    th = sweep(140, 40, 0.9) * exp_env(n, 0.18) + 0.25 * lowpass(noise(n), 400) * exp_env(n, 0.05)
    sfx("stamp_thud", th, 0.9)
    sfx(
        "drum_thud",
        sweep(110, 38, 0.9) * exp_env(n, 0.28) + 0.15 * lowpass(noise(n), 300) * exp_env(n, 0.08),
        0.95,
    )
    n = int(1.6 * SR)
    sfx("sub_boom", sweep(70, 26, 1.6) * exp_env(n, 0.5), 0.95, 0)
    n = int(0.5 * SR)
    sfx(
        "muffled_impact",
        lowpass(noise(n), 250) * exp_env(n, 0.06) + sweep(90, 40, 0.5) * exp_env(n, 0.1),
        0.85,
    )
    n = int(0.7 * SR)
    g = sweep(260, 120, 0.7) * exp_env(n, 0.06) + 0.6 * bandpass(noise(n), 300, 2500) * exp_env(
        n, 0.015
    )
    sfx("gavel", concat(g, silence(0.18), g * 0.85), 0.9)
    n = int(0.9 * SR)
    sfx(
        "door_slam",
        lowpass(noise(n), 900) * exp_env(n, 0.07)
        + sweep(120, 50, 0.9) * exp_env(n, 0.15)
        + 0.2 * tone(420, 0.9) * exp_env(n, 0.05),
        0.9,
    )
    sfx(
        "trunk_slam",
        lowpass(noise(n), 700) * exp_env(n, 0.06) + sweep(100, 45, 0.9) * exp_env(n, 0.12),
        0.85,
    )
    sfx(
        "tackle_thud",
        lowpass(noise(n), 350) * exp_env(n, 0.09) + sweep(80, 35, 0.9) * exp_env(n, 0.2),
        0.85,
    )

    # --- metal
    n = int(1.4 * SR)
    metal = sum(
        np.sin(2 * np.pi * f * t_axis(1.4)) * exp_env(n, d)
        for f, d in [(523, 0.5), (1187, 0.3), (1913, 0.2), (2741, 0.12)]
    )
    sfx("metal_clank", metal * 0.6 + bandpass(noise(n), 1000, 6000) * exp_env(n, 0.01), 0.8)
    n = int(0.6 * SR)
    sfx(
        "metal_scrape",
        bandpass(noise(n), 2500, 7000)
        * (0.5 + 0.5 * np.sin(np.linspace(0, 60, n)))
        * np.sin(np.linspace(0, np.pi, n)),
        0.55,
    )
    n = int(1.6 * SR)
    lev = sum(
        np.sin(2 * np.pi * f * t_axis(1.6)) * exp_env(n, d)
        for f, d in [(196, 0.8), (412, 0.5), (877, 0.25)]
    )
    sfx("lever_clank", lev + lowpass(noise(n), 1200) * exp_env(n, 0.03), 0.9)
    n = int(0.35 * SR)
    one = bandpass(noise(int(0.04 * SR)), 2500, 9000) * exp_env(int(0.04 * SR), 0.008)
    rat = np.zeros(n)
    for k in range(2):
        place(rat, one, 0.05 + k * 0.14)
    sfx("cuff_ratchet", rat, 0.6)
    n = int(0.8 * SR)
    jing = np.zeros(n)
    for k in range(7):
        f = 2400 + RNG.uniform(-400, 900)
        place(jing, np.sin(2 * np.pi * f * t_axis(0.25)) * exp_env(int(0.25 * SR), 0.05), k * 0.08)
    sfx("chain_jingle", jing, 0.45)
    sfx("cuffs_clink", jing[: int(0.5 * SR)], 0.5)
    n = int(0.25 * SR)
    sfx(
        "latch",
        bandpass(noise(n), 1500, 6000) * exp_env(n, 0.01)
        + 0.4 * tone(1800, 0.25) * exp_env(n, 0.03),
        0.55,
        0,
    )
    sfx(
        "briefcase_clasp",
        concat(
            bandpass(noise(n), 1500, 6000) * exp_env(n, 0.008),
            bandpass(noise(n), 1500, 6000) * exp_env(n, 0.008),
        ),
        0.5,
        0,
    )
    n = int(1.6 * SR)
    saw_stroke = lambda d: bandpass(noise(int(d * SR)), 2000, 8000) * np.sin(
        np.linspace(0, np.pi, int(d * SR))
    )
    hs = np.zeros(n)
    for k in range(5):
        place(hs, saw_stroke(0.26), k * 0.3)
    sfx("hacksaw", hs, 0.5)
    n = int(1.2 * SR)
    sfx(
        "ceiling_scrape",
        bandpass(noise(n), 300, 2000)
        * (0.6 + 0.4 * np.sin(np.linspace(0, 30, n)))
        * np.sin(np.linspace(0, np.pi, n)),
        0.55,
    )

    # --- doors / windows / wood
    n = int(1.1 * SR)
    cr = np.sin(
        2 * np.pi * np.cumsum(180 + 120 * np.sin(np.linspace(0, 9, n)) + RNG.normal(0, 30, n)) / SR
    )
    sfx(
        "creak",
        bandpass(cr * (0.6 + 0.4 * noise(n) * 0.1), 200, 1800) * np.sin(np.linspace(0, np.pi, n)),
        0.5,
    )
    sfx(
        "window_slide",
        bandpass(noise(n), 400, 3000) * np.sin(np.linspace(0, np.pi, n)) ** 0.5 * 0.7,
        0.5,
    )
    n = int(0.12 * SR)
    blind = bandpass(noise(n), 1500, 8000) * exp_env(n, 0.015) + 0.3 * tone(900, 0.12) * exp_env(
        n, 0.02
    )
    sfx("blinds_snap", blind, 0.6, 0)
    n = int(0.3 * SR)
    sfx(
        "deadbolt",
        concat(
            bandpass(noise(n), 800, 5000) * exp_env(n, 0.01),
            silence(0.05),
            lowpass(noise(n), 1500) * exp_env(n, 0.02),
        ),
        0.55,
        0,
    )

    # --- cars
    n = int(3.0 * SR)
    t = t_axis(3.0)
    rpm = 28 + 20 * np.clip(t / 0.8, 0, 1) - 6 * np.clip((t - 1.0) / 2, 0, 1)
    eng = np.sign(np.sin(2 * np.pi * np.cumsum(rpm) / SR)) * 0.5 + 0.5 * lowpass(noise(n), 200)
    eng = lowpass(eng, 500) * np.clip(t / 0.15, 0, 1) * np.clip((3.0 - t) / 0.4, 0, 1)
    sfx(
        "engine_start",
        concat(lowpass(noise(int(0.35 * SR)), 1800) * 0.5 * exp_env(int(0.35 * SR), 0.1), eng),
        0.75,
    )
    n = int(4.0 * SR)
    t = t_axis(4.0)
    put = np.sign(np.sin(2 * np.pi * np.cumsum(24 + 2 * np.sin(t * 3)) / SR))
    sfx(
        "small_car_putter",
        lowpass(put * 0.6 + 0.4 * lowpass(noise(n), 300), 420)
        * np.sin(np.linspace(0, np.pi, n)) ** 0.4,
        0.6,
    )
    n = int(1.8 * SR)
    t = t_axis(1.8)
    dop = sweep(420, 180, 1.8, "square") * 0.3 + bandpass(noise(n), 200, 1500)
    sfx("doppler_pass", dop * np.exp(-((t - 0.8) ** 2) / 0.12), 0.75)
    n = int(1.2 * SR)
    t = t_axis(1.2)
    sfx(
        "truck_horn",
        (tone(196, 1.2, "saw") + tone(247, 1.2, "saw")) * 0.3 * env_adsr(n, 0.02, 0.1, 0.8, 0.3),
        0.6,
    )
    n = int(1.0 * SR)
    sq = bandpass(noise(n), 1800, 5000) * (
        0.7 + 0.3 * np.sin(2 * np.pi * 37 * t_axis(1.0))
    ) + 0.4 * sweep(2200, 1500, 1.0)
    sfx("tire_screech", sq * np.sin(np.linspace(0, np.pi, n)) ** 0.5, 0.6)
    n = int(2.5 * SR)
    t = t_axis(2.5)
    sfx(
        "engine_whine",
        (sweep(180, 420, 2.5, "square") * 0.25 + lowpass(noise(n), 600))
        * np.clip(t / 0.3, 0, 1)
        * np.clip((2.5 - t) / 0.4, 0, 1),
        0.55,
    )
    n = int(0.9 * SR)
    sfx(
        "car_latch",
        bandpass(noise(n), 600, 4000) * exp_env(n, 0.03) + 0.3 * tone(700, 0.9) * exp_env(n, 0.05),
        0.55,
        0,
    )

    # --- sirens / police
    n = int(0.7 * SR)
    t = t_axis(0.7)
    chirp = np.sin(
        2
        * np.pi
        * np.cumsum(np.where(t < 0.3, 700 + 1800 * (t / 0.3), 2500 - 1800 * ((t - 0.3) / 0.4)))
        / SR
    )
    sfx(
        "siren_chirp",
        concat(
            chirp * env_adsr(n, 0.01, 0.05, 0.9, 0.08),
            chirp * env_adsr(n, 0.01, 0.05, 0.9, 0.08) * 0.9,
        ),
        0.6,
    )
    n = int(4 * SR)
    t = t_axis(4)
    wail = np.sin(2 * np.pi * np.cumsum(950 + 450 * np.sin(2 * np.pi * 0.5 * t)) / SR)
    sfx("siren_wail", wail * 0.6 * np.clip(t / 0.3, 0, 1) * np.clip((4 - t) / 0.8, 0, 1), 0.5)
    n = int(1.4 * SR)
    st = bandpass(noise(n), 400, 4000) * (0.5 + 0.5 * (RNG.random(n) > 0.4))
    sfx(
        "radio_static",
        st * env_adsr(n, 0.01, 0.1, 0.7, 0.3) + 0.3 * tone(1200, 1.4) * exp_env(n, 0.04),
        0.35,
    )
    n = int(0.3 * SR)
    sfx(
        "radio_squelch",
        bandpass(noise(n), 800, 5000) * exp_env(n, 0.08) + 0.3 * tone(1500, 0.3) * exp_env(n, 0.05),
        0.4,
    )

    # --- phones / tech
    n = int(1.6 * SR)
    t = t_axis(1.6)
    bell = (np.sin(2 * np.pi * 1300 * t) + 0.7 * np.sin(2 * np.pi * 1630 * t)) * (
        np.sin(2 * np.pi * 22 * t) > 0
    )
    sfx(
        "phone_ring",
        concat(
            bell * env_adsr(n, 0.01, 0.1, 0.9, 0.1),
            silence(0.6),
            bell * env_adsr(n, 0.01, 0.1, 0.9, 0.1),
        ),
        0.45,
    )
    n = int(0.35 * SR)
    sfx(
        "handset_pickup",
        lowpass(noise(n), 2000) * exp_env(n, 0.04) + 0.2 * tone(320, 0.35) * exp_env(n, 0.05),
        0.5,
    )
    n = int(1.4 * SR)
    dial = np.zeros(n)
    for k in range(9):
        place(dial, bandpass(noise(int(0.02 * SR)), 1500, 6000) * 0.7, 0.05 + k * 0.08)
    place(
        dial,
        bandpass(noise(int(0.5 * SR)), 300, 2000)
        * 0.15
        * np.sin(np.linspace(0, np.pi, int(0.5 * SR))),
        0.8,
    )
    sfx("rotary_dial", dial, 0.5)
    n = int(3 * SR)
    t = t_axis(3)
    sfx(
        "cpu_hum",
        (0.5 * tone(60, 3) + 0.3 * tone(120, 3) + 0.2 * bandpass(noise(n), 2000, 6000))
        * np.clip(t / 0.3, 0, 1)
        * np.clip((3 - t) / 0.3, 0, 1),
        0.3,
    )
    n = int(1.4 * SR)
    pr = np.zeros(n)
    for k in range(40):
        place(pr, bandpass(noise(int(0.012 * SR)), 1500, 7000) * RNG.uniform(0.5, 1), k * 0.033)
    sfx("printer_clatter", pr, 0.45)
    n = int(0.12 * SR)
    bp = tone(1760, 0.12, "square") * env_adsr(n, 0.002, 0.02, 0.8, 0.03) * 0.4
    sfx("beep_double", concat(bp, silence(0.06), bp), 0.4, 0)
    n = int(0.6 * SR)
    sfx(
        "ping",
        (np.sin(2 * np.pi * 1975 * t_axis(0.6)) + 0.4 * np.sin(2 * np.pi * 2963 * t_axis(0.6)))
        * exp_env(n, 0.15),
        0.45,
        0,
    )
    n = int(1.5 * SR)
    kb = np.zeros(n)
    for k in range(22):
        place(
            kb,
            bandpass(noise(int(0.02 * SR)), 1200, 6000) * RNG.uniform(0.4, 1),
            k * RNG.uniform(0.045, 0.075),
        )
    sfx("keyboard", kb, 0.4)
    n = int(0.4 * SR)
    sfx(
        "shutter",
        concat(
            highpass(noise(int(0.03 * SR)), 2000) * exp_env(int(0.03 * SR), 0.005),
            silence(0.05),
            lowpass(noise(int(0.06 * SR)), 3000) * exp_env(int(0.06 * SR), 0.015),
        ),
        0.6,
        0,
    )
    n = int(0.6 * SR)
    sfx(
        "camera_flash",
        sweep(3000, 9000, 0.6) * exp_env(n, 0.08) * 0.3
        + highpass(noise(n), 4000) * exp_env(n, 0.01),
        0.45,
    )
    n = int(0.25 * SR)
    sfx(
        "tape_click",
        concat(
            bandpass(noise(n), 500, 4000) * exp_env(n, 0.01),
            lowpass(noise(int(0.5 * SR)), 300) * 0.08,
        ),
        0.5,
        0,
    )
    n = int(2.0 * SR)
    sfx("tv_static", bandpass(noise(n), 800, 7000) * 0.5 * env_adsr(n, 0.05, 0.1, 0.8, 0.3), 0.25)

    # --- bar / glass
    n = int(0.9 * SR)
    clink = sum(
        np.sin(2 * np.pi * f * t_axis(0.9)) * exp_env(n, d)
        for f, d in [(3150, 0.35), (4420, 0.22), (5370, 0.15)]
    )
    sfx("glass_clink", concat(clink, silence(0.05)) + 0, 0.5, 0.2)
    n = int(1.0 * SR)
    reg = np.sin(2 * np.pi * 2093 * t_axis(1.0)) * exp_env(n, 0.3) + 0.5 * np.sin(
        2 * np.pi * 2637 * t_axis(1.0)
    ) * exp_env(n, 0.25)
    sfx(
        "register_ding",
        concat(
            bandpass(noise(int(0.1 * SR)), 1000, 5000) * 0.4 * exp_env(int(0.1 * SR), 0.02), reg
        ),
        0.5,
    )
    n = int(1.2 * SR)
    sfx(
        "pump_clunk",
        concat(
            lowpass(noise(int(0.2 * SR)), 900) * exp_env(int(0.2 * SR), 0.03),
            lowpass(noise(n), 300) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t_axis(1.2))) * 0.4,
        ),
        0.6,
    )

    # --- nature / ambience loops (8 s)
    n = int(8 * SR)
    t = t_axis(8)
    cr = np.zeros(n)
    for k in range(3):
        f = 4200 + k * 650
        rate = 15 + k * 3
        gate = (np.sin(2 * np.pi * rate * t + k) > 0.6) * (
            np.sin(2 * np.pi * 0.7 * t + k * 2) > -0.2
        )
        cr += np.sin(2 * np.pi * f * t) * gate * 0.3
    sfx("crickets", lowpass(cr, 7000) + 0.05 * lowpass(noise(n), 300), 0.3, 0.8)
    birds = np.zeros(n)
    for k in range(18):
        at = RNG.uniform(0, 7.5)
        d = RNG.uniform(0.08, 0.22)
        f0 = RNG.uniform(2500, 4200)
        tw = sweep(f0, f0 * RNG.uniform(1.2, 1.6), d) * np.sin(np.linspace(0, np.pi, int(d * SR)))
        place(birds, tw * RNG.uniform(0.3, 0.8), at)
    sfx("birds", birds + 0.04 * lowpass(noise(n), 500), 0.3, 0.8)
    sfx("wind", lowpass(noise(n), 500) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.17 * t)), 0.3, 0.8)
    sfx(
        "highway_hum",
        lowpass(noise(n), 260) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.31 * t)) + 0.1 * tone(55, 8),
        0.4,
        0.6,
    )
    sfx(
        "office_hum",
        0.6 * tone(120, 8) + 0.2 * tone(240, 8) + 0.15 * bandpass(noise(n), 500, 3000),
        0.18,
        0.3,
    )
    mur = np.zeros(n)
    for k in range(30):
        at = RNG.uniform(0, 7.4)
        d = RNG.uniform(0.25, 0.6)
        f0 = RNG.uniform(140, 260)
        syl = np.sin(2 * np.pi * np.cumsum(f0 + 30 * np.sin(np.linspace(0, 6, int(d * SR)))) / SR)
        place(
            mur,
            bandpass(syl + 0.3 * noise(int(d * SR)), 250, 1800)
            * np.sin(np.linspace(0, np.pi, int(d * SR)))
            * RNG.uniform(0.3, 1),
            at,
        )
    sfx("murmur", mur, 0.35, 0.9)
    sfx(
        "water_lap",
        lowpass(noise(n), 900) * (0.4 + 0.6 * np.clip(np.sin(2 * np.pi * 0.45 * t), 0, 1) ** 2),
        0.35,
        0.8,
    )
    sfx(
        "searchlight_hum",
        0.5 * tone(100, 8) + 0.3 * tone(300, 8) + 0.1 * bandpass(noise(n), 1000, 4000),
        0.2,
        0.3,
    )
    sfx("room_tone", lowpass(noise(n), 400) * 0.6, 0.12, 0.5)

    # --- footsteps
    n = int(2.0 * SR)
    fs = np.zeros(n)
    for k in range(4):
        place(
            fs,
            bandpass(noise(int(0.08 * SR)), 1000, 6000) * exp_env(int(0.08 * SR), 0.012),
            0.1 + k * 0.5,
        )
    sfx("heels", fs, 0.5)
    fs = np.zeros(n)
    for k in range(6):
        place(
            fs,
            bandpass(noise(int(0.1 * SR)), 200, 1500) * exp_env(int(0.1 * SR), 0.03),
            0.05 + k * 0.3,
        )
    sfx("footsteps", fs, 0.5)
    fs = np.zeros(n)
    for k in range(8):
        place(
            fs,
            bandpass(noise(int(0.12 * SR)), 600, 5000)
            * exp_env(int(0.12 * SR), 0.04)
            * (0.6 + 0.4 * (k % 2)),
            0.05 + k * 0.22,
        )
    sfx("gravel", fs, 0.5)
    fs = np.zeros(n)
    for k in range(9):
        place(
            fs,
            bandpass(noise(int(0.1 * SR)), 300, 4000) * exp_env(int(0.1 * SR), 0.03),
            0.03 + k * 0.2,
        )
    sfx("running", fs, 0.5)
    n = int(1.2 * SR)
    sfx(
        "brush_rustle",
        bandpass(noise(n), 1500, 7000)
        * (0.5 + 0.5 * np.abs(np.sin(np.linspace(0, 18, n))))
        * np.sin(np.linspace(0, np.pi, n)),
        0.45,
    )
    n = int(0.9 * SR)
    sfx(
        "shovel",
        bandpass(noise(n), 700, 4000) * np.sin(np.linspace(0, np.pi, n)) ** 2
        + lowpass(noise(n), 300) * 0.3 * exp_env(n, 0.1),
        0.5,
    )

    # --- creature / human
    n = int(0.5 * SR)
    t = t_axis(0.5)
    caw = np.sign(
        np.sin(2 * np.pi * np.cumsum(520 - 180 * t / 0.5 + 40 * np.sin(2 * np.pi * 30 * t)) / SR)
    )
    caw = bandpass(caw, 600, 3500) * np.sin(np.linspace(0, np.pi, n)) ** 0.7
    sfx("crow_caw", concat(caw, silence(0.18), caw * 0.8), 0.55)
    n = int(1.0 * SR)
    sfx(
        "exhale",
        bandpass(noise(n), 300, 2500) * np.sin(np.linspace(0, np.pi, n)) ** 2 * exp_env(n, 0.6),
        0.35,
    )
    n = int(1.6 * SR)
    hb = np.zeros(n)
    for k in range(2):
        b = sweep(70, 40, 0.15) * exp_env(int(0.15 * SR), 0.05)
        place(hb, b, 0.05 + k * 0.8)
        place(hb, b * 0.6, 0.27 + k * 0.8)
    sfx("heartbeat", hb, 0.85, 0)
    n = int(0.6 * SR)
    sfx(
        "strap_cinch",
        bandpass(noise(n), 500, 3000)
        * np.sin(np.linspace(0, np.pi, n))
        * (0.6 + 0.4 * np.sin(np.linspace(0, 50, n))),
        0.5,
    )
    n = int(0.7 * SR)
    sfx(
        "fabric_snap",
        concat(
            bandpass(noise(int(0.4 * SR)), 400, 3000) * np.linspace(0.2, 1, int(0.4 * SR)),
            bandpass(noise(int(0.15 * SR)), 1000, 6000) * exp_env(int(0.15 * SR), 0.02),
        ),
        0.55,
    )
    n = int(1.3 * SR)
    arc = bandpass(noise(n), 2000, 9000) * (RNG.random(n) > 0.75) * exp_env(n, 0.35) + 0.4 * tone(
        120, 1.3, "saw"
    ) * exp_env(n, 0.3)
    sfx("arc_crackle", arc, 0.7)
    n = int(0.35 * SR)
    sfx(
        "warning_shot",
        lowpass(noise(n), 2500) * exp_env(n, 0.03) + sweep(200, 60, 0.35) * exp_env(n, 0.05) * 0.6,
        0.65,
    )

    # --- musical stings / risers
    n = int(3.0 * SR)
    t = t_axis(3.0)
    ris = sum(
        np.sin(2 * np.pi * np.cumsum(f * (1 + 1.5 * (t / 3) ** 2)) / SR) for f in [55, 82.5, 110.7]
    )
    sfx("riser", ris * (t / 3) ** 2 + bandpass(noise(n), 1000, 8000) * (t / 3) ** 3 * 0.6, 0.6)
    n = int(2.2 * SR)
    t = t_axis(2.2)
    brass = sum(tone(f, 2.2, "saw") for f in [73.4, 110, 146.8, 155.6]) * env_adsr(
        n, 0.01, 0.3, 0.5, 1.2
    )
    sfx("brass_sting", lowpass(brass, 1400) + sweep(90, 40, 2.2) * exp_env(n, 0.3), 0.75)
    stinger = sum(tone(f, 2.2, "saw") for f in [220, 233.1, 311.1, 329.6, 466.2]) * env_adsr(
        n, 0.005, 0.2, 0.5, 1.4
    )
    sfx(
        "stinger",
        lowpass(stinger, 3000) * 0.6 + bandpass(noise(n), 2000, 8000) * exp_env(n, 0.2) * 0.3,
        0.7,
    )
    rs = bandpass(noise(int(0.35 * SR)), 600, 5000) * np.sin(
        2 * np.pi * np.cumsum(np.linspace(30, 3, int(0.35 * SR))) / SR
    )
    sfx("record_scratch", rs, 0.6)
    n = int(1.4 * SR)
    chime = sum(
        np.sin(2 * np.pi * f * t_axis(1.4)) * exp_env(n, 0.5) for f in [1046.5, 1318.5, 1568]
    )
    sfx("chime", chime, 0.45)
    n = int(1.8 * SR)
    outro = sum(
        np.sin(2 * np.pi * f * t_axis(1.8)) * exp_env(n, 0.6) for f in [523.3, 659.3, 784, 1046.5]
    )
    sfx("outro_sting", outro + bandpass(noise(n), 2000, 9000) * exp_env(n, 0.1) * 0.3, 0.55)
    print("sfx written:", len(os.listdir(SFX)))


if __name__ == "__main__":
    build_sfx()
