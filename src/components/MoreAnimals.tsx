import React from "react";
import { useCurrentFrame } from "remotion";
import { XY, at, atFlip, range } from "./Shapes";
import { shade } from "./Wardrobe";

/* =============================================================================
 * Animals, part two: pets, farm, wild, sea, birds and bugs. They face right,
 * stand on their origin and blink. `run` 0 stands still, 1 gallops.
 * ========================================================================== */
type A = XY & { flip?: boolean; run?: number; c?: string; seed?: number };

const useBlink = (seed = 0) => {
  const f = useCurrentFrame();
  return (f + seed * 41) % 150 > 143 ? 0.1 : 1;
};
const Eye: React.FC<{ x: number; y: number; r?: number; seed?: number }> = ({ x, y, r = 11, seed }) => (
  <g transform={`translate(${x} ${y}) scale(1 ${useBlink(seed)})`}>
    <circle r={r} fill="#fff" />
    <circle cx={r * 0.25} r={r * 0.58} fill="#2B2430" />
    <circle cx={r * 0.48} cy={-r * 0.25} r={r * 0.2} fill="#fff" />
  </g>
);

/** Four legs and a body. The head goes in as children, already placed at the shoulder. */
const Quad: React.FC<
  A & {
    d: string;
    leg: number;
    len: number;
    h: number;
    thick?: number;
    belly?: string;
    hoof?: string;
    back?: React.ReactNode;
    tail?: React.ReactNode;
    children?: React.ReactNode;
  }
> = ({ c = "#A5653A", d, leg, len, h, thick = 24, belly, hoof, back, tail, children, run = 0, seed = 0, ...p }) => {
  const f = useCurrentFrame() + seed * 17;
  const ph = f * 0.34;
  const top = -(leg + h);
  const L = len / 2;
  return (
    <g transform={atFlip(p)}>
      <ellipse cy={3} rx={L * 1.15} ry={13} fill="#000" opacity={0.2} />
      <g transform={`translate(0 ${-Math.abs(Math.sin(ph)) * 14 * run}) rotate(${Math.sin(ph) * 2 * run})`}>
        {(
          [
            [-L * 0.62, 0],
            [-L * 0.36, 1],
            [L * 0.44, 2.4],
            [L * 0.7, 3.4],
          ] as const
        ).map(([x, k], i) => (
          <g key={i} transform={`translate(${x} ${-leg - 14}) rotate(${Math.sin(ph + k) * 32 * run})`}>
            <path d={`M ${-thick / 2} 0 H ${thick / 2} L ${thick * 0.38} ${leg + 14} H ${-thick * 0.38} Z`} fill={i % 2 ? c : d} />
            <ellipse cx={thick * 0.14} cy={leg + 9} rx={thick * 0.6} ry={7} fill={hoof ?? d} />
          </g>
        ))}
        <g transform={`translate(${-L * 0.92} ${top + h * 0.3}) rotate(${Math.sin(f * 0.16) * 9})`}>{tail}</g>
        <path
          d={`M ${-L} ${top + h * 0.5} Q ${-L} ${top} ${-L * 0.55} ${top} L ${L * 0.55} ${top} Q ${L} ${top} ${L} ${top + h * 0.5} Q ${L} ${top + h} ${L * 0.55} ${top + h} L ${-L * 0.55} ${top + h} Q ${-L} ${top + h} ${-L} ${top + h * 0.5} Z`}
          fill={c}
        />
        <path
          d={`M ${-L * 0.98} ${top + h * 0.62} Q 0 ${top + h * 0.86} ${L * 0.98} ${top + h * 0.62} Q ${L * 0.92} ${top + h} ${L * 0.55} ${top + h} L ${-L * 0.55} ${top + h} Q ${-L * 0.92} ${top + h} ${-L * 0.98} ${top + h * 0.62} Z`}
          fill={belly ?? d}
        />
        {back}
        <g transform={`translate(${L * 0.86} ${top + h * 0.2})`}>{children}</g>
      </g>
    </g>
  );
};

/* -------------------------------------------------------------- pets, farm */
export const Dog: React.FC<A> = ({ c = "#D9A05E", ...p }) => {
  const d = shade(c, 0.76);
  const f = useCurrentFrame();
  return (
    <Quad
      {...p}
      c={c}
      d={d}
      leg={70}
      len={190}
      h={88}
      belly={shade(c, 1.18)}
      tail={
        <path d={`M 0 0 Q -44 -10 ${-40 + Math.sin(f * 0.5) * 12} -64`} stroke={c} strokeWidth={18} fill="none" strokeLinecap="round" />
      }
      back={<path d="M -40 -158 Q 0 -152 26 -158 Q 30 -120 -6 -116 Q -44 -118 -40 -158 Z" fill={d} />}
    >
      <path d="M -30 40 L -14 -24 L 40 -12 L 20 56 Z" fill={c} />
      <path d="M -22 26 Q 4 44 30 28 L 26 44 Q 4 58 -24 42 Z" fill="#D8344A" />
      <circle cx={6} cy={50} r={9} fill="#F4C64E" />
      <g transform="translate(18 -44)">
        <path d="M -44 -6 Q -44 -52 2 -52 Q 38 -50 46 -20 L 78 -10 Q 86 14 66 24 Q 20 40 -20 28 Q -44 20 -44 -6 Z" fill={c} />
        <path d="M 28 -4 Q 60 -18 78 -8 Q 86 14 66 24 Q 44 30 30 26 Z" fill="#FFF4E6" />
        <ellipse cx={76} cy={-8} rx={11} ry={9} fill="#2B2430" />
        <path d="M 40 14 Q 54 24 70 12" stroke="#5A3A2A" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M 52 19 Q 50 40 62 40 Q 70 34 64 17 Z" fill="#F2788A" />
        <path d="M -34 -42 Q -72 -30 -60 28 Q -40 38 -26 6 Z" fill={d} />
        <Eye x={20} y={-22} />
      </g>
    </Quad>
  );
};
export const Puppy: React.FC<A> = (p) => <Dog {...p} c={p.c ?? "#F0E0C4"} s={(p.s ?? 1) * 0.6} />;
export const HouseCat: React.FC<A> = ({ c = "#E89A4A", ...p }) => {
  const d = shade(c, 0.76);
  const f = useCurrentFrame();
  return (
    <Quad
      {...p}
      c={c}
      d={d}
      leg={54}
      len={170}
      h={70}
      thick={20}
      belly="#FFF1DE"
      tail={<path d={`M 0 6 Q -54 6 ${-50 + Math.sin(f * 0.1) * 12} -84`} stroke={c} strokeWidth={17} fill="none" strokeLinecap="round" />}
      back={<path d="M -50 -124 l 8 30 l 12 -30 Z M -14 -124 l 8 32 l 12 -32 Z M 22 -124 l 8 28 l 12 -28 Z" fill={d} />}
    >
      <g transform="translate(20 -30)">
        <path d="M -40 -24 L -36 -72 L -8 -46 L 18 -46 L 46 -72 L 48 -22 Q 50 28 4 30 Q -42 28 -40 -24 Z" fill={c} />
        <path d="M -30 -54 L -28 -64 L -16 -50 Z M 40 -52 L 40 -64 L 26 -50 Z" fill="#F4A8B8" />
        <ellipse cx={12} cy={12} rx={21} ry={14} fill="#FFF1DE" />
        <path d="M 5 2 H 19 L 12 10 Z" fill="#E8788C" />
        <path d="M -4 16 Q 4 22 12 12 Q 20 22 28 16" stroke="#5A3A2A" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M -8 8 L -42 2 M -8 14 L -42 18 M 32 8 L 64 2 M 32 14 L 64 18" stroke="#fff" strokeWidth={3} />
        <Eye x={-8} y={-12} />
        <Eye x={28} y={-12} />
      </g>
    </Quad>
  );
};
export const Cow: React.FC<A> = ({ c = "#F6F2EA", ...p }) => (
  <Quad
    {...p}
    c={c}
    d="#D5CCBE"
    leg={92}
    len={290}
    h={150}
    thick={34}
    hoof="#4A3A34"
    tail={
      <g>
        <path d="M 0 0 Q -30 40 -22 108" stroke="#D5CCBE" strokeWidth={10} fill="none" />
        <path d="M -34 104 Q -22 150 -10 104 Z" fill="#33292A" />
      </g>
    }
    back={
      <g fill="#33292A">
        <path d="M -110 -238 Q -40 -248 -36 -200 Q -50 -160 -96 -174 Q -130 -200 -110 -238 Z" />
        <path d="M 30 -242 Q 90 -246 96 -200 Q 70 -170 36 -192 Q 16 -216 30 -242 Z" />
        <path d="M -20 -130 Q 20 -150 44 -118 Q 20 -92 -14 -96 Z" />
        <path d="M -84 -96 Q -60 -62 -30 -94 Z" fill="#F2A0A8" />
      </g>
    }
  >
    <path d="M -50 70 L -20 -40 L 40 -20 L 20 80 Z" fill={c} />
    <g transform="translate(34 -40)">
      <path d="M -46 -46 Q -74 -60 -66 -92 Q -44 -88 -30 -58 Z M 34 -46 Q 62 -60 54 -92 Q 32 -88 18 -58 Z" fill="#E8D8B0" />
      <path d="M -48 -30 L -88 -26 Q -76 -2 -44 -10 Z M 36 -30 L 76 -26 Q 64 -2 32 -10 Z" fill="#33292A" />
      <path d="M -46 -50 Q -6 -72 34 -50 L 30 30 Q -6 60 -42 30 Z" fill={c} />
      <path d="M -46 -50 Q -26 -60 -10 -60 Q -10 -10 -44 6 Z" fill="#33292A" />
      <ellipse cx={-6} cy={34} rx={43} ry={26} fill="#F2B0B4" />
      <circle cx={-22} cy={30} r={6} fill="#8E4A56" />
      <circle cx={10} cy={30} r={6} fill="#8E4A56" />
      <Eye x={-26} y={-16} />
      <Eye x={14} y={-16} />
    </g>
  </Quad>
);
export const Goat: React.FC<A> = ({ c = "#EFE6D6", ...p }) => (
  <Quad
    {...p}
    c={c}
    d={shade(c, 0.78)}
    leg={76}
    len={190}
    h={94}
    thick={22}
    hoof="#4A3A34"
    tail={<path d="M 0 6 L -30 -14 L -14 18 Z" fill={c} />}
  >
    <path d="M -34 40 L -10 -44 L 34 -30 L 14 54 Z" fill={c} />
    <g transform="translate(18 -60)">
      <path d="M -8 -34 Q -30 -96 -70 -84 Q -36 -72 -30 -28 Z" fill="#B8A078" />
      <path d="M -34 -8 L -70 6 Q -52 22 -28 8 Z" fill={shade(c, 0.78)} />
      <path d="M -36 -14 Q -30 -46 6 -42 L 56 2 Q 62 24 40 28 Q 0 34 -26 18 Z" fill={c} />
      <path d="M 24 28 Q 24 66 36 74 Q 44 50 40 26 Z" fill="#fff" />
      <circle cx={52} cy={8} r={4} fill="#5A4030" />
      <path d="M 28 18 Q 40 22 50 18" stroke="#8A7058" strokeWidth={4} fill="none" />
      <Eye x={6} y={-14} r={10} />
    </g>
  </Quad>
);
export const Chicken: React.FC<A> = ({ c = "#FBF6EC", run = 0, seed = 0, ...p }) => {
  const f = useCurrentFrame() + seed * 13;
  const peck = Math.max(0, Math.sin(f * 0.11)) * 14 * (1 - run);
  return (
    <g transform={atFlip(p)}>
      <ellipse cy={2} rx={62} ry={8} fill="#000" opacity={0.18} />
      {[-12, 16].map((x, i) => (
        <path
          key={x}
          d={`M ${x} -40 L ${x + Math.sin(f * 0.4 + i * 3) * 12 * run} -2 h 14 M ${x} -2 h -8`}
          stroke="#E8A03C"
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
        />
      ))}
      <path d="M -62 -92 L -108 -138 L -92 -92 L -116 -88 L -84 -66 Q -70 -30 0 -30 Q 62 -32 62 -88 L 40 -150 L 0 -92 Z" fill={c} />
      <path d="M -84 -66 Q -70 -30 0 -30 Q 62 -32 62 -88 Q 20 -50 -84 -66 Z" fill={shade(c, 0.84)} />
      <path d="M -46 -84 Q -20 -50 18 -76 Q 0 -100 -46 -84 Z" fill={shade(c, 0.84)} />
      <g transform={`rotate(${peck} 40 -120)`}>
        <path d="M 14 -110 Q 8 -186 44 -188 Q 78 -186 72 -110 Z" fill={c} />
        <path d="M 20 -178 Q 18 -206 34 -196 Q 40 -216 52 -198 Q 70 -208 68 -178 Z" fill="#D8322E" />
        <path d="M 72 -160 L 100 -150 L 72 -140 Z" fill="#F2A23C" />
        <path d="M 66 -140 Q 80 -120 68 -112 Q 58 -120 66 -140 Z" fill="#D8322E" />
        <Eye x={54} y={-158} r={8} seed={seed} />
      </g>
    </g>
  );
};
export const Duck: React.FC<A> = ({ c = "#F6D24A", ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={atFlip(p)}>
      <g transform={`rotate(${Math.sin(f * 0.08) * 3})`}>
        <path
          d="M -96 -72 L -120 -104 Q -76 -96 -40 -96 Q 0 -96 10 -120 Q -6 -176 44 -180 Q 92 -178 86 -128 Q 70 -100 80 -66 Q 74 -4 -10 -4 Q -88 -6 -96 -72 Z"
          fill={c}
        />
        <path d="M -96 -70 Q -30 -40 80 -66 Q 74 -4 -10 -4 Q -88 -6 -96 -70 Z" fill={shade(c, 0.84)} />
        <path d="M -50 -74 Q -10 -50 30 -72 Q 4 -98 -50 -74 Z" fill={shade(c, 0.8)} />
        <path d="M 82 -148 Q 122 -150 126 -134 Q 110 -120 80 -128 Z" fill="#F2802E" />
        <Eye x={60} y={-148} r={10} />
      </g>
    </g>
  );
};
export const Rabbit: React.FC<A> = ({ c = "#D8CCC0", run = 0, ...p }) => {
  const f = useCurrentFrame();
  const hop = -Math.abs(Math.sin(f * 0.16)) * 44 * run;
  const d = shade(c, 0.8);
  return (
    <g transform={atFlip(p)}>
      <ellipse cy={2} rx={76} ry={9} fill="#000" opacity={0.18} />
      <g transform={`translate(0 ${hop})`}>
        <circle cx={-70} cy={-44} r={20} fill="#fff" />
        <path d="M -70 -40 Q -70 -100 -8 -100 Q 40 -96 48 -40 Q 44 -8 0 -6 H -44 Q -70 -12 -70 -40 Z" fill={c} />
        <ellipse cx={-30} cy={-36} rx={34} ry={30} fill={d} />
        <ellipse cx={-20} cy={-6} rx={36} ry={10} fill={c} />
        <ellipse cx={42} cy={-6} rx={18} ry={9} fill={d} />
        <g transform="translate(46 -104)">
          <path d="M -20 -20 Q -50 -100 -26 -112 Q -2 -106 2 -24 Z M 6 -26 Q 6 -108 30 -112 Q 48 -98 24 -20 Z" fill={c} />
          <path d="M -16 -30 Q -36 -92 -24 -98 Q -10 -92 -6 -30 Z" fill="#F4A8B8" />
          <ellipse rx={38} ry={34} fill={c} />
          <ellipse cx={18} cy={12} rx={20} ry={14} fill="#fff" />
          <path d="M 20 0 h 14 l -7 8 Z" fill="#F08CA0" />
          <Eye x={10} y={-10} r={10} />
        </g>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------- wild */
export const Elephant: React.FC<A> = ({ c = "#9AA4B4", ...p }) => {
  const d = shade(c, 0.8);
  const f = useCurrentFrame();
  const t = Math.sin(f * 0.07) * 14;
  return (
    <Quad
      {...p}
      c={c}
      d={d}
      leg={110}
      len={340}
      h={210}
      thick={62}
      hoof={shade(c, 0.66)}
      tail={<path d="M 0 0 Q -34 30 -28 92" stroke={d} strokeWidth={11} fill="none" strokeLinecap="round" />}
    >
      <g transform="translate(24 -6)">
        <path
          d={`M 40 -10 Q 116 10 ${104 + t} 120 Q ${98 + t} 176 ${134 + t} 178 L ${136 + t} 206 Q ${62 + t} 210 ${66 + t} 120 Q 66 80 30 66 Z`}
          fill={c}
        />
        <path d={`M 84 60 h 24 M 80 88 h 26 M ${74 + t * 0.6} 116 h 28`} stroke={d} strokeWidth={6} strokeLinecap="round" />
        <path d="M -60 -30 Q -50 -108 20 -106 Q 82 -100 86 -20 Q 84 60 20 72 Q -50 62 -60 -30 Z" fill={c} />
        <path d="M 40 52 Q 78 74 96 50 Q 92 96 40 78 Z" fill="#FBF6EA" />
        <path d={`M -20 -92 Q ${-150 + t} -122 ${-146 + t} 0 Q ${-128 + t} 74 -30 50 Q 0 -10 -20 -92 Z`} fill={d} />
        <path d={`M -34 -70 Q ${-122 + t} -90 ${-120 + t} 0 Q ${-104 + t} 48 -40 34 Q -20 -10 -34 -70 Z`} fill="#E8B4B8" opacity={0.7} />
        <Eye x={40} y={-30} r={12} />
      </g>
    </Quad>
  );
};
export const Lion: React.FC<A> = ({ c = "#E8B05C", ...p }) => {
  const d = shade(c, 0.8);
  return (
    <Quad
      {...p}
      c={c}
      d={d}
      leg={84}
      len={250}
      h={110}
      thick={32}
      tail={
        <g>
          <path d="M 0 0 Q -70 20 -74 -60" stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" />
          <circle cx={-74} cy={-66} r={18} fill="#8E4E1E" />
        </g>
      }
    >
      <g transform="translate(16 -26)">
        {range(12).map((i) => (
          <ellipse
            key={i}
            cx={Math.cos((i / 12) * 6.283) * 54}
            cy={Math.sin((i / 12) * 6.283) * 54}
            rx={32}
            ry={30}
            fill={i % 2 ? "#A8642A" : "#8E4E1E"}
          />
        ))}
        <circle r={58} fill="#A8642A" />
        <circle cx={-34} cy={-44} r={15} fill={c} />
        <circle cx={42} cy={-44} r={15} fill={c} />
        <ellipse cx={4} cy={0} rx={46} ry={44} fill={c} />
        <ellipse cx={14} cy={22} rx={27} ry={20} fill="#FBE2B4" />
        <path d="M 3 6 H 25 L 14 18 Z" fill="#7A3A2A" />
        <path d="M 0 30 Q 8 34 14 22 Q 20 34 30 30" stroke="#7A3A2A" strokeWidth={5} fill="none" strokeLinecap="round" />
        <Eye x={-10} y={-10} />
        <Eye x={30} y={-10} />
      </g>
    </Quad>
  );
};
export const Bear: React.FC<A> = ({ c = "#8A5A38", ...p }) => {
  const d = shade(c, 0.76);
  return (
    <Quad {...p} c={c} d={d} leg={74} len={270} h={150} thick={50} hoof={d} tail={<circle cx={-4} cy={0} r={18} fill={c} />}>
      <g transform="translate(22 -16)">
        <circle cx={-30} cy={-58} r={20} fill={c} />
        <circle cx={-30} cy={-58} r={10} fill={d} />
        <circle cx={28} cy={-60} r={20} fill={d} />
        <path d="M -58 0 Q -56 -66 0 -66 Q 46 -64 56 -20 L 82 -6 Q 90 22 66 34 Q 10 60 -36 44 Q -58 30 -58 0 Z" fill={c} />
        <path d="M 34 -10 Q 66 -22 82 -8 Q 90 20 66 32 Q 46 38 34 30 Z" fill="#D9B48A" />
        <ellipse cx={80} cy={-6} rx={12} ry={9} fill="#2B2430" />
        <path d="M 44 20 Q 58 26 70 18" stroke="#4A2E1C" strokeWidth={5} fill="none" strokeLinecap="round" />
        <Eye x={20} y={-26} />
      </g>
    </Quad>
  );
};
export const Fox: React.FC<A> = ({ c = "#E8743A", ...p }) => (
  <Quad
    {...p}
    c={c}
    d={shade(c, 0.76)}
    leg={62}
    len={180}
    h={68}
    thick={20}
    hoof="#33292A"
    belly="#FFF1E0"
    tail={
      <g>
        <path d="M 6 0 Q -60 -40 -112 4 Q -76 44 0 26 Z" fill={c} />
        <path d="M -78 -16 Q -96 -10 -112 4 Q -96 22 -76 24 Q -88 4 -78 -16 Z" fill="#fff" />
      </g>
    }
  >
    <g transform="translate(16 -26)">
      <path d="M -36 -20 L -36 -80 L -4 -42 Z M 8 -42 L 32 -80 L 38 -20 Z" fill={c} />
      <path d="M -30 -40 L -31 -66 L -14 -42 Z M 18 -42 L 29 -64 L 31 -36 Z" fill="#33292A" />
      <path d="M -44 -18 Q -30 -48 4 -46 Q 34 -46 44 -20 L 78 4 Q 40 32 4 30 Q -36 26 -44 -18 Z" fill={c} />
      <path d="M -40 -2 Q -10 14 24 0 L 78 4 Q 40 32 4 30 Q -30 26 -40 -2 Z" fill="#FFF4E6" />
      <circle cx={76} cy={3} r={8} fill="#2B2430" />
      <Eye x={12} y={-14} r={10} />
    </g>
  </Quad>
);
export const Wolf: React.FC<A> = (p) => (
  <Quad
    {...p}
    c={p.c ?? "#7E8796"}
    d="#5C6472"
    leg={80}
    len={220}
    h={88}
    thick={24}
    belly="#C8CED8"
    tail={<path d="M 6 0 Q -56 10 -78 74 Q -30 70 4 26 Z" fill="#5C6472" />}
  >
    <path d="M -56 46 L -40 -28 L 30 -24 L 6 60 Z" fill="#7E8796" />
    <g transform="translate(20 -44)">
      <path d="M -38 -18 L -34 -84 L -4 -42 Z M 6 -42 L 26 -82 L 34 -22 Z" fill="#5C6472" />
      <path d="M -44 -14 Q -30 -48 2 -46 Q 32 -44 42 -22 L 86 -6 Q 90 14 70 20 Q 10 36 -28 24 Z" fill="#7E8796" />
      <path d="M 24 -2 L 86 -4 Q 90 14 70 20 Q 40 28 20 26 Z" fill="#E4E8EE" />
      <circle cx={84} cy={-5} r={8} fill="#2B2430" />
      <path d="M 36 16 l 6 12 l 7 -13 l 7 11 l 6 -13" fill="#fff" stroke="#4A5260" strokeWidth={2} />
      <Eye x={14} y={-18} r={10} />
      <path d="M 2 -34 L 28 -26" stroke="#3A4250" strokeWidth={6} strokeLinecap="round" />
    </g>
  </Quad>
);
export const Deer: React.FC<A> = ({ c = "#B8763E", ...p }) => (
  <Quad
    {...p}
    c={c}
    d={shade(c, 0.78)}
    leg={110}
    len={210}
    h={92}
    thick={20}
    hoof="#3A2A22"
    belly="#F4E4CC"
    tail={<path d="M 0 0 L -28 -16 L -10 26 Z" fill="#fff" />}
    back={
      <g fill="#F4E4CC">
        {[
          [-60, -180],
          [-30, -168],
          [0, -184],
          [32, -172],
          [-46, -154],
          [16, -152],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={6} />
        ))}
      </g>
    }
  >
    <path d="M -36 40 L -4 -80 L 36 -66 L 14 56 Z" fill={c} />
    <g transform="translate(22 -98)">
      <path
        d="M -10 -30 Q -40 -70 -26 -118 M -26 -66 Q -56 -76 -60 -106 M -30 -92 L -6 -112 M 12 -30 Q 38 -70 30 -118 M 28 -68 Q 56 -72 64 -102"
        stroke="#8A6A48"
        strokeWidth={9}
        fill="none"
        strokeLinecap="round"
      />
      <path d="M -28 -20 L -70 -34 Q -62 -6 -26 -4 Z" fill={shade(c, 0.78)} />
      <path d="M -34 -8 Q -30 -40 6 -38 Q 28 -34 56 0 Q 64 18 44 22 Q 4 30 -24 16 Z" fill={c} />
      <path d="M 28 4 Q 56 0 58 10 Q 58 22 44 22 Q 30 24 24 20 Z" fill="#F4E4CC" />
      <ellipse cx={55} cy={4} rx={8} ry={6} fill="#2B2430" />
      <Eye x={8} y={-14} r={10} />
    </g>
  </Quad>
);
export const Zebra: React.FC<A> = (p) => (
  <Quad
    {...p}
    c="#F6F4F0"
    d="#D4D0CA"
    leg={96}
    len={230}
    h={104}
    thick={24}
    hoof="#2B2A32"
    tail={<path d="M 0 0 Q -40 30 -28 88 L -10 84 Q -20 40 6 12 Z" fill="#2B2A32" />}
    back={
      <g fill="#2B2A32">
        {range(6).map((i) => (
          <path key={i} d={`M ${-84 + i * 32} -200 q 14 40 2 92 l 12 0 q 12 -52 -2 -92 Z`} />
        ))}
      </g>
    }
  >
    <path d="M -40 44 L -4 -76 L 40 -56 L 14 60 Z" fill="#F6F4F0" />
    <path
      d="M -46 22 L 24 34 L 22 44 L -44 36 Z M -32 -14 L 32 0 L 30 10 L -34 0 Z M -18 -48 L 38 -34 L 36 -24 L -22 -36 Z"
      fill="#2B2A32"
    />
    <path d="M -50 14 Q -40 -80 6 -118 L 16 -92 Q -16 -50 -26 22 Z" fill="#2B2A32" />
    <g transform="translate(24 -84)">
      <path d="M -14 -26 L -10 -62 L 12 -32 Z" fill="#F6F4F0" />
      <path d="M -32 -10 Q -26 -40 10 -34 L 72 14 Q 78 36 56 38 Q 0 34 -24 18 Z" fill="#F6F4F0" />
      <path d="M 50 -4 L 72 14 Q 78 36 56 38 Q 44 36 36 34 Z" fill="#4A4652" />
      <path d="M -8 -32 l 10 20 l 6 -22 Z M 18 -28 l 6 20 l 8 -10 Z" fill="#2B2A32" />
      <Eye x={10} y={0} r={10} />
    </g>
  </Quad>
);
export const Rhino: React.FC<A> = ({ c = "#8E95A2", ...p }) => (
  <Quad
    {...p}
    c={c}
    d={shade(c, 0.8)}
    leg={70}
    len={320}
    h={170}
    thick={56}
    hoof={shade(c, 0.6)}
    tail={<path d="M 0 0 Q -30 20 -26 66" stroke={shade(c, 0.8)} strokeWidth={10} fill="none" strokeLinecap="round" />}
    back={
      <path
        d="M 60 -238 Q 96 -170 70 -90 M -90 -236 Q -120 -170 -90 -96"
        stroke={shade(c, 0.8)}
        strokeWidth={9}
        fill="none"
        strokeLinecap="round"
      />
    }
  >
    <g transform="translate(26 34)">
      <path d="M -20 -66 L -34 -108 L 6 -78 Z" fill={shade(c, 0.8)} />
      <path d="M -56 -40 Q -20 -90 30 -70 L 128 -10 Q 148 30 112 48 Q 30 62 -44 42 Z" fill={c} />
      <path d="M 100 -26 Q 122 -100 146 -116 Q 146 -50 132 -6 Z" fill="#F0E8D8" />
      <path d="M 62 -52 Q 74 -84 88 -90 Q 90 -58 88 -36 Z" fill="#F0E8D8" />
      <path d="M 78 32 Q 100 34 118 24" stroke={shade(c, 0.6)} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Eye x={36} y={-22} r={10} />
    </g>
  </Quad>
);
export const Kangaroo: React.FC<A> = ({ c = "#C08A56", run = 0, ...p }) => {
  const f = useCurrentFrame();
  const d = shade(c, 0.78);
  return (
    <g transform={atFlip(p)}>
      <ellipse cy={3} rx={120} ry={12} fill="#000" opacity={0.2} />
      <g transform={`translate(0 ${-Math.abs(Math.sin(f * 0.13)) * 70 * run})`}>
        <path d="M -30 -70 Q -130 -60 -170 -8 L -146 -2 Q -90 -30 -10 -26 Z" fill={d} />
        <path d="M -60 -90 Q -60 -190 20 -230 L 60 -190 Q 70 -70 10 -40 Q -50 -40 -60 -90 Z" fill={c} />
        <path d="M 20 -130 Q 60 -140 56 -90 Q 40 -56 12 -62 Z" fill="#F0DCC0" />
        <path d="M -56 -80 Q -20 -130 26 -84 Q 34 -40 -4 -24 L 60 -16 V 0 H -34 Q -60 -30 -56 -80 Z" fill={d} />
        <path d="M 30 -190 Q 70 -170 84 -130" stroke={d} strokeWidth={17} fill="none" strokeLinecap="round" />
        <g transform="translate(46 -252)">
          <path d="M -18 -20 Q -34 -84 -14 -84 Q 2 -76 0 -26 Z M 6 -26 Q 10 -84 26 -80 Q 36 -66 18 -18 Z" fill={c} />
          <path d="M -34 0 Q -30 -34 8 -32 L 56 4 Q 58 20 36 22 Q -16 28 -34 0 Z" fill={c} />
          <circle cx={53} cy={6} r={7} fill="#2B2430" />
          <Eye x={12} y={-10} r={10} />
        </g>
      </g>
    </g>
  );
};
export const Penguin: React.FC<A> = ({ run = 0, ...p }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f * 0.22) * (3 + run * 7);
  return (
    <g transform={`${atFlip(p)} rotate(${w})`}>
      <ellipse cy={2} rx={66} ry={9} fill="#000" opacity={0.18} />
      <ellipse cx={-26} cy={-6} rx={26} ry={10} fill="#F2A23C" />
      <ellipse cx={26} cy={-6} rx={26} ry={10} fill="#E08A28" />
      <path d="M -72 -80 Q -76 -230 0 -234 Q 76 -230 72 -80 Q 66 -8 0 -8 Q -66 -8 -72 -80 Z" fill="#2B3246" />
      <path d="M -48 -76 Q -56 -190 -12 -196 L 4 -176 L 20 -196 Q 60 -190 50 -76 Q 44 -20 2 -20 Q -42 -20 -48 -76 Z" fill="#fff" />
      <path
        d={`M -70 -140 Q ${-112 - w * 3} -90 -88 -50 Q -70 -70 -64 -100 Z M 70 -140 Q ${112 - w * 3} -90 88 -50 Q 70 -70 64 -100 Z`}
        fill="#1E2434"
      />
      <Eye x={-14} y={-176} />
      <Eye x={24} y={-176} />
      <path d="M -8 -162 H 20 L 6 -142 Z" fill="#F2A23C" />
    </g>
  );
};
export const Crocodile: React.FC<A & { open?: number }> = ({ c = "#5E9A4A", open = 0.4, ...p }) => {
  const d = shade(c, 0.78);
  return (
    <g transform={atFlip(p)}>
      <ellipse cy={3} rx={280} ry={12} fill="#000" opacity={0.2} />
      {[-110, -70, 80, 120].map((x, i) => (
        <path key={x} d={`M ${x} -40 h 34 l 6 38 h -46 Z`} fill={i % 2 ? c : d} />
      ))}
      <path d="M -330 -10 Q -220 -30 -150 -84 Q 0 -118 140 -84 L 140 -26 Q 0 -10 -140 -24 Q -230 0 -330 -10 Z" fill={c} />
      <path d="M -330 -10 Q -200 -20 -140 -44 Q 0 -30 140 -46 V -26 Q 0 -10 -140 -24 Q -230 0 -330 -10 Z" fill="#D9E0A8" />
      {range(9).map((i) => (
        <path key={i} d={`M ${-180 + i * 34} ${-88 - Math.sin((i / 8) * 3.14) * 18} l 15 -24 l 15 24 Z`} fill={d} />
      ))}
      <g transform={`rotate(${open * 12} 140 -40)`}>
        <path d="M 130 -48 L 330 -36 Q 338 -18 320 -16 H 130 Z" fill={d} />
        {range(7).map((i) => (
          <path key={i} d={`M ${180 + i * 21} -44 l 8 -14 l 8 14 Z`} fill="#fff" />
        ))}
      </g>
      <g transform={`rotate(${-open * 22} 140 -60)`}>
        <path d="M 120 -90 Q 150 -126 184 -100 L 336 -74 Q 346 -54 326 -50 H 126 Z" fill={c} />
        {range(7).map((i) => (
          <path key={i} d={`M ${180 + i * 21} -51 l 8 15 l 8 -15 Z`} fill="#fff" />
        ))}
        <circle cx={326} cy={-72} r={5} fill={d} />
        <Eye x={156} y={-104} r={13} />
      </g>
    </g>
  );
};
export const Tortoise: React.FC<A> = ({ c = "#8AB060", ...p }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f * 0.07) * 7;
  return (
    <g transform={atFlip(p)}>
      <ellipse cy={3} rx={130} ry={11} fill="#000" opacity={0.2} />
      {[-76, 62].map((x, i) => (
        <path key={x} d={`M ${x} -40 h 38 l ${4 + (i ? w : -w)} 40 h -44 Z`} fill={c} />
      ))}
      <path d="M 96 -40 Q 140 -36 136 -90 Q 142 -130 176 -124 Q 208 -118 202 -88 Q 190 -66 172 -70 Q 160 -10 96 -20 Z" fill={c} />
      <path d="M 178 -84 Q 190 -78 200 -86" stroke="#4A6A30" strokeWidth={4} fill="none" />
      <Eye x={180} y={-102} r={9} />
      <path d="M -130 -30 Q -124 -150 0 -154 Q 124 -150 130 -30 Z" fill="#8A6038" />
      <path
        d="M -24 -134 H 24 L 44 -92 L 0 -62 L -44 -92 Z M -60 -122 L -34 -136 L -56 -92 L -100 -82 Z M 60 -122 L 34 -136 L 56 -92 L 100 -82 Z M -48 -82 L -8 -54 V -36 H -104 V -70 Z M 48 -82 L 8 -54 V -36 H 104 V -70 Z"
        fill="#B07E48"
      />
      <path d="M -138 -42 H 138 V -24 H -138 Z" fill="#6E4A28" />
    </g>
  );
};
export const Frog: React.FC<A> = ({ c = "#6EBE54", run = 0, ...p }) => {
  const f = useCurrentFrame();
  const d = shade(c, 0.8);
  const g = 1 + Math.sin(f * 0.1) * 0.04;
  return (
    <g transform={atFlip(p)}>
      <g transform={`translate(0 ${-Math.abs(Math.sin(f * 0.12)) * 70 * run})`}>
        <path d="M -66 0 Q -96 -40 -58 -66 L -20 -20 L -40 0 Z M 66 0 Q 96 -40 58 -66 L 20 -20 L 40 0 Z" fill={d} />
        <ellipse cy={-52} rx={64} ry={50 * g} fill={c} />
        <ellipse cy={-34} rx={42} ry={30} fill="#E6F2B8" />
        <circle cx={-30} cy={-98} r={24} fill={c} />
        <circle cx={30} cy={-98} r={24} fill={c} />
        <Eye x={-30} y={-100} r={16} />
        <Eye x={30} y={-100} r={16} />
        <path d="M -42 -66 Q 0 -40 42 -66" stroke="#3A6A2A" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M -42 0 h 34 M 8 0 h 34" stroke={d} strokeWidth={10} strokeLinecap="round" />
      </g>
    </g>
  );
};
export const Mouse: React.FC<A> = ({ c = "#A8A4B0", ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={atFlip(p)}>
      <ellipse cy={2} rx={62} ry={6} fill="#000" opacity={0.18} />
      <path
        d={`M -50 -16 Q -100 -10 ${-120} ${-44 + Math.sin(f * 0.15) * 14}`}
        stroke="#E8A0B0"
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
      />
      <path d="M -56 -2 Q -66 -66 0 -68 Q 40 -66 78 -14 Q 74 -2 60 -2 Z" fill={c} />
      <circle cx={12} cy={-68} r={22} fill={shade(c, 0.82)} />
      <circle cx={12} cy={-68} r={13} fill="#F4B0BC" />
      <circle cx={78} cy={-15} r={7} fill="#F07A92" />
      <Eye x={44} y={-34} r={8} />
      <path d="M 60 -14 L 84 -30 M 60 -10 L 88 -6" stroke="#fff" strokeWidth={2.5} />
    </g>
  );
};

/* --------------------------------------------------------------------- sea */
export const Fish: React.FC<A> = ({ c = "#F28A3C", seed = 0, ...p }) => {
  const f = useCurrentFrame() + seed * 21;
  const w = Math.sin(f * 0.25) * 14;
  const d = shade(c, 0.78);
  return (
    <g transform={atFlip(p)}>
      <g transform={`translate(0 ${Math.sin(f * 0.07) * 8})`}>
        <path d={`M -66 0 L ${-124} ${-44 + w} Q -104 0 ${-124} ${44 + w} Z`} fill={d} />
        <path d="M -20 -48 Q 10 -92 40 -44 Z M -10 46 Q 10 76 28 42 Z" fill={d} />
        <path d="M -80 0 Q -30 -64 40 -54 Q 90 -40 96 0 Q 90 40 40 54 Q -30 64 -80 0 Z" fill={c} />
        <path d="M -20 -54 Q 4 0 -20 54 L 4 56 Q 28 0 4 -57 Z" fill="#fff" opacity={0.9} />
        <path d="M 78 14 Q 88 20 94 10" stroke={d} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Eye x={58} y={-14} r={13} seed={seed} />
      </g>
    </g>
  );
};
export const Shark: React.FC<A> = ({ c = "#6E8296", ...p }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f * 0.14) * 16;
  return (
    <g transform={atFlip(p)}>
      <path d={`M -230 -6 L -330 ${-110 + w} Q -290 -10 -320 ${64 + w} Z`} fill={shade(c, 0.8)} />
      <path d="M -10 -76 Q 10 -170 80 -180 Q 60 -120 90 -66 Z M 20 60 Q -10 130 -60 146 Q -40 90 -30 58 Z" fill={shade(c, 0.8)} />
      <path d="M -260 -6 Q -100 -96 90 -80 Q 230 -62 290 10 Q 180 70 20 68 Q -140 60 -260 -6 Z" fill={c} />
      <path d="M -240 2 Q -60 34 180 20 L 270 26 Q 180 70 20 68 Q -140 60 -240 2 Z" fill="#EAF0F4" />
      <path d="M 146 26 Q 200 40 262 22 L 250 40 Q 200 62 156 44 Z" fill="#7A1E28" />
      {range(8).map((i) => (
        <path key={i} d={`M ${152 + i * 13} 28 l 6 12 l 7 -12 Z`} fill="#fff" />
      ))}
      <path
        d="M 70 -20 Q 60 6 72 26 M 92 -20 Q 82 6 94 26 M 114 -18 Q 104 6 116 24"
        stroke={shade(c, 0.7)}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
      />
      <Eye x={196} y={-24} r={13} />
      <path d="M 176 -44 L 214 -32" stroke="#33414E" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};
export const Whale: React.FC<A & { spout?: boolean }> = ({ c = "#4A86B8", spout = true, ...p }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f * 0.08) * 14;
  return (
    <g transform={atFlip(p)}>
      <path
        d={`M -240 -40 Q -330 ${-90 + w} -350 ${-160 + w} Q -290 ${-150 + w} -272 ${-120 + w} Q -250 ${-160 + w} -196 ${-160 + w} Q -210 -80 -180 -30 Z`}
        fill={shade(c, 0.8)}
      />
      <path d="M -260 -40 Q -160 -20 -110 -90 Q -20 -190 130 -170 Q 280 -140 282 0 Q 276 90 120 96 Q -140 100 -260 -40 Z" fill={c} />
      <path d="M -200 6 Q 0 60 280 14 Q 270 90 120 96 Q -80 100 -200 6 Z" fill="#DCEAF4" />
      {range(5).map((i) => (
        <path key={i} d={`M ${-60 + i * 60} ${50 + i * 2} q 30 14 60 8`} stroke="#A8C4DA" strokeWidth={6} fill="none" />
      ))}
      <path d="M 40 50 Q 20 130 -40 146 Q -40 90 -20 50 Z" fill={shade(c, 0.8)} />
      <path d="M 210 10 Q 250 20 278 2" stroke={shade(c, 0.6)} strokeWidth={7} fill="none" strokeLinecap="round" />
      <Eye x={200} y={-34} r={14} />
      {spout ? (
        <g>
          {range(9).map((i) => {
            const t = ((f + i * 7) % 60) / 60;
            const k = i - 4;
            return (
              <circle
                key={i}
                cx={100 + k * t * 26}
                cy={-180 - 170 * t + 190 * t * t}
                r={11 * (1 - t) + 4}
                fill="#BFE6F6"
                opacity={1 - t * 0.6}
              />
            );
          })}
        </g>
      ) : null}
    </g>
  );
};
export const Dolphin: React.FC<A> = ({ c = "#6EA8D0", ...p }) => (
  <g transform={atFlip(p)}>
    <path d="M -150 20 L -216 -26 Q -186 20 -206 66 Q -170 60 -140 34 Z" fill={shade(c, 0.8)} />
    <path d="M -6 -66 Q -20 -124 -60 -132 Q -52 -90 -60 -52 Z" fill={shade(c, 0.8)} />
    <path d="M -170 26 Q -90 -76 40 -70 Q 110 -62 132 -20 L 190 -4 Q 194 12 176 14 Q 130 14 100 34 Q -30 66 -170 26 Z" fill={c} />
    <path d="M -130 28 Q 0 40 120 6 L 176 14 Q 130 14 100 34 Q -30 66 -130 28 Z" fill="#EAF4FA" />
    <path d="M 20 40 Q 6 92 -30 100 Q -28 60 -14 42 Z" fill={shade(c, 0.8)} />
    <Eye x={98} y={-18} r={11} />
  </g>
);
export const Octopus: React.FC<A> = ({ c = "#B85A9A", ...p }) => {
  const f = useCurrentFrame();
  const d = shade(c, 0.8);
  return (
    <g transform={atFlip(p)}>
      {range(8).map((i) => {
        const x = -84 + i * 24;
        const w = Math.sin(f * 0.09 + i) * 24;
        return (
          <path
            key={i}
            d={`M ${x * 0.7} -110 Q ${x * 1.2} -50 ${x * 1.3 + w} -20 Q ${x * 1.5 + w} 4 ${x * 1.9 + w} -14`}
            stroke={i % 2 ? c : d}
            strokeWidth={25}
            fill="none"
            strokeLinecap="round"
          />
        );
      })}
      <path d="M -94 -130 Q -110 -290 0 -294 Q 110 -290 94 -130 Q 60 -76 0 -76 Q -60 -76 -94 -130 Z" fill={c} />
      <path d="M 30 -290 Q 110 -270 94 -130 Q 70 -90 30 -80 Q 90 -180 30 -290 Z" fill={d} opacity={0.6} />
      <Eye x={-30} y={-150} r={20} />
      <Eye x={34} y={-150} r={20} />
      <path d="M -20 -108 Q 2 -94 24 -108" stroke="#5A2048" strokeWidth={6} fill="none" strokeLinecap="round" />
      {[
        [-50, -220, 12],
        [-20, -250, 9],
        [46, -230, 11],
      ].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#fff" opacity={0.25} />
      ))}
    </g>
  );
};
export const Crab: React.FC<A> = ({ c = "#E2553C", ...p }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f * 0.2) * 8;
  const d = shade(c, 0.78);
  return (
    <g transform={atFlip(p)}>
      {[-1, 1].map((k) => (
        <g key={k} transform={`scale(${k} 1)`}>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M 60 ${-34 + i * 8} Q ${110 + i * 4} ${-50 + i * 14 + w} ${112 - i * 14} 0`}
              stroke={d}
              strokeWidth={10}
              fill="none"
              strokeLinecap="round"
            />
          ))}
          <path d={`M 66 -56 Q 116 -70 112 ${-108 + w}`} stroke={c} strokeWidth={16} fill="none" strokeLinecap="round" />
          <path
            d={`M 92 ${-104 + w} Q 78 ${-160 + w} 116 ${-164 + w} L 112 ${-132 + w} L 134 ${-158 + w} Q 156 ${-120 + w} 122 ${-98 + w} Z`}
            fill={c}
          />
          <path d={`M 22 -84 V ${-116}`} stroke={d} strokeWidth={8} />
        </g>
      ))}
      <path d="M -84 -50 Q -80 -98 0 -100 Q 80 -98 84 -50 Q 70 -8 0 -8 Q -70 -8 -84 -50 Z" fill={c} />
      <path d="M -80 -40 Q 0 -10 80 -40 Q 66 -8 0 -8 Q -66 -8 -80 -40 Z" fill={d} />
      <Eye x={-22} y={-122} r={14} />
      <Eye x={22} y={-122} r={14} />
      <path d="M -20 -52 Q 0 -38 20 -52" stroke="#6E1E14" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* --------------------------------------------------------------- birds, bugs */
export const Eagle: React.FC<A & { fly?: boolean }> = ({ fly = true, ...p }) => {
  const f = useCurrentFrame();
  const w = fly ? Math.sin(f * 0.13) * 50 : 60;
  return (
    <g transform={atFlip(p)}>
      <path
        d={`M -10 -20 Q -80 ${-110 - w} -230 ${-90 - w * 1.5} Q -190 ${-40 - w} -160 ${-30 - w * 0.6} Q -110 10 -20 30 Z`}
        fill="#5A3A28"
      />
      <path d="M -80 20 L -156 34 L -140 58 L -70 44 Z" fill="#fff" />
      <path d="M -90 26 Q -40 -34 50 -30 Q 86 -20 80 10 Q 30 56 -90 40 Z" fill="#6E4830" />
      <path
        d={`M 20 -16 Q 10 ${-130 - w} 150 ${-140 - w * 1.5} Q 140 ${-90 - w} 120 ${-60 - w * 0.6} Q 90 0 50 20 Z`}
        fill="#6E4830"
        opacity={0.95}
      />
      <path d="M 44 -34 Q 60 -66 96 -58 Q 124 -48 118 -20 Q 90 14 56 10 Z" fill="#fff" />
      <path d="M 116 -40 Q 150 -40 148 -10 Q 132 -22 114 -18 Z" fill="#F4B03E" />
      <Eye x={98} y={-38} r={9} />
      <path d="M 84 -52 L 110 -44" stroke="#5A3A28" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
export const Seagull: React.FC<XY & { seed?: number; c?: string }> = ({ seed = 0, c = "#fff", ...p }) => {
  const f = useCurrentFrame() + seed * 19;
  const w = Math.sin(f * 0.16) * 20;
  return (
    <path
      transform={at(p)}
      d={`M -80 ${-10 - w} Q -40 ${-40 - w * 0.4} 0 0 Q 40 ${-40 - w * 0.4} 80 ${-10 - w} Q 40 ${-20 - w * 0.2} 0 16 Q -40 ${-20 - w * 0.2} -80 ${-10 - w} Z`}
      fill={c}
    />
  );
};
export const Bat: React.FC<A> = ({ c = "#33294A", seed = 0, ...p }) => {
  const f = useCurrentFrame() + seed * 11;
  const w = Math.sin(f * 0.4) * 30;
  return (
    <g transform={at(p)}>
      <path
        d={`M -14 0 Q -60 ${-60 - w} -130 ${-30 - w} Q -110 ${-6 - w * 0.4} -112 ${20 - w * 0.4} Q -84 4 -70 28 Q -46 10 -14 26 Z M 14 0 Q 60 ${-60 - w} 130 ${-30 - w} Q 110 ${-6 - w * 0.4} 112 ${20 - w * 0.4} Q 84 4 70 28 Q 46 10 14 26 Z`}
        fill={shade(c, 1.35)}
      />
      <path d="M -20 -16 L -22 -44 L -6 -28 H 6 L 22 -44 L 20 -16 Q 28 40 0 44 Q -28 40 -20 -16 Z" fill={c} />
      <circle cx={-8} cy={-10} r={6} fill="#FFE27A" />
      <circle cx={8} cy={-10} r={6} fill="#FFE27A" />
      <path d="M -7 6 l 4 10 l 4 -10 M 1 6 l 4 10 l 4 -10" fill="#fff" />
    </g>
  );
};
export const Bee: React.FC<A> = ({ seed = 0, ...p }) => {
  const f = useCurrentFrame() + seed * 9;
  return (
    <g transform={atFlip(p)}>
      <g transform={`translate(${Math.sin(f * 0.06) * 10} ${Math.sin(f * 0.13) * 10})`}>
        <ellipse
          cx={-10}
          cy={-46}
          rx={20}
          ry={36}
          fill="#DDF2FA"
          opacity={0.85}
          transform={`rotate(${-24 + Math.sin(f * 1.7) * 14} -10 -20)`}
        />
        <ellipse
          cx={14}
          cy={-46}
          rx={18}
          ry={32}
          fill="#DDF2FA"
          opacity={0.85}
          transform={`rotate(${20 - Math.sin(f * 1.7) * 14} 14 -20)`}
        />
        <path d="M -62 0 L -80 4 L -62 10 Z" fill="#33292A" />
        <ellipse rx={62} ry={36} fill="#F6C23A" />
        <path d="M -34 -30 Q -44 0 -34 30 L -16 34 Q -26 0 -16 -35 Z M 2 -36 Q -8 0 2 36 L 20 34 Q 10 0 20 -34 Z" fill="#33292A" />
        <path d="M 40 -26 Q 48 -54 62 -56 M 50 -20 Q 66 -42 78 -40" stroke="#33292A" strokeWidth={4} fill="none" strokeLinecap="round" />
        <Eye x={42} y={-6} r={10} />
        <path d="M 40 12 Q 48 18 54 10" stroke="#33292A" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};
export const Butterfly: React.FC<A> = ({ c = "#4FA8E0", seed = 0, ...p }) => {
  const f = useCurrentFrame() + seed * 13;
  const k = 0.55 + Math.abs(Math.sin(f * 0.17)) * 0.45;
  return (
    <g transform={at(p)}>
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s * k} 1)`}>
          <path d="M 4 -10 Q 30 -90 90 -74 Q 108 -20 8 4 Z" fill={c} />
          <path d="M 4 4 Q 70 0 72 44 Q 50 78 4 20 Z" fill={shade(c, 0.76)} />
          <circle cx={62} cy={-46} r={14} fill="#fff" opacity={0.75} />
          <circle cx={44} cy={36} r={9} fill="#FFD166" />
        </g>
      ))}
      <rect x={-6} y={-30} width={12} height={62} rx={6} fill="#33292A" />
      <path d="M -2 -28 Q -10 -56 -24 -58 M 2 -28 Q 10 -56 24 -58" stroke="#33292A" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};
export const Spider: React.FC<A & { thread?: number }> = ({ c = "#33294A", thread = 0, ...p }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f * 0.2) * 6;
  return (
    <g transform={at(p)}>
      {thread ? <path d={`M 0 -30 V ${-thread}`} stroke="#fff" strokeOpacity={0.7} strokeWidth={3} /> : null}
      {[-1, 1].map((k) => (
        <g key={k} transform={`scale(${k} 1)`}>
          {range(4).map((i) => (
            <path
              key={i}
              d={`M 24 ${-8 + i * 7} Q ${70 + i * 3} ${-60 + i * 22 + (i % 2 ? w : -w)} ${92 - i * 6} ${-6 + i * 22}`}
              stroke={c}
              strokeWidth={7}
              fill="none"
              strokeLinecap="round"
            />
          ))}
        </g>
      ))}
      <circle cy={-14} r={42} fill={c} />
      <circle cy={22} r={26} fill={shade(c, 1.4)} />
      <Eye x={-10} y={20} r={9} />
      <Eye x={12} y={20} r={9} />
      <path d="M -10 -30 L 0 -14 L 10 -30 L 0 -44 Z" fill="#D8322E" />
    </g>
  );
};
export const Ladybird: React.FC<A> = (p) => (
  <g transform={atFlip(p)}>
    <path d="M -46 0 Q -46 -58 6 -58 Q 44 -54 46 0 Z" fill="#D8322E" />
    <path d="M 30 -46 Q 66 -46 66 -8 Q 60 0 44 0 Q 46 -30 30 -46 Z" fill="#2B2430" />
    <path d="M -4 -58 Q 4 -30 2 0" stroke="#2B2430" strokeWidth={5} fill="none" />
    <circle cx={-24} cy={-20} r={8} fill="#2B2430" />
    <circle cx={-12} cy={-42} r={7} fill="#2B2430" />
    <circle cx={24} cy={-26} r={8} fill="#2B2430" />
    <circle cx={54} cy={-26} r={6} fill="#fff" />
    <circle cx={56} cy={-26} r={3} fill="#2B2430" />
  </g>
);
export const Snail: React.FC<A> = ({ c = "#D98A5A", ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={atFlip(p)}>
      <path d={`M -90 0 Q -80 -22 -20 -24 L 50 -30 Q 58 -84 84 -84 Q 108 -80 100 -40 Q 96 0 70 0 Z`} fill="#EBCB9A" />
      <path
        d={`M 76 -80 Q ${70 + Math.sin(f * 0.06) * 6} -106 62 -118 M 94 -80 Q ${98 + Math.sin(f * 0.06) * 6} -106 108 -116`}
        stroke="#EBCB9A"
        strokeWidth={7}
        fill="none"
        strokeLinecap="round"
      />
      <Eye x={62} y={-120} r={9} />
      <Eye x={109} y={-118} r={9} />
      <circle cx={-14} cy={-62} r={54} fill={c} />
      <path
        d="M -14 -62 m 0 0 q 14 -10 18 8 q 0 22 -24 20 q -28 -6 -24 -36 q 8 -32 42 -26 q 32 10 30 44"
        stroke={shade(c, 0.72)}
        strokeWidth={9}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
};
export const Dinosaur: React.FC<A & { roar?: number }> = ({ c = "#5EA86A", roar = 0, run = 0, ...p }) => {
  const f = useCurrentFrame();
  const d = shade(c, 0.78);
  const ph = f * 0.3;
  return (
    <g transform={atFlip(p)}>
      <ellipse cy={3} rx={170} ry={14} fill="#000" opacity={0.2} />
      <g transform={`translate(0 ${-Math.abs(Math.sin(ph)) * 12 * run})`}>
        <path d={`M -50 -190 Q -170 -170 -290 ${-240 + Math.sin(f * 0.1) * 18} Q -200 -90 -30 -110 Z`} fill={c} />
        {[-40, 34].map((x, i) => (
          <g key={x} transform={`translate(${x} -130) rotate(${Math.sin(ph + i * 3.14) * 22 * run})`}>
            <path d="M -44 -20 Q 40 -40 38 30 L 22 80 L 24 112 H 58 V 130 H -16 V 80 Q -50 40 -44 -20 Z" fill={i ? c : d} />
          </g>
        ))}
        <path d="M -90 -170 Q -60 -270 60 -300 L 130 -330 L 140 -230 Q 110 -110 0 -100 Q -90 -100 -90 -170 Z" fill={c} />
        <path d="M 40 -110 Q 130 -150 140 -240 Q 150 -160 90 -110 Q 60 -96 40 -110 Z" fill="#E6EFB8" />
        <path
          d="M 110 -200 Q 150 -190 156 -160 L 172 -166 M 156 -160 L 168 -148"
          stroke={d}
          strokeWidth={15}
          fill="none"
          strokeLinecap="round"
        />
        {range(7).map((i) => (
          <path key={i} d={`M ${-120 + i * 34} ${-196 - i * 18} l 10 -32 l 22 18 Z`} fill="#F2A23C" />
        ))}
        <g transform="translate(140 -340)">
          <path d={`M -30 30 L 118 ${40 + roar * 30} Q 120 ${66 + roar * 34} 90 ${66 + roar * 30} L -20 70 Z`} fill={d} />
          <path d="M -50 40 Q -60 -60 30 -62 L 116 -34 Q 142 -10 128 26 L 0 36 Z" fill={c} />
          {range(6).map((i) => (
            <path key={i} d={`M ${34 + i * 15} 30 l 7 15 l 8 -16 Z`} fill="#fff" />
          ))}
          <circle cx={116} cy={-12} r={5} fill={d} />
          <Eye x={34} y={-28} r={14} />
        </g>
      </g>
    </g>
  );
};
export const Dragon: React.FC<A & { fire?: boolean }> = ({ c = "#C8443E", fire, ...p }) => {
  const f = useCurrentFrame();
  const d = shade(c, 0.76);
  const w = Math.sin(f * 0.1) * 26;
  return (
    <g transform={atFlip(p)}>
      <ellipse cy={3} rx={210} ry={15} fill="#000" opacity={0.2} />
      <path
        d={`M -10 -210 Q -60 ${-400 - w} -230 ${-430 - w} Q -200 ${-370 - w * 0.6} -230 ${-310 - w * 0.5} Q -170 ${-310 - w * 0.4} -170 ${-240 - w * 0.2} Q -110 -260 -50 -170 Z`}
        fill={d}
      />
      <path d="M -80 -120 Q -230 -110 -300 -30 L -340 -60 L -330 10 L -262 -4 Q -200 -50 -60 -40 Z" fill={c} />
      {[-90, 60].map((x, i) => (
        <path
          key={x}
          d={`M ${x - 34} -90 Q ${x + 40} -110 ${x + 34} -40 L ${x + 40} -14 H ${x + 60} V 0 H ${x - 20} Q ${x - 44} -40 ${x - 34} -90 Z`}
          fill={i ? c : d}
        />
      ))}
      <path d="M -130 -120 Q -120 -230 10 -230 Q 90 -236 130 -320 L 196 -290 Q 190 -110 60 -56 Q -120 -30 -130 -120 Z" fill={c} />
      <path d="M 30 -60 Q 160 -110 180 -270 L 196 -290 Q 190 -110 60 -56 Z" fill="#F6D48A" />
      {range(7).map((i) => (
        <path key={i} d={`M ${-120 + i * 32} ${-186 - Math.sin(i * 0.5) * 48} l 8 -30 l 24 16 Z`} fill="#F4B03E" />
      ))}
      <path
        d={`M 20 -210 Q 10 ${-420 - w} 150 ${-470 - w} Q 130 ${-390 - w * 0.6} 170 ${-340 - w * 0.5} Q 100 ${-330 - w * 0.4} 96 ${-250 - w * 0.2} Q 60 -240 50 -190 Z`}
        fill={shade(c, 0.88)}
        opacity={0.95}
      />
      <g transform="translate(176 -326)">
        <path d="M -30 -40 Q -70 -90 -100 -86 Q -70 -60 -50 -20 Z M -6 -50 Q -30 -110 -58 -116 Q -44 -80 -30 -40 Z" fill="#F6E6C0" />
        <path d="M -56 10 Q -56 -56 10 -54 L 100 -20 Q 122 0 110 22 L 20 36 Q -40 46 -56 10 Z" fill={c} />
        <path d="M 20 30 L 108 26 Q 96 50 70 50 Q 30 52 0 40 Z" fill={d} />
        {range(5).map((i) => (
          <path key={i} d={`M ${44 + i * 13} 24 l 6 13 l 7 -13 Z`} fill="#fff" />
        ))}
        <circle cx={102} cy={-4} r={5} fill={d} />
        <Eye x={18} y={-20} r={13} />
        <path d="M 2 -42 L 34 -30" stroke="#5A1A1A" strokeWidth={7} strokeLinecap="round" />
        {fire
          ? range(10).map((i) => {
              const t = ((f + i * 4) % 40) / 40;
              return (
                <circle
                  key={i}
                  cx={120 + t * 260}
                  cy={24 + t * 40 + Math.sin(i * 2) * 26 * t}
                  r={12 + t * 38}
                  fill={["#FFE27A", "#FF9F2E", "#F0562E"][i % 3]}
                  opacity={0.9 * (1 - t)}
                />
              );
            })
          : null}
      </g>
    </g>
  );
};
export const Unicorn: React.FC<A> = (p) => (
  <Quad
    {...p}
    c="#FBF6FA"
    d="#DCD0E4"
    leg={100}
    len={230}
    h={104}
    thick={24}
    hoof="#E8B0D0"
    tail={<path d="M 6 0 Q -80 -20 -74 90 Q -40 60 -36 100 Q -10 60 8 26 Z" fill="#B890E0" />}
  >
    <path d="M -40 46 L -6 -86 L 42 -62 L 14 60 Z" fill="#FBF6FA" />
    <path d="M -56 30 Q -66 -80 4 -132 L 22 -100 Q -14 -60 -22 26 Z" fill="#F28AC0" />
    <path d="M -48 -10 Q -40 -80 8 -118 L 16 -104 Q -18 -66 -26 -4 Z" fill="#8AD0F0" />
    <g transform="translate(26 -90)">
      <path d="M 6 -34 L 40 -112 L 28 -26 Z" fill="#F4C64E" />
      <path d="M 14 -52 l 12 6 M 20 -70 l 12 6" stroke="#D69F2C" strokeWidth={4} />
      <path d="M -18 -26 L -14 -62 L 8 -32 Z" fill="#FBF6FA" />
      <path d="M -34 -8 Q -28 -42 10 -36 L 68 12 Q 76 34 54 38 Q 0 36 -24 18 Z" fill="#FBF6FA" />
      <path d="M 48 0 L 68 12 Q 76 34 54 38 Q 44 38 36 36 Z" fill="#F6C8DC" />
      <Eye x={10} y={-2} r={12} />
    </g>
  </Quad>
);
