import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from "remotion";
import { FONTS, SMOOTH_REVEAL, lerp } from "../theme";
import { XY, at as place, range } from "./Shapes";

/* =============================================================================
 * Big moments: a combo counter, a chart that breaks out of its frame, a
 * before-and-after wipe, and a walk through a doorway into the next scene.
 * See them all in the Moments composition. Credits: CREDITS.md.
 * ========================================================================== */
const linear = (t: number) => t;

/** Arcade "xN COMBO" badge for a list that keeps growing. Each hit is [frame, count from 2 to 5, centre x, centre y].
 *  Pair each hit with <Sfx s="combo_hit" />. The pixel art is by pixelfx. */
export const Combo: React.FC<{ hits: Array<[number, 2 | 3 | 4 | 5, number, number]>; s?: number }> = ({ hits, s = 6 }) => {
  const frame = useCurrentFrame();
  const now = hits.filter(([at]) => frame >= at).length - 1;
  return (
    <AbsoluteFill>
      {hits.map(([at, n, x, y], i) => {
        const k = Math.max(0, Math.floor((frame - at) / 2)); // 45 pictures at 30 fps, five to a row
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 104 * s,
              top: y - 50 * s,
              width: 208 * s,
              height: 100 * s,
              overflow: "hidden",
              opacity: i === now && k < 45 ? 1 : 0,
            }}
          >
            <Img
              src={staticFile(`fx/combo-${n}.png`)}
              style={{
                position: "absolute",
                width: 1040 * s,
                height: 900 * s,
                maxWidth: "none",
                left: -(k % 5) * 208 * s,
                top: -Math.floor(k / 5) * 100 * s,
                imageRendering: "pixelated",
              }}
            />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** The frame on which BurstChart's line breaks through the top. Use it for the shake and the sound. */
export const burstFrame = (at: number, dur: number, times = 8) =>
  Math.round(at + (dur * Math.log(1 + (530 * (times - 1)) / 1085)) / Math.log(times));

/** Steady compound growth on a blackboard, drawn from the real formula. The line reaches `times` its start and leaves the board on the way.
 *  About 880 wide and 660 tall, centred. */
export const BurstChart: React.FC<XY & { at?: number; dur?: number; times?: number; title?: string; from?: string; to?: string }> = ({
  at = 0,
  dur = 140,
  times = 8,
  title = "WHAT IF?",
  from = "THEN",
  to = "NOW",
  ...p
}) => {
  const frame = useCurrentFrame();
  const k = lerp(frame, [at, at + dur], [0, 1], linear),
    t = frame - burstFrame(at, dur, times);
  const X = (u: number) => -320 + 640 * u,
    Y = (u: number) => 220 - ((times ** u - 1) * 1085) / (times - 1);
  const hole = X(Math.log(1 + (530 * (times - 1)) / 1085) / Math.log(times));
  const text = (x: number, y: number, size: number, s: string) => (
    <text x={x} y={y} fontFamily={FONTS.display} fontSize={size} fill="#E8F4E0" textAnchor="middle" dominantBaseline="central">
      {s}
    </text>
  );
  return (
    <g transform={place(p)}>
      <rect x={-430} y={-320} width={860} height={640} rx={14} fill="#28503E" stroke="#8A5A34" strokeWidth={22} />
      {text(-150, -220, 96, title)}
      {range(4).map((i) => (
        <path key={i} d={`M -320 ${100 - i * 110} H 340`} stroke="#E8F4E0" strokeWidth={3} opacity={0.18} />
      ))}
      <path d="M -330 230 V -160 M -330 230 H 350" stroke="#E8F4E0" strokeWidth={9} />
      {text(-290, 276, 48, from)}
      {text(310, 276, 48, to)}
      {t >= 0 ? (
        <path transform={`translate(${hole} 0)`} d="M -48 -334 L -22 -304 L -2 -336 L 20 -302 L 48 -334 Z" fill="#1A120C" opacity={0.75} />
      ) : null}
      <path
        d={`M ${range(61)
          .map((i) => `${X((i / 60) * k).toFixed(1)} ${Y((i / 60) * k).toFixed(1)}`)
          .join(" L ")}`}
        stroke="#FFE27A"
        strokeWidth={18}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {t >= 0
        ? range(9).map((i) => (
            <rect
              key={i}
              x={-14}
              y={-8}
              width={28}
              height={16}
              fill={i % 2 ? "#8A5A34" : "#A87048"}
              transform={`translate(${hole + (random(`chip-x${i}`) - 0.5) * 22 * t} ${-330 - (6 + random(`chip-y${i}`) * 9) * t + 0.42 * t * t}) rotate(${t * (9 + i * 3)})`}
            />
          ))
        : null}
    </g>
  );
};

/** Wipes from one full picture to another with a comparison slider. Keep both pictures framed the same, so only the change moves. */
export const BeforeAfter: React.FC<{ at: number; dur?: number; before: React.ReactNode; after: React.ReactNode }> = ({
  at,
  dur = 46,
  before,
  after,
}) => {
  const k = lerp(useCurrentFrame(), [at, at + dur], [0, 1], SMOOTH_REVEAL);
  return (
    <AbsoluteFill>
      {k < 1 ? before : null}
      {k > 0 ? <AbsoluteFill style={{ clipPath: `inset(0 ${100 - k * 100}% 0 0)` }}>{after}</AbsoluteFill> : null}
      {k > 0 && k < 1 ? (
        <div
          style={{
            position: "absolute",
            left: `${k * 100}%`,
            top: 0,
            bottom: 0,
            width: 14,
            marginLeft: -7,
            background: "#fff",
            boxShadow: "0 0 30px rgba(0,0,0,0.5)",
          }}
        >
          <svg width={90} height={90} viewBox="-45 -45 90 90" style={{ position: "absolute", left: -38, top: "50%", marginTop: -45 }}>
            <circle r={45} fill="#fff" />
            <path
              d="M -10 -16 L -26 0 L -10 16 M 10 -16 L 26 0 L 10 16"
              stroke="#24304E"
              strokeWidth={8}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Wrap a whole shot in this to end it by walking through a doorway. `x` and `y` are the middle of the opening,
 *  `end` is the shot's last frame, and `light` is the colour of the room beyond, which fills the frame at the cut. */
export const ThroughDoor: React.FC<{ end: number; x: number; y: number; dur?: number; light?: string; children: React.ReactNode }> = ({
  end,
  x,
  y,
  dur = 15,
  light = "#FFE9B0",
  children,
}) => {
  const k = lerp(useCurrentFrame(), [end - dur, end], [0, 1], (t) => t * t * t);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transformOrigin: `${x}px ${y}px`, transform: `scale(${1 + k * 3.4})` }}>{children}</AbsoluteFill>
      {k > 0 ? <AbsoluteFill style={{ background: light, opacity: k * 0.85 }} /> : null}
    </AbsoluteFill>
  );
};
