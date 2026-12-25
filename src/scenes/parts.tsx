import React, { createContext, useContext } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Rays } from "../components/Effects";
import { Sfx } from "../components/EditorialWipe";
import * as MoreSets from "../components/MoreSets";
import * as Sets from "../components/Sets";
import { Fx, Grade, Rig, WideStage } from "../kit";
import { SetName } from "../storyboard/pictures";
import type { Scene } from "../storyboard/schema";
import {
  CAMERA,
  CAPTION_STRIP,
  COMIC_SNAP,
  C,
  FONTS,
  Format,
  Palette,
  RADIUS,
  SAFE,
  SHADE,
  SOUNDS,
  SPACE,
  TIMING,
  TYPE,
  sp,
} from "../theme";
import { WideFx } from "../wide";

/* =============================================================================
 * The building blocks that every storyboard scene shares.
 * ========================================================================== */

/* ------------------------------------------------------------------ settings */
/** What every scene needs to know: the palette, and whether sounds and captions are on. */
export const BoardContext = createContext<{ palette: Palette; sounds: boolean; captions: boolean } | null>(null);
export const useBoard = () => {
  const board = useContext(BoardContext);
  if (!board) throw new Error("Scenes must be inside <Storyboard>");
  return board;
};

/** The frame's shape, its safe box, and shortcuts for both. */
export const useFormat = () => {
  const { width, height } = useVideoConfig();
  const format: Format = width >= height ? "wide" : "vertical";
  const { captions } = useBoard();
  // Captions get a strip at the bottom of the safe box, so scenes end a little higher.
  const safe = captions ? { ...SAFE[format], bottom: SAFE[format].bottom - CAPTION_STRIP[format].height } : SAFE[format];
  return {
    format,
    wide: format === "wide",
    width,
    height,
    safe,
    /** Centre and width of the safe box. */
    cx: (safe.left + safe.right) / 2,
    cw: safe.right - safe.left,
    /** Text size for this format. */
    type: (kind: Exclude<keyof typeof TYPE, "min" | "extrudeFrom">) => TYPE[kind][format],
  };
};

/** Start frame for each of `n` items. They all arrive in time to be read. */
export const itemStarts = (n: number, duration: number) => {
  const room = duration * TIMING.itemsDoneBy - TIMING.firstItem;
  const gap = n > 1 ? Math.min(TIMING.itemGap, Math.max(SPACE.s, room / (n - 1))) : 0;
  return Array.from({ length: n }, (_, i) => Math.round(TIMING.firstItem + i * gap));
};

/* --------------------------------------------------------------------- sound */
export const Sound: React.FC<{ cue: keyof typeof SOUNDS; at?: number }> = ({ cue, at = 0 }) =>
  useBoard().sounds ? <Sfx at={at} {...SOUNDS[cue]} /> : null;

/* ---------------------------------------------------------------- background */
const ALL_SETS = { ...Sets, ...MoreSets };

/** Background, camera and film finish. `picture` moves with the camera; `children` stay put so text is easy to read. */
export const SceneFrame: React.FC<{ scene: Scene; duration: number; picture?: React.ReactNode; children: React.ReactNode }> = ({
  scene,
  duration,
  picture,
  children,
}) => {
  const { palette } = useBoard();
  const { wide, width, height } = useFormat();
  const { push, pan } = CAMERA[scene.motion];
  const sky = `linear-gradient(${palette.sky.join(", ")})`;
  const plain = scene.background === "rays" || scene.background === "sky";
  const Set = plain ? null : ALL_SETS[scene.background as SetName];
  const layer = (name: "far" | "mid" | "ground") => {
    if (!Set) return null;
    const art = <Set pal={palette} layer={name} />;
    return wide ? art : <WideStage>{art}</WideStage>;
  };
  // Plain backgrounds are larger than the frame, so a camera pan never shows their edge.
  const backdrop = (
    <div style={{ position: "absolute", inset: -SPACE.xl, background: sky }}>
      {scene.background === "rays" ? (
        <div style={{ position: "absolute", left: SPACE.xl, top: SPACE.xl, width, height }}>
          <Rays x={width / 2} y={height / 2} c={palette.accent2} bg="none" o={0.14} />
        </div>
      ) : null}
    </div>
  );
  return (
    <AbsoluteFill>
      <Rig
        d={duration}
        push={[...push]}
        pan={[...pan]}
        focus={[width / 2, height / 2]}
        bg={C.stage}
        far={plain ? backdrop : layer("far")}
        mid={layer("mid")}
        fore={
          <>
            {layer("ground")}
            {Set ? <div style={{ position: "absolute", inset: -SPACE.xl, background: SHADE.scrim }} /> : null}
            {picture ? <Canvas>{picture}</Canvas> : null}
          </>
        }
        fx={wide ? <WideFx kind="motes" count={18} color={palette.glow} /> : <Fx kind="motes" count={18} color={palette.glow} />}
      />
      {children}
      <Grade w={width} h={height} />
    </AbsoluteFill>
  );
};

/** An SVG that covers the whole frame. */
export const Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { width, height } = useFormat();
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {children}
    </svg>
  );
};

/** The round paper spot behind a big picture. */
export const Spot: React.FC<{ x: number; y: number; r: number; at?: number }> = ({ x, y, r, at = 0 }) => {
  const frame = useCurrentFrame();
  const { palette } = useBoard();
  const k = Math.max(0, sp(frame, at - 6, COMIC_SNAP));
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle cy={SPACE.s} r={r} fill={palette.ink} opacity={0.5} />
      <circle r={r} fill={palette.paper} />
      <circle
        r={r - SPACE.m}
        fill="none"
        stroke={palette.accent}
        strokeWidth={6}
        strokeDasharray="4 22"
        strokeLinecap="round"
        transform={`rotate(${frame * 0.12})`}
      />
    </g>
  );
};

/* ---------------------------------------------------------------------- text */
/** Letter widths as a share of the font size: narrow (i, l, t), wide (m, w), capitals and digits, and all others. */
const LETTER = {
  display: { narrow: 0.32, wide: 0.72, capital: 0.51, other: 0.51 },
  body: { narrow: 0.37, wide: 0.92, capital: 0.73, other: 0.6 },
};
const LINE = { display: 1.14, body: 1.32 };
type FontKind = keyof typeof LETTER;
/** Width of a text at font size 1. Slightly generous, so real text is never wider. */
const textWidth = (text: string, font: FontKind) =>
  [...text].reduce(
    (sum, c) =>
      sum +
      LETTER[font][/[iljtfrI1.,:;'!|() -]/.test(c) ? "narrow" : /[mwMW%@]/.test(c) ? "wide" : /[A-Z0-9]/.test(c) ? "capital" : "other"],
    0,
  );
type Word = { t: string; gold: boolean };

/** "why *every* LED" becomes words, with "every" marked gold. Punctuation stays with its word. */
const toWords = (text: string): Word[] => {
  let gold = false;
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => {
      const stars = raw.split("*").length - 1;
      const word = { t: raw.replaceAll("*", ""), gold: gold || stars > 0 };
      if (stars % 2 === 1) gold = !gold;
      return word;
    });
};

/** Puts words on lines that are at most `limit` wide. */
const breakLines = <T extends { width: number }>(words: T[], limit: number, space: number) => {
  const lines: T[][] = [[]];
  let used = 0;
  for (const w of words) {
    if (used > 0 && used + space + w.width > limit) {
      lines.push([]);
      used = 0;
    }
    lines[lines.length - 1].push(w);
    used += w.width + (used > 0 ? space : 0);
  }
  return lines;
};

/** Finds the largest size at which the text fits the box, then evens out the lines so no word is left alone. */
export const fitText = (text: string, font: FontKind, size: number, maxW: number, maxH: number) => {
  const words = toWords(text).map((w) => ({ ...w, width: textWidth(w.t, font) }));
  const space = textWidth(" ", font);
  const widest = Math.max(0, ...words.map((w) => w.width));
  let fs = size;
  let lines = breakLines(words, maxW / fs, space);
  while (fs > TYPE.min && (lines.length * fs * LINE[font] > maxH || widest > maxW / fs)) {
    fs = Math.max(TYPE.min, fs - 2);
    lines = breakLines(words, maxW / fs, space);
  }
  // Narrow the lines step by step for as long as their number stays the same.
  for (let limit = maxW / fs; limit > widest; limit -= 0.25) {
    const even = breakLines(words, limit, space);
    if (even.length > lines.length) break;
    lines = even;
  }
  return { fs, lines };
};

export interface TextProps {
  text: string;
  /** The box: its centre x, its top, and its size. */
  x: number;
  y: number;
  w: number;
  h: number;
  size: number;
  font?: FontKind;
  color?: string;
  align?: "center" | "left";
  /** Where the text sits when it is shorter than its box. */
  valign?: "top" | "middle";
}
/** Text that always stays inside its box. */
export const Text: React.FC<TextProps> = ({
  text,
  x,
  y,
  w,
  h,
  size,
  font = "display",
  color = C.white,
  align = "center",
  valign = "middle",
}) => {
  const { fs, lines } = fitText(text, font, size, w, h);
  const display = font === "display";
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y,
        width: w,
        height: h,
        display: "flex",
        flexDirection: "column",
        justifyContent: valign === "top" ? "flex-start" : "center",
        textAlign: align,
        fontFamily: display ? FONTS.display : FONTS.body,
        fontWeight: display ? 400 : 800,
        fontSize: fs,
        lineHeight: LINE[font],
        color,
        whiteSpace: "nowrap",
        textTransform: display ? "uppercase" : "none",
        textShadow: color === C.white && fs >= TYPE.extrudeFrom ? SHADE.extrude : "none",
      }}
    >
      {lines.map((line, i) => (
        <div key={i}>
          {line.map((word, j) => (
            <span key={j} style={word.gold ? { color: C.capGold } : undefined}>
              {j ? " " : ""}
              {word.t}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

/** Springs its children in from slightly small. The pivot is a point in the frame. */
export const PopIn: React.FC<{ at: number; x: number; y: number; from?: number; children: React.ReactNode }> = ({
  at,
  x,
  y,
  from = 0.6,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = sp(frame, at, COMIC_SNAP);
  return (
    <AbsoluteFill style={{ transformOrigin: `${x}px ${y}px`, transform: `scale(${from + (1 - from) * s})`, opacity: Math.min(1, s * 1.6) }}>
      {children}
    </AbsoluteFill>
  );
};

/** The heading at the top of a scene. */
export const HEADING_H = { wide: 150, vertical: 250 } as const;
export const SceneHeading: React.FC<{ text: string }> = ({ text }) => {
  const { format, safe, cx, cw, type } = useFormat();
  const h = HEADING_H[format];
  return (
    <>
      <PopIn at={TIMING.heading} x={cx} y={safe.top + h / 2}>
        <Text text={text} x={cx} y={safe.top} w={cw} h={h} size={type("heading")} />
      </PopIn>
      <Sound cue="heading" at={TIMING.heading} />
    </>
  );
};

/* --------------------------------------------------------------------- cards */
/** A paper card. Position is its top left corner. */
export const Card: React.FC<{ x: number; y: number; w: number; h: number; color?: string; children?: React.ReactNode }> = ({
  x,
  y,
  w,
  h,
  color = C.cream,
  children,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      background: color,
      borderRadius: RADIUS.card,
      boxShadow: SHADE.card,
    }}
  >
    {children}
  </div>
);

/** A coloured label. `x` and `y` are its centre. */
export const Tag: React.FC<{ text: string; x: number; y: number; w: number; h: number; color: string; ink?: string; size: number }> = ({
  text,
  x,
  y,
  w,
  h,
  color,
  ink = C.ink,
  size,
}) => (
  <>
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        background: color,
        borderRadius: RADIUS.tag,
        boxShadow: SHADE.card,
      }}
    />
    <Text text={text} x={x} y={y - h / 2} w={w - SPACE.m} h={h} size={size} color={ink} />
  </>
);
