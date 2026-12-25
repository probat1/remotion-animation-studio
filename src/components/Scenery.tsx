import React, { useId } from "react";
import { random, useCurrentFrame } from "remotion";
import { FONTS, lerp } from "../theme";
import { V } from "../kit";

/* =============================================================================
 * Historical scenery and props, drawn for the 1080x1920 frame. Flat colour, two-tone
 * shading, no outlines. Buildings use a bottom-centre origin.
 * ========================================================================== */
type XY = { x?: number; y?: number; s?: number };
const at = ({ x = 0, y = 0, s = 1 }: XY) => `translate(${x} ${y}) scale(${s})`;

/* ------------------------------------------------------------------- skies */
export const SKIES = {
  golden: ["#3B5B8C", "#E9A36B", "#FFE0A0"],
  day: ["#3E8FCF", "#8FCBEB", "#E9F3DC"],
  iron: ["#4C8FA8", "#A9D3C4", "#F6E7B8"],
  dusk: ["#2B2148", "#A2475A", "#F39A57"],
  fire: ["#1C0F1E", "#7A2020", "#F0702E"],
  storm: ["#171C31", "#343F60", "#66769A"],
  feud: ["#2A0E1F", "#7C2130", "#D9603C"],
  spring: ["#4FA3D8", "#A8DBEE", "#FFF3CF"],
  rot: ["#4C5560", "#8E9384", "#CFC39A"],
  late: ["#4A6FA0", "#F0B878", "#FFE9B8"],
  smog: ["#3B3440", "#7D6460", "#D99E6A"],
  dawn: ["#38527F", "#D98F83", "#FFDFA6"],
} as const;
export type SkyName = keyof typeof SKIES;

const Cloud: React.FC<{ x: number; y: number; s: number; c: string; o: number }> = ({ x, y, s, c, o }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c} opacity={o}>
    <ellipse cx={0} cy={0} rx={130} ry={30} />
    <circle cx={-46} cy={-22} r={42} />
    <circle cx={14} cy={-40} r={56} />
    <circle cx={72} cy={-16} r={36} />
  </g>
);

export const SkyV: React.FC<{
  sky: SkyName;
  h?: number;
  sun?: [number, number, number];
  moon?: [number, number];
  stars?: number;
  clouds?: number;
  cloudC?: string;
  cloudO?: number;
  wind?: number;
  seed?: string;
}> = ({ sky, h = 1300, sun, moon, stars = 0, clouds = 0, cloudC = "#FFFFFF", cloudO = 0.75, wind = 0.35, seed = "c" }) => {
  const frame = useCurrentFrame();
  const id = useId();
  const [a, b, c] = SKIES[sky];
  return (
    <V>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="0.6" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
        <radialGradient id={`${id}s`}>
          <stop offset="0" stopColor="#FFF1BF" stopOpacity={0.75} />
          <stop offset="1" stopColor="#FFF1BF" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-300} width={1880} height={h + 300} fill={`url(#${id}g)`} />
      <rect x={-400} y={h - 2} width={1880} height={900} fill={c} />
      {Array.from({ length: stars }).map((_, i) => (
        <circle
          key={i}
          cx={random(`${seed}x${i}`) * 1300 - 110}
          cy={random(`${seed}y${i}`) * h * 0.65}
          r={1.6 + random(`${seed}r${i}`) * 2.6}
          fill="#fff"
          opacity={0.35 + 0.5 * Math.abs(Math.sin(frame * 0.03 + i))}
        />
      ))}
      {sun ? (
        <g>
          <circle cx={sun[0]} cy={sun[1]} r={sun[2] * 3.6} fill={`url(#${id}s)`} />
          <circle cx={sun[0]} cy={sun[1]} r={sun[2]} fill="#FFF0B8" />
        </g>
      ) : null}
      {moon ? (
        <g>
          <circle cx={moon[0]} cy={moon[1]} r={260} fill={`url(#${id}s)`} opacity={0.6} />
          <circle cx={moon[0]} cy={moon[1]} r={70} fill="#F7EFD8" />
          <circle cx={moon[0] + 22} cy={moon[1] - 14} r={13} fill="#E3D8B8" />
          <circle cx={moon[0] - 24} cy={moon[1] + 20} r={9} fill="#E3D8B8" />
        </g>
      ) : null}
      {Array.from({ length: clouds }).map((_, i) => {
        const base = random(`${seed}cx${i}`) * 1700;
        const sp = wind * (0.6 + random(`${seed}cs${i}`) * 0.9);
        return (
          <Cloud
            key={i}
            x={((((base + frame * sp) % 1700) + 1700) % 1700) - 310}
            y={170 + ((i + 0.5) / clouds) * h * 0.55}
            s={0.9 + random(`${seed}ck${i}`) * 0.9}
            c={cloudC}
            o={cloudO}
          />
        );
      })}
    </V>
  );
};

/* -------------------------------------------------------------- landscape */
export const Downs: React.FC<{ y: number; c: string; seed?: string; amp?: number; clumps?: string }> = ({
  y,
  c,
  seed = "d",
  amp = 60,
  clumps,
}) => {
  const p1 = random(`${seed}1`) * 6;
  const p2 = random(`${seed}2`) * 6;
  const f = (x: number) => y + Math.sin(x / 260 + p1) * amp * 0.6 + Math.sin(x / 130 + p2) * amp * 0.25;
  const pts: string[] = [];
  for (let x = -300; x <= 1380; x += 30) pts.push(`${x},${f(x).toFixed(1)}`);
  return (
    <V>
      {clumps
        ? Array.from({ length: 9 }).map((_, i) => {
            const x = -120 + i * 160 + random(`${seed}t${i}`) * 90;
            const r = 20 + random(`${seed}r${i}`) * 20;
            return (
              <g key={i} fill={clumps}>
                <circle cx={x} cy={f(x) - r * 0.6} r={r} />
                <circle cx={x + r} cy={f(x + r) - r * 0.4} r={r * 0.75} />
                <circle cx={x - r} cy={f(x - r) - r * 0.35} r={r * 0.7} />
              </g>
            );
          })
        : null}
      <polygon points={`-300,2300 ${pts.join(" ")} 1380,2300`} fill={c} />
    </V>
  );
};

/** Foreground meadow with swaying grass tufts. */
export const Meadow: React.FC<{
  y: number;
  c: string;
  c2: string;
  tuft: string;
  bow?: number;
  tufts?: number;
  seed?: string;
  wind?: number;
  flowers?: boolean;
}> = ({ y, c, c2, tuft, bow = 60, tufts = 26, seed = "m", wind = 1, flowers }) => {
  const frame = useCurrentFrame();
  return (
    <V>
      <path d={`M -400 ${y + bow} Q 540 ${y - bow} 1480 ${y + bow} L 1480 2400 L -400 2400 Z`} fill={c} />
      <path d={`M -400 ${y + bow + 150} Q 400 ${y + 40} 1480 ${y + bow + 250} L 1480 2400 L -400 2400 Z`} fill={c2} opacity={0.7} />
      {Array.from({ length: tufts }).map((_, i) => {
        const x = -60 + (i / tufts) * 1200 + random(`${seed}x${i}`) * 50;
        const d = random(`${seed}y${i}`);
        const yy = y + 50 + d * (1920 - y - 60);
        const s = 0.7 + d * 1.1;
        const sw = Math.sin(frame * 0.05 + x * 0.01) * 7 * wind;
        return (
          <g key={i} transform={`translate(${x} ${yy}) scale(${s})`}>
            <path
              d={`M -14 0 Q -16 -20 ${-24 + sw} -36 Q -10 -22 -5 0 Z M -5 0 Q -3 -30 ${2 + sw * 1.3} -52 Q 6 -26 6 0 Z M 5 0 Q 12 -18 ${24 + sw} -32 Q 16 -14 14 0 Z`}
              fill={tuft}
            />
            {flowers && i % 3 === 0 ? <circle cx={2 + sw * 1.3} cy={-54} r={6} fill={i % 2 ? "#FFF4D6" : "#F6C64E"} /> : null}
          </g>
        );
      })}
    </V>
  );
};

/* ----------------------------------------------------------- the hill itself */
export interface HillC {
  top: string;
  lit: string;
  side: string;
  dark: string;
  chalk: string;
  chalkD: string;
}
export const GREEN: HillC = { top: "#7FAE58", lit: "#98C46B", side: "#5E8C46", dark: "#476F38", chalk: "#F4EEDC", chalkD: "#CFC5A8" };
export const DRY: HillC = { top: "#A7A162", lit: "#BDB678", side: "#867F49", dark: "#6A6439", chalk: "#E9E0C6", chalkD: "#BDB292" };
export const DUSKG: HillC = { top: "#7B6E52", lit: "#93825E", side: "#5E523F", dark: "#473D32", chalk: "#E3CFAF", chalkD: "#A98F72" };

/** Oblique view of a hillfort: outer bank and ditch, open bailey, central motte. */
export const Hill: React.FC<
  XY & {
    c?: HillC;
    ring?: number;
    ring2?: number;
    motte?: number;
    back?: React.ReactNode;
    onMotte?: React.ReactNode;
    front?: React.ReactNode;
  }
> = ({ c = GREEN, ring = 1, ring2 = 1, motte = 1, back, onMotte, front, ...p }) => {
  const h = 96 * motte;
  const dash = (k: number) => ({ pathLength: 1, strokeDasharray: `${k} 1.02`, strokeDashoffset: 0 });
  return (
    <g transform={at(p)}>
      <ellipse cx={0} cy={196} rx={560} ry={170} fill="#000" opacity={0.13} />
      <path d="M -412 -6 Q -470 80 -540 176 Q -300 318 0 318 Q 300 318 540 176 Q 470 80 412 -6 Z" fill={c.side} />
      <path d="M 120 140 Q 300 120 412 -6 Q 470 80 540 176 Q 380 280 160 308 Q 220 220 120 140 Z" fill={c.dark} opacity={0.55} />
      <ellipse cx={0} cy={0} rx={414} ry={156} fill={c.lit} />
      <ellipse cx={0} cy={6} rx={378} ry={138} fill={c.top} />
      {ring > 0.01 ? (
        <g fill="none" transform="rotate(-90) scale(1 1)">
          <path d="M 0 -372 A 136 372 0 1 1 -0.1 -372" {...dash(ring)} stroke={c.chalkD} strokeWidth={34} transform="translate(-10 0)" />
          <path d="M 0 -372 A 136 372 0 1 1 -0.1 -372" {...dash(ring)} stroke={c.chalk} strokeWidth={17} transform="translate(-18 0)" />
        </g>
      ) : null}
      {ring2 > 0.01 ? (
        <g fill="none" transform="rotate(-90)">
          <path d="M 0 -324 A 116 324 0 1 1 -0.1 -324" {...dash(ring2)} stroke={c.lit} strokeWidth={20} transform="translate(-6 0)" />
        </g>
      ) : null}
      {back}
      {motte > 0.01 ? (
        <g>
          <ellipse cx={0} cy={36} rx={184} ry={66} fill={c.chalkD} opacity={Math.min(1, motte * 2)} />
          <ellipse cx={0} cy={32} rx={168} ry={57} fill={c.dark} />
          <path
            d={`M -152 30 Q -118 ${24 - h * 0.7} -104 ${18 - h} L 104 ${18 - h} Q 118 ${24 - h * 0.7} 152 30 Q 90 82 0 84 Q -90 82 -152 30 Z`}
            fill={c.side}
          />
          <path
            d={`M 30 ${18 - h} L 104 ${18 - h} Q 118 ${24 - h * 0.7} 152 30 Q 110 70 50 80 Q 90 20 30 ${18 - h} Z`}
            fill={c.dark}
            opacity={0.55}
          />
          <ellipse cx={0} cy={18 - h} rx={104} ry={34} fill={c.lit} />
        </g>
      ) : null}
      <g transform={`translate(0 ${30 - h})`}>{onMotte}</g>
      {front}
    </g>
  );
};

/* ----------------------------------------------------------------- castle */
const crenel = (x0: number, y: number, w: number, n: number, h = 16) => {
  const u = w / (n * 2 - 1);
  return Array.from({ length: n })
    .map((_, i) => `M ${x0 + i * 2 * u} ${y + 1} v ${-h} h ${u} v ${h} Z`)
    .join(" ");
};

export const Pennant: React.FC<{ x: number; y: number; c?: string; s?: number; pole?: number }> = ({
  x,
  y,
  c = "#B3282A",
  s = 1,
  pole = 70,
}) => {
  const frame = useCurrentFrame();
  const w = (k: number) => Math.sin(frame * 0.14 + k) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-3} y={-pole} width={6} height={pole} fill="#5A3A22" />
      <path
        d={`M 3 ${-pole} Q 24 ${-pole + w(0)} 44 ${-pole + 4 + w(1)} T 84 ${-pole + 18 + w(2)} Q 60 ${-pole + 26 + w(1.5)} 44 ${-pole + 32 + w(1)} T 3 ${-pole + 38} Z`}
        fill={c}
      />
    </g>
  );
};

export const Castle: React.FC<XY & { stone?: string; shade?: string; flag?: boolean; lit?: boolean }> = ({
  stone = "#D8CDB6",
  shade = "#A99C83",
  flag = true,
  lit,
  ...p
}) => {
  const win = lit ? "#FFCB66" : "#4A4250";
  const tower = (x: number, w: number, h: number) => (
    <g>
      <path d={crenel(x - w / 2 - 6, -h, w + 12, 4, 18)} fill={stone} />
      <rect x={x - w / 2 - 6} y={-h} width={w + 12} height={16} fill={stone} />
      <rect x={x - w / 2} y={-h + 14} width={w} height={h - 14} fill={stone} />
      <rect x={x + w * 0.12} y={-h} width={w * 0.38 + 5} height={h} fill={shade} opacity={0.65} />
      <rect x={x - 5} y={-h * 0.68} width={10} height={32} rx={5} fill={win} />
    </g>
  );
  return (
    <g transform={at(p)}>
      {flag ? <Pennant x={0} y={-318} s={1.1} /> : null}
      <path d={crenel(-78, -300, 156, 5, 22)} fill={stone} />
      <rect x={-78} y={-300} width={156} height={300} fill={stone} />
      <rect x={18} y={-300} width={60} height={300} fill={shade} opacity={0.6} />
      <rect x={-78} y={-210} width={156} height={8} fill={shade} opacity={0.6} />
      {[-42, 0, 42].map((x) => (
        <path key={x} d={`M ${x - 10} -232 v -26 a 10 10 0 0 1 20 0 v 26 Z`} fill={win} />
      ))}
      {[-24, 24].map((x) => (
        <path key={x} d={`M ${x - 9} -156 v -22 a 9 9 0 0 1 18 0 v 22 Z`} fill={win} />
      ))}
      <path d={crenel(-190, -120, 380, 12, 16)} fill={stone} />
      <rect x={-190} y={-120} width={380} height={120} fill={stone} />
      <rect x={-190} y={-30} width={380} height={30} fill={shade} opacity={0.4} />
      {[
        [-150, -84],
        [-108, -56],
        [96, -80],
        [140, -50],
        [-70, -92],
        [70, -34],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={26} height={9} rx={2} fill={shade} opacity={0.5} />
      ))}
      {tower(-196, 66, 184)}
      {tower(196, 66, 184)}
      {tower(-54, 40, 150)}
      {tower(54, 40, 150)}
      <path d="M -32 0 V -66 A 32 32 0 0 1 32 -66 V 0 Z" fill="#3A2C2A" />
      <path d="M -22 0 V -84 M -8 0 V -94 M 8 0 V -94 M 22 0 V -84 M -32 -26 H 32 M -32 -52 H 32" stroke="#7A5A3A" strokeWidth={5} />
    </g>
  );
};

/* ------------------------------------------------- round-arched church */
export const RoundArchChurch: React.FC<
  XY & { dmg?: number; patch?: number; stone?: string; shade?: string; roof?: string; lit?: boolean; strip?: number }
> = ({ dmg = 0, patch = 0, stone = "#EADFC6", shade = "#BFB08F", roof = "#8C5A3C", lit, strip = 0, ...p }) => {
  const id = useId();
  const win = lit ? "#FFCF70" : "#4F4A5E";
  const arch = (x: number, y: number, w: number, h: number) => `M ${x - w / 2} ${y} v ${-h} a ${w / 2} ${w / 2} 0 0 1 ${w} 0 v ${h} Z`;
  const top = 460 * strip;
  return (
    <g transform={at(p)}>
      {strip > 0 ? (
        <clipPath id={id}>
          <path
            d={`M -400 ${-470 + top} L -260 ${-440 + top} L -120 ${-480 + top} L 40 ${-430 + top} L 180 ${-470 + top} L 400 ${-425 + top} V 20 H -400 Z`}
          />
        </clipPath>
      ) : null}
      <g clipPath={strip > 0 ? `url(#${id})` : undefined}>
        {/* apse */}
        <path d="M 268 0 V -128 Q 344 -124 344 -60 V 0 Z" fill={shade} />
        <path d="M 262 -126 Q 300 -176 344 -122 Q 350 -112 262 -112 Z" fill={roof} />
        {/* nave */}
        <rect x={-270} y={-170} width={546} height={170} fill={stone} />
        <path d="M -276 -168 L -250 -256 L 262 -256 L 282 -168 Z" fill={roof} />
        <path d="M -270 -190 L 278 -190 L 282 -168 L -276 -168 Z" fill="#000" opacity={0.16} />
        {dmg > 0 ? (
          <g opacity={Math.min(1, dmg * 3)}>
            <path d="M 88 -258 L 116 -214 L 98 -196 L 140 -172 L 190 -180 L 206 -210 L 236 -222 L 226 -258 Z" fill="#241B24" />
            <path d="M 112 -252 L 128 -178 M 150 -256 L 160 -176 M 190 -256 L 196 -186" stroke="#5E3D28" strokeWidth={8} />
          </g>
        ) : null}
        {patch > 0
          ? [0, 1, 2, 3, 4].map((i) => {
              const k = Math.max(0, Math.min(1, patch * 5 - i));
              return <rect key={i} x={86 + i * 29} y={-262} width={31} height={94 * k} fill={i % 2 ? "#D9A764" : "#C6924F"} />;
            })
          : null}
        {[-216, -160, -104, -48, 150, 206, 252].map((x) => (
          <path key={x} d={arch(x, -96, 24, 34)} fill={win} />
        ))}
        <path d="M -284 -72 L -266 -92 L 272 -92 L 284 -72 Z" fill={roof} />
        <rect x={-280} y={-74} width={560} height={74} fill={stone} />
        <rect x={-280} y={-18} width={560} height={18} fill={shade} opacity={0.7} />
        {[-232, -176, -120, 146, 200, 250].map((x) => (
          <path key={x} d={arch(x, -20, 22, 24)} fill={win} />
        ))}
        {/* transept */}
        <rect x={-46} y={-190} width={132} height={190} fill={stone} />
        <path d="M -56 -188 L 20 -270 L 96 -188 Z" fill={stone} />
        <path d="M -60 -184 L 20 -272 L 100 -184 L 86 -184 L 20 -254 L -46 -184 Z" fill={roof} />
        <rect x={44} y={-196} width={42} height={196} fill={shade} opacity={0.55} />
        {[-8, 48].map((x) => (
          <path key={x} d={arch(x, -116, 24, 42)} fill={win} />
        ))}
        <path d={arch(20, 0, 46, 48)} fill="#5A3A28" />
        <circle cx={20} cy={-210} r={13} fill={win} />
        {/* crossing tower */}
        <rect x={-36} y={-364} width={112} height={112} fill={stone} />
        <rect x={38} y={-364} width={38} height={112} fill={shade} opacity={0.6} />
        {[-10, 20, 50].map((x) => (
          <path key={x} d={arch(x, -290, 18, 32)} fill={win} />
        ))}
        <path d="M -46 -362 L 20 -440 L 86 -362 Z" fill={roof} />
        <path d="M 20 -440 L 86 -362 L 40 -362 Z" fill="#000" opacity={0.2} />
        <path d="M 16 -474 h 8 v 12 h 10 v 7 h -10 v 18 h -8 v -18 h -10 v -7 h 10 Z" fill="#F0C24E" />
        {/* west towers */}
        {[-318, -258].map((x, i) => (
          <g key={x}>
            <rect x={x - 28} y={-300 + i * 14} width={56} height={300 - i * 14} fill={i ? stone : shade} />
            <rect x={x + 8} y={-300 + i * 14} width={20} height={300 - i * 14} fill={shade} opacity={0.6} />
            <path d={`M ${x - 34} ${-298 + i * 14} L ${x} ${-366 + i * 14} L ${x + 34} ${-298 + i * 14} Z`} fill={roof} />
            <path d={arch(x, -230, 16, 28)} fill={win} />
            <path d={arch(x, -140, 16, 28)} fill={win} />
          </g>
        ))}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------ cathedral with a tall spire */
export const SpireCathedral: React.FC<XY & { grow?: number; stone?: string; shade?: string }> = ({
  grow = 1,
  stone = "#F2E8D0",
  shade = "#C6B792",
  ...p
}) => {
  const id = useId();
  const roof = "#8B97A2";
  const win = "#5B6E8C";
  const lancet = (x: number, y: number, w: number, h: number) =>
    `M ${x - w / 2} ${y} V ${y - h} Q ${x - w / 2} ${y - h - w * 0.7} ${x} ${y - h - w * 1.15} Q ${x + w / 2} ${y - h - w * 0.7} ${x + w / 2} ${y - h} V ${y} Z`;
  const H = 1010;
  const lvl = -H * grow;
  return (
    <g transform={at(p)}>
      <clipPath id={id}>
        <rect x={-460} y={lvl} width={920} height={H + 20} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {/* nave */}
        <rect x={-330} y={-178} width={670} height={178} fill={stone} />
        <path d="M -336 -176 L -316 -262 L 330 -262 L 346 -176 Z" fill={roof} />
        <path d="M -336 -176 L -330 -196 L 342 -196 L 346 -176 Z" fill="#000" opacity={0.14} />
        {[-290, -240, -190, -140, 176, 226, 276].map((x) => (
          <g key={x}>
            <path d={lancet(x - 9, -112, 11, 34)} fill={win} />
            <path d={lancet(x + 9, -112, 11, 34)} fill={win} />
          </g>
        ))}
        <path d="M -346 -88 L -330 -106 L 340 -106 L 354 -88 Z" fill={roof} />
        <rect x={-340} y={-90} width={688} height={90} fill={stone} />
        {[-290, -240, -190, -140, 176, 226, 276].map((x) => (
          <path key={x} d={lancet(x, -22, 20, 34)} fill={win} />
        ))}
        {[-316, -266, -216, -166, -116, 150, 200, 250, 302].map((x) => (
          <path key={x} d={`M ${x - 6} 0 V -96 L ${x} -112 L ${x + 6} -96 V 0 Z`} fill={shade} />
        ))}
        {/* west front */}
        <rect x={-376} y={-214} width={56} height={214} fill={shade} />
        <path d="M -380 -212 L -364 -292 L -350 -212 Z M -348 -212 L -334 -292 L -318 -212 Z" fill={stone} />
        <path d={lancet(-348, -110, 22, 50)} fill={win} />
        {/* lesser transept */}
        <rect x={112} y={-206} width={64} height={206} fill={stone} />
        <path d="M 104 -204 L 144 -290 L 184 -204 Z" fill={stone} />
        <path d={lancet(144, -120, 22, 56)} fill={win} />
        <rect x={156} y={-206} width={20} height={206} fill={shade} opacity={0.6} />
        {/* great transept */}
        <rect x={-76} y={-252} width={134} height={252} fill={stone} />
        <path d="M -86 -250 L -9 -366 L 68 -250 Z" fill={stone} />
        <path d="M -9 -366 L 68 -250 L 36 -250 Z" fill={shade} opacity={0.6} />
        <rect x={24} y={-252} width={34} height={252} fill={shade} opacity={0.55} />
        {[-46, -9, 28].map((x, i) => (
          <path key={x} d={lancet(x, -150, 20, i === 1 ? 72 : 54)} fill={win} />
        ))}
        {[-46, -9, 28].map((x) => (
          <path key={`b${x}`} d={lancet(x, -30, 20, 58)} fill={win} />
        ))}
        <circle cx={-9} cy={-292} r={13} fill={win} />
        {/* tower */}
        <rect x={-62} y={-540} width={106} height={250} fill={stone} />
        <rect x={10} y={-540} width={34} height={250} fill={shade} opacity={0.6} />
        {[-436, -346].map((y) => [-36, -9, 18].map((x) => <path key={`${x}${y}`} d={lancet(x, y, 14, 46)} fill={win} />))}
        <rect x={-68} y={-448} width={118} height={8} fill={shade} />
        <rect x={-68} y={-544} width={118} height={10} fill={shade} />
        {[-62, 44].map((x) => (
          <path key={x} d={`M ${x - 10} -540 L ${x} -606 L ${x + 10} -540 Z`} fill={stone} />
        ))}
        {/* spire */}
        <path d="M -48 -542 L -9 -966 L 30 -542 Z" fill={stone} />
        <path d="M -9 -966 L 30 -542 L 4 -542 Z" fill={shade} opacity={0.7} />
        {[-630, -720, -810].map((y, i) => (
          <path key={y} d={`M ${-40 + i * 8.3} ${y} h ${62 - i * 16.6} v 9 h ${-62 + i * 16.6} Z`} fill={shade} />
        ))}
        <path d="M -12 -1004 h 6 v 12 h 10 v 6 h -10 v 24 h -6 v -24 h -10 v -6 h 10 Z" fill="#F0C24E" />
      </g>
      {grow > 0.02 && grow < 0.99 ? (
        <g stroke="#9A6A3C" strokeWidth={7} strokeLinecap="round" opacity={Math.min(1, (1 - grow) * 12)}>
          {grow < 0.32
            ? [-340, -200, 90, 220, 330].map((x) => <path key={x} d={`M ${x} 0 V ${lvl - 46}`} />)
            : [-84, 64].map((x) => <path key={x} d={`M ${x} -250 V ${lvl - 46}`} />)}
          <path d={grow < 0.32 ? `M -356 ${lvl - 6} H 346` : `M -100 ${lvl - 6} H 82`} strokeWidth={11} />
        </g>
      ) : null}
    </g>
  );
};

/* ----------------------------------------------------------------- houses */
export const House: React.FC<XY & { rot?: number; seed?: string; lit?: boolean; wall?: string; thatch?: string }> = ({
  rot = 0,
  seed = "h",
  lit,
  wall = "#EBD9B4",
  thatch = "#C39A52",
  ...p
}) => {
  const r = Math.max(0, Math.min(1, rot));
  const dir = random(seed) > 0.5 ? 1 : -1;
  const drop = Math.max(0, (r - 0.55) / 0.45);
  const beam = r > 0.5 ? "#4B4238" : "#6B4426";
  const w2 = r > 0.35 ? "#A79C7E" : wall;
  const th = r > 0.35 ? "#7E7650" : thatch;
  return (
    <g transform={at(p)}>
      <ellipse cx={0} cy={4} rx={150} ry={16} fill="#000" opacity={0.2} />
      <g transform={`skewX(${dir * r * 11}) scale(1 ${1 - drop * 0.5})`}>
        <rect x={-110} y={-130} width={220} height={130} fill={w2} />
        <rect x={40} y={-130} width={70} height={130} fill="#000" opacity={0.13} />
        {r > 0.3 ? <path d="M -96 -110 L -52 -118 L -40 -70 L -70 -46 L -100 -66 Z" fill="#2B2420" opacity={(r - 0.3) * 1.6} /> : null}
        <path
          d="M -110 -130 h 220 v 12 h -220 Z M -110 -10 h 220 v 10 h -220 Z M -110 -130 h 12 v 130 h -12 Z M 98 -130 h 12 v 130 h -12 Z M 30 -130 h 10 v 130 h -10 Z M -36 -130 h 10 v 130 h -10 Z"
          fill={beam}
        />
        <path d="M 40 -118 L 98 -62 M -98 -62 L -36 -118" stroke={beam} strokeWidth={9} />
        <path d="M -22 0 V -74 Q 2 -92 26 -74 V 0 Z" fill={r > 0.4 ? "#1E1816" : "#7A4B2A"} />
        {r <= 0.4 ? <circle cx={18} cy={-36} r={4} fill="#E0B04A" /> : null}
        <rect x={52} y={-54} width={34} height={32} fill={lit && r < 0.2 ? "#FFCB66" : "#3D3540"} />
        <path d="M 69 -54 v 32 M 52 -38 h 34" stroke={beam} strokeWidth={5} />
      </g>
      <g transform={`translate(${dir * r * 34} ${-130 * (1 - drop * 0.5)}) rotate(${dir * r * 13})`}>
        <path d={`M -146 14 Q -120 -30 -78 -112 Q 0 ${-124 + r * 84} 78 -112 Q 120 -30 146 14 Q 0 28 -146 14 Z`} fill={th} />
        <path
          d={`M 20 ${-120 + r * 60} Q 50 -118 78 -112 Q 120 -30 146 14 Q 110 20 70 21 Q 70 -50 20 ${-120 + r * 60} Z`}
          fill="#000"
          opacity={0.15}
        />
        <path
          d="M -96 -50 L -108 -26 M -50 -80 L -60 -46 M 0 -70 L 0 -34 M 50 -80 L 60 -46 M 96 -50 L 108 -26"
          stroke="#000"
          strokeOpacity={0.14}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {r > 0.25 ? (
          <path d="M -30 -70 L 14 -84 L 40 -44 L 10 -14 L -34 -26 Z" fill="#1E1816" opacity={Math.min(1, (r - 0.25) * 3)} />
        ) : null}
        {r > 0.45 ? <path d="M -24 -66 L -10 -18 M 6 -80 L 18 -20" stroke="#5B4A38" strokeWidth={8} /> : null}
      </g>
      {r > 0.4
        ? [-120, -70, 30, 90, 130].map((x, i) => (
            <path
              key={i}
              d={`M ${x} 6 Q ${x - 8} ${-40 * r} ${x - 18} ${-72 * r} Q ${x + 4} ${-40 * r} ${x + 6} 6 Z M ${x + 8} 6 Q ${x + 12} ${-30 * r} ${x + 26} ${-58 * r} Q ${x + 22} ${-26 * r} ${x + 18} 6 Z`}
              fill="#6E8B45"
            />
          ))
        : null}
    </g>
  );
};

/* ------------------------------------------------------------------- trees */
export const BigTree: React.FC<XY & { dark?: string; mid?: string; lite?: string; seed?: string }> = ({
  dark = "#3E6A38",
  mid = "#568A45",
  lite = "#7BAE57",
  seed = "elm",
  ...p
}) => {
  const frame = useCurrentFrame();
  const blobs: Array<[number, number, number]> = [
    [-190, -430, 110],
    [-110, -560, 130],
    [30, -640, 145],
    [170, -550, 130],
    [220, -420, 105],
    [60, -470, 140],
    [-70, -420, 120],
    [130, -360, 90],
    [-150, -330, 80],
  ];
  const sw = (i: number) => Math.sin(frame * 0.035 + i * 1.7) * 6;
  return (
    <g transform={at(p)}>
      <ellipse cx={10} cy={6} rx={250} ry={26} fill="#000" opacity={0.2} />
      <path
        d="M -52 6 Q -28 -60 -34 -190 Q -80 -270 -150 -350 L -128 -362 Q -60 -300 -20 -262 Q -14 -330 4 -440 L 28 -438 Q 24 -330 28 -262 Q 70 -310 140 -380 L 158 -364 Q 84 -280 42 -190 Q 36 -60 66 6 Q 6 -14 -52 6 Z"
        fill="#6A4A32"
      />
      <path
        d="M 14 -200 Q 24 -320 28 -262 Q 70 -310 140 -380 L 158 -364 Q 84 -280 42 -190 Q 36 -60 66 6 Q 40 -4 20 -6 Q 26 -100 14 -200 Z"
        fill="#4E3524"
      />
      {blobs.map(([x, y, r], i) => (
        <circle key={`d${i}`} cx={x + sw(i)} cy={y + 14} r={r} fill={dark} />
      ))}
      {blobs.map(([x, y, r], i) => (
        <circle key={`m${i}`} cx={x - 14 + sw(i)} cy={y - 14} r={r * 0.82} fill={mid} />
      ))}
      {blobs.map(([x, y, r], i) =>
        random(`${seed}${i}`) > 0.2 ? (
          <ellipse
            key={`l${i}`}
            cx={x - 34 + sw(i)}
            cy={y - 42}
            rx={r * 0.46}
            ry={r * 0.32}
            fill={lite}
            transform={`rotate(-18 ${x - 34} ${y - 42})`}
          />
        ) : null,
      )}
    </g>
  );
};

/* ------------------------------------------------------------------- sheep */
export const Sheep: React.FC<XY & { flip?: boolean; chew?: boolean; look?: number; seed?: string }> = ({
  flip,
  chew = true,
  look = 0.3,
  seed = "s",
  ...p
}) => {
  const frame = useCurrentFrame();
  const c = chew ? Math.sin(frame * 0.28 + random(seed) * 6) * 5 : 0;
  const blink = (frame + Math.floor(random(seed) * 190)) % 190 < 6 ? 0.1 : 1;
  return (
    <g transform={`${at(p)} scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx={0} cy={2} rx={120} ry={14} fill="#000" opacity={0.2} />
      {[-62, -34, 34, 62].map((x, i) => (
        <rect key={x} x={x - 9} y={-56} width={18} height={56} rx={7} fill={i % 2 ? "#3A3036" : "#4A3E45"} />
      ))}
      {(
        [
          [-72, -96, 46],
          [-34, -126, 50],
          [14, -130, 52],
          [58, -108, 48],
          [66, -78, 40],
          [-66, -68, 40],
          [0, -76, 56],
          [30, -66, 44],
          [-30, -62, 44],
        ] as const
      ).map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i > 4 && i !== 6 ? "#E4DCCB" : "#F8F3E6"} />
      ))}
      <g transform={`translate(96 ${-128 + c * 0.3}) rotate(4)`}>
        <ellipse cx={-34} cy={-10} rx={26} ry={11} fill="#3A3036" transform="rotate(-24 -34 -10)" />
        <ellipse cx={42} cy={-10} rx={26} ry={11} fill="#3A3036" transform="rotate(24 42 -10)" />
        <path d="M -30 -26 Q 4 -48 38 -26 Q 40 24 24 46 Q 4 58 -16 46 Q -32 24 -30 -26 Z" fill="#4A3E45" />
        <path d={`M -14 38 Q ${4 + c} ${56 + Math.abs(c)} 22 38 Q 4 30 -14 38 Z`} fill="#6A5A62" />
        <circle cx={-14} cy={-36} r={18} fill="#F8F3E6" />
        <circle cx={6} cy={-44} r={21} fill="#F8F3E6" />
        <circle cx={26} cy={-34} r={17} fill="#F8F3E6" />
        {[-10, 20].map((x) => (
          <g key={x} transform={`translate(${x} -4) scale(1 ${blink})`}>
            <ellipse rx={11} ry={12} fill="#fff" />
            <circle cx={look * 5} cy={1} r={6} fill="#1E1A1A" />
            <circle cx={look * 5 + 2} cy={-2} r={2} fill="#fff" />
          </g>
        ))}
        <path d="M -2 26 q 4 5 6 0 M 6 26 q 4 5 6 0" stroke="#241C20" strokeWidth={3} fill="none" />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------- money */
export const Penny: React.FC<XY & { spin?: number; gold?: boolean }> = ({ spin = 0, gold, ...p }) => {
  const k = Math.cos(spin);
  const a = gold ? "#F4C64E" : "#DCE2E8";
  const b = gold ? "#C9922A" : "#97A2AE";
  return (
    <g transform={`${at(p)} scale(${Math.max(0.08, Math.abs(k))} 1)`}>
      <circle cx={6} cy={4} r={50} fill={b} />
      <circle r={50} fill={a} />
      <circle r={40} fill="none" stroke={b} strokeWidth={4} strokeDasharray="6 5" />
      <path d="M -6 -34 H 6 V -6 H 34 V 6 H 6 V 34 H -6 V 6 H -34 V -6 H -6 Z" fill={b} />
      {[
        [-18, -18],
        [18, -18],
        [-18, 18],
        [18, 18],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={6} fill={b} />
      ))}
      <path d="M -36 -26 A 44 44 0 0 1 -10 -43" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.8} />
    </g>
  );
};

/* --------------------------------------------------------------- misc props */
export const Rosette: React.FC<XY & { c?: string; label?: string }> = ({ c = "#D7352F", label = "1st", ...p }) => (
  <g transform={at(p)}>
    <path d="M -34 30 L -52 130 L -24 112 L -6 134 L 0 40 Z M 34 30 L 52 130 L 24 112 L 6 134 L 0 40 Z" fill={c} />
    <path d="M 34 30 L 52 130 L 24 112 L 6 134 L 0 40 Z" fill="#000" opacity={0.18} />
    {Array.from({ length: 12 }).map((_, i) => (
      <ellipse key={i} cx={0} cy={-52} rx={19} ry={22} fill={i % 2 ? c : "#F2574C"} transform={`rotate(${i * 30})`} />
    ))}
    <circle r={46} fill="#FFF6DE" />
    <circle r={46} fill="none" stroke="#F0C24E" strokeWidth={7} />
    <text y={16} textAnchor="middle" fontFamily={FONTS.display} fontSize={46} fill="#2A1A22">
      {label}
    </text>
  </g>
);

export const Heart: React.FC<XY & { o?: number }> = ({ o = 1, ...p }) => (
  <g transform={at(p)} opacity={o}>
    <path d="M 0 34 Q -56 -4 -40 -36 Q -20 -60 0 -30 Q 20 -60 40 -36 Q 56 -4 0 34 Z" fill="#F0465A" />
    <ellipse cx={-22} cy={-28} rx={9} ry={6} fill="#fff" opacity={0.6} transform="rotate(-30 -22 -28)" />
  </g>
);

export const Note: React.FC<XY & { c?: string; r?: number; o?: number }> = ({ c = "#FFF3CF", r = 0, o = 1, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`} fill={c} opacity={o}>
    <ellipse cx={-26} cy={30} rx={18} ry={13} transform="rotate(-20 -26 30)" />
    <ellipse cx={34} cy={20} rx={18} ry={13} transform="rotate(-20 34 20)" />
    <path d="M -15 28 V -46 L 51 -58 V 18 H 42 V -36 L -7 -26 V 28 Z" />
  </g>
);

export const Bolt: React.FC<XY & { o?: number }> = ({ o = 1, ...p }) => (
  <g transform={at(p)} opacity={o}>
    <path
      d="M 40 -760 L -60 -430 L 20 -440 L -70 -170 L 10 -186 L -20 0 L 110 -260 L 30 -246 L 120 -500 L 40 -490 L 130 -760 Z"
      fill="#FFF4B0"
    />
    <path
      d="M 70 -760 L -20 -450 L 60 -462 L -30 -196 L 40 -206 L -20 0 L 86 -248 L 14 -234 L 98 -486 L 20 -474 L 100 -760 Z"
      fill="#FFFFFF"
    />
  </g>
);

/** Streaming wind ribbons. */
export const Wind: React.FC<{ y?: number; h?: number; n?: number; c?: string; o?: number; speed?: number; seed?: string }> = ({
  y = 400,
  h = 900,
  n = 9,
  c = "#FFFFFF",
  o = 0.5,
  speed = 16,
  seed = "w",
}) => {
  const frame = useCurrentFrame();
  return (
    <g fill="none" stroke={c} strokeLinecap="round" opacity={o}>
      {Array.from({ length: n }).map((_, i) => {
        const sp = speed * (0.7 + random(`${seed}s${i}`) * 0.7);
        const x = ((random(`${seed}x${i}`) * 1900 + frame * sp) % 1900) - 500;
        const yy = y + ((i + random(`${seed}y${i}`)) / n) * h;
        const curl = i % 3 === 0;
        return (
          <path
            key={i}
            strokeWidth={6 + random(`${seed}w${i}`) * 5}
            d={
              curl
                ? `M ${x - 260} ${yy} Q ${x - 100} ${yy - 24} ${x} ${yy} Q ${x + 90} ${yy + 18} ${x + 92} ${yy - 34} Q ${x + 80} ${yy - 70} ${x + 48} ${yy - 48}`
                : `M ${x - 300} ${yy} Q ${x - 160} ${yy - 26} ${x} ${yy} T ${x + 160} ${yy - 8}`
            }
          />
        );
      })}
    </g>
  );
};

export const Parchment: React.FC<XY & { w?: number; h?: number; k?: number; children?: React.ReactNode }> = ({
  w = 700,
  h = 760,
  k = 1,
  children,
  ...p
}) => {
  const id = useId();
  const hh = h * k;
  return (
    <g transform={at(p)}>
      <rect x={-w / 2 + 14} y={16} width={w} height={hh + 20} fill="#000" opacity={0.18} />
      <rect x={-w / 2} y={0} width={w} height={hh} fill="#F6E7C2" />
      <rect x={w / 2 - 70} y={0} width={70} height={hh} fill="#E3CD9B" opacity={0.7} />
      <clipPath id={id}>
        <rect x={-w / 2} y={0} width={w} height={hh} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {[0, hh].map((y, i) => (
        <g key={i}>
          <rect x={-w / 2 - 34} y={y - 28} width={w + 68} height={56} rx={28} fill="#DDBF82" />
          <rect x={-w / 2 - 34} y={y + 2} width={w + 68} height={26} rx={13} fill="#BE9A5B" />
          <circle cx={-w / 2 - 34} cy={y} r={20} fill="#8A5A2E" />
          <circle cx={w / 2 + 34} cy={y} r={20} fill="#8A5A2E" />
        </g>
      ))}
    </g>
  );
};

/** Longship under sail. */
export const Longship: React.FC<XY & { sail?: string }> = ({ sail = "#B3282A", ...p }) => {
  const frame = useCurrentFrame();
  const b = Math.sin(frame * 0.05 + (p.x ?? 0)) * 9;
  const puff = 26 + Math.sin(frame * 0.06) * 8;
  return (
    <g transform={`translate(${p.x ?? 0} ${(p.y ?? 0) + b}) scale(${p.s ?? 1}) rotate(${Math.sin(frame * 0.04 + (p.x ?? 0)) * 2})`}>
      <rect x={-8} y={-560} width={16} height={500} fill="#6B4426" />
      <path
        d={`M -190 -520 Q 0 -${500 - puff} 190 -520 Q ${190 + puff * 2} -330 170 -150 Q 0 -${170 - puff} -170 -150 Q ${-190 + puff * 2} -330 -190 -520 Z`}
        fill="#F3E9D2"
      />
      {[-126, 0, 126].map((x) => (
        <path
          key={x}
          d={`M ${x - 32} -512 Q ${x - 32 + puff * 1.6} -330 ${x - 30} -152 L ${x + 30} -152 Q ${x + 32 + puff * 1.6} -330 ${x + 32} -512 Z`}
          fill={sail}
        />
      ))}
      <rect x={-210} y={-532} width={420} height={16} rx={8} fill="#6B4426" />
      <path
        d="M -330 -150 Q -300 -60 -220 0 L 220 0 Q 300 -60 330 -150 Q 356 -210 322 -232 Q 330 -190 300 -150 Q 240 -92 160 -86 L -160 -86 Q -240 -92 -300 -150 Q -330 -190 -322 -232 Q -356 -210 -330 -150 Z"
        fill="#8A5630"
      />
      <path d="M -270 -60 Q 0 -30 270 -60 Q 250 -20 220 0 L -220 0 Q -250 -20 -270 -60 Z" fill="#6A3F22" />
      {[-150, -90, -30, 30, 90, 150].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={-78} r={30} fill={i % 2 ? "#F0C24E" : "#27477F"} />
          <circle cx={x} cy={-78} r={9} fill="#E8E2D2" />
        </g>
      ))}
    </g>
  );
};

export const Sea: React.FC<{ y: number; c1: string; c2: string; c3: string }> = ({ y, c1, c2, c3 }) => {
  const frame = useCurrentFrame();
  const wave = (yy: number, a: number, f: number, sp: number) => {
    let d = `M -300 2300 L -300 ${yy}`;
    for (let x = -300; x <= 1400; x += 34) d += ` L ${x} ${(yy + Math.sin(x / f + frame * sp) * a).toFixed(1)}`;
    return `${d} L 1400 2300 Z`;
  };
  return (
    <g>
      <path d={wave(y, 10, 60, 0.05)} fill={c1} />
      <path d={wave(y + 110, 14, 76, -0.045)} fill={c2} />
      <path d={wave(y + 260, 18, 96, 0.04)} fill={c3} />
    </g>
  );
};

export const Ox: React.FC<XY & { walking?: boolean }> = ({ walking = true, ...p }) => {
  const frame = useCurrentFrame();
  const sw = (k: number) => (walking ? Math.sin(frame * 0.13 + k) * 16 : 0);
  return (
    <g transform={at(p)}>
      <ellipse cx={0} cy={2} rx={170} ry={16} fill="#000" opacity={0.2} />
      {[
        [-100, 0],
        [-64, 3.1],
        [70, 1.6],
        [104, 4.7],
      ].map(([x, k], i) => (
        <g key={i} transform={`translate(${x} -110) rotate(${sw(k)})`}>
          <rect x={-15} y={0} width={30} height={106} rx={10} fill={i % 2 ? "#A8672E" : "#8A5124"} />
          <rect x={-16} y={92} width={32} height={18} rx={6} fill="#3A2618" />
        </g>
      ))}
      <path
        d="M -150 -190 Q -160 -262 -90 -262 L 90 -262 Q 160 -262 156 -180 Q 150 -92 70 -92 L -80 -92 Q -146 -96 -150 -190 Z"
        fill="#B87338"
      />
      <path d="M -146 -160 Q 0 -120 154 -170 Q 146 -92 70 -92 L -80 -92 Q -140 -96 -146 -160 Z" fill="#8F5627" />
      <path d={`M -150 -220 Q -190 -190 ${-180 + sw(0) * 0.6} -120`} stroke="#8F5627" strokeWidth={10} fill="none" strokeLinecap="round" />
      <g transform={`translate(184 -226) rotate(${sw(1) * 0.25})`}>
        <path d="M -56 -30 Q -10 -66 34 -40 Q 66 -10 62 40 Q 50 66 18 60 Q -20 50 -56 20 Z" fill="#B87338" />
        <path d="M 22 10 Q 66 4 62 40 Q 50 66 18 60 Q 6 34 22 10 Z" fill="#E7C49A" />
        <circle cx={48} cy={34} r={5} fill="#5A3A22" />
        <path d="M -14 -46 Q -30 -96 14 -104 Q -4 -78 8 -48 Z M 18 -48 Q 30 -92 66 -84 Q 42 -68 38 -40 Z" fill="#F3E9D2" />
        <ellipse cx={-34} cy={-28} rx={24} ry={11} fill="#8F5627" transform="rotate(20 -34 -28)" />
        <ellipse cx={10} cy={-10} rx={11} ry={12} fill="#fff" />
        <circle cx={14} cy={-8} r={6} fill="#1E1A1A" />
      </g>
    </g>
  );
};

export const Cart: React.FC<XY & { load?: "stones" | "home"; spin?: number }> = ({ load = "stones", spin = 0, ...p }) => (
  <g transform={at(p)}>
    <ellipse cx={0} cy={4} rx={190} ry={16} fill="#000" opacity={0.2} />
    {load === "stones" ? (
      (
        [
          [-110, -150, 80, 56],
          [-26, -156, 92, 62],
          [70, -150, 74, 56],
          [-74, -206, 84, 54],
          [18, -214, 80, 56],
          [-24, -262, 78, 50],
        ] as const
      ).map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x - 10} y={y} width={w} height={h} rx={5} fill="#EADFC6" />
          <rect x={x - 10 + w * 0.68} y={y} width={w * 0.32} height={h} rx={5} fill="#BFB08F" />
        </g>
      ))
    ) : (
      <g>
        <rect x={-120} y={-210} width={110} height={110} rx={8} fill="#8C5A3C" />
        <rect x={-120} y={-166} width={110} height={12} fill="#5E3A24" />
        <path d="M 10 -100 Q -10 -200 60 -206 Q 130 -200 116 -100 Z" fill="#B65A48" />
        <rect x={-90} y={-262} width={70} height={52} rx={6} fill="#C99A5E" />
        <path
          d="M 50 -206 V -300 M 30 -300 H 70 M 34 -300 v -26 M 50 -300 v -32 M 66 -300 v -26"
          stroke="#7A5230"
          strokeWidth={9}
          strokeLinecap="round"
        />
      </g>
    )}
    <path d="M -170 -108 H 176 L 160 -52 H -154 Z" fill="#9A6536" />
    <path d="M -170 -108 H 176 L 172 -92 H -166 Z" fill="#B87E48" />
    <rect x={160} y={-90} width={190} height={13} rx={6} fill="#7A4B28" />
    <g transform={`translate(-40 -52) rotate(${spin})`}>
      <circle r={56} fill="#6B4122" />
      <circle r={42} fill="#A9713D" />
      <path d="M 0 -46 V 46 M -46 0 H 46 M -32 -32 L 32 32 M 32 -32 L -32 32" stroke="#6B4122" strokeWidth={10} />
      <circle r={13} fill="#3A2618" />
    </g>
  </g>
);

/* ------------------------------------------------------------ rotten apple */
export const Apple: React.FC<XY & { rot?: number; worm?: number }> = ({ rot = 1, worm = 1, ...p }) => {
  const frame = useCurrentFrame();
  const wig = Math.sin(frame * 0.12) * 8;
  return (
    <g transform={at(p)}>
      <ellipse cx={0} cy={306} rx={250} ry={30} fill="#000" opacity={0.28} />
      <path
        d="M 0 -190 Q -40 -240 -150 -230 Q -290 -200 -286 -20 Q -280 200 -130 296 Q -60 326 0 290 Q 60 326 130 296 Q 280 200 286 -20 Q 290 -200 150 -230 Q 40 -240 0 -190 Z"
        fill={rot > 0.5 ? "#A9472F" : "#D83A34"}
      />
      <path
        d="M 90 -232 Q 288 -210 286 -20 Q 280 200 130 296 Q 100 308 72 308 Q 226 160 206 -40 Q 196 -170 90 -232 Z"
        fill="#000"
        opacity={0.2}
      />
      <g opacity={rot}>
        <path d="M -230 60 Q -250 -30 -160 -30 Q -70 -40 -76 50 Q -60 140 -140 160 Q -220 170 -230 60 Z" fill="#6B4A2A" />
        <path d="M -200 60 Q -200 0 -150 6 Q -100 10 -108 60 Q -110 116 -150 122 Q -196 122 -200 60 Z" fill="#4A321E" />
        <circle cx={60} cy={210} r={44} fill="#6B4A2A" />
        <circle cx={-60} cy={-150} r={26} fill="#6B4A2A" />
        <circle cx={-20} cy={-110} r={12} fill="#6B4A2A" />
      </g>
      <path d="M -4 -186 Q -10 -270 34 -320 L 58 -304 Q 24 -262 26 -190 Z" fill="#5A3A22" />
      <path d="M 34 -266 Q 90 -340 180 -310 Q 130 -240 34 -266 Z" fill={rot > 0.5 ? "#8A8240" : "#5FA04A"} />
      <ellipse cx={120} cy={-20} rx={62} ry={58} fill="#3A2216" />
      {worm > 0 ? (
        <g transform={`translate(120 ${-10}) scale(${worm})`}>
          <path
            d={`M -30 20 Q -36 -90 ${10 + wig} -130 Q ${50 + wig} -150 ${70 + wig} -120 L ${88 + wig} -70 Q 30 -80 34 20 Z`}
            fill="#B9D46A"
          />
          <circle cx={62 + wig} cy={-120} r={50} fill="#C9E27C" />
          <path d={`M -32 -20 Q 0 -8 32 -20 M -30 -56 Q 0 -44 30 -56`} stroke="#92AC4A" strokeWidth={6} fill="none" />
          {[44, 80].map((x) => (
            <g key={x} transform={`translate(${x + wig} -128)`}>
              <circle r={14} fill="#fff" />
              <circle cx={3} cy={1} r={7} fill="#1E1A1A" />
            </g>
          ))}
          <path
            d={`M ${44 + wig} -100 Q ${64 + wig} -84 ${84 + wig} -102`}
            stroke="#5A6E22"
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
          />
          <g transform={`translate(${62 + wig} -162) rotate(8)`}>
            <rect x={-34} y={-76} width={68} height={76} rx={4} fill="#23202A" />
            <rect x={-34} y={-22} width={68} height={16} fill="#B3282A" />
            <rect x={-54} y={-8} width={108} height={14} rx={7} fill="#23202A" />
          </g>
        </g>
      ) : null}
      {[0, 1, 2, 3].map((i) => {
        const a = frame * 0.07 + i * 1.7;
        const x = Math.cos(a) * (300 + i * 16);
        const y = -190 + Math.sin(a * 1.7) * 120;
        return (
          <g key={i} transform={`translate(${x} ${y})`} opacity={rot}>
            <ellipse
              cx={-7}
              cy={-8}
              rx={12}
              ry={6 + Math.abs(Math.sin(frame * 0.9 + i)) * 5}
              fill="#fff"
              opacity={0.6}
              transform="rotate(-30)"
            />
            <ellipse
              cx={7}
              cy={-8}
              rx={12}
              ry={6 + Math.abs(Math.sin(frame * 0.9 + i)) * 5}
              fill="#fff"
              opacity={0.6}
              transform="rotate(30)"
            />
            <circle r={9} fill="#1E1A1A" />
          </g>
        );
      })}
    </g>
  );
};

export const Scissors: React.FC<XY & { open?: number; r?: number }> = ({ open = 1, r = 0, ...p }) => {
  const a = 24 * open;
  const half = (m: number) => (
    <g transform={`rotate(${m * a}) scale(1 ${m})`}>
      <path d="M -20 -12 L 380 -4 Q 396 6 360 14 L -20 22 Z" fill="#D5DCE4" />
      <path d="M -20 8 L 370 8 Q 380 12 360 14 L -20 22 Z" fill="#93A0AD" />
      <path d="M -20 -10 Q -120 -20 -160 20 L -150 44 Q -100 14 -20 22 Z" fill="#B3282A" />
      <ellipse cx={-212} cy={60} rx={74} ry={52} fill="none" stroke="#B3282A" strokeWidth={28} transform="rotate(-20 -212 60)" />
    </g>
  );
  return (
    <g transform={`${at(p)} rotate(${r})`}>
      {half(1)}
      {half(-1)}
      <circle cx={0} cy={0} r={18} fill="#5C6470" />
      <circle cx={-4} cy={-4} r={6} fill="#C3CBD4" />
    </g>
  );
};

/* ---------------------------------------------------------- sets: interiors */
export const Mill: React.FC<XY & { w?: number; h?: number; c?: string; d?: string; seed?: string; stack?: number }> = ({
  w = 360,
  h = 420,
  c = "#8C4A3A",
  d = "#6C362B",
  seed = "mill",
  stack = 420,
  ...p
}) => {
  const frame = useCurrentFrame();
  const cols = Math.floor(w / 56);
  const rows = Math.floor(h / 78);
  return (
    <g transform={at(p)}>
      <path d={`M ${w / 2 - 80} ${-h} L ${w / 2 - 70} ${-h - stack} H ${w / 2 - 22} L ${w / 2 - 12} ${-h} Z`} fill={d} />
      <rect x={w / 2 - 78} y={-h - stack - 18} width={64} height={22} rx={4} fill={c} />
      {Array.from({ length: 7 }).map((_, i) => {
        const t = ((frame * 0.7 + i * 40) % 280) / 280;
        return (
          <circle
            key={i}
            cx={w / 2 - 46 + t * 150 + Math.sin(t * 7 + i) * 16}
            cy={-h - stack - 30 - t * 300}
            r={20 + t * 72}
            fill="#4A4148"
            opacity={0.5 * (1 - t)}
          />
        );
      })}
      <rect x={-w / 2} y={-h} width={w} height={h} fill={c} />
      <rect x={w / 2 - w * 0.24} y={-h} width={w * 0.24} height={h} fill={d} />
      <rect x={-w / 2 - 10} y={-h - 14} width={w + 20} height={20} fill={d} />
      {Array.from({ length: rows * cols }).map((_, i) => {
        const x = -w / 2 + 16 + (i % cols) * ((w - 10) / cols);
        const y = -h + 34 + Math.floor(i / cols) * 78;
        return (
          <path
            key={i}
            d={`M ${x} ${y + 44} V ${y + 10} Q ${x + 15} ${y - 6} ${x + 30} ${y + 10} V ${y + 44} Z`}
            fill={random(`${seed}${i}`) > 0.3 ? "#FFC766" : "#3A2B33"}
          />
        );
      })}
    </g>
  );
};

/** Great gatehouse filling the frame. `close` 0..1 drops the portcullis and shuts the doors. */
export const Gatehouse: React.FC<{ close: number; top?: React.ReactNode; stone?: string; shade?: string }> = ({
  close,
  top,
  stone = "#9A8F92",
  shade = "#6F6570",
}) => {
  const id = useId();
  const blocks = Array.from({ length: 40 }).map((_, i) => ({
    x: random(`gb${i}`) * 1200 - 60,
    y: 660 + random(`gy${i}`) * 900,
    w: 50 + random(`gw${i}`) * 50,
  }));
  return (
    <V>
      {top}
      <path d={crenel(-60, 640, 1200, 8, 84)} fill={stone} />
      <rect x={-60} y={638} width={1200} height={1300} fill={stone} />
      <rect x={-60} y={690} width={1200} height={16} fill={shade} />
      {blocks.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={26} rx={5} fill={shade} opacity={0.38} />
      ))}
      <path d="M 170 1720 V 1130 Q 170 800 540 800 Q 910 800 910 1130 V 1720 Z" fill={shade} />
      <clipPath id={id}>
        <path d="M 220 1720 V 1140 Q 220 850 540 850 Q 860 850 860 1140 V 1720 Z" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={200} y={820} width={700} height={920} fill="#FFB457" />
        <rect x={200} y={820} width={700} height={920} fill="#3A1D2A" opacity={0.35 + close * 0.4} />
        <Castle x={540} y={1600} s={1.35} stone="#7A5562" shade="#573A49" lit />
        <rect x={200} y={1600} width={700} height={140} fill="#5B3A3E" />
        {/* portcullis */}
        <g transform={`translate(0 ${-880 + 880 * Math.min(1, close * 1.25)})`}>
          {[260, 340, 420, 500, 580, 660, 740, 820].map((x) => (
            <path key={x} d={`M ${x - 11} 820 V 1690 L ${x} 1722 L ${x + 11} 1690 V 820 Z`} fill="#2E2833" />
          ))}
          {[900, 1030, 1160, 1290, 1420, 1550].map((y) => (
            <rect key={y} x={200} y={y} width={700} height={20} fill="#3D3543" />
          ))}
        </g>
      </g>
      <rect x={-60} y={1716} width={1200} height={400} fill="#4B3A40" />
      <path d="M 170 1716 H 910 L 1060 1920 H 20 Z" fill="#6B5553" />
    </V>
  );
};
