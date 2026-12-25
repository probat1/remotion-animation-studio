import React from "react";
import { evolvePath, getLength, getPointAtLength, getTangentAtLength } from "@remotion/paths";
import { useCurrentFrame } from "remotion";
import { C, FONTS, SMOOTH_REVEAL, lerp, overshoot } from "../theme";

/**
 * Self-drawing curved arrow with a hand-lettered label.
 * from → to in screen px; bend pushes the control point sideways.
 */
export const RedArrowLabel: React.FC<{
  at: number;
  from: [number, number];
  to: [number, number];
  label?: string;
  bend?: number;
  color?: string;
  drawFrames?: number;
  labelSide?: "start" | "end";
  size?: number;
}> = ({ at, from, to, label, bend = 0.3, color = C.red, drawFrames = 22, labelSide = "start", size = 46 }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const cx = mx - dy * bend;
  const cy = my + dx * bend;
  const d = `M ${from[0]} ${from[1]} Q ${cx} ${cy} ${to[0]} ${to[1]}`;
  const progress = lerp(frame, [at, at + drawFrames], [0, 1], SMOOTH_REVEAL);
  const ev = evolvePath(progress, d);
  const len = getLength(d);
  const tip = getPointAtLength(d, len * progress) ?? { x: to[0], y: to[1] };
  const tan = getTangentAtLength(d, Math.max(0.01, len * progress - 0.01)) ?? { x: 1, y: 0 };
  const ang = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
  const ls = overshoot(frame, at + 4, 12);
  const lp = labelSide === "start" ? from : to;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path
          d={d}
          stroke="rgba(0,0,0,0.35)"
          strokeWidth={13}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={ev.strokeDasharray}
          strokeDashoffset={ev.strokeDashoffset}
          transform="translate(4 6)"
        />
        <path
          d={d}
          stroke={color}
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={ev.strokeDasharray}
          strokeDashoffset={ev.strokeDashoffset}
        />
        {progress > 0.05 ? (
          <g transform={`translate(${tip.x} ${tip.y}) rotate(${ang})`}>
            <path d="M 8 0 L -26 -18 L -18 0 L -26 18 Z" fill={color} />
          </g>
        ) : null}
      </svg>
      {label ? (
        <div
          style={{
            position: "absolute",
            left: lp[0],
            top: lp[1],
            transform: `translate(-50%, ${labelSide === "start" ? "-120%" : "20%"}) rotate(-4deg) scale(${ls})`,
            fontFamily: FONTS.hand,
            fontSize: size,
            color,
            whiteSpace: "nowrap",
            textShadow: "0 3px 0 rgba(0,0,0,0.5)",
          }}
        >
          {label}
        </div>
      ) : null}
    </>
  );
};
