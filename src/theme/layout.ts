/* =============================================================================
 * Frame sizes, safe margins, type sizes and spacing. All sizes are in pixels.
 * ========================================================================== */
export const FPS = 60;
export const W = 1920;
export const H = 1080;

/** The two formats every scene supports. */
export const FORMATS = {
  wide: { width: 1920, height: 1080 },
  vertical: { width: 1080, height: 1920 },
} as const;
export type Format = keyof typeof FORMATS;

/** Text and cards stay inside this box. On phones, app buttons cover the rest. */
export const SAFE = {
  wide: { left: 160, right: 1760, top: 100, bottom: 980 },
  vertical: { left: 160, right: 920, top: 170, bottom: 1580 },
} as const;

/** Captions of a storyboard sit in a strip at the bottom of the safe box. */
export const CAPTION_STRIP = {
  wide: { height: 110, size: 60 },
  vertical: { height: 170, size: 76 },
} as const;

/** Largest size of each kind of text. Long text shrinks to fit, but never below `min`. */
export const TYPE = {
  title: { wide: 190, vertical: 160 },
  heading: { wide: 112, vertical: 104 },
  body: { wide: 46, vertical: 46 },
  item: { wide: 50, vertical: 48 },
  label: { wide: 42, vertical: 42 },
  min: 32,
  /** White text from this size up gets the thick dark extrusion. Smaller text stays plain. */
  extrudeFrom: 72,
} as const;

export const SPACE = { s: 16, m: 28, l: 48, xl: 80 } as const;
export const RADIUS = { card: 28, tag: 14, pill: 999 } as const;
