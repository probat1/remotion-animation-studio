import React from "react";
import { random, useCurrentFrame } from "remotion";
import { FONTS } from "../theme";
import { XY, at, range } from "./Shapes";
import { shade } from "./Wardrobe";

/* =============================================================================
 * Town and country buildings. Bottom-centre origins, about 300 to 700 tall at
 * s = 1. Any sign text can be changed with `sign`.
 * ========================================================================== */
type B = XY & { c?: string; sign?: string; lit?: boolean; seed?: string };

const Win: React.FC<{ x: number; y: number; w: number; h: number; lit?: boolean; frame?: string; cross?: boolean }> = ({
  x,
  y,
  w,
  h,
  lit,
  frame = "#F4F0E6",
  cross = true,
}) => (
  <g>
    <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx={3} fill={frame} />
    <rect x={x} y={y} width={w} height={h} fill={lit ? "#FFD98A" : "#5E8AAE"} />
    <path d={`M ${x} ${y + h} L ${x + w * 0.7} ${y} H ${x + w} L ${x + w * 0.3} ${y + h} Z`} fill="#fff" opacity={0.16} />
    {cross ? <path d={`M ${x + w / 2} ${y} v ${h} M ${x} ${y + h / 2} h ${w}`} stroke={frame} strokeWidth={5} /> : null}
  </g>
);
/** Grid of windows; some light up at night. */
const Grid: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  cols: number;
  rows: number;
  gapX: number;
  gapY: number;
  lit?: boolean;
  seed: string;
  c?: string;
}> = ({ x, y, w, h, cols, rows, gapX, gapY, lit, seed, c = "#5E8AAE" }) => (
  <g>
    {range(rows).map((r) =>
      range(cols).map((k) => (
        <rect
          key={`${r}${k}`}
          x={x + k * gapX}
          y={y + r * gapY}
          width={w}
          height={h}
          rx={2}
          fill={lit && random(`${seed}${r}-${k}`) > 0.4 ? "#FFD98A" : lit ? "#2B3A56" : c}
        />
      )),
    )}
  </g>
);
const Door: React.FC<{ x: number; w?: number; h?: number; c?: string; double?: boolean }> = ({
  x,
  w = 60,
  h = 110,
  c = "#7A4426",
  double,
}) => (
  <g>
    <rect x={x - w / 2 - 6} y={-h - 6} width={w + 12} height={h + 6} fill="#F4F0E6" />
    <rect x={x - w / 2} y={-h} width={w} height={h} fill={c} />
    <rect x={x} y={-h} width={w / 2} height={h} fill="#000" opacity={0.12} />
    {double ? <path d={`M ${x} ${-h} V 0`} stroke="#33241C" strokeWidth={4} /> : null}
    <circle cx={x + w / 2 - 11} cy={-h * 0.45} r={5} fill="#F4C64E" />
  </g>
);
const Sign: React.FC<{ x?: number; y: number; w: number; h?: number; t: string; c?: string; ink?: string; size?: number }> = ({
  x = 0,
  y,
  w,
  h = 48,
  t,
  c = "#24406E",
  ink = "#fff",
  size = 34,
}) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={h} rx={6} fill={c} />
    <text x={x} y={y + h / 2 + size * 0.36} textAnchor="middle" fontFamily={FONTS.display} fontSize={size} letterSpacing={2} fill={ink}>
      {t}
    </text>
  </g>
);
const Sh: React.FC<{ w: number }> = ({ w }) => <ellipse cy={3} rx={w} ry={14} fill="#000" opacity={0.18} />;
/** Box with a darker right side. */
const Box: React.FC<{ w: number; h: number; c: string; x?: number; y?: number }> = ({ w, h, c, x = 0, y = 0 }) => (
  <g>
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill={c} />
    <rect x={x + w * 0.22} y={y - h} width={w * 0.28} height={h} fill="#000" opacity={0.12} />
  </g>
);

export const Skyscraper: React.FC<B & { floors?: number }> = ({ c = "#6E8AA8", floors = 11, lit, seed = "sk", ...p }) => {
  const h = floors * 52 + 90;
  return (
    <g transform={at(p)}>
      <Sh w={150} />
      <Box w={230} h={h} c={c} />
      <rect x={-80} y={-h - 40} width={160} height={42} fill={shade(c, 0.86)} />
      <path d={`M 0 ${-h - 40} V ${-h - 130}`} stroke="#8792A0" strokeWidth={7} />
      <circle cy={-h - 132} r={7} fill="#E8322A" />
      <Grid x={-94} y={-h + 26} w={36} h={34} cols={4} rows={floors} gapX={51} gapY={52} lit={lit} seed={seed} c="#BFE0F0" />
      <rect x={-44} y={-62} width={88} height={62} fill="#24344A" />
      <path d="M 0 -62 V 0" stroke="#8792A0" strokeWidth={4} />
    </g>
  );
};
export const GlassTower: React.FC<B> = ({ c = "#4FA0B8", ...p }) => (
  <g transform={at(p)}>
    <Sh w={140} />
    <path d="M -110 0 V -560 L 20 -680 L 110 -600 V 0 Z" fill={c} />
    <path d="M 20 -680 L 110 -600 V 0 H 20 Z" fill={shade(c, 0.78)} />
    {range(12).map((i) => (
      <path key={i} d={`M -110 ${-40 - i * 44} H 110`} stroke="#fff" strokeOpacity={0.3} strokeWidth={4} />
    ))}
    <path d="M -66 0 V -600 M -22 0 V -640 M 64 0 V -640" stroke="#fff" strokeOpacity={0.3} strokeWidth={4} />
    <path d="M -100 -200 L 10 -420 V -320 L -100 -100 Z" fill="#fff" opacity={0.16} />
  </g>
);
export const Apartment: React.FC<B> = ({ c = "#C8765A", lit, seed = "ap", ...p }) => (
  <g transform={at(p)}>
    <Sh w={190} />
    <Box w={330} h={460} c={c} />
    <rect x={-176} y={-480} width={352} height={26} fill={shade(c, 0.7)} />
    {range(4).map((r) =>
      range(3).map((k) => {
        const x = -130 + k * 100;
        const y = -430 + r * 88;
        return (
          <g key={`${r}${k}`}>
            <Win x={x} y={y} w={56} h={50} lit={lit && random(`${seed}${r}${k}`) > 0.35} />
            {r < 3 ? (
              <g>
                <rect x={x - 12} y={y + 56} width={80} height={7} fill="#4A4A56" />
                <path
                  d={`M ${x - 8} ${y + 56} v -20 M ${x + 12} ${y + 56} v -20 M ${x + 32} ${y + 56} v -20 M ${x + 52} ${y + 56} v -20 M ${x + 64} ${y + 56} v -20`}
                  stroke="#4A4A56"
                  strokeWidth={3}
                />
              </g>
            ) : null}
          </g>
        );
      }),
    )}
    <Door x={0} w={64} h={74} c="#3A5A4A" />
  </g>
);
export const TownHouse: React.FC<B> = ({ c = "#5E9AA0", lit, ...p }) => (
  <g transform={at(p)}>
    <Sh w={120} />
    <Box w={200} h={300} c={c} />
    <path d="M -116 -300 L 0 -400 L 116 -300 Z" fill="#6E3A34" />
    <path d="M 30 -374 L 116 -300 H 30 Z" fill="#000" opacity={0.15} />
    <rect x={52} y={-396} width={30} height={62} fill="#8E4A3E" />
    <Win x={-74} y={-270} w={52} h={62} lit={lit} />
    <Win x={22} y={-270} w={52} h={62} lit={lit} />
    <Win x={-74} y={-150} w={60} h={70} lit={lit} />
    <Door x={44} w={54} h={104} c="#C8443E" />
    <circle cy={-340} r={16} fill={lit ? "#FFD98A" : "#5E8AAE"} stroke="#F4F0E6" strokeWidth={6} />
  </g>
);
export const Cottage: React.FC<B> = ({ c = "#F0E4CC", lit, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <Sh w={170} />
      <rect x={74} y={-300} width={40} height={90} fill="#9A7A64" />
      {range(3).map((i) => {
        const t = ((f + i * 34) % 100) / 100;
        return <circle key={i} cx={94 + Math.sin(t * 5) * 12} cy={-306 - t * 110} r={12 + t * 20} fill="#fff" opacity={0.6 * (1 - t)} />;
      })}
      <Box w={260} h={150} c={c} />
      <path d="M -166 -138 Q -130 -270 0 -278 Q 130 -270 166 -138 Q 0 -166 -166 -138 Z" fill="#C89A52" />
      <path d="M 40 -274 Q 130 -262 166 -138 Q 110 -150 60 -154 Q 90 -220 40 -274 Z" fill="#000" opacity={0.14} />
      <path d="M -84 0 V -146 M 84 0 V -146" stroke="#6E4A30" strokeWidth={9} />
      <Win x={-70} y={-110} w={42} h={46} lit={lit} />
      <Win x={38} y={-110} w={42} h={46} lit={lit} />
      <Door x={4} w={48} h={96} c="#4A7A5A" />
      {range(7).map((i) => (
        <circle key={i} cx={-120 + i * 40} cy={-6} r={11} fill={["#F28AA0", "#F4C64E", "#E8553E"][i % 3]} />
      ))}
    </g>
  );
};
export const LogCabin: React.FC<B & { snow?: boolean }> = ({ snow, lit = true, ...p }) => (
  <g transform={at(p)}>
    <Sh w={180} />
    {range(7).map((i) => (
      <g key={i}>
        <rect x={-140} y={-28 - i * 26} width={280} height={25} rx={12} fill={i % 2 ? "#8E5E38" : "#A06C42"} />
        <circle cx={-140} cy={-16 - i * 26} r={12} fill="#C89A62" />
        <circle cx={140} cy={-16 - i * 26} r={12} fill="#C89A62" />
      </g>
    ))}
    <path d="M -190 -176 L 0 -310 L 190 -176 Z" fill={snow ? "#F4F8FC" : "#5E3E2C"} />
    <path d="M 0 -310 L 190 -176 H 60 Z" fill="#000" opacity={0.12} />
    <rect x={-108} y={-298} width={38} height={84} fill="#7E7670" />
    {snow ? <rect x={-114} y={-306} width={50} height={16} rx={8} fill="#fff" /> : null}
    <Win x={-104} y={-128} w={56} h={52} lit={lit} />
    <Door x={52} w={58} h={118} c="#5A3420" />
  </g>
);
export const Barn: React.FC<B> = ({ c = "#B8392E", ...p }) => (
  <g transform={at(p)}>
    <Sh w={210} />
    <path d="M -170 0 V -200 L -120 -290 L 0 -350 L 120 -290 L 170 -200 V 0 Z" fill={c} />
    <path d="M 60 -320 L 120 -290 L 170 -200 V 0 H 60 Z" fill="#000" opacity={0.12} />
    <path d="M -186 -190 L -130 -300 L 0 -366 L 130 -300 L 186 -190" stroke="#F4F0E6" strokeWidth={15} fill="none" strokeLinejoin="round" />
    <rect x={-74} y={-160} width={148} height={160} fill="#8E261E" stroke="#F4F0E6" strokeWidth={10} />
    <path d="M -74 -160 L 74 0 M 74 -160 L -74 0 M 0 -160 V 0" stroke="#F4F0E6" strokeWidth={8} />
    <rect x={-32} y={-262} width={64} height={58} fill="#33201C" stroke="#F4F0E6" strokeWidth={8} />
    <path d="M -28 -204 Q 0 -240 28 -204 Z" fill="#E8C24E" />
  </g>
);
export const Silo: React.FC<XY> = (p) => (
  <g transform={at(p)}>
    <Sh w={70} />
    <rect x={-56} y={-330} width={112} height={330} fill="#C9D2DC" />
    <rect x={14} y={-330} width={42} height={330} fill="#A3AEBC" />
    <path d="M -60 -330 Q -56 -400 0 -404 Q 56 -400 60 -330 Z" fill="#8792A0" />
    {range(6).map((i) => (
      <path key={i} d={`M -56 ${-40 - i * 52} H 56`} stroke="#8792A0" strokeWidth={5} />
    ))}
  </g>
);
export const Windmill: React.FC<XY & { speed?: number }> = ({ speed = 1, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <Sh w={120} />
      <path d="M -86 0 L -52 -300 H 52 L 86 0 Z" fill="#F4EEDF" />
      <path d="M 20 -300 H 52 L 86 0 H 34 Z" fill="#D9CFB8" />
      <path d="M -64 -296 Q -50 -374 0 -378 Q 50 -374 64 -296 Z" fill="#A8443A" />
      <Win x={-20} y={-220} w={36} h={44} />
      <Door x={0} w={50} h={92} c="#6E4426" />
      <g transform={`translate(0 -318) rotate(${f * speed})`}>
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M 0 0 V -210" stroke="#6E4A30" strokeWidth={9} />
            <path d="M 4 -50 H 48 V -206 H 4 Z" fill="#FBF6EA" />
            <path d="M 4 -88 H 48 M 4 -126 H 48 M 4 -166 H 48 M 26 -50 V -206" stroke="#A88A64" strokeWidth={4} />
          </g>
        ))}
        <circle r={16} fill="#4A3428" />
      </g>
    </g>
  );
};
export const Lighthouse: React.FC<XY & { on?: boolean }> = ({ on = true, ...p }) => {
  const f = useCurrentFrame();
  const k = Math.cos(f * 0.03);
  return (
    <g transform={at(p)}>
      {on ? <path d={`M 0 -520 L ${k * 900} -640 V -400 Z`} fill="#FFF2B8" opacity={0.3 + Math.abs(k) * 0.2} /> : null}
      <path d="M -170 6 Q -120 -50 -70 -30 Q 0 -60 80 -32 Q 140 -40 180 6 Z" fill="#7E8490" />
      <path d="M -74 -24 L -46 -460 H 46 L 74 -24 Z" fill="#F6F2EA" />
      {[0, 1, 2].map((i) => {
        const y0 = -70 - i * 140;
        const w = (y: number) => 74 - ((-24 - y) / 436) * 28;
        return <path key={i} d={`M ${-w(y0)} ${y0} L ${-w(y0 - 68)} ${y0 - 68} H ${w(y0 - 68)} L ${w(y0)} ${y0} Z`} fill="#D2322E" />;
      })}
      <path d="M 18 -460 H 46 L 74 -24 H 36 Z" fill="#000" opacity={0.13} />
      <rect x={-64} y={-476} width={128} height={18} fill="#33404E" />
      <rect x={-36} y={-550} width={72} height={76} fill={on ? "#FFE9A0" : "#8FB0C4"} />
      <path d="M -36 -550 V -474 M -12 -550 V -474 M 12 -550 V -474 M 36 -550 V -474" stroke="#33404E" strokeWidth={6} />
      <path d="M -48 -548 Q 0 -624 48 -548 Z" fill="#D2322E" />
      <circle cy={-592} r={8} fill="#33404E" />
    </g>
  );
};
export const School: React.FC<B> = ({ c = "#C8654A", sign = "SCHOOL", lit, ...p }) => (
  <g transform={at(p)}>
    <Sh w={350} />
    <Box w={620} h={230} c={c} />
    <rect x={-324} y={-248} width={648} height={22} fill="#F4F0E6" />
    <Box w={180} h={300} c={shade(c, 1.1)} />
    <path d="M -108 -300 L 0 -376 L 108 -300 Z" fill="#7A3A2E" />
    <path d="M 0 -376 V -450" stroke="#8792A0" strokeWidth={6} />
    <path d="M 3 -448 H 66 L 52 -430 L 66 -410 H 3 Z" fill="#2F6FB0" />
    {[-276, -206, 146, 216].map((x) => (
      <g key={x}>
        <Win x={x} y={-206} w={52} h={62} lit={lit} />
        <Win x={x} y={-104} w={52} h={62} lit={lit} />
      </g>
    ))}
    <circle cy={-256} r={26} fill="#fff" stroke="#4A3428" strokeWidth={6} />
    <path d="M 0 -256 V -272 M 0 -256 H 12" stroke="#4A3428" strokeWidth={5} strokeLinecap="round" />
    <Sign y={-214} w={160} t={sign} c="#24406E" size={32} />
    <Door x={0} w={92} h={128} c="#3A5A7A" double />
  </g>
);
export const Hospital: React.FC<B> = ({ c = "#EAF0F4", sign = "HOSPITAL", lit, seed = "ho", ...p }) => (
  <g transform={at(p)}>
    <Sh w={310} />
    <Box w={560} h={260} c={shade(c, 0.92)} />
    <Box w={240} h={420} c={c} />
    <Grid x={-262} y={-230} w={34} h={40} cols={3} rows={3} gapX={48} gapY={68} lit={lit} seed={seed} />
    <Grid x={134} y={-230} w={34} h={40} cols={3} rows={3} gapX={48} gapY={68} lit={lit} seed={`${seed}b`} />
    <Grid x={-96} y={-280} w={40} h={40} cols={4} rows={2} gapX={51} gapY={60} lit={lit} seed={`${seed}c`} />
    <rect x={-40} y={-406} width={80} height={80} rx={10} fill="#D8322E" />
    <path d="M -11 -394 H 11 V -377 H 28 V -355 H 11 V -338 H -11 V -355 H -28 V -377 H -11 Z" fill="#fff" />
    <Sign y={-156} w={226} t={sign} c="#2F7AA8" size={36} />
    <rect x={-70} y={-100} width={140} height={100} fill="#BFE0EE" />
    <path d="M 0 -100 V 0 M -70 -100 H 70" stroke="#8792A0" strokeWidth={6} />
  </g>
);
const Columns: React.FC<{ n: number; w: number; y: number; h: number; c?: string }> = ({ n, w, y, h, c = "#F4EEDF" }) => (
  <g>
    {range(n).map((i) => {
      const x = -w / 2 + (i * w) / (n - 1);
      return (
        <g key={i}>
          <rect x={x - 15} y={y - h} width={30} height={h} fill={c} />
          <rect x={x + 4} y={y - h} width={11} height={h} fill="#000" opacity={0.12} />
          <rect x={x - 21} y={y - h} width={42} height={13} fill={shade(c, 0.9)} />
          <rect x={x - 21} y={y - 13} width={42} height={13} fill={shade(c, 0.9)} />
        </g>
      );
    })}
  </g>
);
export const Courthouse: React.FC<B> = ({ c = "#E4DCC8", sign = "COURT HOUSE", ...p }) => (
  <g transform={at(p)}>
    <Sh w={330} />
    <Box w={560} h={230} c={shade(c, 0.86)} y={-46} />
    <rect x={-40} y={-206} width={80} height={160} fill="#5A3A28" />
    <Win x={-196} y={-190} w={50} h={90} />
    <Win x={146} y={-190} w={50} h={90} />
    <Columns n={6} w={500} y={-46} h={210} c={c} />
    <rect x={-292} y={-304} width={584} height={48} fill={c} />
    <text y={-268} textAnchor="middle" fontFamily={FONTS.serif} fontWeight={900} fontSize={34} letterSpacing={6} fill="#5A4A38">
      {sign}
    </text>
    <path d="M -308 -304 L 0 -420 L 308 -304 Z" fill={shade(c, 0.94)} />
    <path d="M -220 -314 L 0 -396 L 220 -314 Z" fill={shade(c, 0.8)} />
    <g transform="translate(0 -346)" stroke="#8A6A3A" strokeWidth={6} fill="none">
      <path d="M 0 -26 V 24 M -34 -18 H 34 M -34 -18 L -48 8 H -20 Z M 34 -18 L 20 8 H 48 Z M -16 24 H 16" />
    </g>
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-300 - i * 16} y={-46 + i * 16} width={600 + i * 32} height={16} fill={shade(c, 0.98 - i * 0.07)} />
    ))}
  </g>
);
export const Bank: React.FC<B> = ({ c = "#D9DEE4", sign = "BANK", ...p }) => (
  <g transform={at(p)}>
    <Sh w={230} />
    <Box w={400} h={260} c={shade(c, 0.86)} y={-30} />
    <Columns n={4} w={320} y={-30} h={190} c={c} />
    <rect x={-210} y={-282} width={420} height={62} fill={c} />
    <text y={-236} textAnchor="middle" fontFamily={FONTS.display} fontSize={48} letterSpacing={12} fill="#2F5A4A">
      {sign}
    </text>
    <rect x={-222} y={-300} width={444} height={20} fill={shade(c, 0.8)} />
    <rect x={-48} y={-180} width={96} height={150} fill="#2F5A4A" />
    <circle cx={0} cy={-108} r={27} fill="#F4C64E" />
    <text y={-94} textAnchor="middle" fontFamily={FONTS.display} fontSize={38} fill="#2F5A4A">
      $
    </text>
    <rect x={-226} y={-30} width={452} height={15} fill={shade(c, 0.95)} />
    <rect x={-240} y={-15} width={480} height={15} fill={shade(c, 0.88)} />
  </g>
);
export const PoliceStation: React.FC<B> = ({ c = "#8FA0B4", sign = "POLICE", lit, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <Sh w={250} />
      <Box w={440} h={270} c={c} />
      <rect x={-230} y={-288} width={460} height={22} fill="#33476A" />
      <Sign y={-250} w={260} h={58} t={sign} c="#24406E" size={44} />
      {[-196, -126, 76, 146].map((x) => (
        <Win key={x} x={x} y={-164} w={50} h={64} lit={lit} />
      ))}
      <Door x={0} w={88} h={134} c="#33476A" double />
      {[-70, 70].map((x, i) => (
        <g key={x}>
          <rect x={x - 5} y={-150} width={10} height={26} fill="#33404E" />
          <circle cx={x} cy={-160} r={16} fill={Math.floor(f / 18) % 2 === i ? "#7FC0FF" : "#2F5AA8"} />
        </g>
      ))}
    </g>
  );
};
export const FireStation: React.FC<B> = ({ c = "#C8503E", sign = "FIRE STATION", ...p }) => (
  <g transform={at(p)}>
    <Sh w={260} />
    <Box w={460} h={250} c={c} />
    <rect x={-240} y={-268} width={480} height={22} fill="#F4F0E6" />
    <Box w={90} h={360} c={shade(c, 0.9)} x={196} />
    <path d="M 142 -360 L 196 -410 L 250 -360 Z" fill="#5A2A24" />
    <Sign x={-46} y={-236} w={300} t={sign} c="#F4F0E6" ink="#A8281E" size={36} />
    {[-208, -56].map((x) => (
      <g key={x}>
        <rect x={x} y={-164} width={132} height={164} fill="#F4F0E6" />
        {range(4).map((i) => (
          <rect key={i} x={x + 8} y={-156 + i * 39} width={116} height={33} fill={i === 1 ? "#8FC0DA" : "#D9D3C6"} />
        ))}
      </g>
    ))}
    <Win x={172} y={-300} w={48} h={56} />
  </g>
);
export const Shop: React.FC<B & { awning?: string }> = ({ c = "#E8C88A", sign = "SHOP", awning = "#D8443A", lit = true, ...p }) => (
  <g transform={at(p)}>
    <Sh w={180} />
    <Box w={320} h={300} c={c} />
    <rect x={-170} y={-318} width={340} height={22} fill={shade(c, 0.7)} />
    <Sign y={-280} w={260} h={60} t={sign} c="#33404E" size={42} />
    <rect x={-142} y={-160} width={170} height={118} fill={lit ? "#FFE9B0" : "#8FB8D0"} stroke="#F4F0E6" strokeWidth={8} />
    {[
      [-112, "#E8553E"],
      [-72, "#4FA86A"],
      [-32, "#4A8AD8"],
      [4, "#F4C64E"],
    ].map(([x, k]) => (
      <rect key={`${x}`} x={x as number} y={-92} width={26} height={46} rx={5} fill={k as string} />
    ))}
    <Door x={92} w={66} h={140} c="#4A7A8A" />
    {range(8).map((i) => (
      <path key={i} d={`M ${-168 + i * 42} -206 h 42 v 30 a 21 18 0 0 1 -42 0 Z`} fill={i % 2 ? "#F6F2EA" : awning} />
    ))}
  </g>
);
export const Cafe: React.FC<B> = (p) => (
  <g transform={at(p)}>
    <Shop {...p} x={0} y={0} s={1} c={p.c ?? "#8FC0B0"} sign={p.sign ?? "CAFE"} awning="#4A3428" />
    {[-250, 240].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path d="M 0 0 V -66 M -26 0 H 26" stroke="#4A4A56" strokeWidth={8} />
        <ellipse cy={-68} rx={46} ry={8} fill="#F4F0E6" />
        <path d="M 0 -68 V -200" stroke="#8A5A34" strokeWidth={6} />
        <path d="M -90 -160 Q 0 -240 90 -160 Z" fill="#E8553E" />
        <path d="M -30 -196 Q 0 -216 30 -196 L 34 -160 H -34 Z" fill="#F6F2EA" />
      </g>
    ))}
  </g>
);
export const Factory: React.FC<XY & { smoke?: boolean; c?: string }> = ({ smoke = true, c = "#9A6A58", ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <Sh w={310} />
      {[-200, -120].map((x, k) => (
        <g key={x}>
          {smoke
            ? range(4).map((i) => {
                const t = ((f + i * 30 + k * 14) % 120) / 120;
                return <circle key={i} cx={x + t * 70} cy={-440 - t * 170} r={18 + t * 44} fill="#6A6470" opacity={0.65 * (1 - t)} />;
              })
            : null}
          <path d={`M ${x - 24} 0 L ${x - 17} -430 H ${x + 17} L ${x + 24} 0 Z`} fill="#B07A64" />
          <rect x={x - 21} y={-440} width={42} height={16} fill="#6E4438" />
          <path d={`M ${x - 19} -370 H ${x + 19} V -340 H ${x - 20} Z`} fill="#F4F0E6" />
        </g>
      ))}
      <path d="M -280 0 V -190 H -80 V -270 L 20 -190 V -270 L 120 -190 V -270 L 220 -190 H 280 V 0 Z" fill={c} />
      <path d="M 180 -222 L 220 -190 H 280 V 0 H 180 Z" fill="#000" opacity={0.13} />
      {range(6).map((i) => (
        <rect key={i} x={-240 + i * 84} y={-140} width={52} height={46} fill="#F4C878" stroke="#5A3A30" strokeWidth={5} />
      ))}
      <rect x={-50} y={-74} width={100} height={74} fill="#4A3A38" />
    </g>
  );
};
export const PowerPlant: React.FC<XY> = (p) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <Sh w={300} />
      {[-140, 110].map((x, k) => (
        <g key={x}>
          {range(5).map((i) => {
            const t = ((f * 0.7 + i * 26 + k * 11) % 130) / 130;
            return (
              <circle key={i} cx={x + Math.sin(i) * 26 + t * 40} cy={-330 - t * 170} r={34 + t * 56} fill="#fff" opacity={0.6 * (1 - t)} />
            );
          })}
          <path d={`M ${x - 120} 0 Q ${x - 50} -180 ${x - 74} -330 H ${x + 74} Q ${x + 50} -180 ${x + 120} 0 Z`} fill="#D9DEE4" />
          <path
            d={`M ${x + 24} -330 H ${x + 74} Q ${x + 50} -180 ${x + 120} 0 H ${x + 50} Q ${x + 10} -180 ${x + 24} -330 Z`}
            fill="#AEB8C4"
          />
          <path d={`M ${x - 71} -300 H ${x + 71}`} stroke="#D8443A" strokeWidth={14} />
        </g>
      ))}
    </g>
  );
};
export const WindTurbine: React.FC<XY & { speed?: number }> = ({ speed = 2, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <path d="M -13 0 L -6 -420 H 6 L 13 0 Z" fill="#EEF2F6" />
      <path d="M 1 -420 H 6 L 13 0 H 4 Z" fill="#C3CBD4" />
      <g transform={`translate(0 -424) rotate(${f * speed})`}>
        {[0, 120, 240].map((a) => (
          <path
            key={a}
            d="M -8 0 Q -18 -70 0 -210 Q 14 -90 8 0 Z"
            fill="#fff"
            stroke="#C3CBD4"
            strokeWidth={2}
            transform={`rotate(${a})`}
          />
        ))}
        <circle r={14} fill="#AEB8C4" />
      </g>
    </g>
  );
};
export const Stadium: React.FC<XY & { c?: string }> = ({ c = "#4A8AC8", ...p }) => (
  <g transform={at(p)}>
    <Sh w={400} />
    <path d="M -380 0 Q -400 -190 -330 -230 H 330 Q 400 -190 380 0 Z" fill="#E4E8EE" />
    <path d="M 160 -230 H 330 Q 400 -190 380 0 H 200 Z" fill="#000" opacity={0.1} />
    <ellipse cy={-230} rx={336} ry={52} fill={c} />
    <ellipse cy={-224} rx={270} ry={36} fill="#4FA05A" />
    <path d="M -330 -230 A 336 52 0 0 1 330 -230 L 350 -290 Q 0 -370 -350 -290 Z" fill={shade(c, 0.8)} />
    {range(9).map((i) => (
      <path key={i} d={`M ${-340 + i * 85} -10 L ${-320 + i * 80} -210`} stroke="#AEB8C4" strokeWidth={12} />
    ))}
    {[-300, 300].map((x) => (
      <g key={x}>
        <path d={`M ${x} -270 V -430`} stroke="#5E6874" strokeWidth={10} />
        <rect x={x - 46} y={-470} width={92} height={46} rx={5} fill="#33404E" />
        {range(6).map((i) => (
          <circle key={i} cx={x - 30 + (i % 3) * 30} cy={-458 + Math.floor(i / 3) * 22} r={8} fill="#FFF6D0" />
        ))}
      </g>
    ))}
  </g>
);
export const Observatory: React.FC<XY & { stars?: boolean }> = (p) => (
  <g transform={at(p)}>
    <Sh w={190} />
    <Box w={300} h={150} c="#D9DEE4" />
    <rect x={-164} y={-166} width={328} height={20} fill="#8792A0" />
    <path d="M -140 -166 Q -136 -310 0 -314 Q 136 -310 140 -166 Z" fill="#F4F6F8" />
    <path d="M 50 -304 Q 136 -280 140 -166 H 80 Q 90 -250 50 -304 Z" fill="#000" opacity={0.1} />
    <path d="M -30 -166 L -10 -314 L 50 -304 L 44 -166 Z" fill="#24344A" />
    <g transform="translate(16 -230) rotate(34)">
      <rect x={-20} y={-150} width={40} height={150} rx={5} fill="#5E6874" />
      <rect x={-26} y={-166} width={52} height={22} rx={5} fill="#C8922A" />
    </g>
    <Door x={0} w={64} h={100} c="#33404E" />
  </g>
);
export const Pagoda: React.FC<XY & { tiers?: number }> = ({ tiers = 4, ...p }) => (
  <g transform={at(p)}>
    <Sh w={190} />
    {range(tiers).map((i) => {
      const y = -i * 116;
      const w = 250 - i * 42;
      return (
        <g key={i}>
          <rect x={-w / 2} y={y - 86} width={w} height={86} fill="#F0E0C0" />
          <rect x={w * 0.2} y={y - 86} width={w * 0.3} height={86} fill="#000" opacity={0.1} />
          {range(4).map((k) => (
            <rect key={k} x={-w / 2 + (k * (w - 14)) / 3} y={y - 86} width={14} height={86} fill="#B8322E" />
          ))}
          <path
            d={`M ${-w / 2 - 64} ${y - 84} Q ${-w / 2 - 20} ${y - 96} ${-w / 2 + 14} ${y - 130} H ${w / 2 - 14} Q ${w / 2 + 20} ${y - 96} ${w / 2 + 64} ${y - 84} Q ${w / 2 + 50} ${y - 70} ${w / 2} ${y - 76} H ${-w / 2} Q ${-w / 2 - 50} ${y - 70} ${-w / 2 - 64} ${y - 84} Z`}
            fill="#33504E"
          />
        </g>
      );
    })}
    <path d={`M 0 ${-tiers * 116 - 10} V ${-tiers * 116 - 90}`} stroke="#C8922A" strokeWidth={11} />
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cy={-tiers * 116 - 30 - i * 20} rx={18 - i * 4} ry={6} fill="#F4C64E" />
    ))}
    <rect x={-26} y={-70} width={52} height={70} fill="#6E2420" />
  </g>
);
export const ShrineGate: React.FC<XY> = (p) => (
  <g transform={at(p)}>
    <path d="M -130 0 L -110 -300 H -80 L -96 0 Z M 130 0 L 110 -300 H 80 L 96 0 Z" fill="#D8442E" />
    <rect x={-150} y={-240} width={300} height={26} fill="#C23A26" />
    <path d="M -190 -322 Q 0 -282 190 -322 L 180 -284 Q 0 -256 -180 -284 Z" fill="#D8442E" />
    <path d="M -200 -340 Q 0 -300 200 -340 L 190 -320 Q 0 -282 -190 -320 Z" fill="#33292A" />
    <rect x={-17} y={-284} width={34} height={46} fill="#F4C64E" />
  </g>
);
export const OnionDomes: React.FC<XY> = (p) => (
  <g transform={at(p)}>
    <Sh w={250} />
    <Box w={420} h={190} c="#B8503E" />
    {(
      [
        [-150, 110, "#3FA06A"],
        [150, 110, "#E8A23C"],
        [0, 190, "#3A7AC0"],
      ] as const
    ).map(([x, h, c]) => (
      <g key={x} transform={`translate(${x} -190)`}>
        <rect x={-44} y={-h} width={88} height={h} fill="#C8604C" />
        <rect x={14} y={-h} width={30} height={h} fill="#000" opacity={0.13} />
        <Win x={-15} y={-h + 26} w={30} h={54} cross={false} />
        <rect x={-52} y={-h - 12} width={104} height={16} fill="#F4F0E6" />
        <path
          d={`M -42 ${-h - 12} Q -92 ${-h - 80} -20 ${-h - 126} Q -4 ${-h - 140} 0 ${-h - 166} Q 4 ${-h - 140} 20 ${-h - 126} Q 92 ${-h - 80} 42 ${-h - 12} Z`}
          fill={c}
        />
        <path
          d={`M -28 ${-h - 12} Q -48 ${-h - 80} 0 ${-h - 140} M 28 ${-h - 12} Q 48 ${-h - 80} 0 ${-h - 140}`}
          stroke="#fff"
          strokeOpacity={0.6}
          strokeWidth={8}
          fill="none"
        />
        <path d={`M 0 ${-h - 160} V ${-h - 200} M -12 ${-h - 186} H 12`} stroke="#F4C64E" strokeWidth={7} />
      </g>
    ))}
    {[-160, -80, 80, 160].map((x) => (
      <path key={x} d={`M ${x - 24} 0 V -80 Q ${x} -126 ${x + 24} -80 V 0 Z`} fill="#F4F0E6" />
    ))}
    <path d="M -38 0 V -96 Q 0 -150 38 -96 V 0 Z" fill="#5A2A24" />
  </g>
);
export const Igloo: React.FC<XY> = (p) => (
  <g transform={at(p)}>
    <ellipse cy={4} rx={230} ry={20} fill="#A8C8DC" opacity={0.6} />
    <path d="M -180 0 Q -176 -190 0 -196 Q 176 -190 180 0 Z" fill="#EEF6FC" />
    <path d="M 60 -186 Q 176 -150 180 0 H 110 Q 120 -120 60 -186 Z" fill="#C4DCEC" />
    <path
      d="M -172 -56 H 172 M -146 -110 H 146 M -96 -156 H 96 M -110 -56 V 0 M -30 -56 V 0 M 120 -56 V 0 M -70 -110 V -56 M 80 -110 V -56 M -40 -156 V -110 M 40 -156 V -110"
      stroke="#A8C4D8"
      strokeWidth={5}
      fill="none"
    />
    <path d="M -96 0 V -50 Q -40 -120 16 -50 V 0 Z" fill="#DCECF6" />
    <path d="M -72 0 V -42 Q -40 -88 -8 -42 V 0 Z" fill="#24405A" />
  </g>
);
export const Tent: React.FC<XY & { c?: string; lit?: boolean }> = ({ c = "#E8842E", lit, ...p }) => (
  <g transform={at(p)}>
    <Sh w={170} />
    <path d="M -160 0 L 0 -200 L 160 0 Z" fill={c} />
    <path d="M 0 -200 L 160 0 H 60 Z" fill={shade(c, 0.76)} />
    <path d="M -60 0 L 0 -180 L 48 0 Z" fill={lit ? "#FFE9A0" : "#5A3420"} />
    <path d="M 0 -180 L -60 0 L -86 0 Z" fill="#F4F0E6" />
    <path d="M 0 -200 V -216 M -160 0 L -190 6 M 160 0 L 190 6" stroke="#5A4030" strokeWidth={6} />
  </g>
);
export const CircusTent: React.FC<XY> = (p) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <Sh w={310} />
      {range(8).map((i) => (
        <path key={i} d={`M ${-280 + i * 70} 0 V -180 H ${-210 + i * 70} V 0 Z`} fill={i % 2 ? "#F6F0E0" : "#D2322E"} />
      ))}
      {range(8).map((i) => (
        <path key={i} d={`M ${-310 + i * 77.5} -180 L 0 -430 L ${-232.5 + i * 77.5} -180 Z`} fill={i % 2 ? "#F6F0E0" : "#D2322E"} />
      ))}
      {range(8).map((i) => (
        <path key={i} d={`M ${-310 + i * 77.5} -182 h 77.5 v 20 a 38 22 0 0 1 -77.5 0 Z`} fill={i % 2 ? "#D2322E" : "#F4C64E"} />
      ))}
      <path d="M -56 0 Q -50 -120 0 -150 Q 50 -120 56 0 Z" fill="#33201C" />
      <path d="M 0 -430 V -500" stroke="#8A5A34" strokeWidth={8} />
      <path d={`M 3 -498 Q 34 ${-506 + Math.sin(f * 0.2) * 6} 72 -484 L 3 -462 Z`} fill="#2F8FB0" />
    </g>
  );
};
export const FerrisWheel: React.FC<XY & { speed?: number }> = ({ speed = 0.4, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <Sh w={170} />
      <path d="M -130 0 L 0 -300 L 130 0" stroke="#5E6874" strokeWidth={18} fill="none" />
      <g transform="translate(0 -300)">
        <g transform={`rotate(${f * speed})`}>
          <circle r={220} fill="none" stroke="#E8553E" strokeWidth={14} />
          <circle r={170} fill="none" stroke="#F4C64E" strokeWidth={7} />
          {range(8).map((i) => (
            <path key={i} d="M 0 0 V -220" stroke="#C3CBD4" strokeWidth={7} transform={`rotate(${i * 45})`} />
          ))}
        </g>
        {range(8).map((i) => {
          const a = ((i * 45 + f * speed) * Math.PI) / 180;
          return (
            <g key={i} transform={`translate(${Math.sin(a) * 220} ${-Math.cos(a) * 220})`}>
              <path d="M -30 10 H 30 L 24 50 H -24 Z" fill={["#4FB0D6", "#F28AA0", "#8AC85A", "#B890E0"][i % 4]} />
              <path d="M -34 10 Q 0 -26 34 10 Z" fill="#F6F0E0" />
            </g>
          );
        })}
        <circle r={24} fill="#33404E" />
      </g>
    </g>
  );
};
export const StoneBridge: React.FC<XY & { arches?: number; c?: string }> = ({ arches = 3, c = "#A8A294", ...p }) => {
  const w = arches * 200;
  return (
    <g transform={at(p)}>
      <path
        fillRule="evenodd"
        d={`M ${-w / 2 - 60} 0 V -170 Q 0 -230 ${w / 2 + 60} -170 V 0 Z ${range(arches)
          .map((i) => {
            const x = -w / 2 + 100 + i * 200;
            return `M ${x - 76} 0 V -50 A 76 76 0 0 1 ${x + 76} -50 V 0 Z`;
          })
          .join(" ")}`}
        fill={c}
      />
      <path d={`M ${-w / 2 - 70} -160 Q 0 -222 ${w / 2 + 70} -160 V -190 Q 0 -254 ${w / 2 + 70 - w - 140} -190 Z`} fill={shade(c, 0.82)} />
      {range(arches * 4).map((i) => (
        <rect key={i} x={-w / 2 + i * 50} y={-146 + (i % 3) * 16} width={34} height={13} rx={4} fill={shade(c, 0.88)} />
      ))}
    </g>
  );
};
export const SuspensionBridge: React.FC<XY & { c?: string }> = ({ c = "#D2442E", ...p }) => (
  <g transform={at(p)}>
    {[-240, 240].map((x) => (
      <g key={x}>
        <path
          d={`M ${x - 26} 60 V -330 H ${x - 10} V 60 Z M ${x + 10} 60 V -330 H ${x + 26} V 60 Z M ${x - 26} -320 H ${x + 26} V -296 H ${x - 26} Z M ${x - 26} -200 H ${x + 26} V -180 H ${x - 26} Z`}
          fill={c}
        />
      </g>
    ))}
    <path d="M -540 -30 Q -400 -120 -240 -324 Q 0 100 240 -324 Q 400 -120 540 -30" stroke={shade(c, 0.8)} strokeWidth={9} fill="none" />
    {range(13).map((i) => {
      const x = -210 + i * 35;
      const y = -324 + (1 - (x / 240) ** 2) * 212;
      return <path key={i} d={`M ${x} ${y} V -40`} stroke={shade(c, 0.8)} strokeWidth={4} />;
    })}
    <rect x={-560} y={-44} width={1120} height={26} fill={shade(c, 0.9)} />
    <path d="M -560 -34 H 560" stroke="#F4F0E6" strokeWidth={4} strokeDasharray="26 18" />
  </g>
);
export const Saloon: React.FC<B> = ({ sign = "SALOON", ...p }) => (
  <g transform={at(p)}>
    <Sh w={230} />
    <Box w={380} h={250} c="#B07A4A" />
    {range(8).map((i) => (
      <path key={i} d={`M -190 ${-30 - i * 30} H 190`} stroke="#8A5A32" strokeWidth={3} />
    ))}
    <path d="M -200 -250 V -370 H -120 V -410 H 120 V -370 H 200 V -250 Z" fill="#C89058" />
    <Sign y={-356} w={260} h={70} t={sign} c="#6E2420" ink="#F4D88A" size={50} />
    <rect x={-226} y={-166} width={452} height={20} fill="#7A4A2A" />
    {[-210, -80, 80, 210].map((x) => (
      <rect key={x} x={x - 7} y={-150} width={14} height={150} fill="#7A4A2A" />
    ))}
    <Win x={-174} y={-120} w={64} h={62} lit />
    <Win x={110} y={-120} w={64} h={62} lit />
    <rect x={-46} y={-130} width={92} height={130} fill="#33201C" />
    <path d="M -46 -110 H -3 V -36 H -46 Z M 46 -110 H 3 V -36 H 46 Z" fill="#8A5230" />
    <path
      d="M -38 -98 H -10 M -38 -82 H -10 M -38 -66 H -10 M -38 -50 H -10 M 10 -98 H 38 M 10 -82 H 38 M 10 -66 H 38 M 10 -50 H 38"
      stroke="#6A3C20"
      strokeWidth={5}
    />
  </g>
);
export const WaterTower: React.FC<XY & { sign?: string }> = ({ sign = "", ...p }) => (
  <g transform={at(p)}>
    <Sh w={110} />
    <path d="M -84 0 L -60 -220 M 84 0 L 60 -220 M -76 -70 L 68 -150 M 76 -70 L -68 -150" stroke="#6E4A30" strokeWidth={11} />
    <rect x={-90} y={-370} width={180} height={150} rx={8} fill="#B07A4A" />
    <rect x={26} y={-370} width={64} height={150} fill="#000" opacity={0.13} />
    <path d="M -90 -334 H 90 M -90 -258 H 90" stroke="#5E6874" strokeWidth={8} />
    <path d="M -104 -368 L 0 -440 L 104 -368 Z" fill="#6E3A2A" />
    <text y={-282} textAnchor="middle" fontFamily={FONTS.display} fontSize={36} fill="#F4E8D0">
      {sign}
    </text>
  </g>
);
export const HauntedHouse: React.FC<XY> = (p) => {
  const f = useCurrentFrame();
  const fl = f % 90 > 82 ? "#5A4A2A" : "#FFC84A";
  return (
    <g transform={at(p)}>
      <Sh w={210} />
      <path d="M -170 0 L -160 -220 H 160 L 172 0 Z" fill="#4A4260" />
      <path d="M -190 -212 L -90 -330 H 40 L 60 -214 Z" fill="#2E2842" />
      <path d="M 40 0 L 46 -360 H 160 L 172 0 Z" fill="#554C70" />
      <path d="M 24 -350 L 100 -500 L 184 -350 Z" fill="#2E2842" />
      <path d="M 100 -500 V -540 M 88 -526 H 112" stroke="#2E2842" strokeWidth={7} />
      {[
        [-120, -170],
        [-40, -170],
        [76, -310],
        [80, -180],
      ].map(([x, y]) => (
        <g key={x}>
          <path d={`M ${x} ${y + 60} V ${y + 16} Q ${x + 22} ${y - 16} ${x + 44} ${y + 16} V ${y + 60} Z`} fill={fl} />
          <path d={`M ${x + 22} ${y} V ${y + 60} M ${x} ${y + 32} H ${x + 44}`} stroke="#2E2842" strokeWidth={5} />
        </g>
      ))}
      <path d="M -76 0 V -76 Q -40 -110 -4 -76 V 0 Z" fill="#1E1A2C" />
      <path d="M -150 -70 l 60 -10 M -150 -50 l 62 8" stroke="#2E2842" strokeWidth={8} />
    </g>
  );
};
export const Tombstone: React.FC<XY & { text?: string; cross?: boolean }> = ({ text = "RIP", cross, ...p }) => (
  <g transform={at(p)}>
    <ellipse cy={2} rx={70} ry={11} fill="#3A5A3A" />
    {cross ? (
      <path d="M -15 0 V -84 H -48 V -114 H -15 V -156 H 15 V -114 H 48 V -84 H 15 V 0 Z" fill="#9AA0AC" />
    ) : (
      <>
        <path d="M -52 0 V -96 Q -50 -148 0 -150 Q 50 -148 52 -96 V 0 Z" fill="#9AA0AC" />
        <path d="M 18 -146 Q 50 -136 52 -96 V 0 H 26 V -96 Q 30 -128 18 -146 Z" fill="#767C8A" />
        <text y={-74} textAnchor="middle" fontFamily={FONTS.serif} fontWeight={900} fontSize={38} fill="#4A5060">
          {text}
        </text>
      </>
    )}
  </g>
);
export const Playground: React.FC<XY> = (p) => {
  const f = useCurrentFrame();
  const a = Math.sin(f * 0.06) * 24;
  return (
    <g transform={at(p)}>
      <Sh w={300} />
      <path
        d="M -280 0 L -220 -240 L -160 0 M 0 0 L -60 -240 L -120 0 M -230 -236 H -50"
        stroke="#4A8AD8"
        strokeWidth={13}
        fill="none"
        strokeLinecap="round"
      />
      {[-180, -100].map((x, i) => (
        <g key={x} transform={`translate(${x} -236) rotate(${i ? -a : a})`}>
          <path d="M -16 0 V 160 M 16 0 V 160" stroke="#8792A0" strokeWidth={5} />
          <rect x={-26} y={158} width={52} height={11} rx={4} fill="#E8553E" />
        </g>
      ))}
      <path
        d="M 90 0 V -180 M 140 0 V -180 M 90 -40 H 140 M 90 -80 H 140 M 90 -120 H 140"
        stroke="#F4B72E"
        strokeWidth={11}
        strokeLinecap="round"
      />
      <path d="M 136 -180 Q 190 -176 220 -90 T 320 -10 L 310 8 Q 220 0 196 -80 Q 176 -148 136 -156 Z" fill="#E8553E" />
    </g>
  );
};
export const Fountain: React.FC<XY> = (p) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <Sh w={190} />
      <path d="M -180 -50 H 180 L 160 0 H -160 Z" fill="#C3CBD4" />
      <path d="M 60 -50 H 180 L 160 0 H 60 Z" fill="#A3AEBC" />
      <ellipse cy={-50} rx={180} ry={24} fill="#D9DEE4" />
      <ellipse cy={-50} rx={160} ry={17} fill="#5EB4D8" />
      <path d="M -20 -50 L -12 -150 H 12 L 20 -50 Z" fill="#C3CBD4" />
      <ellipse cy={-150} rx={80} ry={14} fill="#D9DEE4" />
      <ellipse cy={-152} rx={66} ry={9} fill="#5EB4D8" />
      {range(18).map((i) => {
        const t = ((f + i * 5) % 45) / 45;
        const k = ((i % 9) - 4) / 4;
        return <circle key={i} cx={k * t * 130} cy={-160 - 260 * t + 360 * t * t} r={8 - t * 3} fill="#BFE8F8" opacity={0.9} />;
      })}
    </g>
  );
};
