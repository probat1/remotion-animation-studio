import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, HEAVY_IMPACT, lerp, sp } from "../theme";

/** Bold red X that slams over something: two brush strokes, second 4 frames late. */
export const RedXSlam: React.FC<{ at: number; x: number; y: number; size?: number; color?: string }> = ({
  at,
  x,
  y,
  size = 300,
  color = C.red,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = sp(frame, at, HEAVY_IMPACT);
  const sc = interpolate(s, [0, 1], [1.8, 1]);
  const a = lerp(frame, [at, at + 7], [0, 1]);
  const b = lerp(frame, [at + 4, at + 11], [0, 1]);
  const h = size / 2;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g transform={`translate(${x} ${y}) scale(${sc}) rotate(-4)`}>
        <line
          x1={-h}
          y1={-h}
          x2={-h + size * a}
          y2={-h + size * a}
          stroke="rgba(0,0,0,0.4)"
          strokeWidth={size * 0.16}
          strokeLinecap="round"
          transform="translate(6 8)"
        />
        <line
          x1={h}
          y1={-h}
          x2={h - size * b}
          y2={-h + size * b}
          stroke="rgba(0,0,0,0.4)"
          strokeWidth={size * 0.16}
          strokeLinecap="round"
          transform="translate(6 8)"
        />
        <line x1={-h} y1={-h} x2={-h + size * a} y2={-h + size * a} stroke={color} strokeWidth={size * 0.15} strokeLinecap="round" />
        <line x1={h} y1={-h} x2={h - size * b} y2={-h + size * b} stroke={color} strokeWidth={size * 0.15} strokeLinecap="round" />
      </g>
    </svg>
  );
};
