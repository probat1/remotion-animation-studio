import React from "react";
import { interpolateColors, random, useCurrentFrame } from "remotion";
import { FONTS, lerp } from "../theme";
import { Eyes, Mood, XY, at, range } from "./Shapes";

/* =============================================================================
 * Animals and creatures, part one. Bottom-centre origins, facing right.
 * ========================================================================== */

/** Children ride on its back. */
export const Horse: React.FC<XY & { flip?: boolean; c?: string; d?: string; run?: number; cloth?: string; children?: React.ReactNode }> = ({
  flip,
  c = "#A5653A",
  d = "#7C4524",
  run = 1,
  cloth = "#8E3FA0",
  children,
  x = 0,
  y = 0,
  s = 1,
}) => {
  const f = useCurrentFrame();
  const ph = f * 0.3;
  const hop = -Math.abs(Math.sin(ph * 0.5)) * 24 * run;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cy={4} rx={170} ry={15} fill="#000" opacity={0.2} />
      <g transform={`translate(0 ${hop}) rotate(${Math.sin(ph) * 3 * run})`}>
        {(
          [
            [-98, 0],
            [-64, 0.9],
            [74, 2.4],
            [104, 3.3],
          ] as const
        ).map(([lx, k], i) => (
          <g key={i} transform={`translate(${lx} -166) rotate(${Math.sin(ph + k) * 34 * run})`}>
            <path d="M -17 0 H 17 L 9 150 H -8 Z" fill={i % 2 ? c : d} />
            <path d="M -11 146 H 13 L 18 168 H -13 Z" fill="#2E1D14" />
          </g>
        ))}
        <path
          d={`M -134 -250 Q -210 ${-240 + Math.sin(ph) * 14} -204 ${-120 + Math.sin(ph) * 20} Q -176 -168 -128 -200 Z`}
          fill="#3A2218"
        />
        <path
          d="M -142 -212 Q -152 -276 -82 -278 Q 0 -254 72 -282 Q 134 -286 142 -212 Q 142 -140 72 -146 Q -8 -128 -82 -140 Q -140 -142 -142 -212 Z"
          fill={c}
        />
        <path d="M -138 -190 Q -40 -160 140 -196 Q 138 -140 72 -146 Q -8 -128 -82 -140 Q -130 -142 -138 -190 Z" fill={d} />
        <path d="M 56 -272 Q 118 -330 142 -424 L 206 -392 Q 196 -290 138 -188 Z" fill={c} />
        <path d="M 176 -330 Q 170 -250 138 -188 L 100 -220 Q 150 -270 176 -330 Z" fill={d} opacity={0.6} />
        <path d={`M 146 -430 Q ${92 + Math.sin(ph) * 6} -376 52 -272 Q 92 -276 116 -304 Q 146 -356 164 -414 Z`} fill="#3A2218" />
        <g transform={`translate(172 -406) rotate(${8 + Math.sin(ph) * 4 * run})`}>
          <path d="M -34 -18 Q -12 -56 28 -38 L 104 22 Q 118 46 92 58 Q 62 62 30 38 Q -14 38 -34 8 Z" fill={c} />
          <path d="M 78 4 L 104 22 Q 118 46 92 58 Q 72 60 56 50 Q 86 40 78 4 Z" fill={d} />
          <path d="M -22 -34 L -20 -78 L 8 -44 Z" fill={c} />
          <circle cx={22} cy={-10} r={12} fill="#fff" />
          <circle cx={26} cy={-9} r={7} fill="#2B2430" />
          <circle cx={94} cy={32} r={5} fill="#2E1D14" />
          <path d="M 52 -20 L 34 40 M -26 14 L 46 6" stroke="#5E2A1A" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
        <path d="M -70 -278 Q 0 -256 56 -280 L 66 -190 Q 0 -174 -76 -190 Z" fill={cloth} />
        <path d="M -76 -200 Q 0 -184 66 -200 L 66 -186 Q 0 -170 -76 -186 Z" fill="#F4C64E" />
        {children ? <g transform="translate(-6 -262)">{children}</g> : null}
      </g>
    </g>
  );
};

export const Camel: React.FC<XY & { walking?: boolean }> = ({ walking = true, ...p }) => {
  const f = useCurrentFrame();
  const sw = (k: number) => (walking ? Math.sin(f * 0.12 + k) * 14 : 0);
  return (
    <g transform={at(p)}>
      <ellipse cx={0} cy={4} rx={180} ry={16} fill="#000" opacity={0.2} />
      {(
        [
          [-110, 0],
          [-76, 3.1],
          [70, 1.6],
          [104, 4.7],
        ] as const
      ).map(([x, k], i) => (
        <g key={i} transform={`translate(${x} -170) rotate(${sw(k)})`}>
          <path d="M -14 0 H 16 L 10 166 H -10 Z" fill={i % 2 ? "#9C6230" : "#7E4C22"} />
          <ellipse cx={4} cy={168} rx={20} ry={8} fill="#5E3818" />
        </g>
      ))}
      <path
        d="M -160 -190 Q -160 -280 -80 -290 Q -30 -400 40 -290 Q 130 -290 140 -210 Q 120 -130 0 -140 Q -140 -130 -160 -190 Z"
        fill="#B4753A"
      />
      <path d="M -160 -190 Q -140 -130 0 -140 Q 120 -130 140 -210 Q 60 -170 -40 -176 Q -130 -176 -160 -190 Z" fill="#8E5628" />
      <path d="M 110 -250 Q 190 -200 200 -330 L 236 -326 Q 236 -140 110 -180 Z" fill="#B4753A" />
      <g transform={`translate(222 -346) rotate(${Math.sin(f * 0.05) * 3})`}>
        <path d="M -30 -24 Q 0 -48 30 -30 Q 92 -22 88 10 Q 60 30 10 22 Q -30 22 -30 -24 Z" fill="#B4753A" />
        <path d="M 40 4 Q 66 12 86 6" stroke="#7A5228" strokeWidth={5} fill="none" />
        <circle cx={14} cy={-14} r={10} fill="#fff" />
        <circle cx={17} cy={-13} r={6} fill="#2B2430" />
        <path d="M -18 -30 L -30 -52 L -4 -40 Z" fill="#8E5628" />
      </g>
      <path d="M -84 -288 Q -30 -398 44 -288 L 60 -220 H -90 Z" fill="#2F7A6A" />
      <path d="M -90 -232 H 60 V -216 H -90 Z" fill="#F4C64E" />
    </g>
  );
};

export const Hippo: React.FC<XY & { flip?: boolean; seed?: string }> = ({ flip, seed = "h", x = 0, y = 0, s = 1 }) => {
  const f = useCurrentFrame() + random(seed) * 90;
  const br = Math.sin(f * 0.05) * 0.012;
  const ear = f % 90 < 12 ? Math.sin(f) * 16 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s * (1 + br)})`}>
      <ellipse cx={0} cy={6} rx={280} ry={26} fill="#000" opacity={0.22} />
      {[-190, -80, 60, 150].map((lx, i) => (
        <g key={lx}>
          <rect x={lx} y={-110} width={78} height={112} rx={24} fill={i % 2 ? "#8C7A92" : "#75657C"} />
          {[14, 38, 62].map((t) => (
            <circle key={t} cx={lx + t} cy={-6} r={8} fill="#D9CBB8" />
          ))}
        </g>
      ))}
      <path d="M -270 -190 Q -276 -350 -60 -350 Q 160 -356 200 -230 Q 214 -80 60 -70 H -160 Q -266 -80 -270 -190 Z" fill="#9A889F" />
      <path d="M -270 -190 Q -266 -80 -160 -70 H 60 Q 150 -76 190 -150 Q 60 -110 -80 -120 Q -230 -126 -270 -190 Z" fill="#C9A9A8" />
      <path d="M -268 -230 q -40 20 -30 60" stroke="#75657C" strokeWidth={12} fill="none" strokeLinecap="round" />
      <g transform={`translate(210 -270) rotate(${Math.sin(f * 0.04) * 2})`}>
        <ellipse cx={-34} cy={-104} rx={20} ry={26} fill="#8C7A92" transform={`rotate(${-20 + ear} -34 -80)`} />
        <ellipse cx={46} cy={-104} rx={20} ry={26} fill="#8C7A92" transform={`rotate(${20 - ear} 46 -80)`} />
        <path
          d="M -90 0 Q -90 -100 6 -100 Q 92 -100 96 -10 Q 150 20 140 90 Q 128 150 20 150 Q -96 148 -104 84 Q -110 40 -90 0 Z"
          fill="#A592AA"
        />
        <path d="M -104 70 Q -96 20 20 18 Q 140 20 140 90 Q 128 150 20 150 Q -96 148 -104 84 Z" fill="#BBA6BC" />
        <ellipse cx={-26} cy={52} rx={13} ry={17} fill="#5E4F66" />
        <ellipse cx={62} cy={52} rx={13} ry={17} fill="#5E4F66" />
        {[-34, 50].map((ex) => (
          <g key={ex}>
            <circle cx={ex} cy={-36} r={24} fill="#fff" />
            <circle cx={ex + 5} cy={-33} r={13} fill="#2B2430" />
            <circle cx={ex + 10} cy={-39} r={5} fill="#fff" />
          </g>
        ))}
        <path d="M -60 104 Q 20 134 100 100" stroke="#5E4F66" strokeWidth={9} fill="none" strokeLinecap="round" />
        <rect x={-34} y={110} width={20} height={22} rx={5} fill="#FFF8E8" />
        <rect x={54} y={108} width={20} height={22} rx={5} fill="#FFF8E8" />
      </g>
    </g>
  );
};

export const Leopard: React.FC<XY & { flip?: boolean; leap?: boolean; run?: number }> = ({ flip, leap, run = 1, x = 0, y = 0, s = 1 }) => {
  const f = useCurrentFrame();
  const ph = f * 0.28;
  const legs = [
    [-120, 0],
    [-88, 1],
    [70, 2.6],
    [104, 3.4],
  ] as const;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${leap ? -14 : 0})`}>
      {leap ? null : <ellipse cy={4} rx={170} ry={14} fill="#000" opacity={0.2} />}
      <path
        d={`M -140 -150 Q -230 ${-150 + Math.sin(ph) * 14} -236 ${-236 + Math.sin(ph) * 16}`}
        stroke="#E0A040"
        strokeWidth={24}
        fill="none"
        strokeLinecap="round"
      />
      {legs.map(([lx, k], i) => (
        <g key={i} transform={`translate(${lx} -110) rotate(${leap ? (i < 2 ? 46 : -52) : Math.sin(ph + k) * 26 * run})`}>
          <path d="M -18 0 H 20 L 14 104 H -14 Z" fill={i % 2 ? "#E8AC4C" : "#C48A34"} />
          <ellipse cx={4} cy={106} rx={22} ry={10} fill="#F6D08A" />
        </g>
      ))}
      <path
        d="M -156 -140 Q -150 -204 -60 -198 Q 20 -190 90 -210 Q 150 -204 146 -140 Q 130 -90 20 -92 Q -140 -84 -156 -140 Z"
        fill="#F0B654"
      />
      <path d="M -152 -128 Q -20 -104 146 -136 Q 130 -90 20 -92 Q -130 -86 -152 -128 Z" fill="#F9DFA8" />
      {[
        [-110, -168],
        [-70, -150],
        [-40, -178],
        [0, -154],
        [36, -178],
        [74, -156],
        [104, -184],
        [-126, -140],
      ].map(([a, b], i) => (
        <g key={i}>
          <circle cx={a} cy={b} r={13} fill="#7A4718" />
          <circle cx={a + 2} cy={b + 1} r={6} fill="#D9973C" />
        </g>
      ))}
      <g transform={`translate(160 -210) rotate(${Math.sin(ph) * 3})`}>
        <circle cx={-42} cy={-48} r={20} fill="#C48A34" />
        <circle cx={40} cy={-52} r={20} fill="#F0B654" />
        <circle cx={40} cy={-52} r={9} fill="#7A4718" />
        <path d="M -66 -4 Q -66 -62 0 -64 Q 66 -62 66 -4 Q 60 52 0 54 Q -60 52 -66 -4 Z" fill="#F0B654" />
        <ellipse cx={14} cy={24} rx={38} ry={26} fill="#F9DFA8" />
        <path d="M 2 8 H 28 L 15 22 Z" fill="#4A2A1A" />
        <path
          d={leap ? "M -10 28 Q 14 70 40 28 Z" : "M -6 32 Q 15 46 36 32"}
          fill={leap ? "#8E2F2A" : "none"}
          stroke="#4A2A1A"
          strokeWidth={6}
          strokeLinecap="round"
        />
        {[-18, 36].map((e) => (
          <g key={e}>
            <ellipse cx={e} cy={-12} rx={13} ry={15} fill="#fff" />
            <circle cx={e + 3} cy={-10} r={8} fill="#2B2430" />
          </g>
        ))}
        {[
          [-36, -34],
          [0, -46],
          [38, -30],
        ].map(([a, b], i) => (
          <circle key={i} cx={a} cy={b} r={6} fill="#7A4718" />
        ))}
      </g>
    </g>
  );
};

export const OstrichHead: React.FC<XY & { r?: number; ko?: boolean }> = ({ r = 0, ko, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`}>
    <path d="M -18 0 Q -30 -120 -8 -200 L 26 -196 Q 6 -110 20 0 Z" fill="#E8B0A0" />
    <path d="M 6 -198 L 26 -196 Q 6 -110 20 0 H 4 Q -8 -110 6 -198 Z" fill="#C98A7C" />
    <ellipse cx={14} cy={-226} rx={50} ry={42} fill="#E8B0A0" />
    <path d="M 48 -240 Q 110 -232 118 -214 Q 80 -196 46 -206 Z" fill="#F2A23C" />
    <path d="M 50 -220 L 114 -214" stroke="#B87020" strokeWidth={5} />
    {[-14, 2, 18].map((q, i) => (
      <path
        key={q}
        d={`M ${q} -262 q ${-8 + i * 8} -30 ${-14 + i * 14} -40`}
        stroke="#4A3A34"
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
    ))}
    {ko ? (
      <path d="M 6 -246 L 34 -220 M 34 -246 L 6 -220" stroke="#2B2430" strokeWidth={9} strokeLinecap="round" />
    ) : (
      <g>
        <circle cx={20} cy={-234} r={19} fill="#fff" />
        <circle cx={26} cy={-232} r={11} fill="#2B2430" />
      </g>
    )}
  </g>
);

export const Ostrich: React.FC<XY & { flip?: boolean; run?: number }> = ({ flip, run = 1, x = 0, y = 0, s = 1 }) => {
  const f = useCurrentFrame();
  const ph = f * 0.34;
  return (
    <g transform={`translate(${x} ${y - Math.abs(Math.sin(ph)) * 18 * run}) scale(${flip ? -s : s} ${s})`}>
      {[0, Math.PI].map((k, i) => (
        <g key={i} transform={`translate(${i * 24 - 10} -210) rotate(${Math.sin(ph + k) * 34 * run})`}>
          <path d="M -9 0 H 9 L 7 200 H -7 Z" fill={i ? "#E8B0A0" : "#C98A7C"} />
          <path d="M -10 196 H 36 L 30 212 H -12 Z" fill="#8A5A4A" />
        </g>
      ))}
      <OstrichHead x={86} y={-250} />
      <path d="M -170 -290 Q -130 -380 0 -370 Q 120 -360 116 -270 Q 90 -190 -30 -196 Q -130 -200 -170 -290 Z" fill="#3A3440" />
      <path d="M -170 -290 Q -230 -330 -250 -290 Q -236 -240 -160 -250 Z" fill="#F3EBE0" />
      <path d="M -90 -300 Q -10 -350 70 -290 Q 20 -230 -70 -244 Z" fill="#544C5C" />
      <path d="M -84 -262 Q -30 -220 30 -236 L 0 -210 Q -60 -206 -84 -262 Z" fill="#F3EBE0" />
    </g>
  );
};

export const Giraffe: React.FC<XY & { flip?: boolean }> = ({ flip, x = 0, y = 0, s = 1 }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f * 0.06) * 5;
  const spots: Array<[number, number, number]> = [
    [-70, -250, 26],
    [-10, -270, 24],
    [40, -232, 22],
    [-40, -212, 20],
    [72, -320, 18],
    [90, -390, 17],
    [104, -460, 15],
    [84, -350, 12],
    [116, -520, 13],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse rx={150} ry={14} fill="#000" opacity={0.2} />
      {[-96, -62, 40, 74].map((lx, i) => (
        <g key={lx}>
          <path d={`M ${lx - 13} -210 H ${lx + 13} L ${lx + 9} 0 H ${lx - 9} Z`} fill={i % 2 ? "#F0BE5A" : "#D9A040"} />
          <rect x={lx - 11} y={-16} width={22} height={16} fill="#5A3A20" />
        </g>
      ))}
      <path d={`M -112 -250 Q -150 -200 ${-140 + sw} -150`} stroke="#D9A040" strokeWidth={9} fill="none" />
      <ellipse cx={-140 + sw} cy={-142} rx={9} ry={16} fill="#5A3A20" />
      <path
        d="M -118 -230 Q -110 -300 -20 -298 Q 50 -304 66 -340 L 96 -590 L 146 -584 L 122 -300 Q 114 -196 40 -186 H -70 Q -118 -186 -118 -230 Z"
        fill="#F0BE5A"
      />
      {spots.map(([sx, sy, r], i) => (
        <ellipse key={i} cx={sx} cy={sy} rx={r} ry={r * 0.82} fill="#A8662C" />
      ))}
      <g transform={`translate(122 -596) rotate(${sw * 0.6})`}>
        <path d="M -22 -34 V -76 M 10 -36 V -78" stroke="#D9A040" strokeWidth={11} strokeLinecap="round" />
        <circle cx={-22} cy={-80} r={11} fill="#5A3A20" />
        <circle cx={10} cy={-82} r={11} fill="#5A3A20" />
        <path d="M -46 -14 L -88 -26 L -50 -40 Z" fill="#D9A040" />
        <path d="M -48 -30 Q -10 -52 30 -30 L 98 4 Q 106 34 76 38 H 0 Q -50 34 -48 -30 Z" fill="#F0BE5A" />
        <path d="M 66 -12 L 98 4 Q 106 34 76 38 H 50 Q 72 16 66 -12 Z" fill="#E8D0A0" />
        <circle cx={6} cy={-8} r={14} fill="#fff" />
        <circle cx={10} cy={-7} r={8} fill="#2B2430" />
        <circle cx={86} cy={14} r={4} fill="#5A3A20" />
      </g>
    </g>
  );
};

/** white, ko (upside down) and steam are options. */
export const Bull: React.FC<
  XY & { flip?: boolean; white?: boolean; mood?: Mood; run?: number; ko?: boolean; steam?: boolean; look?: [number, number] }
> = ({ flip, white, mood = "angry", run = 0, ko, steam, look = [0.3, 0], x = 0, y = 0, s = 1 }) => {
  const f = useCurrentFrame();
  const ph = f * 0.42;
  const a = white ? "#F6F0E2" : "#9A5A30";
  const b = white ? "#D8CDB6" : "#7A4020";
  const c = white ? "#B8AA90" : "#5A2C16";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${ko ? -s : s})`}>
      {ko ? null : <ellipse cx={0} cy={4} rx={240} ry={18} fill="#000" opacity={0.2} />}
      <g transform={ko ? "translate(0 20)" : `translate(0 ${-Math.abs(Math.sin(ph)) * 16 * run}) rotate(${Math.sin(ph) * 2 * run})`}>
        {(
          [
            [-160, 0],
            [-110, 2],
            [60, 1],
            [112, 3],
          ] as const
        ).map(([lx, k], i) => (
          <g key={i} transform={`translate(${lx} -140) rotate(${Math.sin(ph + k * 1.6) * 30 * run})`}>
            <path d="M -26 -10 H 26 L 20 116 H -18 Z" fill={i % 2 ? b : c} />
            <path d="M -20 112 H 22 L 26 142 H -24 Z" fill="#2E1D14" />
          </g>
        ))}
        <path
          d={`M -206 -290 Q -270 -270 ${-262 + Math.sin(f * 0.12) * 16} -150`}
          stroke={b}
          strokeWidth={16}
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx={-262 + Math.sin(f * 0.12) * 16} cy={-140} rx={16} ry={28} fill={c} />
        <path
          d="M -216 -230 Q -222 -330 -120 -334 Q -20 -318 50 -372 Q 170 -400 190 -270 Q 190 -130 90 -112 H -130 Q -212 -120 -216 -230 Z"
          fill={a}
        />
        <path d="M -212 -200 Q -60 -160 60 -190 Q 150 -210 190 -270 Q 190 -130 90 -112 H -130 Q -206 -120 -212 -200 Z" fill={b} />
        <path d="M 60 -372 Q 160 -390 184 -290 Q 120 -260 70 -300 Q 40 -340 60 -372 Z" fill={c} opacity={white ? 0.5 : 0.8} />
        <g transform={`translate(196 -290) rotate(${Math.sin(f * 0.1) * 3})`}>
          <path d="M -48 -62 Q -140 -70 -128 -150 Q -96 -112 -34 -96 Z M 48 -62 Q 140 -70 128 -150 Q 96 -112 34 -96 Z" fill="#F2E6C8" />
          <path d="M -128 -150 Q -128 -124 -112 -110 L -104 -124 Z M 128 -150 Q 128 -124 112 -110 L 104 -124 Z" fill="#6A5A48" />
          <ellipse cx={-86} cy={-30} rx={34} ry={15} fill={b} transform="rotate(18 -86 -30)" />
          <ellipse cx={86} cy={-30} rx={34} ry={15} fill={b} transform="rotate(-18 86 -30)" />
          <path d="M -72 -70 Q 0 -112 72 -70 Q 84 20 54 78 Q 0 116 -54 78 Q -84 20 -72 -70 Z" fill={a} />
          <path d="M 20 -96 Q 50 -88 72 -70 Q 84 20 54 78 Q 30 98 6 100 Q 50 10 20 -96 Z" fill={b} opacity={0.7} />
          <path d="M -40 -88 q 12 30 22 4 q 10 34 22 2 q 10 32 22 0 q 6 18 16 -4 Q 0 -112 -40 -88 Z" fill={c} />
          <ellipse cy={66} rx={56} ry={38} fill="#E8A898" />
          <ellipse cx={-20} cy={60} rx={9} ry={12} fill="#6A2A2A" />
          <ellipse cx={20} cy={60} rx={9} ry={12} fill="#6A2A2A" />
          <path d="M -18 78 Q 0 118 18 78" stroke="#F4C64E" strokeWidth={9} fill="none" />
          {ko ? (
            [-30, 30].map((e) => (
              <path key={e} d={`M ${e - 16} -30 l 32 32 m 0 -32 l -32 32`} stroke="#2B2430" strokeWidth={10} strokeLinecap="round" />
            ))
          ) : (
            <Eyes y={-14} gap={31} r={25} mood={mood} look={look} ink="#2A160C" />
          )}
          {steam
            ? [-1, 1].map((k) => {
                const t = (f % 26) / 26;
                return <circle key={k} cx={k * (40 + t * 70)} cy={70 + t * 14} r={14 + t * 20} fill="#fff" opacity={0.7 * (1 - t)} />;
              })
            : null}
        </g>
      </g>
    </g>
  );
};

export const Pig: React.FC<XY & { flip?: boolean; run?: number; seed?: number; c?: string }> = ({
  flip,
  run = 1,
  seed = 0,
  c = "#F2A0A8",
  x = 0,
  y = 0,
  s = 1,
}) => {
  const f = useCurrentFrame() + seed * 13;
  const ph = f * 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cy={2} rx={110} ry={12} fill="#000" opacity={0.2} />
      <g transform={`translate(0 ${-Math.abs(Math.sin(ph)) * 18 * run})`}>
        {[-62, -30, 34, 64].map((lx, i) => (
          <path
            key={lx}
            transform={`translate(${lx} -46) rotate(${Math.sin(ph + i * 1.6) * 28 * run})`}
            d="M -13 0 H 13 L 10 46 H -10 Z"
            fill={i % 2 ? "#D97F8A" : "#C76E7A"}
          />
        ))}
        <path
          d="M -104 -104 q -34 -10 -22 -30 q 16 -8 12 14 q -8 16 -26 6"
          stroke="#D97F8A"
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cy={-92} rx={112} ry={72} fill={c} />
        <path d="M -106 -70 Q 0 -30 108 -76 Q 90 -20 0 -20 Q -86 -20 -106 -70 Z" fill="#D97F8A" opacity={0.7} />
        <g transform="translate(92 -120)">
          <circle r={56} fill={c} />
          <path d="M -34 -40 L -44 -88 L 0 -56 Z M 20 -52 L 44 -90 L 48 -36 Z" fill="#D97F8A" />
          <ellipse cx={40} cy={14} rx={27} ry={22} fill="#E07F8C" />
          <circle cx={33} cy={14} r={5} fill="#7A2A3A" />
          <circle cx={49} cy={14} r={5} fill="#7A2A3A" />
          {[-10, 26].map((e) => (
            <g key={e}>
              <circle cx={e} cy={-14} r={12} fill="#fff" />
              <circle cx={e + 4} cy={-13} r={7} fill="#2B2430" />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
};

export const Cat: React.FC<XY & { c?: string; eye?: string; look?: number; seed?: number }> = ({
  c = "#2A2036",
  eye = "#C8F04E",
  look = 0,
  seed = 0,
  ...p
}) => {
  const f = useCurrentFrame() + seed * 37;
  const bl = f % 120 > 112 ? 0.1 : 1;
  return (
    <g transform={at(p)}>
      <path d={`M 90 -30 Q 190 -30 ${176 + Math.sin(f * 0.09) * 20} -150`} stroke={c} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M -110 0 Q -120 -170 -50 -220 H 50 Q 120 -170 110 0 Z" fill={c} />
      <path d="M 20 -220 H 50 Q 120 -170 110 0 H 50 Q 80 -120 20 -220 Z" fill="#000" opacity={0.18} />
      <ellipse cx={-46} cy={-8} rx={34} ry={18} fill={c} />
      <ellipse cx={46} cy={-8} rx={34} ry={18} fill={c} />
      {[-46, 46].map((x) => (
        <path key={x} d={`M ${x - 12} -4 v 10 M ${x} -4 v 12 M ${x + 12} -4 v 10`} stroke="#F6F1E2" strokeWidth={5} strokeLinecap="round" />
      ))}
      <g transform={`translate(0 -270) rotate(${Math.sin(f * 0.05) * 4})`}>
        <path d="M -98 -30 L -104 -140 L -34 -86 Q 0 -96 34 -86 L 104 -140 L 98 -30 Q 100 70 0 78 Q -100 70 -98 -30 Z" fill={c} />
        <path d="M -88 -64 L -90 -116 L -54 -84 Z M 88 -64 L 90 -116 L 54 -84 Z" fill="#7A4A6A" />
        {[-42, 42].map((x) => (
          <g key={x} transform={`translate(${x} -14) scale(1 ${bl})`}>
            <ellipse rx={34} ry={30} fill={eye} opacity={0.3} />
            <ellipse rx={27} ry={24} fill={eye} />
            <ellipse cx={look * 8} rx={6} ry={21} fill="#1A1020" />
          </g>
        ))}
        <path d="M -10 24 H 10 L 0 36 Z" fill="#E88AA0" />
        <path d="M -34 48 Q -14 58 0 40 Q 14 58 34 48" stroke="#F6F1E2" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M -20 53 l 6 18 l 6 -16 Z M 20 53 l -6 18 l -6 -16 Z" fill="#F6F1E2" />
      </g>
    </g>
  );
};

export const Monkey: React.FC<XY & { hang?: boolean; mood?: "grin" | "shock" }> = ({ hang, mood = "grin", ...p }) => {
  const f = useCurrentFrame();
  const sw = hang ? Math.sin(f * 0.06) * 12 : 0;
  return (
    <g transform={`${at(p)} rotate(${sw})`}>
      {hang ? <path d="M 0 -520 Q 14 -260 6 0" stroke="#3F9250" strokeWidth={13} fill="none" /> : null}
      <g transform={hang ? "translate(0 110)" : "translate(0 -120)"}>
        <path
          d={`M 40 60 Q 150 90 140 -10 Q 132 -70 180 ${-60 + Math.sin(f * 0.1) * 10}`}
          stroke="#4A3428"
          strokeWidth={18}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={hang ? "M -30 -20 Q -60 -90 -4 -120 M 32 -20 Q 60 -90 8 -130" : "M -36 0 Q -96 30 -80 80 M 38 0 Q 96 -20 90 -80"}
          stroke="#5E4434"
          strokeWidth={24}
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cy={30} rx={54} ry={66} fill="#5E4434" />
        <ellipse cy={40} rx={34} ry={46} fill="#C9A07A" />
        <path d="M -34 80 Q -60 116 -36 126 M 34 80 Q 60 116 36 126" stroke="#4A3428" strokeWidth={22} fill="none" strokeLinecap="round" />
        <circle cx={-56} cy={-64} r={20} fill="#C9A07A" />
        <circle cx={56} cy={-64} r={20} fill="#C9A07A" />
        <ellipse cy={-68} rx={56} ry={52} fill="#5E4434" />
        <path d="M -42 -72 Q -30 -104 0 -84 Q 30 -104 42 -72 Q 46 -26 0 -24 Q -46 -26 -42 -72 Z" fill="#E3BE98" />
        {[-17, 17].map((x) => (
          <g key={x}>
            <circle cx={x} cy={-68} r={mood === "shock" ? 15 : 12} fill="#fff" />
            <circle cx={x + 2} cy={-67} r={6} fill="#241C20" />
          </g>
        ))}
        <path
          d={mood === "shock" ? "M -9 -42 a 10 9 0 1 0 18 0 a 10 9 0 1 0 -18 0 Z" : "M -20 -46 Q 0 -26 20 -46 Q 0 -40 -20 -46 Z"}
          fill="#7A2E2A"
        />
      </g>
    </g>
  );
};

export const Macaw: React.FC<XY & { flip?: boolean; tail?: number; fly?: boolean }> = ({ flip, tail = 1, fly, ...p }) => {
  const f = useCurrentFrame();
  const wing = fly ? Math.sin(f * 0.4) * 50 : Math.sin(f * 0.06) * 3;
  return (
    <g transform={`${at(p)} scale(${flip ? -1 : 1} 1)`}>
      {["#2F6FB0", "#F4C23C", "#E8322A", "#2F6FB0", "#E8322A"].map((c, i) => (
        <path
          key={i}
          d="M -8 0 Q -20 110 0 200 Q 16 110 10 0 Z"
          fill={c}
          transform={`translate(-22 40) rotate(${(i - 2) * 9 * tail + 14})`}
        />
      ))}
      <path d="M -54 40 Q -66 -70 10 -110 Q 74 -100 58 -10 Q 40 70 -20 72 Q -48 66 -54 40 Z" fill="#E8322A" />
      <g transform={`rotate(${wing} -20 -40)`}>
        <path d="M -40 -50 Q 10 -60 20 -10 Q 0 60 -50 96 Q -76 30 -40 -50 Z" fill="#C2261F" />
        <path d="M -52 4 Q -10 0 10 14 Q -4 44 -30 66 Q -58 40 -52 4 Z" fill="#F4C23C" />
        <path d="M -58 40 Q -34 40 -22 54 Q -36 80 -50 96 Q -64 70 -58 40 Z" fill="#2F6FB0" />
      </g>
      <path d="M 10 -110 Q 60 -112 60 -66 Q 40 -50 14 -62 Q -2 -90 10 -110 Z" fill="#FFF3E0" />
      <circle cx={32} cy={-84} r={8} fill="#241C20" />
      <circle cx={35} cy={-87} r={3} fill="#fff" />
      <path d="M 52 -96 Q 98 -92 84 -36 Q 70 -60 50 -62 Z" fill="#3A3440" />
    </g>
  );
};

/** spear pins one through it for comedy; off by default. */
export const Owl: React.FC<XY & { spear?: boolean }> = ({ spear = true, ...p }) => {
  const f = useCurrentFrame();
  const blink = f % 120 > 112 ? 0.1 : 1;
  return (
    <g transform={at(p)}>
      <path
        d="M -170 -30 Q -210 -250 -110 -350 L -120 -440 L -50 -392 Q 0 -404 50 -392 L 120 -440 L 110 -350 Q 210 -250 170 -30 Q 90 30 0 30 Q -90 30 -170 -30 Z"
        fill="#8A5A34"
      />
      <path d="M 60 -390 L 120 -440 L 110 -350 Q 210 -250 170 -30 Q 120 10 60 24 Q 130 -180 60 -390 Z" fill="#6B4426" />
      <path d="M -100 -20 Q -120 -190 0 -210 Q 120 -190 100 -20 Q 0 30 -100 -20 Z" fill="#E3C08A" />
      {range(9).map((i) => (
        <path
          key={i}
          d="M -14 0 L 0 18 L 14 0"
          stroke="#A9713D"
          strokeWidth={8}
          fill="none"
          strokeLinecap="round"
          transform={`translate(${-54 + (i % 3) * 54} ${-150 + Math.floor(i / 3) * 46})`}
        />
      ))}
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${k * 58} -300)`}>
          <circle r={66} fill="#E3C08A" />
          <g transform={`scale(1 ${blink})`}>
            <circle r={46} fill="#FFD23F" />
            <circle r={24} fill="#241C20" />
            <circle cx={9} cy={-9} r={8} fill="#fff" />
          </g>
          <path
            d="M -52 -46 L 40 -62"
            stroke="#4A2E1C"
            strokeWidth={15}
            strokeLinecap="round"
            transform={k > 0 ? "scale(-1 1)" : undefined}
          />
        </g>
      ))}
      <path d="M -18 -280 H 18 L 0 -236 Z" fill="#F2A23C" />
      {spear ? (
        <g transform={`rotate(${18 + Math.sin(f * 0.07) * 4} 180 -140)`}>
          <path d="M 180 40 V -420" stroke="#C9A06A" strokeWidth={15} strokeLinecap="round" />
          <path d="M 158 -410 L 180 -490 L 202 -410 Z" fill="#3E4652" />
          <path d="M 196 -10 V -230 q 0 -24 -16 -24" stroke="#E8322A" strokeWidth={16} fill="none" strokeLinecap="round" />
          <circle cx={180} cy={-140} r={34} fill="#8A5A34" />
        </g>
      ) : null}
      <path
        d="M -60 26 l -20 26 m 20 -26 v 30 m 0 -30 l 20 26 M 60 26 l -20 26 m 20 -26 v 30 m 0 -30 l 20 26"
        stroke="#F2A23C"
        strokeWidth={11}
        strokeLinecap="round"
      />
    </g>
  );
};

export const GiantSnake: React.FC<XY & { k?: number; flip?: boolean; ko?: boolean; mood?: "evil" | "worried" }> = ({
  k = 1,
  flip,
  ko,
  mood = "evil",
  ...p
}) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f * 0.06) * 18;
  const body = `M -200 0 Q 160 -30 130 -170 Q 90 -290 -50 -330 Q -130 -400 ${-40 + sw} -500`;
  return (
    <g transform={`${at(p)} scale(${flip ? -1 : 1} ${Math.max(0.001, k)})`}>
      <ellipse cx={0} cy={6} rx={270} ry={34} fill="#000" opacity={0.2} />
      <path d="M -250 -20 Q 0 -90 250 -20 Q 260 40 0 44 Q -260 40 -250 -20 Z" fill="#2C6A38" />
      <path d="M -190 -60 Q 0 -120 190 -60 Q 190 -14 0 -10 Q -190 -14 -190 -60 Z" fill="#3E8E4A" />
      <path d={body} stroke="#3E8E4A" strokeWidth={112} fill="none" strokeLinecap="round" />
      <path d={body} stroke="#F2E3B0" strokeWidth={40} fill="none" strokeDasharray="26 14" transform="translate(22 6)" opacity={0.85} />
      <path
        d={body}
        stroke="#2C6A38"
        strokeWidth={30}
        fill="none"
        strokeDasharray="4 60"
        strokeLinecap="round"
        transform="translate(-26 -6)"
      />
      <g transform={`translate(${-10 + sw} -560) rotate(${ko ? 24 : sw * 0.3})`}>
        <path
          d={`M 80 26 q 60 6 ${100 + Math.sin(f * 0.4) * 14} -6 l 26 -18 m -26 18 l 26 14`}
          stroke="#E8322A"
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
        />
        <path d="M -110 -20 Q -100 -110 10 -106 Q 130 -90 150 -10 Q 130 50 20 56 Q -100 60 -110 -20 Z" fill="#5EB45E" />
        <path d="M -92 14 Q 30 34 148 4 Q 120 52 20 56 Q -70 60 -92 14 Z" fill="#F2E3B0" />
        <path d="M 90 22 l 10 40 l 14 -42 Z M 44 26 l 10 34 l 14 -36 Z" fill="#fff" />
        {[-8, 74].map((x) =>
          ko ? (
            <path key={x} d={`M ${x - 16} -58 l 32 32 m 0 -32 l -32 32`} stroke="#241C20" strokeWidth={10} strokeLinecap="round" />
          ) : (
            <g key={x}>
              <ellipse cx={x} cy={-44} rx={26} ry={mood === "evil" ? 24 : 30} fill="#FFE27A" />
              <ellipse cx={x + 4} cy={-42} rx={7} ry={20} fill="#241C20" />
              <path
                d={mood === "evil" ? `M ${x - 30} ${x > 30 ? -58 : -78} L ${x + 30} ${x > 30 ? -78 : -58}` : `M ${x - 30} -78 H ${x + 26}`}
                stroke="#2C6A38"
                strokeWidth={13}
                strokeLinecap="round"
              />
            </g>
          ),
        )}
        <path d="M -60 -90 L -76 -170 L -30 -130 L 0 -190 L 34 -132 L 80 -170 L 66 -92 Q 0 -118 -60 -90 Z" fill="#F4C64E" />
        {[-30, 0, 34].map((x) => (
          <circle key={x} cx={x} cy={-116} r={9} fill="#E8322A" />
        ))}
      </g>
    </g>
  );
};

export const RedBird: React.FC<XY & { flip?: boolean; puff?: boolean; seed?: number }> = ({
  flip,
  puff,
  seed = 0,
  x = 0,
  y = 0,
  s = 1,
}) => {
  const f = useCurrentFrame() + seed * 9;
  const w = Math.sin(f * 0.7) * 34;
  return (
    <g transform={`translate(${x} ${y + Math.sin(f * 0.14) * 14}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -60 -10 L -126 -36 L -112 10 L -126 40 Z" fill="#9A1E2A" />
      <ellipse rx={74} ry={62} fill="#D8322E" />
      <ellipse cx={14} cy={20} rx={46} ry={36} fill="#F28A6A" />
      <path d={`M -34 -14 Q -20 ${-80 - w} 34 ${-70 - w} Q 30 -20 10 4 Z`} fill="#A82230" />
      <path d="M 66 -14 L 112 2 L 66 16 Z" fill="#F4B03E" />
      <circle cx={34} cy={-20} r={17} fill="#fff" />
      <circle cx={39} cy={-18} r={9} fill="#2B2430" />
      <path d="M 14 -46 L 54 -32" stroke="#5A0E18" strokeWidth={9} strokeLinecap="round" />
      {puff
        ? range(4).map((i) => {
            const t = ((f + i * 10) % 40) / 40;
            return (
              <circle
                key={i}
                cx={120 + t * 170}
                cy={10 + t * 60 + Math.sin(i * 2 + f * 0.1) * 12}
                r={14 + t * 36}
                fill="#A8C83E"
                opacity={0.75 * (1 - t)}
              />
            );
          })
        : null}
    </g>
  );
};

/** One body, three heads that do not agree. */
export const ThreeHeadedMonster: React.FC<XY & { roar?: number }> = ({ roar = 0, ...p }) => {
  const f = useCurrentFrame();
  const heads: Array<[number, number, number, string, Mood]> = [
    [-250, -640, -14, "#7A4E9A", "angry"],
    [250, -620, 14, "#5E6FB0", "worried"],
    [0, -760, 0, "#8E3A6A", "smug"],
  ];
  return (
    <g transform={at(p)}>
      <ellipse rx={330} ry={26} fill="#000" opacity={0.25} />
      <path d="M -250 0 Q -300 -330 -120 -400 H 120 Q 300 -330 250 0 Z" fill="#6A3A7E" />
      <path d="M 60 -400 H 120 Q 300 -330 250 0 H 100 Q 190 -200 60 -400 Z" fill="#4E2862" />
      <ellipse cy={-150} rx={130} ry={150} fill="#C89ACB" opacity={0.6} />
      {range(4).map((i) => (
        <path
          key={i}
          d={`M ${-100 + i * 8} ${-230 + i * 50} Q 0 ${-200 + i * 50} ${100 - i * 8} ${-230 + i * 50}`}
          stroke="#6A3A7E"
          strokeWidth={8}
          fill="none"
        />
      ))}
      {[-170, 170].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={-14} rx={90} ry={34} fill="#5A2E6C" />
          {[-46, 0, 46].map((t) => (
            <path key={t} d={`M ${x + t - 14} -4 l 14 26 l 14 -26 Z`} fill="#F6F1E2" />
          ))}
        </g>
      ))}
      {heads.map(([x, y, r, c, m], i) => {
        const sw = Math.sin(f * 0.08 + i * 2) * 14;
        return (
          <g key={i}>
            <path
              d={`M ${x * 0.45} -370 Q ${x * 0.6 + sw} ${(y - 370) / 2} ${x + sw} ${y + 40}`}
              stroke={c}
              strokeWidth={96}
              fill="none"
              strokeLinecap="round"
            />
            <g transform={`translate(${x + sw} ${y}) rotate(${r + sw * 0.4})`}>
              <path d="M -80 -84 L -108 -176 L -40 -110 Z M 80 -84 L 108 -176 L 40 -110 Z" fill="#F2E6C8" />
              <path d="M -118 -30 Q -118 -124 0 -128 Q 118 -124 118 -30 Q 130 96 0 104 Q -130 96 -118 -30 Z" fill={c} />
              <path d="M 40 -122 Q 118 -110 118 -30 Q 130 96 0 104 Q 96 20 40 -122 Z" fill="#000" opacity={0.15} />
              <Eyes y={-34} gap={46} r={36} mood={m} look={[Math.sin(f * 0.05 + i) * 0.8, 0]} ink="#241030" white="#FFE27A" />
              <path
                d={`M -72 34 Q 0 ${20 - roar * 10} 72 34 Q 66 ${54 + roar * 50} 0 ${58 + roar * 56} Q -66 ${54 + roar * 50} -72 34 Z`}
                fill="#2A0A18"
              />
              {range(6).map((t) => (
                <path key={t} d={`M ${-62 + t * 21} 31 l 10 22 l 10 -22 Z`} fill="#F6F1E2" />
              ))}
            </g>
          </g>
        );
      })}
    </g>
  );
};

export const Ghost: React.FC<XY & { seed?: number; mood?: Mood; hat?: boolean }> = ({
  seed = 0,
  mood = "shock",
  hat,
  x = 0,
  y = 0,
  s = 1,
}) => {
  const f = useCurrentFrame() + seed * 31;
  const w = (i: number) => Math.sin(f * 0.12 + i) * 12;
  return (
    <g transform={`translate(${x} ${y + Math.sin(f * 0.07) * 18}) scale(${s})`} opacity={0.9}>
      <path
        d={`M -100 0 Q -112 -250 0 -262 Q 112 -250 100 0 Q ${80 + w(0)} 40 60 4 Q ${36 + w(1)} 44 16 6 Q ${-8 + w(2)} 46 -26 4 Q ${-50 + w(3)} 42 -66 4 Q ${-86 + w(4)} 36 -100 0 Z`}
        fill="#EAF2FF"
      />
      <path d="M 30 -258 Q 112 -240 100 0 Q 90 24 72 20 Q 84 -140 30 -258 Z" fill="#B9C8EC" />
      <Eyes y={-164} gap={36} r={28} mood={mood} look={[0, 0]} ink="#6A7AA8" />
      <ellipse cy={-96} rx={20} ry={26} fill="#4A5688" />
      {hat ? <path d="M -70 -240 H 70 L 40 -258 Q 30 -330 -10 -350 Q -40 -320 -44 -258 Z" fill="#5E7A3E" /> : null}
    </g>
  );
};
