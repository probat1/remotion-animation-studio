import { Easing, interpolate, random, spring } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadSpecialElite } from "@remotion/google-fonts/SpecialElite";
import { loadFont as loadVT323 } from "@remotion/google-fonts/VT323";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";

/* =============================================================================
 * Studio theme: fonts, colours, springs and motion helpers.
 * -----------------------------------------------------------------------------
 * MOTION RULES
 * 1. Never start everything on the same frame. The hero lands first, details
 *    follow 3 to 8 frames later at uneven gaps (use `stagger()`).
 * 2. Give objects weight. Heavy things use HEAVY_IMPACT and a damped `trauma`
 *    shake. Light things use COMIC_SNAP and settle fast.
 * 3. Snap in, settle smoothly. Linear motion is for continuous loops only.
 * 4. Hold a punchline for 0.3 to 0.6 s before cutting.
 * 5. Nothing is ever fully static: every shot has a slow push or drift.
 * ========================================================================== */

export const FPS = 60;
export const W = 1920;
export const H = 1080;

export const FONTS = {
  display: loadAnton().fontFamily,
  body: loadInter("normal", { weights: ["400", "600", "800", "900"], subsets: ["latin"] }).fontFamily,
  serif: loadPlayfair("normal", { weights: ["700", "900"], subsets: ["latin"] }).fontFamily,
  type: loadSpecialElite().fontFamily,
  crt: loadVT323().fontFamily,
  hand: loadCaveat("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily,
};

/* ------------------------------------------------------------------ springs */
export const SMOOTH_REVEAL = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_IN = Easing.bezier(0.55, 0, 1, 0.45);
export const POP_BOUNCE = { damping: 14, stiffness: 220, mass: 0.75 };
export const COMIC_SNAP = { damping: 11, stiffness: 300, mass: 0.65 };
export const HEAVY_IMPACT = { damping: 16, stiffness: 280, mass: 1.2 };
export const SILK = { damping: 26, stiffness: 120, mass: 1 };

type SpringCfg = { damping: number; stiffness: number; mass: number };

/** Spring that always receives fps=60 and starts at `delay`. */
export const sp = (frame: number, delay = 0, config: SpringCfg = POP_BOUNCE, durationInFrames?: number) =>
  spring({ frame: frame - delay, fps: FPS, config, durationInFrames });

/** Clamped interpolate shorthand. */
export const lerp = (
  frame: number,
  input: number[],
  output: number[],
  easing: (t: number) => number = SMOOTH_REVEAL,
) => interpolate(frame, input, output, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

/** Asymmetric stagger: delays like 0, 5, 9, 16, 20... seeded so it never feels mechanical. */
export const stagger = (i: number, seed: string, base = 5) => {
  let t = 0;
  for (let k = 0; k < i; k++) t += base - 2 + Math.round(random(`${seed}-${k}`) * 4);
  return t;
};

/** Damped trauma shake: intensity * sin(frame*1.8) * exp(-t*6). */
export const trauma = (frame: number, hitFrame: number, intensity = 14) => {
  const t = (frame - hitFrame) / FPS;
  if (t < 0 || t > 1.2) return { x: 0, y: 0, r: 0 };
  const d = Math.exp(-t * 6);
  return {
    x: intensity * Math.sin(frame * 1.8) * d,
    y: intensity * 0.7 * Math.cos(frame * 2.3) * d,
    r: intensity * 0.04 * Math.sin(frame * 1.3) * d,
  };
};

/** 0→1.05→1 overshoot used by every speech bubble & badge (0.18–0.25 s). */
export const overshoot = (frame: number, delay = 0, dur = 13) =>
  interpolate(frame - delay, [0, dur * 0.62, dur], [0, 1.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

/* ------------------------------------------------------------- color arc */
export interface Palette {
  name: string;
  sky: [string, string, string];
  ground: string;
  mid: string;
  far: string;
  accent: string;
  accent2: string;
  glow: string;
  paper: string;
  ink: string;
  shadow: string;
}

/** One palette per act, so the story has a visible colour arc:
 *  1 warm gold, 2 tense indigo, 3 crimson, 4 cold dawn. */
export const ACT_PALETTES: Record<1 | 2 | 3 | 4, Palette> = {
  1: {
    name: "sodium-gold",
    sky: ["#1b1430", "#4a2c3c", "#c9733f"],
    ground: "#2a1d24",
    mid: "#5b3a3f",
    far: "#3a2838",
    accent: "#F4B942",
    accent2: "#FF8A3D",
    glow: "#FFD27A",
    paper: "#F3E6C8",
    ink: "#2B1D14",
    shadow: "rgba(20,8,10,0.45)",
  },
  2: {
    name: "indigo-night",
    sky: ["#0c1024", "#1d2445", "#3d4a78"],
    ground: "#141827",
    mid: "#283152",
    far: "#1a2040",
    accent: "#FF3B30",
    accent2: "#7FB2FF",
    glow: "#C9D8FF",
    paper: "#E9E2D0",
    ink: "#141420",
    shadow: "rgba(4,6,20,0.5)",
  },
  3: {
    name: "crimson-night",
    sky: ["#0a0508", "#2a0a14", "#6b1424"],
    ground: "#160a0e",
    mid: "#3a1320",
    far: "#240c16",
    accent: "#FF3B30",
    accent2: "#FF7A45",
    glow: "#FFB199",
    paper: "#EADBCB",
    ink: "#1a0a0c",
    shadow: "rgba(10,0,4,0.55)",
  },
  4: {
    name: "dawn-cerulean",
    sky: ["#0f2a44", "#3f7fb0", "#f2c48d"],
    ground: "#1b2c3a",
    mid: "#2f5674",
    far: "#5a87a8",
    accent: "#4FC3F7",
    accent2: "#F4B942",
    glow: "#E8F6FF",
    paper: "#F4EEE2",
    ink: "#0f1c28",
    shadow: "rgba(5,15,30,0.45)",
  },
};

export const C = {
  red: "#FF3B30",
  gold: "#F4B942",
  capGold: "#FFD166",
  capRed: "#FF4D4D",
  white: "#FFFFFF",
  black: "#0B0B0F",
  skin: "#F1C6A3",
  skinShade: "#D9A07E",
  skin2: "#E8B48F",
  skin2Shade: "#C98E6A",
  tan: "#C9A36B",
  carTan: "#C8A46A",
  carOrange: "#E07A2E",
  police: "#1E2A44",
  paper: "#F3E6C8",
  cork: "#B8875A",
  sepia: "#7A5A3A",
};

/** Small deterministic helpers */
export const rnd = (seed: string, min = 0, max = 1) => min + random(seed) * (max - min);
export const loop = (frame: number, period: number) => (frame % period) / period;
export const breathe = (frame: number, hz = 0.35, amp = 1) => Math.sin((frame / FPS) * Math.PI * 2 * hz) * amp;
