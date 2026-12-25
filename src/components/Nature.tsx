import React from "react";
import { interpolateColors, random, useCurrentFrame } from "remotion";
import { lerp } from "../theme";
import { Eyes, Mood, XY, at, range } from "./Shapes";

/* =============================================================================
 * Plants, water, fire, fields and caves.
 * ========================================================================== */

export const Flame: React.FC<XY & { seed?: string }> = ({ seed = "f", x = 0, y = 0, s = 1 }) => {
  const f = useCurrentFrame() + random(seed) * 100;
  const w = (k: number, a: number) => Math.sin(f * 0.27 + k) * a;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + Math.sin(f * 0.41) * 0.07)})`}>
      <path
        d={`M -80 0 Q -110 -80 ${-58 + w(0, 10)} -140 Q -40 -110 -36 -90 Q ${-40 + w(1, 12)} -190 ${10 + w(2, 16)} -250 Q 20 -180 48 -130 Q 62 -150 ${62 + w(3, 8)} -170 Q 116 -80 80 0 Q 0 26 -80 0 Z`}
        fill="#F0562E"
      />
      <path d={`M -54 0 Q -72 -60 ${-30 + w(1, 8)} -108 Q -10 -90 ${6 + w(2, 10)} -170 Q 60 -80 54 0 Q 0 18 -54 0 Z`} fill="#FF9F2E" />
      <path d={`M -28 0 Q -38 -46 ${2 + w(3, 6)} -96 Q 40 -40 28 0 Q 0 10 -28 0 Z`} fill="#FFE27A" />
    </g>
  );
};

export const Bonfire: React.FC<XY> = (p) => (
  <g transform={at(p)}>
    <ellipse rx={210} ry={24} fill="#000" opacity={0.25} />
    <circle cy={-160} r={330} fill="#FF9F2E" opacity={0.16} />
    <Flame x={-60} y={-20} s={1.25} seed="b1" />
    <Flame x={64} y={-20} s={1.15} seed="b2" />
    <Flame y={-20} s={1.75} seed="b3" />
    <path d="M -190 6 L 150 -56 L 158 -20 L -182 34 Z" fill="#7A4B28" />
    <path d="M 190 6 L -150 -56 L -158 -20 L 182 34 Z" fill="#94603A" />
    <circle cx={188} cy={20} r={18} fill="#D9A066" />
    <circle cx={-186} cy={20} r={18} fill="#D9A066" />
  </g>
);

export const Palm: React.FC<XY & { seed?: string }> = ({ seed = "p", ...p }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f * 0.035 + random(seed) * 6) * 4;
  return (
    <g transform={at(p)}>
      <path d="M -16 0 Q -4 -160 22 -330 L 46 -326 Q 30 -160 20 0 Z" fill="#9A6D42" />
      {[40, 90, 140, 190, 240, 290].map((y) => (
        <path key={y} d={`M ${-14 + y * 0.09} ${-y} L ${20 + y * 0.085} ${-y - 8}`} stroke="#6B4730" strokeWidth={7} />
      ))}
      <g transform={`translate(34 -330) rotate(${sw})`}>
        {[-165, -130, -95, -55, -18, 15].map((a, i) => (
          <path key={a} d="M 0 0 Q 90 -46 190 34 Q 90 8 0 0 Z" fill={i % 2 ? "#4F9A54" : "#3B7F48"} transform={`rotate(${a})`} />
        ))}
        <circle cx={-8} cy={14} r={13} fill="#B8632E" />
        <circle cx={14} cy={18} r={13} fill="#94491F" />
      </g>
    </g>
  );
};

export const River: React.FC<{ y: number; h?: number; c1?: string; c2?: string }> = ({ y, h = 1200, c1 = "#3E9BB8", c2 = "#2B7C9A" }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={y} width={1900} height={h} fill={c1} />
      <rect x={-400} y={y + h * 0.3} width={1900} height={h * 0.7} fill={c2} opacity={0.6} />
      {range(22).map((i) => {
        const d = random(`ny${i}`);
        const x = ((random(`nx${i}`) * 1700 + f * (0.8 + d * 1.6)) % 1700) - 300;
        return (
          <path
            key={i}
            d={`M ${x} ${y + 24 + d * (h - 60)} q 30 -12 60 0 t 60 0`}
            stroke="#BFEAF2"
            strokeWidth={5 + d * 4}
            fill="none"
            strokeLinecap="round"
            opacity={0.5}
          />
        );
      })}
    </g>
  );
};

export const FloodWave: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 620 }) => {
  const f = useCurrentFrame();
  const w = (k: number, a = 14) => Math.sin(f * 0.16 + k) * a;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M ${w(0)} 40 Q ${-60 + w(1)} ${-h * 0.35} ${60 + w(2)} ${-h * 0.72} Q ${20 + w(3)} ${-h * 1.04} ${200 + w(1)} ${-h} Q 420 ${-h * 0.82 + w(2)} 700 ${-h * 0.86 + w(4)} T 1900 ${-h * 0.8} V 1400 H 0 Z`}
        fill="#2B7C9A"
      />
      <path
        d={`M ${70 + w(1)} 40 Q ${30 + w(2)} ${-h * 0.3} ${150 + w(3)} ${-h * 0.56} Q 420 ${-h * 0.66 + w(5)} 760 ${-h * 0.62 + w(2)} T 1900 ${-h * 0.58} V 1400 H 60 Z`}
        fill="#3E9BB8"
      />
      <path d={`M ${170 + w(4)} 60 Q 260 ${-h * 0.24 + w(1)} 560 ${-h * 0.3 + w(3)} T 1900 ${-h * 0.28} V 1400 H 170 Z`} fill="#63B8CF" />
      {[1, 0].map((layer) =>
        range(26).map((i) => {
          const t = i / 25;
          const r = 34 + random(`ff${layer}${i}`) * 38 + Math.sin(t * Math.PI) * 16;
          return (
            <circle
              key={`${layer}${i}`}
              cx={(layer ? 34 : 0) + Math.sin(t * 3) * 34 + t * t * 230 + w(i, 9)}
              cy={60 - Math.sin(t * 1.57) * h * 1.02 + w(i * 1.7, 9)}
              r={r}
              fill={layer ? "#BDE9F5" : "#fff"}
            />
          );
        }),
      )}
      {range(12).map((i) => {
        const t = ((f * 1.4 + i * 13) % 60) / 60;
        return (
          <circle
            key={i}
            cx={-20 - t * 200 * random(`fs${i}`)}
            cy={-h * random(`fy${i}`) - 260 * t + 420 * t * t}
            r={14 * (1 - t) + 4}
            fill="#D6F4FF"
          />
        );
      })}
    </g>
  );
};

const GREENS = ["#2F7A44", "#3F9250", "#58AC5C", "#7CC46A"];

const NIGHT = ["#16324A", "#1E425A", "#285468", "#34667A"];

export const Bush: React.FC<XY & { seed: string; night?: boolean; f?: number }> = ({ seed, night, f = 0, ...p }) => {
  const c = night ? NIGHT : GREENS;
  const w = Math.sin(f * 0.03 + random(seed) * 6) * 2;
  return (
    <g transform={at(p)}>
      <path d={`M -10 0 Q -26 34 -14 74 Q -4 36 2 0 Z M 14 0 Q 32 28 24 56 Q 10 28 8 0 Z`} fill={c[0]} />
      <g transform={`rotate(${w})`}>
        <circle cx={-32} cy={-14} r={34} fill={c[0]} />
        <circle cx={34} cy={-12} r={32} fill={c[0]} />
        <circle cx={0} cy={-34} r={42} fill={c[1]} />
        <circle cx={-14} cy={-46} r={26} fill={c[2]} />
        <path d="M 0 -20 Q -56 -80 -74 -50 Q -40 -50 0 -20 Q 40 -84 72 -60 Q 34 -52 0 -20" fill={c[2]} />
      </g>
    </g>
  );
};

export const JungleTree: React.FC<XY & { night?: boolean; seed?: string; vines?: boolean }> = ({
  night,
  seed = "cb",
  vines = true,
  ...p
}) => {
  const f = useCurrentFrame();
  const c = night ? NIGHT : GREENS;
  const sway = Math.sin(f * 0.022 + random(seed) * 6) * 1.4;
  return (
    <g transform={at(p)}>
      <path
        d="M -96 6 Q -40 -30 -34 -130 L -24 -520 H 26 L 36 -130 Q 44 -30 104 6 Q 40 -10 0 6 Q -40 -10 -96 6 Z"
        fill={night ? "#2A2A44" : "#8E7458"}
      />
      <path d="M 6 6 Q 14 -200 10 -520 H 26 L 36 -130 Q 44 -30 104 6 Q 50 -10 6 6 Z" fill={night ? "#1E1E36" : "#6B5540"} />
      <g transform={`rotate(${sway} 0 -500)`}>
        <path
          d="M -20 -470 Q -110 -520 -190 -540 M 20 -480 Q 110 -540 190 -556"
          stroke={night ? "#2A2A44" : "#7A6148"}
          strokeWidth={22}
          fill="none"
          strokeLinecap="round"
        />
        {[
          [-200, -570, 92],
          [190, -590, 96],
          [-80, -620, 116],
          [70, -640, 122],
          [0, -560, 100],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r * 1.2} ry={r * 0.74} fill={c[i % 2]} />
        ))}
        {[
          [-216, -596, 60],
          [176, -622, 64],
          [-90, -660, 78],
          [60, -684, 84],
          [0, -600, 60],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r * 1.2} ry={r * 0.6} fill={c[2]} />
        ))}
        {[
          [-100, -684, 34],
          [50, -712, 40],
          [180, -640, 28],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r * 1.4} ry={r * 0.6} fill={c[3]} />
        ))}
        {vines
          ? [-150, -60, 120].map((x, i) => (
              <path
                key={x}
                d={`M ${x} -540 q ${Math.sin(f * 0.04 + i) * 14} ${100 + i * 20} ${Math.sin(f * 0.04 + i) * 20} ${200 + i * 34}`}
                stroke={c[1]}
                strokeWidth={8}
                fill="none"
                strokeLinecap="round"
              />
            ))
          : null}
      </g>
    </g>
  );
};

export const Canopy: React.FC<{ y: number; shade?: 0 | 1 | 2; seed?: string; night?: boolean; size?: number }> = ({
  y,
  shade = 1,
  seed = "cn",
  night,
  size = 1,
}) => {
  const f = useCurrentFrame();
  const c = night ? NIGHT : GREENS;
  const n = Math.round(17 / size);
  return (
    <g>
      <rect x={-400} y={y + 20} width={1900} height={2400} fill={c[shade]} />
      {range(n).map((i) => {
        const x = -260 + (i * 1620) / n + random(`${seed}x${i}`) * 40;
        const r = (74 + random(`${seed}r${i}`) * 52) * size;
        const b = Math.sin(f * 0.025 + i) * 4;
        return (
          <g key={i}>
            <circle cx={x} cy={y + b} r={r} fill={c[shade]} />
            <ellipse cx={x - r * 0.2} cy={y - r * 0.4 + b} rx={r * 0.62} ry={r * 0.4} fill={c[shade + 1]} opacity={0.75} />
          </g>
        );
      })}
    </g>
  );
};

export const Leaves: React.FC<{ k: number; night?: boolean; n?: number }> = ({ k, night, n = 26 }) => {
  const f = useCurrentFrame();
  const c = night ? NIGHT : GREENS;
  return (
    <g>
      {range(n).map((i) => {
        const side = i % 2 ? 1 : -1;
        const y = 140 + ((i >> 1) * 1800) / (n / 2);
        const reach = -260 + k * (520 + random(`lr${i}`) * 260);
        const x = 540 + side * (640 - reach);
        const s = 1.3 + random(`ls${i}`) * 0.7;
        return (
          <g
            key={i}
            transform={`translate(${x} ${y}) scale(${-side * s} ${s}) rotate(${-14 + random(`la${i}`) * 34 + Math.sin(f * 0.04 + i) * 3})`}
          >
            <path d="M -180 0 Q -40 -130 190 -10 Q -20 110 -180 0 Z" fill={c[i % 3]} />
            <path d="M -180 0 Q 10 -14 190 -10 Q -20 110 -180 0 Z" fill="#000" opacity={0.12} />
            <path d="M -180 0 Q 10 -14 176 -10" stroke={c[(i % 3) + 1]} strokeWidth={8} fill="none" />
          </g>
        );
      })}
    </g>
  );
};

export const Plaza: React.FC<{ y: number; c?: string; c2?: string }> = ({ y, c = "#E8DCC0", c2 = "#CDBE9C" }) => (
  <g>
    <rect x={-400} y={y} width={1900} height={2400} fill={c} />
    <rect x={-400} y={y} width={1900} height={20} fill="#fff" opacity={0.45} />
    {range(6).map((i) => (
      <path key={i} d={`M -400 ${y + 40 + i * i * 22 + i * 40} H 1500`} stroke={c2} strokeWidth={5 + i} opacity={0.7} />
    ))}
    {range(13).map((i) => (
      <path key={i} d={`M ${540 + (i - 6) * 96} ${y} L ${540 + (i - 6) * 300} 2400`} stroke={c2} strokeWidth={6} opacity={0.6} />
    ))}
  </g>
);

export const WaterTank: React.FC<XY & { level?: number; toxic?: number }> = ({ level = 0.8, toxic = 0, ...p }) => {
  const f = useCurrentFrame();
  const y = 330 - level * 290;
  const c = interpolateColors(toxic, [0, 1], ["#3FB0C8", "#6E9A2E"]);
  const c2 = interpolateColors(toxic, [0, 1], ["#6FD0E0", "#A8C83E"]);
  const half = 440 - (y / 330) * 90;
  return (
    <g transform={at(p)}>
      <path d="M -470 -10 H 470 L 366 340 Q 0 380 -366 340 Z" fill="#8E8672" />
      <path d="M -440 6 H 440 L 350 326 Q 0 360 -350 326 Z" fill="#6E6756" />
      <path d={`M ${-half} ${y} H ${half} L 350 326 Q 0 360 -350 326 Z`} fill={c} />
      <path
        d={`M ${-half} ${y} ${range(9)
          .map((i) => `q ${half / 9} ${(i % 2 ? 1 : -1) * (12 + Math.sin(f * 0.08) * 4)} ${(2 * half) / 9} 0`)
          .join(" ")} v 24 H ${-half} Z`}
        fill={c2}
      />
      {toxic > 0.3
        ? range(14).map((i) => {
            const t = ((f * 0.7 + i * 23) % 100) / 100;
            const x = (random(`bx${i}`) - 0.5) * half * 1.5;
            return (
              <g key={i}>
                <circle cx={x} cy={320 - t * (320 - y)} r={8 + random(`br${i}`) * 14} fill="#D9EE6A" opacity={0.75 * toxic} />
                <ellipse
                  cx={(random(`gx${i}`) - 0.5) * half * 1.6}
                  cy={y + 14 + random(`gy${i}`) * 40}
                  rx={50 + random(`gr${i}`) * 40}
                  ry={14}
                  fill="#4F7A1E"
                  opacity={toxic * 0.8}
                />
              </g>
            );
          })
        : null}
      <path d="M -490 -26 H 490 V 6 H -490 Z" fill="#D9D2BE" />
    </g>
  );
};

/** Falling streaks over the whole frame. */
export const Rain: React.FC<{ n?: number; c?: string; from?: number; to?: number; o?: number }> = ({
  n = 70,
  c = "#D6F0FF",
  from = -100,
  to = 1500,
  o = 0.7,
}) => {
  const f = useCurrentFrame();
  return (
    <g stroke={c} strokeLinecap="round" opacity={o}>
      {range(n).map((i) => {
        const sp = 26 + random(`rs${i}`) * 16;
        const y = from + ((random(`ry${i}`) * 1700 + f * sp) % (to - from));
        const x = random(`rx${i}`) * 1300 - 60;
        return <path key={i} d={`M ${x} ${y} l -9 ${46 + random(`rl${i}`) * 30}`} strokeWidth={5} />;
      })}
    </g>
  );
};

export const WaterDrop: React.FC<XY & { c?: string; mood?: Mood; face?: boolean }> = ({
  c = "#4FB6E0",
  mood = "happy",
  face = true,
  ...p
}) => (
  <g transform={at(p)}>
    <path d="M 0 -190 Q 130 -30 130 50 A 130 130 0 0 1 -130 50 Q -130 -30 0 -190 Z" fill={c} />
    <path d="M -78 60 A 80 80 0 0 0 -20 126" stroke="#fff" strokeOpacity={0.6} strokeWidth={18} fill="none" strokeLinecap="round" />
    {face ? (
      <>
        <Eyes y={20} gap={46} r={32} mood={mood} look={[0, 0]} />
        <path
          d={mood === "happy" ? "M -26 78 Q 0 104 26 78" : "M -26 96 Q 0 72 26 96"}
          stroke="#2B2430"
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
        />
      </>
    ) : null}
  </g>
);

export const Crystal: React.FC<XY & { c?: string; r?: number }> = ({ c = "#A8E6F0", r = 0, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`}>
    <path d="M 0 -120 L 60 -60 L 44 60 L 0 100 L -44 60 L -60 -60 Z" fill={c} />
    <path d="M 0 -120 L 60 -60 L 44 60 L 0 100 Z" fill="#000" opacity={0.14} />
    <path d="M 0 -120 L -60 -60 L 0 -40 Z" fill="#fff" opacity={0.65} />
    <path d="M 0 -120 L 60 -60 L 0 -40 Z" fill="#fff" opacity={0.3} />
  </g>
);

type Time = "day" | "night" | "hell";

const GR: Record<Time, [string, string, string, string]> = {
  day: ["#7CB84E", "#5E9A3C", "#4A8032", "#A4D46C"],
  night: ["#2F5A4E", "#244A44", "#1B3A38", "#437A62"],
  hell: ["#5A3A3A", "#48292E", "#371C24", "#7E4A40"],
};

const Tuft: React.FC<XY & { c: string }> = ({ c, ...p }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f * 0.06 + (p.x ?? 0) * 0.02) * 5;
  return (
    <path
      transform={at(p)}
      d={`M -16 0 Q -20 -18 ${-26 + w} -34 Q -8 -20 -6 0 Q -4 -30 ${2 + w} -50 Q 8 -24 6 0 Q 12 -18 ${26 + w} -32 Q 20 -14 16 0 Z`}
      fill={c}
    />
  );
};

export const FarFields: React.FC<{ y: number; t?: Time }> = ({ y, t = "day" }) => {
  const [, b, c] = GR[t];
  return (
    <g>
      <path
        d={`M -300 ${y - 110} Q 60 ${y - 240} 420 ${y - 130} T 1400 ${y - 170} V ${y + 600} H -300 Z`}
        fill={t === "day" ? "#9CCB74" : b}
      />
      <path
        d={`M -300 ${y - 30} Q 300 ${y - 130} 760 ${y - 50} T 1500 ${y - 80} V ${y + 600} H -300 Z`}
        fill={t === "day" ? "#8BC05E" : c}
      />
      {range(9).map((i) => (
        <ellipse
          key={i}
          cx={40 + i * 130}
          cy={y - 60 - Math.sin(i * 1.7) * 26}
          rx={34}
          ry={24}
          fill={t === "day" ? "#5E9A3C" : c}
          opacity={0.8}
        />
      ))}
    </g>
  );
};

export const GrassField: React.FC<{ y: number; t?: Time; seed?: string; n?: number }> = ({ y, t = "day", seed = "md", n = 34 }) => {
  const [a, b, c, l] = GR[t];
  return (
    <g>
      <path d={`M -400 ${y + 20} Q 540 ${y - 40} 1500 ${y + 20} V 2700 H -400 Z`} fill={a} />
      <path d={`M -400 ${y + 330} Q 400 ${y + 240} 1500 ${y + 380} V 2700 H -400 Z`} fill={b} opacity={0.55} />
      {range(n).map((i) => {
        const k = i / n;
        const ty = y + 40 + k * k * 640;
        return <Tuft key={i} x={random(`${seed}${i}`) * 1180 - 50} y={ty} s={0.5 + k * 0.9} c={i % 3 ? c : l} />;
      })}
      {t === "day"
        ? range(16).map((i) => (
            <g key={i} transform={`translate(${random(`${seed}fx${i}`) * 1080} ${y + 60 + random(`${seed}fy${i}`) * 560})`}>
              {range(5).map((j) => (
                <circle key={j} cx={Math.cos(j * 1.257) * 8} cy={Math.sin(j * 1.257) * 8} r={6} fill="#fff" />
              ))}
              <circle r={5} fill="#FFD166" />
            </g>
          ))
        : null}
    </g>
  );
};

/** A hill with a face and opinions. */
export const GreenMound: React.FC<
  XY & {
    mood?: Mood;
    look?: [number, number];
    blush?: boolean;
    t?: Time;
    mouth?: "none" | "flat" | "smile" | "open" | "zip" | "sad";
    grow?: number;
    glow?: string;
    children?: React.ReactNode;
  }
> = ({ mood = "none", look = [0, 0], blush, t = "day", mouth = "none", grow = 1, glow, children, ...p }) => {
  const [a, b, c, l] = GR[t];
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <g transform={`scale(1 ${grow})`}>
        <path
          d="M -520 14 Q -400 -10 -330 -140 Q -250 -372 -110 -396 Q 0 -414 120 -394 Q 260 -366 336 -140 Q 400 -10 520 14 Q 0 70 -520 14 Z"
          fill={a}
        />
        <path d="M 60 -400 Q 90 -400 120 -394 Q 260 -366 336 -140 Q 400 -10 520 14 Q 340 44 160 50 Q 300 -140 60 -400 Z" fill={b} />
        <path d="M -250 -300 Q -200 -380 -90 -392 Q 20 -406 110 -390 Q 0 -372 -90 -352 Q -190 -330 -250 -300 Z" fill={l} opacity={0.8} />
        {range(16).map((i) => (
          <Tuft key={i} x={-380 + random(`mt${i}`) * 780} y={-20 - random(`mu${i}`) * 90} s={0.7} c={c} />
        ))}
        {[-150, -40, 90, 170].map((x, i) => (
          <Tuft key={x} x={x} y={-382 + Math.abs(i - 1.4) * 10} s={0.8} c={l} />
        ))}
      </g>
      {glow ? (
        <path
          d="M -520 14 Q -400 -10 -330 -140 Q -250 -372 -110 -396 Q 0 -414 120 -394 Q 260 -366 336 -140 Q 400 -10 520 14"
          stroke={glow}
          strokeWidth={12}
          fill="none"
          opacity={0.6 + Math.sin(f * 0.2) * 0.3}
        />
      ) : null}
      {mood === "none" ? null : (
        <g>
          <Eyes
            y={-212}
            gap={78}
            r={54}
            mood={mood}
            look={look}
            blush={blush}
            ink={t === "day" ? "#2F4A1E" : "#12201C"}
            white={t === "hell" ? "#FFD166" : "#fff"}
            pupil={t === "hell" ? "#B3141A" : "#2B2430"}
          />
          {mouth === "flat" ? <path d="M -46 -104 H 46" stroke="#2F4A1E" strokeWidth={15} strokeLinecap="round" /> : null}
          {mouth === "smile" ? (
            <path d="M -56 -116 Q 0 -60 56 -116" stroke="#2F4A1E" strokeWidth={15} strokeLinecap="round" fill="none" />
          ) : null}
          {mouth === "sad" ? (
            <path d="M -46 -90 Q 0 -130 46 -90" stroke="#2F4A1E" strokeWidth={15} strokeLinecap="round" fill="none" />
          ) : null}
          {mouth === "open" ? (
            <g>
              <path d="M -90 -124 Q 0 -146 90 -124 Q 86 -20 0 -14 Q -86 -20 -90 -124 Z" fill="#2A0A10" />
              <path d="M -84 -124 l 20 34 l 20 -38 l 22 38 l 22 -40 l 22 40 l 22 -38 l 20 38 l 18 -34 Q 0 -146 -84 -124 Z" fill="#F6F1E2" />
              <ellipse cy={-36} rx={42} ry={16} fill="#C23A2A" />
            </g>
          ) : null}
          {mouth === "zip" ? (
            <g>
              <path d="M -80 -104 H 80" stroke="#8E98A4" strokeWidth={16} strokeLinecap="round" />
              {range(9).map((i) => (
                <path key={i} d={`M ${-72 + i * 18} -114 v 20`} stroke="#4A5460" strokeWidth={7} strokeLinecap="round" />
              ))}
              <g transform="translate(84 -104) rotate(20)">
                <rect x={-9} y={-2} width={18} height={40} rx={8} fill="#C9D2DC" />
              </g>
            </g>
          ) : null}
        </g>
      )}
      {children}
    </g>
  );
};

export const CaveMouth: React.FC<XY & { t?: Time; glow?: string; eyes?: number; door?: number }> = ({
  t = "day",
  glow,
  eyes = 0,
  door = 0,
  ...p
}) => {
  const f = useCurrentFrame();
  const [a, b, c, l] = GR[t];
  const stone =
    t === "day" ? ["#A8A294", "#8E8878", "#C0BAAC"] : t === "night" ? ["#5E6478", "#4A5066", "#767C90"] : ["#7A5A54", "#5E423E", "#96706A"];
  return (
    <g transform={at(p)}>
      <path d="M -640 20 Q -520 -330 -230 -430 Q 0 -490 240 -426 Q 520 -330 640 20 Z" fill={a} />
      <path d="M 60 -466 Q 520 -400 640 20 H 380 Q 380 -260 60 -466 Z" fill={b} />
      {range(12).map((i) => (
        <Tuft key={i} x={-420 + i * 76} y={-316 - Math.sin((i / 11) * Math.PI) * 120} s={0.9} c={i % 2 ? c : l} />
      ))}
      <path d="M -190 10 L -160 -226 H 160 L 190 10 Z" fill="#140C16" />
      {glow ? (
        <>
          <path d="M -150 10 L -120 -200 H 120 L 150 10 Z" fill={glow} opacity={0.4 + Math.sin(f * 0.13) * 0.14} />
          <path d="M -96 10 L -70 -150 H 70 L 96 10 Z" fill={glow} opacity={0.6} />
        </>
      ) : null}
      {range(eyes).map((i) => {
        const x = [-70, 64, 0, -96, 100][i];
        const y = [-120, -140, -70, -46, -60][i];
        const bl = (f + i * 47) % 130 > 122 ? 0.1 : 1;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(1 ${bl})`}>
            {[-17, 17].map((e) => (
              <g key={e}>
                <ellipse cx={e} rx={13} ry={10} fill={["#C8F04E", "#FFD166", "#FF8A5A"][i % 3]} />
                <ellipse cx={e} rx={3} ry={9} fill="#140C16" />
              </g>
            ))}
          </g>
        );
      })}
      {[
        [-226, -90, 96, 120],
        [-216, -200, 84, 110],
        [150, -96, 100, 126],
        [146, -206, 80, 108],
        [-240, 10, 110, 100],
        [140, 14, 112, 104],
      ].map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y - h * 0.4} width={w} height={h} rx={24} fill={stone[i % 3]} />
          <rect x={x + 10} y={y - h * 0.4 + 8} width={w * 0.5} height={12} rx={6} fill="#fff" opacity={0.2} />
        </g>
      ))}
      <path d="M -260 -230 L -236 -304 L 240 -312 L 268 -232 L 230 -214 H -226 Z" fill={stone[2]} />
      <path d="M -260 -230 L 268 -232 L 230 -214 H -226 Z" fill="#000" opacity={0.25} />
      {door > 0 ? (
        <g transform={`translate(-170 0) scale(${1 - door * 0.86} 1)`}>
          <path d="M 0 10 L 14 -222 H 326 L 340 10 Z" fill="#6E4A30" />
          {[70, 140, 210, 280].map((x) => (
            <path key={x} d={`M ${x} 8 V -220`} stroke="#4E3220" strokeWidth={8} />
          ))}
          <circle cx={290} cy={-100} r={14} fill="#F4C64E" />
        </g>
      ) : null}
    </g>
  );
};
