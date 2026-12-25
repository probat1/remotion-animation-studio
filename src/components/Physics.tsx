import React from "react";
import { useCurrentFrame } from "remotion";
import data from "../physics.json";
import { lerp } from "../theme";
import { XY, at as place, range } from "./Shapes";

/* =============================================================================
 * Falls simulated once with a real physics engine (scripts/bake_physics.mjs) and
 * played back frame by frame, so they look the same in the Studio and the render.
 * Each has a matching sound with every collision in it: start <Sfx> on the same
 * frame, for example <Sfx at={at} s="fall_money" />.
 * ========================================================================== */
type Fall = { size: number[][]; hits: number[][]; frames: Array<Array<number[] | null>> };
/** `hits` lists every collision as [frame, how hard, which thing], handy for shakes. */
export const FALLS = data as unknown as { marbles: Fall; money: Fall; trapdoor: Fall & { open: number } };

/** Plays a fall from frame `at`. `draw` gets each thing's number and size ([radius] or [width, height]) and draws it around 0,0. */
export const Falling: React.FC<{ fall: Fall; at?: number; draw: (i: number, size: number[]) => React.ReactNode }> = ({
  fall,
  at = 0,
  draw,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const t = (frame - at) / 2,
    last = fall.frames.length - 1;
  const a = Math.min(last, Math.floor(t)),
    b = Math.min(last, a + 1),
    k = Math.min(1, t - a);
  return (
    <g>
      {fall.frames[a].map((p, i) => {
        if (!p) return null;
        const q = fall.frames[b][i] ?? p;
        const mix = (n: number) => p[n] + (q[n] - p[n]) * k;
        return (
          <g key={i} transform={`translate(${mix(0)} ${mix(1)}) rotate(${mix(2)})`}>
            {draw(i, fall.size[i])}
          </g>
        );
      })}
    </g>
  );
};

const MARBLES = ["#E85A4A", "#4A8AD0", "#F4C64E", "#5AB06A", "#A86AD0", "#F08AB0"];
export const Marble: React.FC<{ r?: number; c?: string }> = ({ r = 40, c = MARBLES[0] }) => (
  <g>
    <circle r={r} fill={c} />
    <path d={`M ${-r * 0.7} 0 Q 0 ${-r * 0.9} ${r * 0.7} 0 Q 0 ${r * 0.3} ${-r * 0.7} 0`} fill="#fff" opacity={0.6} />
    <circle cx={-r * 0.34} cy={-r * 0.4} r={r * 0.16} fill="#fff" />
  </g>
);

/** One brick of banknotes, centred on the origin. */
export const MoneyBrick: React.FC<{ w?: number; h?: number; tone?: number }> = ({ w = 136, h = 58, tone = 0 }) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill={["#6FAE68", "#5E9C58", "#67A561"][tone % 3]} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.28} rx={5} fill="#94CC88" />
    <rect x={-w * 0.13} y={-h / 2} width={w * 0.26} height={h} fill="#F3E6C8" />
  </g>
);

/** A bag of marbles poured over a rock. The origin is the ground under the rock, which is about 550 wide and 370 tall. */
export const MarbleSpill: React.FC<XY & { at?: number; children?: React.ReactNode }> = ({ at = 0, children, ...p }) => (
  <g transform={place(p)}>
    <ellipse cy={4} rx={300} ry={18} fill="#000" opacity={0.18} />
    <path d="M -256 0 L -276 -128 L -192 -276 L -44 -372 L 116 -340 L 236 -224 L 272 -80 L 240 0 Z" fill="#CDB88C" />
    <path d="M 116 -340 L 236 -224 L 272 -80 L 240 0 H 80 L 148 -156 Z" fill="#A8926A" />
    <path d="M -192 -276 L -44 -372 L 116 -340 L 40 -256 L -116 -224 Z" fill="#E8D8B0" />
    {children}
    <Falling fall={FALLS.marbles} at={at} draw={(i, [r]) => <Marble r={r} c={MARBLES[i % MARBLES.length]} />} />
  </g>
);

/** Money that rains down and fills the bottom of a 1920x1080 frame. */
export const MoneyRain: React.FC<{ at?: number }> = ({ at = 0 }) => (
  <Falling fall={FALLS.money} at={at} draw={(i, [w, h]) => <MoneyBrick w={w} h={h} tone={i} />} />
);

/** A pile lands on a trapdoor, the doors drop FALLS.trapdoor.open frames later, and a tenth of it stays. The origin is the middle of the platform's top. */
export const Trapdoor: React.FC<XY & { at?: number }> = ({ at = 0, ...p }) => {
  const f = useCurrentFrame() - at - FALLS.trapdoor.open;
  const swing = 86 * lerp(f, [0, 10], [0, 1]) + (f > 10 ? Math.sin((f - 10) * 0.35) * 9 * Math.exp(-(f - 10) / 22) : 0);
  const leaf = (x: number, dir: 1 | -1) => (
    <g transform={`translate(${x} 2) rotate(${swing * dir})`}>
      <rect x={dir > 0 ? 0 : -188} width={188} height={34} rx={6} fill="#6E5A48" />
      <rect x={dir > 0 ? 0 : -188} width={188} height={9} rx={4} fill="#94785E" />
    </g>
  );
  return (
    <g transform={place(p)}>
      <path d="M -252 18 V 400 M 194 18 V 400" stroke="#4A3C34" strokeWidth={26} />
      <Falling fall={FALLS.trapdoor} at={at} draw={(i, [w, h]) => <MoneyBrick w={w} h={h} tone={i} />} />
      {leaf(-252, 1)}
      {leaf(126, -1)}
      <rect x={126} y={2} width={134} height={34} rx={6} fill="#8A6E54" />
      <rect x={126} y={2} width={134} height={9} rx={4} fill="#B08E6E" />
      {range(2).map((i) => (
        <circle key={i} cx={[-252, 126][i]} cy={18} r={15} fill="#D8B45A" />
      ))}
    </g>
  );
};
