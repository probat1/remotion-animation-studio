import React from "react";
import { random, useCurrentFrame } from "remotion";
import { FONTS } from "../theme";
import { Horse } from "./AnimalsA";
import { Block } from "./HistoryProps";
import { Flame } from "./Nature";
import { Mood, XY, at, range } from "./Shapes";

/* =============================================================================
 * Boats, a chariot, a plane and film gear.
 * ========================================================================== */

export const SailingGalley: React.FC<XY & { burn?: number; seed?: string; flip?: boolean }> = ({
  burn = 0,
  seed = "rs",
  flip,
  x = 0,
  y = 0,
  s = 1,
}) => {
  const f = useCurrentFrame() + random(seed) * 70;
  const dark = burn > 0.5;
  const sway = Math.sin(f * 0.06) * 10;
  return (
    <g transform={`translate(${x} ${y + Math.sin(f * 0.06) * 8}) rotate(${Math.sin(f * 0.045) * 1.6}) scale(${flip ? -s : s} ${s})`}>
      <rect x={-8} y={-520} width={18} height={470} fill="#6E4524" />
      <path
        d={`M -170 -500 H 170 Q ${206 + sway} -360 168 -210 H -168 Q ${-130 + sway} -360 -170 -500 Z`}
        fill={dark ? "#8E6A50" : "#F3E3C2"}
      />
      <path d={`M -40 -500 H 40 Q ${76 + sway} -360 40 -210 H -40 Q ${-4 + sway} -360 -40 -500 Z`} fill={dark ? "#6E2A22" : "#B3282A"} />
      <rect x={-186} y={-512} width={372} height={16} rx={8} fill="#6E4524" />
      <path
        d="M -300 -140 Q -270 -40 -200 -44 H 210 Q 296 -40 330 -170 Q 356 -160 350 -120 Q 322 50 200 56 H -190 Q -310 40 -326 -120 Z"
        fill={dark ? "#6E4024" : "#A8683A"}
      />
      <path d="M -250 0 Q -226 44 -190 56 H 200 Q 286 46 326 -40 Q 276 8 210 6 H -200 Z" fill={dark ? "#4A2A1A" : "#7E4A26"} />
      <path d="M -240 -64 H 250 V -44 H -240 Z" fill="#B3282A" />
      {[-150, -50, 50, 150].map((q) => (
        <circle key={q} cx={q} cy={-18} r={14} fill="#F4C64E" />
      ))}
      {burn > 0 ? (
        <g opacity={Math.min(1, burn * 2)}>
          <Flame x={-150} y={-60} s={1.3 * burn} seed={`${seed}a`} />
          <Flame x={20} y={-70} s={1.9 * burn} seed={`${seed}b`} />
          <Flame x={190} y={-60} s={1.2 * burn} seed={`${seed}c`} />
          <Flame x={10} y={-420} s={1.1 * burn} seed={`${seed}d`} />
        </g>
      ) : null}
    </g>
  );
};

export const RiverBoat: React.FC<XY & { load?: number; flip?: boolean; sail?: number; children?: React.ReactNode }> = ({
  load = 1,
  flip,
  sail = 1,
  children,
  x = 0,
  y = 0,
  s = 1,
}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y + Math.sin(f * 0.06) * 7}) rotate(${Math.sin(f * 0.045) * 1.2}) scale(${flip ? -s : s} ${s})`}>
      <rect x={-8} y={-560} width={18} height={500} fill="#7A5232" />
      {sail > 0 ? (
        <g>
          <path
            d={`M -170 -540 H 170 Q ${200 + Math.sin(f * 0.05) * 10} -400 170 -250 H -170 Q ${-140 + Math.sin(f * 0.05) * 10} -400 -170 -540 Z`}
            fill="#F7EFDA"
          />
          <path d={`M 60 -540 H 170 Q ${200 + Math.sin(f * 0.05) * 10} -400 170 -250 H 70 Q 100 -400 60 -540 Z`} fill="#DCCFAE" />
          <rect x={-184} y={-552} width={368} height={16} rx={8} fill="#7A5232" />
          <rect x={-184} y={-256} width={368} height={16} rx={8} fill="#7A5232" />
          <circle cx={0} cy={-396} r={46} fill="#D9572E" />
          <path d="M -120 -396 Q -80 -420 -52 -404 M 120 -396 Q 80 -420 52 -404" stroke="#D9572E" strokeWidth={12} fill="none" />
        </g>
      ) : null}
      {load > 0.01 ? (
        <g opacity={load}>
          <Block x={150} y={-46} s={0.8} white />
        </g>
      ) : null}
      {children}
      <path
        d="M -330 -150 Q -300 -40 -220 -44 H 230 Q 320 -44 350 -170 Q 372 -160 366 -130 Q 340 50 210 56 H -200 Q -330 40 -352 -130 Z"
        fill="#B07A44"
      />
      <path d="M -262 0 Q -240 44 -200 56 H 210 Q 300 46 340 -40 Q 290 8 220 6 H -210 Z" fill="#85572D" />
      <path d="M 350 -170 Q 330 -210 366 -226 Q 396 -220 382 -188 Q 372 -178 366 -130 Z" fill="#D9A441" />
      {[-140, -40, 60, 160].map((x2) => (
        <path key={x2} d={`M ${x2} -40 V 50`} stroke="#6E4524" strokeWidth={6} opacity={0.6} />
      ))}
    </g>
  );
};

export const TallShip: React.FC<XY> = (p) => {
  const f = useCurrentFrame();
  return (
    <g transform={`${at(p)} rotate(${Math.sin(f * 0.05) * 3})`}>
      {[-170, 20, 200].map((x, i) => (
        <g key={x}>
          <rect x={x - 9} y={-620 + i * 20} width={18} height={560} fill="#5E3820" />
          {[0, 1, 2].map((r) => (
            <path
              key={r}
              d={`M ${x - 84 + r * 14} ${-280 - r * 130} Q ${x + 20} ${-300 - r * 130} ${x + 84 - r * 14} ${-280 - r * 130} L ${x + 76 - r * 14} ${-390 - r * 100} Q ${x + 10} ${-404 - r * 100} ${x - 76 + r * 14} ${-390 - r * 100} Z`}
              fill={r % 2 ? "#E8DCC0" : "#F6F1E2"}
            />
          ))}
        </g>
      ))}
      <path d="M -360 -130 H 330 L 460 -190 Q 400 30 300 50 H -260 Q -350 20 -360 -130 Z" fill="#7A4B28" />
      <path d="M -354 -90 H 372 L 350 -40 H -336 Z" fill="#F4E6C8" />
      <path d="M -320 0 H 330 Q 312 46 300 50 H -260 Q -300 36 -320 0 Z" fill="#5E3820" />
      <path d="M 20 -640 l 74 22 l -74 24 Z" fill="#3E9250" />
    </g>
  );
};

export const Chariot: React.FC<XY & { c?: string; cloth?: string; horse?: [string, string]; children?: React.ReactNode }> = ({
  c = "#C8344A",
  cloth,
  horse = ["#A5653A", "#7C4524"],
  children,
  ...p
}) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <Horse x={230} cloth={cloth} c={horse[0]} d={horse[1]} />
      <path d="M -120 -110 L 200 -210" stroke="#6E4024" strokeWidth={14} strokeLinecap="round" />
      <g transform={`translate(-190 ${Math.sin(f * 0.4) * 5})`}>
        <g transform="translate(0 -60)">{children}</g>
        <path d="M -90 -70 H 90 Q 110 -170 84 -230 Q 50 -190 -70 -196 Q -100 -150 -90 -70 Z" fill={c} />
        <path d="M 84 -230 Q 50 -190 -70 -196 L -72 -178 Q 50 -172 90 -212 Z" fill="#F4C64E" />
        <g transform={`translate(-10 -62) rotate(${f * 14})`}>
          <circle r={66} fill="#F4C64E" />
          <circle r={50} fill="#6E4024" />
          <path d="M 0 -54 V 54 M -54 0 H 54 M -38 -38 L 38 38 M 38 -38 L -38 38" stroke="#F4C64E" strokeWidth={10} />
          <circle r={14} fill="#F4C64E" />
        </g>
      </g>
    </g>
  );
};

export const PropPlane: React.FC<XY> = (p) => {
  const f = useCurrentFrame();
  return (
    <g transform={`${at(p)} rotate(${Math.sin(f * 0.05) * 2})`}>
      <path d="M -190 -20 L -230 -100 H -180 L -130 -30 Z" fill="#E8553E" />
      <path d="M -200 0 Q -190 -46 -60 -56 H 90 Q 180 -40 190 4 Q 160 40 20 40 Q -140 40 -200 0 Z" fill="#F6F1E6" />
      <path d="M -198 6 Q 0 26 190 4 Q 160 40 20 40 Q -140 40 -198 6 Z" fill="#CFC6B6" />
      <path d="M 70 -54 Q 140 -50 160 -20 H 74 Z" fill="#5EA8D0" />
      <path d="M -200 -4 H 188 V 8 H -200 Z" fill="#E8553E" />
      <path d="M -50 -70 H 80 L 60 -52 H -40 Z" fill="#D9D0C0" />
      <path d="M 192 -60 V 66" stroke="#3A3440" strokeWidth={9} opacity={0.3 + 0.5 * Math.abs(Math.sin(f * 1.4))} />
      <circle cx={192} cy={2} r={12} fill="#3A3440" />
      {[-100, 90].map((x) => (
        <g key={x}>
          <path d={`M ${x} 34 v 34`} stroke="#8E98A4" strokeWidth={9} />
          <circle cx={x} cy={74} r={17} fill="#2B2430" />
        </g>
      ))}
    </g>
  );
};

export const FilmCamera: React.FC<XY> = (p) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <path d="M 0 -300 L -130 0 M 0 -300 L 130 0 M 0 -300 V 0" stroke="#3A3440" strokeWidth={20} strokeLinecap="round" />
      <rect x={-130} y={-450} width={250} height={150} rx={18} fill="#4A4654" />
      <path d="M 120 -410 L 210 -440 V -310 L 120 -340 Z" fill="#2B2834" />
      <rect x={-100} y={-420} width={90} height={60} rx={8} fill="#8FD0E8" />
      {[-70, 60].map((x) => (
        <g key={x} transform={`translate(${x} -510) rotate(${f * 3})`}>
          <circle r={72} fill="#2B2834" />
          {range(5).map((i) => (
            <circle key={i} cx={Math.cos((i * 6.28) / 5) * 38} cy={Math.sin((i * 6.28) / 5) * 38} r={14} fill="#7A7488" />
          ))}
          <circle r={11} fill="#7A7488" />
        </g>
      ))}
    </g>
  );
};

export const Clapper: React.FC<XY & { snap: number; label: string }> = ({ snap, label, ...p }) => (
  <g transform={at(p)}>
    <rect x={-190} y={-90} width={380} height={250} rx={16} fill="#2B2834" stroke="#8E8CB0" strokeWidth={8} />
    <text textAnchor="middle" y={76} fontFamily={FONTS.display} fontSize={140} fill="#fff">
      {label}
    </text>
    <g transform={`translate(-190 -90) rotate(${-26 * (1 - snap)})`}>
      <rect y={-62} width={380} height={60} rx={10} fill="#F6F1E6" />
      {range(5).map((i) => (
        <path key={i} d={`M ${20 + i * 76} -62 h 38 l -26 60 h -38 Z`} fill="#2B2834" />
      ))}
    </g>
  </g>
);
