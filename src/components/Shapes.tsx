import React from "react";
import { useCurrentFrame } from "remotion";

/* =============================================================================
 * Small helpers shared by all the artwork files, and the cartoon eyes that turn
 * any building, hill or animal into a character.
 * ========================================================================== */
export type XY = { x?: number; y?: number; s?: number };
export type Mood = "none" | "happy" | "smug" | "shock" | "sad" | "worried" | "wink" | "angry";
export const at = ({ x = 0, y = 0, s = 1 }: XY) => `translate(${x} ${y}) scale(${s})`;
/** Same as `at`, but can face left. */
export const atFlip = ({ x = 0, y = 0, s = 1, flip }: XY & { flip?: boolean }) => `translate(${x} ${y}) scale(${flip ? -s : s} ${s})`;
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export const Eyes: React.FC<{
  y: number;
  x?: number;
  gap: number;
  r: number;
  mood: Mood;
  look: [number, number];
  blush?: boolean;
  ink?: string;
  white?: string;
  pupil?: string;
}> = ({ y, x = 0, gap, r, mood, look, blush, ink = "#2A3A1E", white = "#fff", pupil = "#2B2430" }) => {
  const f = useCurrentFrame();
  const blink = f % 150 > 143 ? 0.1 : 1;
  const big = mood === "shock" ? 1.2 : 1;
  const brow: Record<Mood, [number, number]> = {
    none: [0, 0],
    happy: [-8, -4],
    smug: [12, 0],
    shock: [-14, -14],
    sad: [-20, 0],
    worried: [-16, -4],
    wink: [4, -4],
    angry: [22, 6],
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${k * gap} 0) scale(${r / 50})`}>
          {mood === "wink" && k === 1 ? (
            <path d="M -40 6 Q 0 -28 40 6" stroke={ink} strokeWidth={15} fill="none" strokeLinecap="round" />
          ) : (
            <g transform={`scale(${big} ${big * blink})`}>
              <ellipse rx={49} ry={mood === "smug" || mood === "angry" ? 40 : 51} fill={white} />
              <circle cx={look[0] * 19} cy={look[1] * 19} r={mood === "shock" ? 16 : 25} fill={pupil} />
              <circle cx={look[0] * 19 + 9} cy={look[1] * 19 - 9} r={8} fill="#fff" />
            </g>
          )}
          <path
            d="M -42 0 H 42"
            stroke={ink}
            strokeWidth={16}
            strokeLinecap="round"
            transform={`translate(0 ${-74 + brow[mood][1]}) rotate(${-k * brow[mood][0]})`}
          />
          {blush ? <ellipse cx={k * 40} cy={62} rx={32} ry={16} fill="#F0705A" opacity={0.6} /> : null}
        </g>
      ))}
    </g>
  );
};
