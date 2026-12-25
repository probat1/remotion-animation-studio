import React from "react";
import { useCurrentFrame } from "remotion";
import { FONTS } from "../theme";
import { XY, atFlip, range } from "./Shapes";
import { shade } from "./Wardrobe";

/* =============================================================================
 * More vehicles: road, rail, air and water. They face right (`flip` turns them
 * around), stand on their origin, and `run` turns the wheels or blades.
 * ========================================================================== */
export type VehicleProps = XY & { flip?: boolean; c?: string; run?: number };
type V = VehicleProps;

const Wheel: React.FC<{ x: number; r?: number; run?: number; hub?: string }> = ({ x, r = 44, run = 0, hub = "#C3CBD4" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${-r}) rotate(${f * 9 * run})`}>
      <circle r={r} fill="#24262E" />
      <circle r={r * 0.6} fill={hub} />
      {range(5).map((i) => (
        <circle key={i} cx={Math.cos(i * 1.257) * r * 0.36} cy={Math.sin(i * 1.257) * r * 0.36} r={r * 0.1} fill="#5E6874" />
      ))}
      <circle r={r * 0.14} fill="#5E6874" />
    </g>
  );
};
const Shadow: React.FC<{ w: number }> = ({ w }) => <ellipse cy={3} rx={w} ry={13} fill="#000" opacity={0.2} />;
const Text: React.FC<{ x: number; y: number; t: string; size?: number; c?: string; flip?: boolean }> = ({
  x,
  y,
  t,
  size = 40,
  c = "#fff",
  flip,
}) => (
  <text
    transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}
    textAnchor="middle"
    fontFamily={FONTS.display}
    fontSize={size}
    letterSpacing={3}
    fill={c}
  >
    {t}
  </text>
);
const Smoke: React.FC<{ x: number; y: number; c?: string; n?: number; drift?: number }> = ({ x, y, c = "#fff", n = 5, drift = -120 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {range(n).map((i) => {
        const t = ((f + (i * 60) / n) % 60) / 60;
        return <circle key={i} cx={x + t * drift} cy={y - t * 130} r={14 + t * 40} fill={c} opacity={0.75 * (1 - t)} />;
      })}
    </g>
  );
};

/* -------------------------------------------------------------------- road */
export const Bus: React.FC<V & { sign?: string }> = ({ c = "#D8443E", run = 0, sign = "CITY", ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={330} />
    <path d="M -310 -36 V -270 Q -310 -296 -284 -296 H 280 Q 306 -296 310 -260 L 318 -36 Z" fill={c} />
    <rect x={-310} y={-100} width={626} height={20} fill="#fff" opacity={0.85} />
    <rect x={-316} y={-50} width={638} height={18} rx={6} fill={shade(c, 0.66)} />
    {range(5).map((i) => (
      <rect key={i} x={-286 + i * 92} y={-252} width={80} height={86} rx={7} fill="#BFE4F0" />
    ))}
    <path d="M 184 -252 H 288 Q 298 -252 300 -236 L 306 -140 H 184 Z" fill="#D9F0F8" />
    <rect x={96} y={-252} width={72} height={204} rx={5} fill="#BFE4F0" stroke={shade(c, 0.66)} strokeWidth={7} />
    <path d="M 132 -252 V -48" stroke={shade(c, 0.66)} strokeWidth={5} />
    <rect x={184} y={-290} width={104} height={30} rx={4} fill="#24262E" />
    <Text x={236} y={-265} t={sign} size={27} c="#FFC23E" flip={p.flip} />
    <circle cx={304} cy={-76} r={12} fill="#FFF0B0" />
    <Wheel x={-190} run={run} />
    <Wheel x={216} run={run} />
  </g>
);
export const SchoolBus: React.FC<V> = ({ run = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={330} />
    <path
      d="M -310 -44 V -250 Q -310 -276 -284 -276 H 170 Q 196 -276 200 -250 L 206 -170 H 290 Q 314 -168 316 -140 V -44 Z"
      fill="#F4B72E"
    />
    <path d="M -310 -126 H 200 M -310 -90 H 312" stroke="#24262E" strokeWidth={9} />
    {range(5).map((i) => (
      <rect key={i} x={-288 + i * 86} y={-250} width={70} height={64} rx={6} fill="#BFE4F0" />
    ))}
    <path d="M 146 -250 H 172 L 184 -174 H 146 Z" fill="#D9F0F8" />
    <rect x={-316} y={-58} width={640} height={20} rx={6} fill="#24262E" />
    <Text x={-60} y={-140} t="SCHOOL BUS" size={36} c="#24262E" flip={p.flip} />
    <circle cx={304} cy={-112} r={13} fill="#FFF6D0" />
    <Wheel x={-190} run={run} />
    <Wheel x={220} run={run} />
  </g>
);
export const DoubleDecker: React.FC<V> = ({ c = "#C8282E", run = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={270} />
    <path d="M -250 -36 V -400 Q -250 -430 -220 -430 H 216 Q 244 -430 246 -400 L 254 -36 Z" fill={c} />
    <rect x={-250} y={-240} width={500} height={26} fill="#F6F0E0" />
    {range(5).map((i) => (
      <rect key={i} x={-230 + i * 94} y={-402} width={82} height={86} rx={6} fill="#BFE4F0" />
    ))}
    {range(4).map((i) => (
      <rect key={i} x={-150 + i * 94} y={-196} width={82} height={82} rx={6} fill="#BFE4F0" />
    ))}
    <rect x={-236} y={-196} width={66} height={150} fill="#33292A" />
    <rect x={-256} y={-50} width={516} height={16} fill={shade(c, 0.66)} />
    <Wheel x={-130} run={run} />
    <Wheel x={160} run={run} />
  </g>
);
const Sedan: React.FC<{ c: string; run: number }> = ({ c, run }) => (
  <g>
    <Shadow w={230} />
    <path
      d="M -220 -44 V -110 Q -216 -130 -190 -134 L -140 -140 L -96 -200 Q -86 -212 -66 -212 H 56 Q 76 -212 90 -198 L 140 -140 L 200 -126 Q 222 -120 222 -96 V -44 Z"
      fill={c}
    />
    <path d="M -108 -140 L -76 -188 Q -70 -194 -60 -194 H -8 V -140 Z M 8 -194 H 52 Q 62 -194 70 -186 L 112 -140 H 8 Z" fill="#BFE4F0" />
    <path d="M 0 -196 V -50" stroke={shade(c, 0.76)} strokeWidth={5} />
    <rect x={-226} y={-58} width={452} height={18} rx={7} fill={shade(c, 0.66)} />
    <rect x={-60} y={-120} width={30} height={8} rx={4} fill={shade(c, 0.66)} />
    <rect x={24} y={-120} width={30} height={8} rx={4} fill={shade(c, 0.66)} />
    <circle cx={210} cy={-100} r={12} fill="#FFF0B0" />
    <rect x={-222} y={-112} width={13} height={26} rx={4} fill="#E2362E" />
    <Wheel x={-128} r={40} run={run} />
    <Wheel x={134} r={40} run={run} />
  </g>
);
export const Taxi: React.FC<V> = ({ run = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <rect x={-46} y={-240} width={78} height={30} rx={6} fill="#24262E" />
    <Text x={-7} y={-215} t="TAXI" size={27} c="#FFC23E" flip={p.flip} />
    <Sedan c="#F6C02E" run={run} />
    {range(16).map((i) => (
      <rect key={i} x={-160 + i * 20} y={-92 + (i % 2) * 10} width={20} height={10} fill="#24262E" />
    ))}
  </g>
);
export const FamilyCar: React.FC<V> = ({ c = "#4A8AC8", run = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <Sedan c={c} run={run} />
  </g>
);
export const Ambulance: React.FC<V & { lights?: boolean }> = ({ run = 0, lights = true, ...p }) => {
  const f = useCurrentFrame();
  const a = lights && Math.floor(f / 7) % 2;
  return (
    <g transform={atFlip(p)}>
      <Shadow w={270} />
      {lights ? <circle cx={a ? -20 : 60} cy={-296} r={60} fill={a ? "#FF4A3E" : "#4A9AFF"} opacity={0.3} /> : null}
      <rect x={-50} y={-292} width={56} height={20} rx={5} fill={a ? "#FF4A3E" : "#8E2A24"} />
      <rect x={30} y={-292} width={56} height={20} rx={5} fill={a ? "#2A4A8E" : "#4A9AFF"} />
      <path
        d="M -260 -44 V -260 Q -260 -276 -244 -276 H 110 V -220 H 156 Q 172 -220 182 -204 L 216 -140 L 250 -126 Q 264 -118 264 -100 V -44 Z"
        fill="#FBFBFD"
      />
      <path d="M -260 -118 H 264 V -92 H -260 Z" fill="#E2362E" />
      <path d="M 126 -204 H 154 Q 162 -204 168 -194 L 194 -144 H 126 Z" fill="#BFE4F0" />
      <path d="M -104 -248 H -74 V -218 H -44 V -188 H -74 V -158 H -104 V -188 H -134 V -218 H -104 Z" fill="#E2362E" />
      <path d="M 110 -276 V -44" stroke="#C3CBD4" strokeWidth={5} />
      <rect x={-266} y={-58} width={534} height={17} rx={6} fill="#5E6874" />
      <circle cx={252} cy={-84} r={11} fill="#FFF0B0" />
      <Wheel x={-156} run={run} r={42} />
      <Wheel x={170} run={run} r={42} />
    </g>
  );
};
export const FireTruck: React.FC<V & { ladder?: number }> = ({ run = 0, ladder = 0, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={atFlip(p)}>
      <Shadow w={330} />
      <g transform={`translate(-250 -236) rotate(${-ladder * 40})`}>
        <path d="M 0 -20 H 420 M 0 8 H 420" stroke="#DCE4EA" strokeWidth={10} />
        {range(11).map((i) => (
          <path key={i} d={`M ${20 + i * 38} -20 V 8`} stroke="#DCE4EA" strokeWidth={8} />
        ))}
      </g>
      <path d="M -310 -44 V -216 H 130 V -266 H 270 Q 292 -266 300 -240 L 314 -150 V -44 Z" fill="#D8322E" />
      <path d="M 190 -246 H 262 Q 276 -246 280 -230 L 292 -156 H 190 Z" fill="#BFE4F0" />
      <path d="M -310 -108 H 314 V -88 H -310 Z" fill="#fff" />
      {[-290, -200, -110, -20].map((x) => (
        <rect key={x} x={x} y={-202} width={78} height={82} rx={5} fill="#A8241E" stroke="#F4C64E" strokeWidth={4} />
      ))}
      <circle cx={100} cy={-160} r={30} fill="#33353F" />
      <circle cx={100} cy={-160} r={16} fill="#F4C64E" />
      <rect x={160} y={-288} width={60} height={22} rx={6} fill={Math.floor(f / 8) % 2 ? "#4A9AFF" : "#24406E"} />
      <rect x={-318} y={-60} width={640} height={18} rx={5} fill="#5E6874" />
      <Wheel x={-200} run={run} />
      <Wheel x={-90} run={run} />
      <Wheel x={220} run={run} />
    </g>
  );
};
export const DumpTruck: React.FC<V & { tip?: number }> = ({ c = "#F2A22E", run = 0, tip = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={280} />
    <rect x={-260} y={-86} width={510} height={32} fill="#4A5260" />
    <g transform={`translate(-230 -90) rotate(${-tip * 40})`}>
      <path d="M -40 -150 H 320 L 290 0 H 0 Z" fill={c} />
      <path d="M 20 -150 L 40 0 M 100 -150 L 110 0 M 180 -150 V 0 M 260 -150 L 246 0" stroke={shade(c, 0.76)} strokeWidth={11} />
      <path d="M -10 -150 Q 60 -210 140 -170 Q 220 -206 300 -150 Z" fill="#8A6A4A" />
    </g>
    <path d="M 120 -86 V -240 H 210 Q 230 -240 236 -220 L 262 -130 V -60 H 120 Z" fill={shade(c, 1.08)} />
    <path d="M 146 -220 H 204 Q 214 -220 218 -208 L 238 -140 H 146 Z" fill="#BFE4F0" />
    <circle cx={252} cy={-90} r={12} fill="#FFF0B0" />
    <Wheel x={-180} r={48} run={run} />
    <Wheel x={-70} r={48} run={run} />
    <Wheel x={180} r={48} run={run} />
  </g>
);
export const Excavator: React.FC<V & { dig?: number }> = ({ c = "#F4B72E", dig = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={200} />
    <rect x={-170} y={-62} width={300} height={62} rx={31} fill="#33353F" />
    {range(5).map((i) => (
      <circle key={i} cx={-138 + i * 59} cy={-31} r={20} fill="#8792A0" />
    ))}
    <rect x={-90} y={-84} width={130} height={24} fill="#4A5260" />
    <path d="M -170 -84 V -170 Q -166 -190 -140 -190 H -40 V -250 H 50 L 80 -170 V -84 Z" fill={c} />
    <path d="M -24 -234 H 40 L 62 -174 H -24 Z" fill="#BFE4F0" />
    <g transform={`translate(70 -130) rotate(${-46 + dig * 22})`}>
      <rect x={-8} y={-20} width={220} height={36} rx={14} fill={shade(c, 0.9)} />
      <g transform={`translate(204 0) rotate(${112 - dig * 30})`}>
        <rect x={-10} y={-14} width={160} height={28} rx={12} fill={c} />
        <path d="M 130 -24 L 200 -40 Q 206 30 150 44 L 120 20 Z" fill="#4A5260" />
      </g>
    </g>
  </g>
);
export const Tractor: React.FC<V> = ({ c = "#4F9A44", run = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={190} />
    <path d="M 90 -160 V -240" stroke="#33353F" strokeWidth={13} />
    {run ? <Smoke x={90} y={-250} c="#8792A0" n={4} drift={-60} /> : null}
    <path d="M -40 -70 V -164 H 140 Q 166 -160 168 -130 V -70 Z" fill={c} />
    <path d="M 60 -146 H 150 M 60 -124 H 156 M 60 -102 H 156" stroke={shade(c, 0.7)} strokeWidth={7} />
    <path d="M -140 -120 V -270 H 10 L 20 -160" stroke={shade(c, 0.76)} strokeWidth={14} fill="none" />
    <rect x={-154} y={-284} width={186} height={21} rx={7} fill={c} />
    <path d="M -124 -254 H 0 L 8 -164 H -124 Z" fill="#BFE4F0" opacity={0.7} />
    <path d="M -170 -120 Q -90 -190 -20 -110 V -80 H -170 Z" fill={c} />
    <circle cx={166} cy={-140} r={11} fill="#FFF0B0" />
    <Wheel x={-90} r={86} run={run * 0.5} hub="#F4C62E" />
    <Wheel x={128} r={44} run={run} hub="#F4C62E" />
  </g>
);
const Spoke: React.FC<{ x: number; r: number; run: number }> = ({ x, r, run }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${-r}) rotate(${f * 8 * run})`}>
      <circle r={r - 5} fill="none" stroke="#24262E" strokeWidth={10} />
      {range(6).map((i) => (
        <path key={i} d={`M 0 ${-r + 8} V ${r - 8}`} stroke="#A3AEBC" strokeWidth={3} transform={`rotate(${i * 30})`} />
      ))}
      <circle r={8} fill="#5E6874" />
    </g>
  );
};
export const Bicycle: React.FC<V> = ({ c = "#E2553E", run = 0, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={atFlip(p)}>
      <Shadow w={150} />
      <Spoke x={-98} r={62} run={run} />
      <Spoke x={98} r={62} run={run} />
      <path
        d="M -98 -62 L -48 -150 H 58 L -4 -62 Z M -48 -150 L -4 -62 M 98 -62 L 52 -178"
        stroke={c}
        strokeWidth={11}
        fill="none"
        strokeLinejoin="round"
      />
      <path d="M 52 -178 Q 56 -196 84 -192" stroke="#33353F" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M -48 -150 L -56 -172 M -80 -176 H -34" stroke="#33353F" strokeWidth={11} strokeLinecap="round" />
      <g transform={`translate(-4 -62) rotate(${f * 6 * run})`}>
        <circle r={17} fill="#8792A0" />
        <path d="M 0 0 V 34 M -10 36 H 10 M 0 0 V -34 M -10 -36 H 10" stroke="#33353F" strokeWidth={7} strokeLinecap="round" />
      </g>
    </g>
  );
};
export const Motorbike: React.FC<V> = ({ c = "#C8282E", run = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={180} />
    <Wheel x={-116} r={52} run={run} />
    <Wheel x={124} r={52} run={run} />
    <path d="M 124 -52 L 78 -184" stroke="#A3AEBC" strokeWidth={13} />
    <path d="M -116 -52 L -20 -60 L 40 -56" stroke="#5E6874" strokeWidth={13} />
    <path d="M -44 -96 H 40 L 50 -44 H -34 Z" fill="#5E6874" />
    <path d="M -20 -84 H 26 M -20 -68 H 30" stroke="#C3CBD4" strokeWidth={6} />
    <path d="M -170 -124 Q -110 -130 -80 -116 L -60 -96 H -130 Z" fill={c} />
    <path d="M -90 -126 Q -60 -146 -20 -128 V -110 H -80 Z" fill="#24262E" />
    <path d="M -24 -128 Q 10 -172 70 -156 L 86 -128 Q 40 -96 -14 -104 Z" fill={c} />
    <path d="M 76 -184 Q 60 -204 34 -198" stroke="#33353F" strokeWidth={11} fill="none" strokeLinecap="round" />
    <circle cx={98} cy={-168} r={17} fill="#FFF0B0" stroke="#5E6874" strokeWidth={6} />
    <path d="M -30 -40 H -150" stroke="#C3CBD4" strokeWidth={14} strokeLinecap="round" />
  </g>
);
export const Scooter: React.FC<V> = ({ c = "#6EC0B4", run = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={130} />
    <Wheel x={-86} r={32} run={run} />
    <Wheel x={96} r={32} run={run} />
    <path d="M 96 -36 L 70 -196" stroke="#A3AEBC" strokeWidth={11} />
    <path d="M 50 -180 L 86 -186 L 108 -60 L 80 -40 H 0 Q -10 -40 -10 -52 H 60 Z" fill={c} />
    <path d="M -136 -60 Q -130 -128 -60 -130 H -20 Q -4 -90 -10 -44 H -40 Q -56 -76 -86 -76 Q -116 -74 -120 -50 Z" fill={c} />
    <rect x={-104} y={-148} width={92} height={21} rx={10} fill="#7A4426" />
    <path d="M 72 -196 Q 56 -210 34 -200" stroke="#33353F" strokeWidth={9} fill="none" strokeLinecap="round" />
    <circle cx={92} cy={-180} r={14} fill="#FFF0B0" />
  </g>
);
export const Skateboard: React.FC<V> = ({ c = "#E2553E", run = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <path d="M -110 -44 Q -90 -30 -70 -30 H 70 Q 90 -30 110 -44" stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" />
    <Wheel x={-62} r={13} run={run * 2} />
    <Wheel x={62} r={13} run={run * 2} />
  </g>
);
export const VintageCar: React.FC<V> = ({ c = "#3A6A5A", run = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={210} />
    <path d="M -170 -70 V -210 H 40 L 60 -130 H 160 V -70 Z" fill={c} />
    <rect x={-186} y={-228} width={240} height={22} rx={7} fill="#24262E" />
    <rect x={-150} y={-194} width={74} height={62} fill="#BFE4F0" />
    <path d="M -62 -194 H 24 L 38 -132 H -62 Z" fill="#BFE4F0" />
    <path d="M -69 -206 V -70" stroke={shade(c, 0.7)} strokeWidth={5} />
    <rect x={150} y={-136} width={20} height={70} rx={4} fill="#D9A83A" />
    <circle cx={164} cy={-150} r={15} fill="#FFF0B0" stroke="#D9A83A" strokeWidth={5} />
    <path
      d="M -200 -70 Q -190 -124 -120 -122 Q -60 -118 -56 -56 H 50 Q 60 -118 116 -120 Q 170 -116 190 -66"
      stroke="#24262E"
      strokeWidth={15}
      fill="none"
    />
    <Spoke x={-122} r={50} run={run} />
    <Spoke x={118} r={50} run={run} />
  </g>
);
export const RaceCar: React.FC<V & { n?: string }> = ({ c = "#D8322E", run = 0, n = "7", ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={250} />
    <path d="M -240 -130 H -180 V -112 H -240 Z M -222 -112 L -200 -60" fill="#24262E" stroke="#24262E" strokeWidth={9} />
    <path d="M -230 -50 L -180 -92 L -60 -100 Q -40 -136 10 -132 L 40 -96 L 250 -56 L 256 -34 H -230 Z" fill={c} />
    <path d="M -40 -100 Q -30 -122 6 -120 L 24 -98 Z" fill="#24262E" />
    <circle cx={-10} cy={-122} r={22} fill="#F4F6F9" />
    <path d="M -6 -132 H 12 V -114 H -4 Z" fill="#33476A" />
    <path d="M -170 -60 H 246" stroke="#fff" strokeWidth={8} />
    <circle cx={96} cy={-66} r={22} fill="#fff" />
    <Text x={96} y={-54} t={n} size={34} c="#24262E" flip={p.flip} />
    <rect x={196} y={-36} width={90} height={13} rx={4} fill="#24262E" />
    <Wheel x={-146} r={48} run={run} />
    <Wheel x={170} r={42} run={run} />
  </g>
);
export const Tank: React.FC<V> = ({ c = "#6E7A4A", run = 0, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={atFlip(p)}>
      <Shadow w={250} />
      <rect x={70} y={-196} width={240} height={21} rx={6} fill={shade(c, 0.8)} />
      <rect x={296} y={-202} width={28} height={33} rx={5} fill={shade(c, 0.66)} />
      <path d="M -110 -150 L -84 -224 H 70 L 104 -150 Z" fill={c} />
      <rect x={-50} y={-242} width={70} height={20} rx={6} fill={shade(c, 0.8)} />
      <path d="M -230 -90 L -190 -152 H 190 L 236 -90 Z" fill={shade(c, 1.1)} />
      <rect x={-240} y={-96} width={486} height={96} rx={48} fill="#33353F" />
      {range(6).map((i) => (
        <g key={i} transform={`translate(${-184 + i * 75} -48) rotate(${f * 6 * run})`}>
          <circle r={31} fill={shade(c, 0.8)} />
          <path d="M -20 0 H 20 M 0 -20 V 20" stroke="#33353F" strokeWidth={6} />
        </g>
      ))}
      <path d="M -10 -196 l 7 16 l 17 1 l -13 11 l 4 17 l -15 -9 l -15 9 l 4 -17 l -13 -11 l 17 -1 Z" fill="#F4F0E0" />
    </g>
  );
};
export const Forklift: React.FC<V & { lift?: number; children?: React.ReactNode }> = ({
  c = "#F4B72E",
  run = 0,
  lift = 0.2,
  children,
  ...p
}) => (
  <g transform={atFlip(p)}>
    <Shadow w={150} />
    <path d="M 76 -10 V -300 M 98 -10 V -300" stroke="#4A5260" strokeWidth={10} />
    <g transform={`translate(0 ${-lift * 230})`}>
      <path d="M 98 -60 V -10 H 210" stroke="#33353F" strokeWidth={13} fill="none" />
      <g transform="translate(156 -16)">{children}</g>
    </g>
    <path d="M -130 -40 V -130 H -20 V -96 H 66 V -40 Z" fill={c} />
    <path d="M -110 -130 L -84 -260 H 40 L 60 -96" stroke="#33353F" strokeWidth={11} fill="none" />
    <rect x={-64} y={-150} width={70} height={18} rx={6} fill="#33353F" />
    <Wheel x={-90} r={34} run={run} />
    <Wheel x={44} r={36} run={run} />
  </g>
);

/* -------------------------------------------------------------------- rail */
export const SteamTrain: React.FC<V> = ({ c = "#2F6A4A", run = 1, ...p }) => {
  const f = useCurrentFrame();
  const a = f * 0.16 * run;
  return (
    <g transform={atFlip(p)}>
      <Shadow w={320} />
      <Smoke x={196} y={-330} n={6} drift={-220} />
      <path d="M -300 -60 V -290 H -130 V -60 Z" fill={c} />
      <rect x={-324} y={-312} width={216} height={26} rx={7} fill="#24262E" />
      <rect x={-268} y={-256} width={104} height={84} rx={6} fill="#FFE0A0" />
      <rect x={-140} y={-216} width={370} height={136} rx={60} fill={c} />
      <path d="M -140 -110 H 226 Q 214 -80 170 -80 H -140 Z" fill="#000" opacity={0.16} />
      <path d="M -60 -216 V -80 M 40 -216 V -80 M 130 -216 V -80" stroke="#D9A83A" strokeWidth={9} />
      <path d="M 170 -210 L 160 -300 H 232 L 222 -210 Z" fill="#24262E" />
      <rect x={150} y={-322} width={92} height={24} rx={5} fill="#24262E" />
      <path d="M -20 -216 Q -16 -258 20 -258 Q 54 -258 58 -216 Z" fill="#D9A83A" />
      <circle cx={232} cy={-148} r={24} fill="#FFF0B0" stroke="#D9A83A" strokeWidth={7} />
      <path d="M 210 -70 H 280 L 310 -8 H 220 Z" fill="#C8282E" />
      <rect x={-310} y={-84} width={540} height={22} fill="#24262E" />
      {[-230, -110, 10].map((x) => (
        <g key={x}>
          <circle cx={x} cy={-52} r={52} fill="#C8282E" />
          <circle cx={x} cy={-52} r={38} fill="#24262E" />
          {range(4).map((i) => (
            <path
              key={i}
              d="M 0 -40 V 40"
              stroke="#C8282E"
              strokeWidth={7}
              transform={`translate(${x} -52) rotate(${i * 45 + (a * 180) / Math.PI})`}
            />
          ))}
          <circle cx={x} cy={-52} r={11} fill="#C3CBD4" />
        </g>
      ))}
      <path
        d={`M ${-230 + Math.cos(a) * 26} ${-52 + Math.sin(a) * 26} H ${10 + Math.cos(a) * 26}`}
        stroke="#C3CBD4"
        strokeWidth={13}
        strokeLinecap="round"
      />
      {[110, 180].map((x) => (
        <circle key={x} cx={x} cy={-28} r={28} fill="#24262E" stroke="#C8282E" strokeWidth={7} />
      ))}
    </g>
  );
};
export const BulletTrain: React.FC<V> = ({ c = "#2F6FC0", ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={440} />
    <path d="M -440 -24 V -210 Q -440 -226 -424 -226 H 120 Q 300 -220 430 -70 Q 446 -40 410 -24 Z" fill="#F6F8FB" />
    <path d="M -440 -84 H 418 Q 446 -50 410 -24 H -440 Z" fill={c} />
    <path d="M -440 -100 H 402" stroke="#F4B72E" strokeWidth={7} />
    {range(7).map((i) => (
      <rect key={i} x={-410 + i * 66} y={-190} width={46} height={54} rx={9} fill="#33476A" />
    ))}
    <path d="M 150 -196 Q 246 -178 306 -126 H 150 Z" fill="#33476A" />
    <rect x={70} y={-196} width={50} height={148} rx={5} fill="none" stroke="#A3AEBC" strokeWidth={5} />
    <rect x={-440} y={-26} width={850} height={18} fill="#4A5260" />
  </g>
);
export const MetroTrain: React.FC<V> = ({ c = "#E2553E", ...p }) => (
  <g transform={atFlip(p)}>
    <rect x={-380} y={-280} width={760} height={250} rx={24} fill="#DCE4EA" />
    <rect x={-380} y={-96} width={760} height={30} fill={c} />
    {range(3).map((i) => (
      <g key={i} transform={`translate(${-250 + i * 250} 0)`}>
        <rect x={-46} y={-244} width={44} height={206} fill="#A3AEBC" />
        <rect x={2} y={-244} width={44} height={206} fill="#A3AEBC" />
        <rect x={-38} y={-230} width={28} height={100} rx={5} fill="#33476A" />
        <rect x={10} y={-230} width={28} height={100} rx={5} fill="#33476A" />
      </g>
    ))}
    {[-162, 88, 338, -362].map((x) => (
      <rect key={x} x={x - (x === 338 ? 22 : 0)} y={-234} width={Math.abs(x) > 300 ? 46 : 74} height={92} rx={9} fill="#33476A" />
    ))}
    <rect x={-360} y={-34} width={720} height={26} fill="#33404E" />
  </g>
);
export const Tram: React.FC<V> = ({ c = "#E8B23A", run = 0, ...p }) => (
  <g transform={atFlip(p)}>
    <Shadow w={240} />
    <path d="M -30 -330 L 10 -390 L 50 -330 M -20 -394 H 40" stroke="#4A5260" strokeWidth={7} fill="none" />
    <path d="M -230 -290 Q -220 -330 -180 -330 H 180 Q 220 -330 230 -290 Z" fill="#8E3A2E" />
    <rect x={-230} y={-292} width={460} height={250} rx={9} fill={c} />
    <rect x={-230} y={-120} width={460} height={78} rx={9} fill="#8E3A2E" />
    {range(5).map((i) => (
      <rect key={i} x={-206 + i * 86} y={-268} width={66} height={118} rx={5} fill="#D9F0F8" stroke="#8E3A2E" strokeWidth={6} />
    ))}
    <rect x={-190} y={-46} width={380} height={26} fill="#33353F" />
    <circle cx={222} cy={-86} r={14} fill="#FFF0B0" />
    <Wheel x={-120} r={26} run={run} />
    <Wheel x={120} r={26} run={run} />
  </g>
);
export const RailTrack: React.FC<{ y?: number; w?: number; speed?: number }> = ({ y = 0, w = 2200, speed = 0 }) => {
  const f = useCurrentFrame();
  const o = (f * speed) % 60;
  return (
    <g transform={`translate(${-w / 2} ${y})`}>
      {range(Math.ceil(w / 60) + 1).map((i) => (
        <rect key={i} x={i * 60 - o} y={4} width={36} height={18} rx={3} fill="#6E4A30" />
      ))}
      <rect y={-4} width={w} height={11} fill="#A3AEBC" />
    </g>
  );
};

/* --------------------------------------------------------------------- air */
export const Airliner: React.FC<V> = ({ c = "#2F6FC0", ...p }) => (
  <g transform={atFlip(p)}>
    <path d="M -360 -40 L -430 -190 H -360 L -270 -60 Z" fill={c} />
    <path d="M -400 -30 Q -380 -80 -280 -82 H 270 Q 370 -78 400 -20 Q 380 20 290 22 H -260 Q -360 14 -400 -30 Z" fill="#F6F8FB" />
    <path d="M -380 -10 Q 0 6 398 -18 Q 380 20 290 22 H -260 Q -350 14 -380 -10 Z" fill="#000" opacity={0.1} />
    <path d="M -390 -34 H 390" stroke={c} strokeWidth={10} />
    {range(13).map((i) => (
      <rect key={i} x={-250 + i * 40} y={-66} width={20} height={24} rx={7} fill="#33476A" />
    ))}
    <path d="M 306 -72 Q 350 -62 372 -44 H 306 Z" fill="#33476A" />
    <path d="M 40 -8 L -110 130 H -40 L 140 -4 Z" fill="#C3CBD4" />
    <rect x={-30} y={44} width={100} height={42} rx={20} fill="#8792A0" />
    <path d="M -400 -36 L -460 10 H -410 L -330 -30 Z" fill="#C3CBD4" />
  </g>
);
export const Helicopter: React.FC<V> = ({ c = "#E2553E", run = 1, ...p }) => {
  const f = useCurrentFrame();
  const b = Math.cos(f * 0.9 * run) * 230;
  return (
    <g transform={atFlip(p)}>
      <Shadow w={150} />
      <path d="M -100 -160 L -310 -196 V -170 L -100 -90 Z" fill={shade(c, 0.86)} />
      <path d="M -300 -240 H -270 L -286 -160 H -316 Z" fill={c} />
      <g transform={`translate(-300 -200) rotate(${f * 40 * run})`}>
        <path d="M -46 -5 H 46 V 5 H -46 Z M -5 -46 H 5 V 46 H -5 Z" fill="#33353F" opacity={0.7} />
      </g>
      <path d="M -130 -130 Q -120 -220 0 -224 Q 130 -220 150 -110 Q 140 -56 40 -54 H -50 Q -126 -60 -130 -130 Z" fill={c} />
      <path d="M 20 -208 Q 120 -200 138 -116 H 20 Z" fill="#BFE4F0" />
      <rect x={-70} y={-196} width={66} height={64} rx={9} fill="#BFE4F0" />
      <path
        d="M -90 -20 H 110 M -60 -20 L -46 -58 M 70 -20 L 56 -58 M 110 -20 Q 128 -20 134 -36"
        stroke="#4A5260"
        strokeWidth={11}
        fill="none"
        strokeLinecap="round"
      />
      <rect x={-9} y={-256} width={18} height={36} fill="#4A5260" />
      <path d={`M ${-b} -258 H ${b}`} stroke="#33353F" strokeWidth={11} strokeLinecap="round" />
      <ellipse cy={-258} rx={232} ry={9} fill="#33353F" opacity={0.18} />
    </g>
  );
};
export const HotAirBalloon: React.FC<V> = ({ c = "#E2553E", ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`${atFlip(p)} translate(0 ${Math.sin(f * 0.04) * 8})`}>
      <path d="M -40 -70 L -76 -180 M 40 -70 L 76 -180 M -14 -70 L -24 -170 M 14 -70 L 24 -170" stroke="#6E4A30" strokeWidth={4} />
      <path d="M -84 -170 Q -200 -290 -180 -400 Q -150 -530 0 -532 Q 150 -530 180 -400 Q 200 -290 84 -170 Z" fill={c} />
      <path d="M -50 -170 Q -120 -290 -106 -400 Q -80 -520 0 -532 Q 80 -520 106 -400 Q 120 -290 50 -170 Z" fill="#F6E8C0" />
      <path d="M -18 -170 Q -44 -300 -40 -400 Q -28 -520 0 -532 Q 28 -520 40 -400 Q 44 -300 18 -170 Z" fill={c} />
      <path d="M 100 -500 Q 170 -470 180 -400 Q 200 -290 84 -170 H 60 Q 170 -330 100 -500 Z" fill="#000" opacity={0.12} />
      <path d={`M -12 -110 Q ${Math.sin(f * 0.5) * 6} -170 12 -110 Z`} fill="#FFB23E" />
      <path d="M -46 -76 H 46 L 38 0 H -38 Z" fill="#B07A44" />
      <path d="M -44 -52 H 44 M -42 -28 H 42" stroke="#8A5A30" strokeWidth={6} />
      <rect x={-52} y={-84} width={104} height={15} rx={6} fill="#8A5A30" />
    </g>
  );
};
export const Biplane: React.FC<V> = ({ c = "#D8322E", run = 1, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={atFlip(p)}>
      <path d="M -190 -20 L -236 -100 H -180 L -140 -30 Z" fill={c} />
      <path d="M -220 -20 Q -60 -66 100 -54 Q 160 -46 160 0 Q 160 40 100 44 Q -80 40 -220 -20 Z" fill={c} />
      <path d="M -60 -50 L -54 -120 M 60 -54 L 66 -120 M -40 40 L -46 0" stroke="#6E4A30" strokeWidth={8} />
      <rect x={-100} y={-140} width={210} height={22} rx={10} fill="#F6E8C0" />
      <rect x={-90} y={14} width={200} height={22} rx={10} fill="#F6E8C0" />
      <path d="M -44 -52 Q -20 -80 10 -56 Z" fill="#BFE4F0" />
      <circle cx={164} cy={-4} r={15} fill="#D9A83A" />
      <path
        d={`M 172 ${-4 - Math.cos(f * run) * 90} V ${-4 + Math.cos(f * run) * 90}`}
        stroke="#6E4A30"
        strokeWidth={13}
        strokeLinecap="round"
      />
      <path d="M 40 44 L 30 80 M 70 44 L 80 80" stroke="#4A5260" strokeWidth={8} />
      <circle cx={54} cy={90} r={25} fill="#24262E" />
      <circle cx={54} cy={90} r={10} fill="#C3CBD4" />
    </g>
  );
};
export const Airship: React.FC<V> = ({ c = "#A3AEBC", ...p }) => (
  <g transform={atFlip(p)}>
    <path d="M -300 -20 L -370 -110 H -300 L -230 -50 Z M -300 20 L -370 100 H -300 L -230 46 Z" fill={shade(c, 0.76)} />
    <path d="M -340 0 Q -200 -120 60 -116 Q 280 -106 340 0 Q 280 106 60 112 Q -200 116 -340 0 Z" fill={c} />
    <path d="M -340 0 Q 0 40 340 0 Q 280 106 60 112 Q -200 116 -340 0 Z" fill="#000" opacity={0.14} />
    <path d="M -330 -6 Q 0 -60 330 -6" stroke="#fff" strokeOpacity={0.4} strokeWidth={6} fill="none" />
    <path d="M -90 108 H 120 L 100 156 H -60 Z" fill="#5E6874" />
    {range(5).map((i) => (
      <rect key={i} x={-52 + i * 30} y={120} width={19} height={17} rx={3} fill="#FFE0A0" />
    ))}
  </g>
);
export const Drone: React.FC<V> = ({ c = "#33353F", ...p }) => {
  const f = useCurrentFrame();
  const b = Math.cos(f * 1.1) * 50;
  return (
    <g transform={atFlip(p)}>
      <path d="M -120 -20 H 120 M -120 -20 V -40 M 120 -20 V -40" stroke={c} strokeWidth={12} strokeLinecap="round" />
      {[-120, 120].map((x) => (
        <g key={x}>
          <path d={`M ${x - b} -44 H ${x + b}`} stroke="#8792A0" strokeWidth={7} strokeLinecap="round" />
          <ellipse cx={x} cy={-44} rx={54} ry={6} fill="#8792A0" opacity={0.3} />
        </g>
      ))}
      <rect x={-50} y={-44} width={100} height={44} rx={17} fill={c} />
      <circle cx={0} cy={6} r={17} fill="#5E6874" />
      <circle cx={4} cy={8} r={9} fill="#7FD0F0" />
      <circle cx={36} cy={-28} r={5} fill={Math.floor(f / 10) % 2 ? "#FF4A3E" : "#6E2A24"} />
    </g>
  );
};
export const PaperPlane: React.FC<V> = ({ c = "#FFFFFF", ...p }) => (
  <g transform={atFlip(p)}>
    <path d="M -120 -60 L 130 0 L -60 24 Z" fill={c} />
    <path d="M -60 24 L 130 0 L -30 70 Z" fill={shade(c, 0.76)} />
    <path d="M -120 -60 L 130 0 L -80 60 L -60 24 Z" fill={shade(c, 0.9)} />
  </g>
);

/* ------------------------------------------------------------------- water */
const Bob: React.FC<{ p: V; children: React.ReactNode; k?: number }> = ({ p, children, k = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`${atFlip(p)} translate(0 ${Math.sin(f * 0.06) * 6 * k}) rotate(${Math.sin(f * 0.045) * 1.6 * k})`}>{children}</g>;
};
export const Submarine: React.FC<V> = ({ c = "#F4B72E", ...p }) => {
  const f = useCurrentFrame();
  return (
    <Bob p={p}>
      <path d="M -10 -210 V -270 H 40" stroke="#5E6874" strokeWidth={14} fill="none" />
      <rect x={34} y={-282} width={22} height={24} rx={5} fill="#7FD0F0" />
      <path d="M -70 -150 L -56 -216 H 60 L 76 -150 Z" fill={shade(c, 0.9)} />
      <path d="M -240 -90 Q -230 -160 -100 -162 H 120 Q 240 -156 250 -86 Q 240 -14 120 -10 H -100 Q -230 -16 -240 -90 Z" fill={c} />
      <path d="M -240 -76 Q 0 -40 248 -76 Q 236 -14 120 -10 H -100 Q -230 -16 -240 -76 Z" fill="#000" opacity={0.12} />
      {[-90, 10, 110].map((x) => (
        <g key={x}>
          <circle cx={x} cy={-96} r={32} fill="#5E6874" />
          <circle cx={x} cy={-96} r={22} fill="#BFE4F0" />
        </g>
      ))}
      <path
        d={`M -250 ${-90 - Math.cos(f * 0.7) * 56} V ${-90 + Math.cos(f * 0.7) * 56}`}
        stroke="#5E6874"
        strokeWidth={16}
        strokeLinecap="round"
      />
    </Bob>
  );
};
export const RowBoat: React.FC<V & { children?: React.ReactNode; row?: number }> = ({ c = "#A06C3E", children, row = 0, ...p }) => {
  const f = useCurrentFrame();
  return (
    <Bob p={p}>
      {children}
      <path d="M -190 -84 Q 0 -56 190 -94 Q 170 -10 110 -4 H -110 Q -176 -10 -190 -84 Z" fill={c} />
      <path d="M -186 -62 Q 0 -30 184 -70 M -170 -36 Q 0 -8 168 -44" stroke={shade(c, 0.74)} strokeWidth={6} fill="none" />
      <path d="M -196 -92 Q 0 -64 196 -102" stroke={shade(c, 1.2)} strokeWidth={14} fill="none" strokeLinecap="round" />
      <g transform={`translate(10 -78) rotate(${28 + Math.sin(f * 0.12) * 16 * row})`}>
        <path d="M -120 0 H 110" stroke="#D9B07A" strokeWidth={10} strokeLinecap="round" />
        <path d="M 100 -13 H 160 Q 170 0 160 13 H 100 Z" fill="#D9B07A" />
      </g>
    </Bob>
  );
};
export const Speedboat: React.FC<V> = ({ c = "#E2553E", ...p }) => (
  <Bob p={p}>
    <path d="M -200 -80 H 60 Q 180 -84 260 -120 Q 200 -10 110 -6 H -170 Z" fill="#F6F8FB" />
    <path d="M -192 -56 H 200 Q 160 -10 110 -6 H -170 Z" fill={c} />
    <path d="M -30 -80 L 10 -140 H 34 L 70 -84 Z" fill="#BFE4F0" />
    <path d="M -150 -80 V -110 Q -100 -122 -90 -80 Z" fill="#8E3A2E" />
    <rect x={-228} y={-104} width={36} height={84} rx={7} fill="#33353F" />
  </Bob>
);
export const CargoShip: React.FC<V> = ({ c = "#A83A2E", ...p }) => (
  <Bob p={p} k={0.5}>
    <path d="M -420 -100 H 430 L 380 0 H -380 Z" fill={c} />
    <path d="M -396 -40 H 402 L 380 0 H -380 Z" fill="#33353F" />
    {range(3).map((r) =>
      range(8 - r).map((k) => (
        <g key={`${r}${k}`}>
          <rect
            x={-220 + k * 72 + r * 10}
            y={-146 - r * 46}
            width={68}
            height={44}
            fill={["#3A7AB0", "#E8A23C", "#4F9A54", "#C8443E", "#7A8494"][(r * 3 + k) % 5]}
          />
          <path
            d={`M ${-206 + k * 72 + r * 10} ${-142 - r * 46} v 36 M ${-186 + k * 72 + r * 10} ${-142 - r * 46} v 36 M ${-166 + k * 72 + r * 10} ${-142 - r * 46} v 36`}
            stroke="#000"
            strokeOpacity={0.18}
            strokeWidth={5}
          />
        </g>
      )),
    )}
    <path d="M -390 -100 V -300 H -250 V -100 Z" fill="#F6F8FB" />
    {range(3).map((i) => (
      <path key={i} d={`M -378 ${-270 + i * 54} H -262`} stroke="#33476A" strokeWidth={21} strokeDasharray="22 9" />
    ))}
    <rect x={-350} y={-360} width={56} height={62} fill={c} />
  </Bob>
);
export const CruiseShip: React.FC<V> = ({ c = "#24406E", ...p }) => (
  <Bob p={p} k={0.5}>
    <path d="M -400 -110 H 440 Q 420 0 330 0 H -360 Z" fill="#F6F8FB" />
    <path d="M -392 -60 H 424 Q 400 0 330 0 H -360 Z" fill={c} />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <rect x={-350 + r * 30} y={-160 - r * 50} width={680 - r * 90} height={50} fill={r % 2 ? "#E4EAF0" : "#F6F8FB"} />
        {range(14 - r * 2).map((i) => (
          <rect key={i} x={-330 + r * 30 + i * 46} y={-146 - r * 50} width={26} height={20} rx={5} fill="#5E9AC0" />
        ))}
      </g>
    ))}
    {[-120, 40].map((x) => (
      <g key={x}>
        <path d={`M ${x} -260 L ${x - 14} -350 H ${x + 60} L ${x + 74} -260 Z`} fill="#D8443E" />
        <path d={`M ${x - 14} -350 H ${x + 60} L ${x + 63} -328 H ${x - 11} Z`} fill="#24262E" />
      </g>
    ))}
    {range(12).map((i) => (
      <circle key={i} cx={-330 + i * 60} cy={-82} r={9} fill="#5E9AC0" />
    ))}
  </Bob>
);
export const SailBoat: React.FC<V> = ({ c = "#E2553E", ...p }) => (
  <Bob p={p} k={1.4}>
    <path d="M 0 -60 V -360" stroke="#8A5A34" strokeWidth={11} />
    <path d="M 10 -350 Q 130 -220 140 -86 H 10 Z" fill="#F6F2E6" />
    <path d="M -10 -320 Q -90 -200 -100 -86 H -10 Z" fill={c} />
    <path d="M 10 -200 H 112 M 10 -146 H 130" stroke="#D9CFB8" strokeWidth={4} />
    <path d="M -150 -66 H 170 Q 140 0 90 0 H -90 Q -140 0 -150 -66 Z" fill="#2F6FA8" />
    <path d="M -150 -66 H 170 L 162 -46 H -144 Z" fill="#fff" />
  </Bob>
);
export const PirateShip: React.FC<V> = ({ c = "#7A4A2A", ...p }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f * 0.07) * 8;
  return (
    <Bob p={p}>
      <path d="M -110 -120 V -470 M 90 -120 V -510" stroke="#5A3420" strokeWidth={15} />
      <path
        d={`M -200 -430 H -24 Q ${-4 + w} -340 -24 -250 H -200 Q ${-180 + w} -340 -200 -430 Z M -10 -460 H 190 Q ${212 + w} -360 190 -250 H -10 Q ${12 + w} -360 -10 -460 Z`}
        fill="#2B2E38"
      />
      <g transform={`translate(${94 + w * 0.6} -350)`}>
        <circle r={34} fill="#F6F0E0" />
        <circle cx={-12} cy={-4} r={9} fill="#2B2E38" />
        <circle cx={12} cy={-4} r={9} fill="#2B2E38" />
        <rect x={-15} y={24} width={30} height={17} rx={4} fill="#F6F0E0" />
        <path d="M -50 56 L 50 34 M 50 56 L -50 34" stroke="#F6F0E0" strokeWidth={10} strokeLinecap="round" />
      </g>
      <path d={`M 94 -510 Q ${124 + w} -522 150 -500 L 94 -480 Z`} fill="#D8322E" />
      <path d="M -270 -180 H -150 V -120 H 150 L 270 -170 Q 236 -10 120 0 H -170 Q -260 -30 -270 -180 Z" fill={c} />
      <path d="M -262 -120 H 240 M -250 -84 H 222 M -232 -46 H 190" stroke={shade(c, 0.7)} strokeWidth={6} />
      {[-120, -40, 40, 120].map((x) => (
        <g key={x}>
          <rect x={x - 19} y={-108} width={38} height={33} fill="#33201A" />
          <rect x={x - 9} y={-100} width={46} height={17} rx={5} fill="#24262E" />
        </g>
      ))}
      <path d="M 262 -166 L 350 -216" stroke="#5A3420" strokeWidth={13} strokeLinecap="round" />
      <rect x={-250} y={-164} width={30} height={26} fill="#FFD25A" />
      <rect x={-206} y={-164} width={30} height={26} fill="#FFD25A" />
    </Bob>
  );
};
export const Raft: React.FC<V & { children?: React.ReactNode }> = ({ children, ...p }) => (
  <Bob p={p}>
    <path d="M 0 -30 V -260" stroke="#8A5A34" strokeWidth={11} />
    <path d="M 8 -250 L 120 -210 L 110 -90 L 8 -80 Z" fill="#F0E6CC" />
    <path d="M 60 -200 h 34 v 34 h -34 Z" fill="#C8704A" />
    {children}
    {range(6).map((i) => (
      <g key={i}>
        <rect x={-160} y={-36 + (i % 2) * 14} width={320} height={22} rx={11} fill={i % 2 ? "#8A5A34" : "#A87448"} />
      </g>
    ))}
    <path d="M -110 -40 V 4 M 110 -40 V 4" stroke="#E8D8B0" strokeWidth={11} />
  </Bob>
);
