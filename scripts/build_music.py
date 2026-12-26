"""
Procedural score plus historical and nature sound effects (48 kHz).

The score follows the act structure measured in scripts/cache/timing.json and the
culture set in script.json -> "music": {"style": ...}:
  greek    lyre/harp arpeggios, frame drum, Dorian
  maya     marimba + wooden flute, log drums, minor pentatonic
  egypt    oud-like plucks, darbuka, Phrygian dominant
  persian  santur-like hammered strings, tombak, Phrygian dominant / Shur flavour
  roman    brass swells, war drums, Aeolian
  celtic   tin whistle, harp, bodhran, Mixolydian/Dorian
  english  plucked lute, low strings, tabor, Aeolian
Acts: 1 wonder (bright), 2 mystery (sparse, low drone), 3 war (driving toms,
ostinato), 4 resolve (open, warm). One convolution reverb for the whole mix.

Run after build_audio.py:  python scripts/build_music.py
Writes public/music.mp3 (320 kbps). Add --sfx to rebuild the sound effects instead.
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
import wave

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, "public")
SFX = os.path.join(PUBLIC, "sfx")
CACHE = os.path.join(ROOT, "scripts", "cache")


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
RNG = np.random.default_rng(447)
os.makedirs(SFX, exist_ok=True)


# ============================================================================ dsp utils
def t_axis(d: float) -> np.ndarray:
    return np.arange(int(d * SR)) / SR


def exp_env(n: int, tau: float) -> np.ndarray:
    return np.exp(-np.arange(n) / SR / tau)


def adsr(n: int, a=0.005, d=0.1, s=0.6, r=0.2) -> np.ndarray:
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


def noise(n: int) -> np.ndarray:
    return RNG.standard_normal(n)


def _filt(x: np.ndarray, H) -> np.ndarray:
    n = len(x)
    if n == 0:
        return x
    f = np.fft.rfftfreq(n, 1 / SR)
    return np.fft.irfft(np.fft.rfft(x) * H(f), n)


def lowpass(x, fc):
    return _filt(x, lambda f: 1 / (1 + (f / fc) ** 4))


def highpass(x, fc):
    return _filt(x, lambda f: 1 / (1 + (fc / np.maximum(f, 1)) ** 4))


def bandpass(x, lo, hi):
    return _filt(x, lambda f: 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4))


def peaknorm(x, peak=0.89):
    return x / (np.max(np.abs(x)) + 1e-9) * peak


def sweep(f0, f1, d, kind="sine"):
    t = t_axis(d)
    f = f0 * (f1 / f0) ** (t / d)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) if kind == "sine" else 2 * ((np.cumsum(f) / SR) % 1) - 1


def stereo(x, width=0.0, mono_below=250.0):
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


def write(path, x):
    x = stereo(x)
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def sfx(name, x, peak=0.85, width=0.4):
    x = np.asarray(x, dtype=np.float64).copy()
    fade = min(len(x), int(0.012 * SR))
    x[-fade:] *= np.linspace(1, 0, fade)
    write(os.path.join(SFX, name + ".wav"), stereo(peaknorm(x, peak), width))


def place(buf, x, at):
    i = int(at * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(x))
    if j > i:
        buf[i:j] += x[: j - i]


def reverb_ir(d=2.6, damp=3200, decay=0.55):
    n = int(d * SR)
    ir = lowpass(noise(n), damp) * np.exp(-np.arange(n) / SR / decay)
    ir[: int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
    return ir / np.sqrt(np.sum(ir**2))


def convolve(x, ir):
    n = len(x) + len(ir) - 1
    N = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(ir, N), N)[: len(x)]


# ============================================================================ SFX
def build_sfx() -> None:
    # explosion: layered sub thump + crackling debris tail
    n = int(3.2 * SR)
    t = np.arange(n) / SR
    boom = sweep(90, 28, 3.2) * np.exp(-t / 0.55) * 1.2
    body = lowpass(noise(n), 900) * np.exp(-t / 0.7)
    crack = highpass(noise(n), 2500) * np.exp(-t / 0.08) * 0.8
    deb = np.zeros(n)
    for k in range(70):
        at = 0.15 + RNG.random() ** 1.6 * 2.6
        m = int(0.03 * SR)
        place(
            deb,
            bandpass(noise(m), 1500, 7000)
            * np.exp(-np.arange(m) / SR / 0.008)
            * (0.5 * np.exp(-at)),
            at,
        )
    sfx("explosion", boom + body + crack + deb * 1.4, 0.92, 0.6)

    # cannon / mortar launch: sharp crack + chesty thump
    n = int(1.6 * SR)
    t = np.arange(n) / SR
    sfx(
        "cannon_boom",
        sweep(140, 36, 1.6) * np.exp(-t / 0.3)
        + lowpass(noise(n), 1400) * np.exp(-t / 0.18)
        + highpass(noise(n), 3000) * np.exp(-t / 0.025),
        0.9,
        0.5,
    )

    # incoming shell whistle (descending)
    d = 1.4
    n = int(d * SR)
    t = np.arange(n) / SR
    w = sweep(2400, 700, d) * (0.4 + 0.6 * t / d) + 0.15 * bandpass(noise(n), 1500, 4000)
    sfx("shell_whistle", w * np.minimum(1, t / 0.2), 0.6, 0.3)

    # stone crack / rubble / rumble
    n = int(0.9 * SR)
    t = np.arange(n) / SR
    sfx(
        "stone_crack",
        highpass(noise(n), 1200) * np.exp(-t / 0.03)
        + lowpass(noise(n), 600) * np.exp(-t / 0.18) * 0.8
        + sweep(220, 60, 0.9) * np.exp(-t / 0.12) * 0.5,
        0.88,
    )
    n = int(2.4 * SR)
    rub = np.zeros(n)
    for k in range(90):
        at = RNG.random() ** 1.3 * 2.0
        m = int(RNG.uniform(0.02, 0.09) * SR)
        f0 = RNG.uniform(300, 2400)
        place(
            rub,
            bandpass(noise(m), f0, f0 * 3)
            * np.exp(-np.arange(m) / SR / 0.02)
            * RNG.uniform(0.3, 1)
            * (1 - at / 2.3),
            at,
        )
    sfx("rubble", rub + lowpass(noise(n), 300) * np.exp(-np.arange(n) / SR / 0.8) * 0.5, 0.85, 0.5)
    n = int(3.0 * SR)
    t = np.arange(n) / SR
    sfx(
        "rumble",
        lowpass(noise(n), 120)
        * np.sin(np.pi * t / 3.0) ** 0.6
        * (1 + 0.3 * np.sin(2 * np.pi * 7 * t)),
        0.85,
        0.6,
    )

    # chisel tink, hammer on stone
    n = int(0.5 * SR)
    t = np.arange(n) / SR
    sfx(
        "chisel",
        sum(
            np.sin(2 * np.pi * f * t) * np.exp(-t / (0.06 / (i + 1)))
            for i, f in enumerate([2650, 4120, 5900])
        )
        + highpass(noise(n), 3000) * np.exp(-t / 0.01),
        0.75,
    )
    sfx(
        "hammer_stone",
        lowpass(noise(n), 1800) * np.exp(-t / 0.04)
        + sweep(300, 120, 0.5) * np.exp(-t / 0.05) * 0.6,
        0.8,
    )

    # rope creak + snap
    n = int(0.9 * SR)
    t = np.arange(n) / SR
    creak = (
        np.sin(2 * np.pi * (180 + 40 * np.sin(2 * np.pi * 3 * t)) * t)
        * (np.sin(2 * np.pi * 23 * t) > 0.2)
        * np.minimum(1, t / 0.1)
        * (t < 0.6)
    )
    snap = highpass(noise(n), 1800) * np.exp(-np.maximum(0, t - 0.6) / 0.02) * (t >= 0.6)
    sfx("rope_snap", bandpass(creak, 150, 3000) * 0.5 + snap * 1.3, 0.85)

    # saw on stone (rasping strokes)
    d = 2.0
    n = int(d * SR)
    t = np.arange(n) / SR
    stroke = np.abs(np.sin(np.pi * 1.6 * t)) ** 0.7
    sfx(
        "stone_saw",
        bandpass(noise(n), 1800, 6500) * stroke * (1 + 0.5 * np.sin(2 * np.pi * 90 * t)),
        0.6,
        0.3,
    )

    # splash + bubbles (ship sinking)
    n = int(2.2 * SR)
    t = np.arange(n) / SR
    spl = bandpass(noise(n), 400, 6000) * np.exp(-t / 0.35)
    bub = np.zeros(n)
    for k in range(40):
        at = 0.3 + RNG.random() * 1.7
        m = int(0.05 * SR)
        f0 = RNG.uniform(300, 900)
        bub_t = np.arange(m) / SR
        place(
            bub, np.sin(2 * np.pi * (f0 + 4000 * bub_t) * bub_t) * np.exp(-bub_t / 0.015) * 0.4, at
        )
    sfx("splash", spl + bub, 0.8, 0.5)

    # choir "ah" (formant pad) and holy shimmer
    d = 3.0
    n = int(d * SR)
    t = np.arange(n) / SR
    voices = np.zeros(n)
    for f in [220, 277.2, 329.6, 440]:
        for det in (-0.08, 0.0, 0.09):
            ff = f * 2 ** (det / 12)
            voices += 2 * ((ff * t + RNG.random()) % 1) - 1
    ah = (
        bandpass(voices, 600, 1300)
        + 0.6 * bandpass(voices, 2300, 3200)
        + 0.4 * lowpass(voices, 500)
    )
    sfx("choir_ah", ah * adsr(n, 0.5, 0.4, 0.85, 1.2), 0.7, 0.8)

    # gong
    d = 4.0
    n = int(d * SR)
    t = np.arange(n) / SR
    g = sum(
        np.sin(2 * np.pi * f * t + 2 * np.sin(2 * np.pi * f * 1.41 * t) * np.exp(-t))
        * np.exp(-t / (2.2 / (i + 1)))
        for i, f in enumerate([92, 147, 211, 311, 433])
    )
    sfx("gong", g + lowpass(noise(n), 2000) * np.exp(-t / 0.05) * 0.6, 0.8, 0.6)

    # coin jingle / gold clink
    n = int(1.0 * SR)
    jing = np.zeros(n)
    for k in range(14):
        at = RNG.random() * 0.6
        m = int(0.25 * SR)
        tt = np.arange(m) / SR
        f0 = RNG.uniform(3200, 6800)
        place(
            jing,
            (np.sin(2 * np.pi * f0 * tt) + 0.5 * np.sin(2 * np.pi * f0 * 1.52 * tt))
            * np.exp(-tt / 0.05),
            at,
        )
    sfx("coins", jing, 0.65, 0.6)

    # crowd roar (arena)
    d = 3.5
    n = int(d * SR)
    t = np.arange(n) / SR
    roar = sum(
        bandpass(noise(n), lo, hi) * (0.6 + 0.4 * np.sin(2 * np.pi * r * t + p))
        for lo, hi, r, p in [(300, 900, 0.7, 0), (500, 1500, 1.3, 1), (800, 2600, 0.9, 2)]
    )
    sfx("crowd_roar", roar * np.sin(np.pi * t / d) ** 0.4, 0.7, 0.8)

    # fire crackle bed
    d = 4.0
    n = int(d * SR)
    t = np.arange(n) / SR
    fire = lowpass(noise(n), 500) * 0.4
    for k in range(260):
        m = int(0.012 * SR)
        place(
            fire,
            highpass(noise(m), 1500) * np.exp(-np.arange(m) / SR / 0.003) * RNG.uniform(0.2, 1.2),
            RNG.random() * (d - 0.02),
        )
    sfx("fire", fire, 0.6, 0.6)

    # war horn
    d = 2.6
    n = int(d * SR)
    t = np.arange(n) / SR
    f = 110 * (1 + 0.03 * np.minimum(1, t / 0.4))
    horn = 2 * ((np.cumsum(f) / SR) % 1) - 1
    sfx(
        "war_horn",
        lowpass(horn, 900) * adsr(n, 0.25, 0.3, 0.8, 0.8) * (1 + 0.04 * np.sin(2 * np.pi * 5 * t)),
        0.75,
        0.6,
    )

    # jungle birds / insects bed
    d = 5.0
    n = int(d * SR)
    jb = bandpass(noise(n), 4000, 9000) * 0.08 * (1 + 0.5 * np.sin(2 * np.pi * 9 * t_axis(d)))
    for k in range(14):
        at = RNG.random() * (d - 0.5)
        m = int(0.35 * SR)
        tt = np.arange(m) / SR
        f0 = RNG.uniform(1800, 3800)
        place(
            jb,
            np.sin(2 * np.pi * (f0 + 900 * np.sin(2 * np.pi * 11 * tt)) * tt)
            * np.sin(np.pi * tt / tt[-1])
            * 0.35,
            at,
        )
    sfx("jungle", jb, 0.55, 0.8)

    # deep sacred drum hit and a magic sparkle
    n = int(1.2 * SR)
    t = np.arange(n) / SR
    sfx(
        "taiko",
        sweep(110, 48, 1.2) * np.exp(-t / 0.3) + lowpass(noise(n), 700) * np.exp(-t / 0.04) * 0.5,
        0.9,
    )
    n = int(1.5 * SR)
    sp = np.zeros(n)
    for k in range(24):
        m = int(0.4 * SR)
        tt = np.arange(m) / SR
        place(
            sp,
            np.sin(2 * np.pi * RNG.uniform(2500, 7000) * tt) * np.exp(-tt / 0.08) * 0.5,
            k * 0.04 + RNG.random() * 0.02,
        )
    sfx("sparkle", sp, 0.55, 0.8)
    # bell toll (church)
    d = 3.5
    n = int(d * SR)
    t = np.arange(n) / SR
    sfx(
        "bell_toll",
        sum(
            a * np.sin(2 * np.pi * 196 * h * t) * np.exp(-t / (2.4 / h))
            for h, a in [(0.5, 0.6), (1, 1), (1.19, 0.6), (1.5, 0.4), (2, 0.5), (2.67, 0.25)]
        ),
        0.75,
        0.5,
    )
    print("sfx written")


# ============================================================================ instruments
def midi(m):
    return 440 * 2 ** ((m - 69) / 12)


def harp(f, d, vel=1.0, bright=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    x = sum(
        np.sin(2 * np.pi * f * h * t + h) * np.exp(-t * (1.6 + h * 1.4 / bright)) / h**0.9
        for h in range(1, 7)
    )
    a = int(0.003 * SR)
    x[:a] *= np.linspace(0, 1, a)
    return x * vel


def oud(f, d, vel=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    x = sum(
        np.sin(2 * np.pi * f * h * t * (1 + 0.0015 * h)) * np.exp(-t * (3 + h * 2.2)) / h**0.7
        for h in range(1, 9)
    )
    return lowpass(x, 3200) * vel


def marimba(f, d, vel=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    return (
        np.sin(2 * np.pi * f * t) * np.exp(-t * 4.5)
        + 0.4 * np.sin(2 * np.pi * f * 3.99 * t) * np.exp(-t * 14)
        + 0.15 * np.sin(2 * np.pi * f * 9.9 * t) * np.exp(-t * 30)
    ) * vel


def santur(f, d, vel=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    x = sum(
        np.sin(2 * np.pi * f * (1 + dt) * h * t) * np.exp(-t * (2.2 + h * 1.1)) / h
        for h in range(1, 6)
        for dt in (0, 0.003)
    )
    return x * vel * 0.6


def flute(f, d, vel=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    vib = 1 + 0.006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.3)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR
    x = (
        np.sin(ph)
        + 0.18 * np.sin(2 * ph)
        + 0.06 * np.sin(3 * ph)
        + 0.05 * bandpass(noise(n), f, f * 3)
    )
    return x * adsr(n, 0.06, 0.1, 0.85, min(0.25, d * 0.4)) * vel


def brass(f, d, vel=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    x = sum((2 * ((f * (1 + dt) * t + RNG.random()) % 1) - 1) for dt in (-0.002, 0.0, 0.0025))
    env = adsr(n, 0.12, 0.2, 0.8, min(0.4, d * 0.4))
    return lowpass(x, 700 + 1600 * vel) * env * vel * 0.5


def pad(fs, d, vel=1.0, fc=1100):
    n = int(d * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for f in fs:
        for det in (-0.1, 0.0, 0.11):
            ff = f * 2 ** (det / 12)
            x += (2 * ((ff * t + RNG.random()) % 1) - 1) * 0.33
    return (
        lowpass(x, fc) * adsr(n, min(1.2, d * 0.3), 0.5, 0.85, min(1.4, d * 0.35)) * vel / len(fs)
    )


def drone(f, d, vel=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    x = sum((2 * ((f * k * (1 + dt) * t) % 1) - 1) / k for k in (1, 2) for dt in (-0.003, 0.003))
    return lowpass(x, 420) * (1 + 0.15 * np.sin(2 * np.pi * 0.2 * t)) * vel * 0.5


def frame_drum(vel=1.0, low=True):
    d = 0.5
    n = int(d * SR)
    t = np.arange(n) / SR
    if low:
        return (
            sweep(150, 70, d) * np.exp(-t / 0.15) + 0.3 * lowpass(noise(n), 900) * np.exp(-t / 0.03)
        ) * vel
    return (
        bandpass(noise(n), 900, 5000) * np.exp(-t / 0.04)
        + 0.3 * np.sin(2 * np.pi * 330 * t) * np.exp(-t / 0.04)
    ) * vel


def war_tom(vel=1.0, f=62):
    d = 0.9
    n = int(d * SR)
    t = np.arange(n) / SR
    return (
        sweep(f * 1.8, f, d) * np.exp(-t / 0.28) + 0.25 * lowpass(noise(n), 500) * np.exp(-t / 0.05)
    ) * vel


def shaker(vel=1.0):
    n = int(0.08 * SR)
    return highpass(noise(n), 5000) * np.sin(np.linspace(0, np.pi, n)) * vel * 0.5


STYLES = {
    #        root  scale (semitones)                 bpm  lead        perc
    "greek": (62, [0, 2, 3, 5, 7, 9, 10], 96, "harp", "frame"),
    "maya": (57, [0, 3, 5, 7, 10], 104, "marimba", "log"),
    "egypt": (62, [0, 1, 4, 5, 7, 8, 10], 92, "oud", "darbuka"),
    "persian": (62, [0, 1, 4, 5, 7, 8, 10], 90, "santur", "darbuka"),
    "roman": (57, [0, 2, 3, 5, 7, 8, 10], 100, "brass", "war"),
    "celtic": (62, [0, 2, 4, 5, 7, 9, 10], 108, "flute", "bodhran"),
    "english": (57, [0, 2, 3, 5, 7, 8, 10], 92, "harp", "frame"),
}

PROGS = {1: [0, 5, 3, 4], 2: [0, 0, 5, 6], 3: [0, 5, 6, 4], 4: [0, 3, 5, 4]}


def lead_note(kind, f, d, vel):
    if kind == "harp":
        return harp(f, max(d, 1.2), vel)
    if kind == "marimba":
        return marimba(f, max(d, 0.8), vel)
    if kind == "oud":
        return oud(f, max(d, 0.9), vel)
    if kind == "santur":
        return santur(f, max(d, 1.0), vel)
    if kind == "brass":
        return brass(f, d, vel)
    if kind == "flute":
        return flute(f, d, vel)
    return harp(f, d, vel)


def render_section(dur, act, style):
    root, scale, bpm, lead, perc = STYLES[style]
    beat = 60 / bpm
    if act == 3:
        beat *= 0.9
    n = int(dur * SR)
    L = np.zeros(n)
    R = np.zeros(n)
    deg = lambda k: root + scale[k % len(scale)] + 12 * (k // len(scale))
    bar = beat * 4
    prog = PROGS[act]
    nbars = int(np.ceil(dur / bar)) + 1
    rng = np.random.default_rng(act * 101 + len(style))
    for b in range(nbars):
        t0 = b * bar
        ch = prog[b % len(prog)]
        triad = [deg(ch), deg(ch + 2), deg(ch + 4)]
        # bed: pad (1,4), drone (2,3)
        if act in (1, 4):
            p = pad([midi(m - 12) for m in triad], bar + 0.6, 0.55 if act == 1 else 0.6)
            place(L, p, t0)
            place(R, p, t0 + 0.007)
        else:
            dr = drone(midi(deg(0) - 24), bar + 0.4, 0.8)
            place(L, dr, t0)
            place(R, dr, t0)
            if act == 3:
                p = pad([midi(m - 12) for m in triad], bar + 0.4, 0.35, 800)
                place(L, p, t0)
                place(R, p, t0)
        # bass
        bf = midi(deg(ch) - 24)
        bass_d = bar if act != 3 else beat
        for k in range(1 if act != 3 else 4):
            bn = (
                np.sin(2 * np.pi * bf * t_axis(bass_d))
                * adsr(int(bass_d * SR), 0.01, 0.2, 0.7, 0.15)
                * (0.55 if act != 2 else 0.35)
            )
            place(L, bn, t0 + k * beat)
            place(R, bn, t0 + k * beat)
        # lead patterns
        if act == 1:
            pat = [0, 2, 4, 7, 4, 2, 4, 9]
            for k, off in enumerate(pat):
                f = midi(deg(ch + off) if off < 7 else deg(ch) + 12)
                x = lead_note(lead, f, beat * 0.5, 0.32 + 0.1 * (k % 4 == 0))
                place(L if k % 2 else R, x, t0 + k * beat / 2)
                place(R if k % 2 else L, x * 0.5, t0 + k * beat / 2 + 0.01)
        elif act == 2:
            for k in range(2):
                if rng.random() < 0.75:
                    f = midi(deg(ch + int(rng.integers(0, 5))) + 12)
                    x = lead_note(lead, f, beat * 1.5, 0.28)
                    place(L, x, t0 + k * 2 * beat + rng.random() * 0.1)
                    place(R, x * 0.7, t0 + k * 2 * beat + 0.02)
        elif act == 3:
            pat = [0, 0, 2, 0, 3, 0, 2, 4, 0, 0, 2, 0, 4, 3, 2, 1]
            for k, off in enumerate(pat):
                f = midi(deg(ch + off))
                x = lead_note(lead if lead != "flute" else "harp", f, beat * 0.25, 0.26)
                place(L if k % 2 else R, x, t0 + k * beat / 4)
        else:
            mel = [4, 2, 0, 2, 4, 4, 5, 4]
            for k in range(4):
                f = midi(deg(ch + mel[(b * 4 + k) % len(mel)]) + 12)
                x = lead_note(lead, f, beat * 0.95, 0.3)
                place(L, x, t0 + k * beat)
                place(R, x * 0.8, t0 + k * beat + 0.012)
        # percussion
        if act == 2:
            if b % 2 == 0:
                place(L, war_tom(0.5, 50), t0)
                place(R, war_tom(0.5, 50), t0)
            continue
        steps = 8 if act != 3 else 16
        for k in range(steps):
            tt = t0 + k * bar / steps
            low_hit = (k % (steps // 2) == 0) or (act == 3 and k in (3, 6, 10, 11, 14))
            if perc == "war" or act == 3:
                if low_hit:
                    h = war_tom(0.85 if k % 8 == 0 else 0.55, 58 if k % 8 == 0 else 74)
                    place(L, h, tt)
                    place(R, h, tt)
                if act == 3 and k % 2 == 1:
                    s = shaker(0.5)
                    place(L if k % 4 == 1 else R, s, tt)
            else:
                if low_hit:
                    h = frame_drum(0.7, True)
                    place(L, h, tt)
                    place(R, h, tt)
                elif k in (3, 6) or (perc in ("darbuka", "bodhran") and k in (5, 7)):
                    h = frame_drum(0.4, False)
                    place(L if k % 2 else R, h, tt)
                if perc in ("log", "darbuka", "bodhran"):
                    s = shaker(0.35)
                    place(R if k % 2 else L, s, tt + bar / steps / 2)
    return np.stack([L, R], axis=1)


def build_music() -> None:
    with open(os.path.join(CACHE, "timing.json"), encoding="utf-8") as f:
        tm = json.load(f)
    with open(os.path.join(ROOT, "scripts", "script.json"), encoding="utf-8") as f:
        style = json.load(f).get("music", {}).get("style", "greek")
    total = tm["total_sec"]
    acts = []
    for sc in tm["scenes"]:
        st = sc["startFrame"] / 60
        if not acts or acts[-1][0] != sc["act"]:
            acts.append([sc["act"], st])
    bounds = [
        (a, st, acts[i + 1][1] if i + 1 < len(acts) else total) for i, (a, st) in enumerate(acts)
    ]
    music = np.zeros((int(total * SR), 2))
    xf = 1.6
    for a, st, en in bounds:
        seg = render_section(en - st + xf, a, style)
        seg = seg / (np.sqrt(np.mean(seg**2)) + 1e-9) * 0.16
        n = len(seg)
        fin = np.clip(np.arange(n) / (xf * SR), 0, 1) if st > 0 else np.ones(n)
        fout = np.clip((n - np.arange(n)) / (xf * SR), 0, 1)
        seg = seg * (fin * fout)[:, None]
        i = max(0, int((st - xf / 2) * SR)) if st > 0 else 0
        j = min(len(music), i + n)
        music[i:j] += seg[: j - i]
    ir = reverb_ir()
    wet = np.stack(
        [convolve(music[:, 0], ir), convolve(music[:, 1], ir[::-1].copy()[::-1])], axis=1
    )
    music = music * 0.78 + wet * 0.42
    fo = int(2.0 * SR)
    music[-fo:] *= np.linspace(1, 0, fo)[:, None]
    music = music / (np.max(np.abs(music)) + 1e-9) * 0.89
    wav = os.path.join(CACHE, "music.wav")
    write(wav, music)
    subprocess.run(
        [
            FFMPEG,
            "-v",
            "error",
            "-y",
            "-i",
            wav,
            "-ar",
            "48000",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "320k",
            os.path.join(PUBLIC, "music.mp3"),
        ],
        check=True,
    )
    print(
        "music.mp3",
        round(total, 2),
        "s, style",
        style,
        "acts",
        [(a, round(s, 1), round(e, 1)) for a, s, e in bounds],
    )


if __name__ == "__main__":
    if "--sfx" in sys.argv:
        build_sfx()
    else:
        build_music()
