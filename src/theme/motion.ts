import { Easing, interpolate, random, spring } from "remotion";
import { FPS } from "./layout";

/* =============================================================================
 * Motion: springs, easings, timings and small animation helpers.
 * -----------------------------------------------------------------------------
 * MOTION RULES
 * 1. Never start everything on the same frame. The hero lands first, details
 *    follow 3 to 8 frames later at uneven gaps (use `stagger()`).
 * 2. Give objects weight. Heavy things use HEAVY_IMPACT and a damped `trauma`
 *    shake. Light things use COMIC_SNAP and settle fast.
 * 3. Snap in, settle smoothly. Linear motion is for continuous loops only.
 * 4. Hold a punchline for 0.3 to 0.6 s before cutting.
 * 5. Plan the camera shot by shot. When it holds still, something in the
 *    picture must keep moving.
 * 6. Eyes move first, then the head, then the body.
 * ========================================================================== */

/* ------------------------------------------------------------------ springs */
export const SMOOTH_REVEAL = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_IN = Easing.bezier(0.55, 0, 1, 0.45);
export const POP_BOUNCE = { damping: 14, stiffness: 220, mass: 0.75 };
export const COMIC_SNAP = { damping: 11, stiffness: 300, mass: 0.65 };
export const HEAVY_IMPACT = { damping: 16, stiffness: 280, mass: 1.2 };
export const SILK = { damping: 26, stiffness: 120, mass: 1 };
export const HEAD_TURN = { damping: 17, stiffness: 150, mass: 1 };
export const BODY_TURN = { damping: 15, stiffness: 90, mass: 1.1 };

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

/* ------------------------------------------------------------------ timings
 * All in frames at 60 fps, so 60 = one second. Scenes read them from here. */
export const TIMING = {
  /** The heading starts: the first thing to move. */
  heading: 4,
  /** The line under the heading. */
  sub: 16,
  /** The main picture lands. */
  visual: 12,
  /** The first list item, card or diagram box. */
  firstItem: 34,
  /** Longest wait between two items. Short scenes use less. */
  itemGap: 66,
  /** Share of the scene by which every item has arrived. The rest is reading time. */
  itemsDoneBy: 0.62,
  /** A box appears, then its arrow draws for this long. */
  draw: 20,
  /** Things fade out. */
  fadeOut: 8,
  /** The white flash on a cut. */
  flash: 4,
  /** A caption pops up to full size. */
  captionPop: 6,
  /** A fade, wipe or iris into a scene. */
  transition: 24,
  /** Music fades in and out. */
  musicFade: 45,
  /** The head follows the eyes. */
  headAfterEyes: 6,
  /** The body follows the eyes. */
  bodyAfterEyes: 12,
  /** A crouch before a change of pose. */
  crouch: 13,
  /** The longest camera move that still counts as a jump. */
  cameraJump: 24,
} as const;

/** Camera moves a storyboard can ask for. Zoom is [start, end]; pan is in pixels, [start, end]. */
export const CAMERA = {
  "push-in": { push: [1, 1.07], pan: [0, 0] },
  "pull-out": { push: [1.08, 1.01], pan: [0, 0] },
  "pan-left": { push: [1.06, 1.06], pan: [36, -36] },
  "pan-right": { push: [1.06, 1.06], pan: [-36, 36] },
  hold: { push: [1, 1.02], pan: [0, 0] },
} as const satisfies Record<string, { push: readonly [number, number]; pan: readonly [number, number] }>;

/** Small deterministic helpers */
export const rnd = (seed: string, min = 0, max = 1) => min + random(seed) * (max - min);
export const loop = (frame: number, period: number) => (frame % period) / period;
export const breathe = (frame: number, hz = 0.35, amp = 1) => Math.sin((frame / FPS) * Math.PI * 2 * hz) * amp;
