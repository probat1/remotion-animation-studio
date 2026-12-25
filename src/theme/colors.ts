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
  stage: "#000000",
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
  cream: "#FFF8E7",
  ink: "#24262E",
  good: "#3FAE62",
  bad: "#E2362E",
  captionEdge: "#0B0910",
};

/** See-through colours for shadows, scrims and film grain. */
export const SHADE = {
  /** Solid lower layers that make titles look thick. */
  extrude: "0 3px 0 rgba(20,14,28,0.9), 0 6px 0 rgba(20,14,28,0.9), 0 9px 0 rgba(20,14,28,0.85), 0 18px 34px rgba(0,0,0,0.45)",
  caption: "0 7px 0 rgba(0,0,0,0.85), 0 12px 26px rgba(0,0,0,0.55)",
  card: "0 12px 28px rgba(0,0,0,0.35)",
  stamp: "rgba(12,8,14,0.55)",
  vignetteClear: "rgba(0,0,0,0)",
  /** Darkens a set so that text stays readable on top. */
  scrim: "rgba(8,8,20,0.66)",
} as const;
/** Darkened corners. `k` is the strength, 0 to 1. */
export const vignette = (k: number) => `rgba(6,4,14,${k})`;

/** The palette names a storyboard can use. */
export const PALETTES = {
  gold: ACT_PALETTES[1],
  indigo: ACT_PALETTES[2],
  crimson: ACT_PALETTES[3],
  dawn: ACT_PALETTES[4],
} as const;
