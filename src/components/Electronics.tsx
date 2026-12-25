import React from "react";
import { useCurrentFrame } from "remotion";
import { XY, at, range } from "./Shapes";

/* =============================================================================
 * Electronics parts, all centred on their origin and about 300 px wide.
 * Legs and wires are grey, so parts look right next to each other.
 * ========================================================================== */
type P = XY & { r?: number };
const G: React.FC<P & { children: React.ReactNode }> = ({ r = 0, children, ...p }) => <g transform={`${at(p)} rotate(${r})`}>{children}</g>;
const LEG = "#9AA3AE";
const Leg: React.FC<{ d: string }> = ({ d }) => (
  <path d={d} stroke={LEG} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />
);

/** A block battery: small + terminal and wider - terminal on top. */
export const Battery: React.FC<P & { volts?: string }> = ({ volts = "9V", ...p }) => (
  <G {...p}>
    <rect x={-72} y={-168} width={48} height={34} rx={8} fill="#C9D0D8" />
    <path d="M 20 -134 L 14 -168 H 82 L 76 -134 Z" fill="#AEB7C1" />
    <rect x={-105} y={-138} width={210} height={300} rx={22} fill="#2B3040" />
    <path d="M -105 -40 H 105 V 140 Q 105 162 83 162 H -83 Q -105 162 -105 140 Z" fill="#E8A33A" />
    <rect x={62} y={-138} width={43} height={300} rx={20} fill="#000" opacity={0.14} />
    <path d="M -72 -88 H -24 M -48 -112 V -64 M 26 -88 H 70" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
    <text y={92} textAnchor="middle" fontFamily="Anton" fontSize={104} fill="#2B3040">
      {volts}
    </text>
  </G>
);

/** Four-band resistor. The default bands read orange, white, brown, gold: 390 ohms, 5%. */
export const Resistor: React.FC<P & { bands?: [string, string, string, string] }> = ({
  bands = ["#E87A1E", "#F6F6F2", "#7A4A26", "#C99A2E"],
  ...p
}) => (
  <G {...p}>
    <Leg d="M -190 0 H 190" />
    <path
      d="M -112 -52 Q -84 -62 -62 -44 H 62 Q 84 -62 112 -52 Q 130 -42 130 0 Q 130 42 112 52 Q 84 62 62 44 H -62 Q -84 62 -112 52 Q -130 42 -130 0 Q -130 -42 -112 -52 Z"
      fill="#E3C79A"
    />
    <path d="M -128 14 Q -126 44 -112 52 Q -84 62 -62 44 H 62 Q 84 62 112 52 Q 126 44 128 14 Z" fill="#000" opacity={0.12} />
    <rect x={-104} y={-54} width={22} height={108} fill={bands[0]} />
    <rect x={-48} y={-44} width={22} height={88} fill={bands[1]} />
    <rect x={-6} y={-44} width={22} height={88} fill={bands[2]} />
    <rect x={82} y={-54} width={22} height={108} fill={bands[3]} />
  </G>
);

/** An LED. The long leg is the + side. `on` makes it glow, `burnt` breaks it. */
export const Led: React.FC<P & { c?: string; on?: boolean; burnt?: boolean }> = ({ c = "#F0483E", on = true, burnt, ...p }) => {
  const f = useCurrentFrame();
  const pulse = 1 + Math.sin(f * 0.12) * 0.05;
  const body = burnt ? "#5A5350" : c;
  return (
    <G {...p}>
      {on && !burnt ? (
        <>
          <circle cy={-60} r={170 * pulse} fill={c} opacity={0.16} />
          <circle cy={-60} r={128 * pulse} fill={c} opacity={0.2} />
        </>
      ) : null}
      <Leg d="M -28 40 V 128 M 28 40 V 96 L 40 108 V 176" />
      <path d="M -72 30 V -72 A 72 72 0 0 1 72 -72 V 30 Z" fill={body} />
      <path d="M 40 30 V -72 A 72 72 0 0 0 14 -142 A 72 72 0 0 1 72 -72 V 30 Z" fill="#000" opacity={0.14} />
      <path
        d="M -44 -14 V -76 A 44 44 0 0 1 -22 -112"
        stroke="#fff"
        strokeWidth={13}
        strokeLinecap="round"
        fill="none"
        opacity={burnt ? 0.25 : 0.65}
      />
      <rect x={-86} y={24} width={172} height={26} rx={9} fill={body} />
      <rect x={-86} y={24} width={172} height={26} rx={9} fill="#000" opacity={0.18} />
      {burnt ? (
        <>
          <path d="M -10 -128 L 10 -92 L -14 -66 L 12 -30" stroke="#1E1A1A" strokeWidth={9} fill="none" strokeLinejoin="round" />
          {range(3).map((i) => {
            const t = ((f + i * 30) % 90) / 90;
            return (
              <circle key={i} cx={Math.sin(t * 6 + i) * 18} cy={-150 - t * 90} r={14 + t * 20} fill="#8A8784" opacity={0.6 * (1 - t)} />
            );
          })}
        </>
      ) : null}
    </G>
  );
};

/** A round can capacitor. The light stripe marks the - leg. */
export const Capacitor: React.FC<P> = (p) => (
  <G {...p}>
    <Leg d="M -36 90 V 176 M 36 90 V 150" />
    <path d="M -90 -120 V 96 Q -90 112 -74 112 H 74 Q 90 112 90 96 V -120 Z" fill="#2F5FA8" />
    <path d="M 42 -120 H 90 V 96 Q 90 112 74 112 H 42 Z" fill="#DCE4EE" />
    <path d="M 56 -60 H 78 M 56 0 H 78 M 56 60 H 78" stroke="#2F5FA8" strokeWidth={10} strokeLinecap="round" />
    <ellipse cy={-120} rx={90} ry={26} fill="#C6CED8" />
    <path d="M -40 -128 L 40 -112 M 40 -128 L -40 -112" stroke="#98A2AE" strokeWidth={6} />
    <text x={-26} y={14} textAnchor="middle" fontFamily="Anton" fontSize={42} fill="#fff">
      100µF
    </text>
  </G>
);

/** A slide switch. */
export const Switch: React.FC<P & { on?: boolean }> = ({ on = true, ...p }) => (
  <G {...p}>
    <Leg d="M -190 24 H 190" />
    <rect x={-130} y={-50} width={260} height={140} rx={20} fill="#3A4152" />
    <rect x={-100} y={-24} width={200} height={62} rx={14} fill="#1E2330" />
    <rect x={on ? 6 : -94} y={-84} width={88} height={114} rx={14} fill={on ? "#3FAE62" : "#E2362E"} />
    <path
      d={`M ${on ? 30 : -70} -58 v 58 m 20 -58 v 58 m 20 -58 v 58`}
      stroke="#000"
      strokeWidth={6}
      opacity={0.22}
      strokeLinecap="round"
    />
  </G>
);

/** A small transistor with three legs. */
export const Transistor: React.FC<P> = (p) => (
  <G {...p}>
    <Leg d="M -54 40 V 176 M 0 40 V 176 M 54 40 V 176" />
    <path d="M -92 60 V -60 Q -92 -140 0 -140 Q 92 -140 92 -60 V 60 Z" fill="#2B2F3A" />
    <path d="M -78 60 V -70 H 78 V 60 Z" fill="#3B4150" />
    <text y={18} textAnchor="middle" fontFamily="Anton" fontSize={54} fill="#D5DAE2">
      NPN
    </text>
  </G>
);

/** A chip with legs on both sides. */
export const Microcontroller: React.FC<P & { label?: string }> = ({ label = "MCU", ...p }) => (
  <G {...p}>
    {range(6).map((i) => (
      <Leg key={i} d={`M ${-125 + i * 50} -84 V -124 M ${-125 + i * 50} 84 V 124`} />
    ))}
    <rect x={-160} y={-92} width={320} height={184} rx={14} fill="#262B36" />
    <rect x={-160} y={52} width={320} height={40} rx={14} fill="#000" opacity={0.25} />
    <path d="M -160 -26 A 26 26 0 0 1 -160 26 Z" fill="#141820" />
    <circle cx={-122} cy={56} r={11} fill="#5A6374" />
    <text y={28} textAnchor="middle" fontFamily="Anton" fontSize={76} fill="#D5DAE2">
      {label}
    </text>
  </G>
);

/** A breadboard with its two power rails. */
export const Breadboard: React.FC<P> = (p) => (
  <G {...p}>
    <rect x={-190} y={-125} width={380} height={250} rx={16} fill="#F4F1E8" />
    <rect x={-190} y={96} width={380} height={29} rx={14} fill="#000" opacity={0.08} />
    <path d="M -168 -106 H 168 M -168 72 H 168" stroke="#E2362E" strokeWidth={5} />
    <path d="M -168 -72 H 168 M -168 106 H 168" stroke="#3A7AD0" strokeWidth={5} />
    <rect x={-168} y={-7} width={336} height={14} fill="#D9D4C6" />
    {range(15).map((x) =>
      [-89, -50, -34, -18, 18, 34, 50, 89].map((y) => (
        <rect key={`${x}${y}`} x={-166 + x * 23} y={y - 5} width={10} height={10} rx={2} fill="#6A6F7A" />
      )),
    )}
  </G>
);
