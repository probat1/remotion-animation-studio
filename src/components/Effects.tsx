import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { C, EASE_IN_OUT, FONTS, HEAVY_IMPACT, lerp, sp } from "../theme";
import { Fx, Rig, V } from "../kit";
import { Mood, XY, at, range } from "./Shapes";

/* =============================================================================
 * Full-frame effects: sun rays, a rewinding year counter, crosses and labels.
 * ========================================================================== */

export const Rays: React.FC<{ x?: number; y?: number; c: string; bg: string; speed?: number; o?: number }> = ({
  x = 540,
  y = 850,
  c,
  bg,
  speed = 0.15,
  o = 0.35,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: bg }}>
      <V>
        <g transform={`translate(${x} ${y}) rotate(${frame * speed})`} fill={c} opacity={o}>
          {Array.from({ length: 14 }).map((_, i) => (
            <path key={i} d="M 0 0 L -170 -1900 L 170 -1900 Z" transform={`rotate(${(i * 360) / 14})`} />
          ))}
        </g>
      </V>
    </AbsoluteFill>
  );
};

export const Rewind: React.FC<{ d: number; from: number; to: number; end: string }> = ({ d, from, to, end }) => {
  const f = useCurrentFrame();
  const stop = d - 40;
  const year = Math.round(lerp(f, [4, stop], [from, to], EASE_IN_OUT));
  const land = sp(f, stop, HEAVY_IMPACT);
  const done = f >= stop;
  return (
    <>
      <Rig
        d={d}
        push={[1, 1.2]}
        focus={[540, 820]}
        shakes={[[stop, 22]]}
        far={<Rays c="#FFD98A" bg="radial-gradient(circle at 50% 43%, #7A4A2E 0%, #23122A 72%)" speed={-2.4} o={0.2} y={820} />}
        fore={
          <V>
            <g fill="none" stroke="#FFD166" strokeLinecap="round">
              <circle cx={540} cy={820} r={360} strokeWidth={16} opacity={0.9} />
              {Array.from({ length: 12 }).map((_, i) => (
                <path key={i} d="M 0 -328 V -296" strokeWidth={14} transform={`translate(540 820) rotate(${i * 30})`} />
              ))}
              <path d="M 0 0 V -258" strokeWidth={12} opacity={0.35} transform={`translate(540 820) rotate(${-Math.min(f, stop) * 26})`} />
            </g>
          </V>
        }
        fx={<Fx kind="motes" count={60} wind={-6} />}
      />
      <div
        style={{
          position: "absolute",
          left: 540,
          top: 820,
          transform: `translate(-50%,-50%) scale(${done ? 1.35 - 0.2 * land : 1})`,
          fontFamily: FONTS.display,
          fontSize: done ? 150 : 176,
          color: done ? C.capGold : "#fff",
          whiteSpace: "nowrap",
          textShadow: "0 10px 0 rgba(20,8,20,0.85)",
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {done ? end : year < 0 ? `${-year} BC` : year}
      </div>
    </>
  );
};

export const BigX: React.FC<XY & { k: number }> = ({ k, ...p }) => (
  <g transform={at(p)} fill="none" stroke="#E8322A" strokeWidth={48} strokeLinecap="round">
    <path d="M -170 -170 L 170 170" pathLength={1} strokeDasharray={`${lerp(k, [0, 0.5], [0, 1])} 2`} opacity={k > 0 ? 1 : 0} />
    <path d="M 170 -170 L -170 170" pathLength={1} strokeDasharray={`${lerp(k, [0.5, 1], [0, 1])} 2`} opacity={k > 0.5 ? 1 : 0} />
  </g>
);

export const Label: React.FC<{ x: number; y: number; t: string; size?: number; c?: string; bg?: string; r?: number }> = ({
  x,
  y,
  t,
  size = 50,
  c = "#fff",
  bg = "#2B2430",
  r = 0,
}) => {
  const w = t.length * size * 0.47 + 44;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-w / 2} y={-size * 0.72} width={w} height={size * 1.44} rx={14} fill={bg} />
      <text textAnchor="middle" y={size * 0.36} fontFamily={FONTS.display} fontSize={size} fill={c}>
        {t}
      </text>
    </g>
  );
};

export const Measure: React.FC<{ x1: number; y1: number; x2: number; y2: number; k: number; c?: string }> = ({
  x1,
  y1,
  x2,
  y2,
  k,
  c = "#E8322A",
}) => {
  if (k <= 0) return null;
  const x = x1 + (x2 - x1) * k;
  const y = y1 + (y2 - y1) * k;
  const caps = x1 === x2 ? `M ${x1 - 38} ${y1} h 76 M ${x - 38} ${y} h 76` : `M ${x1} ${y1 - 38} v 76 M ${x} ${y - 38} v 76`;
  return <path d={`M ${x1} ${y1} L ${x} ${y} ${caps}`} stroke={c} strokeWidth={18} strokeLinecap="round" fill="none" />;
};
