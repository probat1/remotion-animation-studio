import React, { useId } from "react";
import { random, useCurrentFrame } from "remotion";
import { XY, at, range } from "./Shapes";
import { shade } from "./Wardrobe";

/* =============================================================================
 * Space. Planets are centred on their origin; ships and rovers stand on it.
 * ========================================================================== */
type P = XY & { c?: string; r?: number };

/** Round window that keeps drifting surface detail inside a planet. */
const Disc: React.FC<{ r: number; c: string; children?: React.ReactNode }> = ({ r, c, children }) => {
  const id = `disc${useId().replace(/:/g, "")}`;
  return (
    <g>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill={c} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <path
        d={`M ${r * 0.2} ${-r * 0.98} A ${r} ${r} 0 0 1 ${r * 0.2} ${r * 0.98} A ${r * 1.1} ${r * 1.1} 0 0 0 ${r * 0.2} ${-r * 0.98} Z`}
        fill="#0A1230"
        opacity={0.3}
      />
    </g>
  );
};
export const Earth: React.FC<P & { spin?: number }> = ({ spin = 0.6, ...p }) => {
  const f = useCurrentFrame();
  const k = (f * spin) % 560;
  return (
    <g transform={at(p)}>
      <circle r={196} fill="#7FC8FF" opacity={0.18} />
      <Disc r={180} c="#2F86C8">
        <g transform={`translate(${-k} 0)`}>
          {[0, 560].map((o) => (
            <g key={o} transform={`translate(${o} 0)`}>
              <path
                d="M -150 -110 Q -110 -160 -50 -130 Q -20 -110 -50 -80 Q -80 -70 -84 -40 Q -60 -20 -50 10 Q -40 60 -80 130 Q -110 100 -106 50 Q -130 20 -120 -20 Q -160 -60 -150 -110 Z"
                fill="#5EB45A"
              />
              <path
                d="M 60 -120 Q 130 -160 230 -130 Q 300 -110 290 -60 Q 250 -30 220 -40 Q 200 -10 170 -30 Q 140 -40 130 -20 Q 170 10 150 60 Q 130 110 100 80 Q 90 30 60 0 Q 30 -30 50 -60 Q 40 -90 60 -120 Z"
                fill="#6EBE62"
              />
              <path d="M 290 60 Q 340 40 360 80 Q 340 120 300 100 Z" fill="#D9B05E" />
            </g>
          ))}
        </g>
        <path d="M -180 -160 Q 0 -200 180 -160 V -190 H -180 Z M -140 170 Q 0 146 140 170 V 190 H -140 Z" fill="#fff" />
        <g fill="#fff" opacity={0.7} transform={`translate(${-(f * spin * 1.4) % 400} 0)`}>
          {[0, 400].map((o) => (
            <path
              key={o}
              d={`M ${-100 + o} -20 q 30 -26 60 0 q 40 -14 50 16 h -130 q 0 -14 20 -16 Z M ${90 + o} 70 q 30 -22 56 0 q 30 -8 40 14 h -110 q 0 -14 14 -14 Z`}
            />
          ))}
        </g>
      </Disc>
    </g>
  );
};
export const MoonBall: React.FC<P> = ({ c = "#D9DCE6", ...p }) => (
  <g transform={at(p)}>
    <Disc r={120} c={c}>
      {[
        [-40, -50, 26],
        [36, -20, 18],
        [-10, 40, 32],
        [60, 54, 15],
        [-76, 20, 14],
        [30, -80, 14],
      ].map(([x, y, r]) => (
        <g key={`${x}`}>
          <circle cx={x} cy={y} r={r} fill={shade(c, 0.84)} />
          <path d={`M ${x - r} ${y} a ${r} ${r} 0 0 1 ${r * 2} 0 a ${r} ${r * 0.8} 0 0 0 ${-r * 2} 0 Z`} fill={shade(c, 0.72)} />
        </g>
      ))}
    </Disc>
  </g>
);
export const SunBall: React.FC<P & { face?: boolean }> = ({ face, c = "#FFC83A", ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <circle r={210 + Math.sin(f * 0.06) * 8} fill={c} opacity={0.2} />
      <g transform={`rotate(${f * 0.2})`}>
        {range(14).map((i) => (
          <path key={i} d="M -26 -128 L 0 -186 L 26 -128 Z" fill={i % 2 ? "#FF9F2E" : c} transform={`rotate(${(i * 360) / 14})`} />
        ))}
      </g>
      <circle r={130} fill={c} />
      <circle r={108} fill="#FFDD6A" />
      {face ? (
        <g>
          <circle cx={-38} cy={-14} r={13} fill="#5A2E10" />
          <circle cx={38} cy={-14} r={13} fill="#5A2E10" />
          <path d="M -40 28 Q 0 66 40 28" stroke="#5A2E10" strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={-66} cy={22} r={15} fill="#FF9A6A" opacity={0.7} />
          <circle cx={66} cy={22} r={15} fill="#FF9A6A" opacity={0.7} />
        </g>
      ) : null}
    </g>
  );
};
export const RedPlanet: React.FC<P> = (p) => (
  <g transform={at(p)}>
    <Disc r={130} c="#D8683E">
      <path d="M -130 -20 Q -40 -50 30 -20 T 140 -30 V 10 Q 60 30 -10 10 T -130 20 Z" fill="#B04E2A" />
      <circle cx={-30} cy={60} r={22} fill="#B85A34" />
      <circle cx={50} cy={-70} r={15} fill="#B85A34" />
      <path d="M -60 -116 Q 0 -100 60 -116 V -140 H -60 Z" fill="#FBEFE4" />
    </Disc>
  </g>
);
export const RingedPlanet: React.FC<P> = ({ c = "#E8C07A", ...p }) => (
  <g transform={`${at(p)} rotate(-16)`}>
    <path d="M -230 0 A 230 54 0 0 1 230 0" stroke="#C8A06A" strokeWidth={34} fill="none" />
    <Disc r={120} c={c}>
      {range(6).map((i) => (
        <rect key={i} x={-130} y={-100 + i * 36} width={260} height={15} fill={i % 2 ? shade(c, 0.86) : shade(c, 1.1)} />
      ))}
    </Disc>
    <path d="M -230 0 A 230 54 0 0 0 230 0" stroke="#E8CC98" strokeWidth={34} fill="none" />
    <path d="M -212 6 A 214 46 0 0 0 212 6" stroke="#A88452" strokeWidth={5} fill="none" />
  </g>
);
export const GasGiant: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <Disc r={170} c="#E0B08A">
        {range(8).map((i) => (
          <path
            key={i}
            d={`M -190 ${-150 + i * 42} q 48 ${Math.sin(f * 0.03 + i) * 12} 95 0 t 95 0 t 95 0 t 95 0 v 21 h -380 Z`}
            fill={["#C8845A", "#F0D0AE", "#B86E48", "#E8BE94"][i % 4]}
          />
        ))}
        <ellipse cx={50} cy={56} rx={46} ry={26} fill="#C2482E" />
        <ellipse cx={50} cy={56} rx={28} ry={14} fill="#DD6A48" />
      </Disc>
    </g>
  );
};
export const IcePlanet: React.FC<P> = ({ c = "#7FC8E8", ...p }) => (
  <g transform={at(p)}>
    <Disc r={110} c={c}>
      <path d="M -120 -30 Q -20 -60 120 -20 V 0 Q 0 -30 -120 0 Z M -120 50 Q 0 30 120 60 V 74 Q 0 50 -120 70 Z" fill="#B4E2F4" />
    </Disc>
  </g>
);
export const Comet: React.FC<P> = ({ r = -24, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`${at(p)} rotate(${r})`}>
      <path
        d={`M 0 -36 Q -200 ${-50 + Math.sin(f * 0.3) * 6} -460 0 Q -200 ${50 - Math.sin(f * 0.3) * 6} 0 36 Z`}
        fill="#7FD0FF"
        opacity={0.4}
      />
      <path d="M 0 -26 Q -140 -30 -300 0 Q -140 30 0 26 Z" fill="#CDEEFF" opacity={0.7} />
      <circle r={38} fill="#EAF8FF" />
      <circle cx={-8} cy={6} r={26} fill="#A8D8EE" />
    </g>
  );
};
export const Asteroid: React.FC<P & { spin?: number }> = ({ c = "#8E8494", spin = 0.7, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`${at(p)} rotate(${f * spin})`}>
      <path d="M -80 -20 Q -76 -72 -20 -76 Q 40 -90 74 -40 Q 96 10 60 52 Q 20 88 -36 70 Q -90 44 -80 -20 Z" fill={c} />
      <path d="M 30 -78 Q 60 -70 74 -40 Q 96 10 60 52 Q 20 88 -20 76 Q 60 30 30 -78 Z" fill="#000" opacity={0.18} />
      {[
        [-34, -26, 17],
        [16, 10, 22],
        [-26, 34, 11],
        [30, -42, 11],
      ].map(([x, y, q]) => (
        <circle key={`${x}`} cx={x} cy={y} r={q} fill={shade(c, 0.76)} />
      ))}
    </g>
  );
};
export const BlackHole: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  return (
    <g transform={`${at(p)} rotate(-14)`}>
      <circle r={190} fill="#FF9F2E" opacity={0.12} />
      {range(5).map((i) => (
        <ellipse
          key={i}
          rx={250 - i * 22}
          ry={62 - i * 7}
          fill="none"
          stroke={["#7A2E1E", "#C8482E", "#F2842E", "#FFC25A", "#FFF0C8"][i]}
          strokeWidth={17}
          strokeDasharray={`${150 + i * 40} ${14 + i * 4}`}
          strokeDashoffset={-f * (3 + i)}
        />
      ))}
      <circle r={104} fill="#FFD98A" />
      <circle r={94} fill="#05040A" />
      <path
        d="M -250 6 A 250 62 0 0 0 250 6"
        fill="none"
        stroke="#FFC25A"
        strokeWidth={15}
        strokeDasharray="190 16"
        strokeDashoffset={-f * 5}
      />
      <path d="M -206 4 A 206 48 0 0 0 206 4" fill="none" stroke="#FFF0C8" strokeWidth={9} />
    </g>
  );
};
export const Galaxy: React.FC<P> = ({ c = "#9A7AF0", ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`${at(p)} rotate(-24) scale(1 0.5) rotate(${f * 0.3})`}>
      <circle r={230} fill={c} opacity={0.16} />
      {range(220).map((i) => {
        const arm = i % 3;
        const t = Math.sqrt(random(`gx${i}`));
        const a = arm * 2.094 + t * 4.4 + (random(`gy${i}`) - 0.5) * 0.7;
        const q = t * 240;
        return (
          <circle
            key={i}
            cx={Math.cos(a) * q}
            cy={Math.sin(a) * q}
            r={2 + random(`gz${i}`) * 5}
            fill={["#fff", c, "#7FD0FF", "#FFB0E0"][i % 4]}
          />
        );
      })}
      <circle r={46} fill="#FFF0C8" />
      <circle r={70} fill="#FFE0A0" opacity={0.4} />
    </g>
  );
};
export const StarField: React.FC<{ w?: number; h?: number; n?: number; seed?: string }> = ({
  w = 1080,
  h = 1920,
  n = 140,
  seed = "stars",
}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {range(n).map((i) => (
        <circle
          key={i}
          cx={random(`${seed}x${i}`) * w}
          cy={random(`${seed}y${i}`) * h}
          r={1.2 + random(`${seed}r${i}`) * 3.4}
          fill={["#fff", "#CDE6FF", "#FFE9C0"][i % 3]}
          opacity={0.45 + 0.5 * Math.abs(Math.sin(f * 0.03 + i))}
        />
      ))}
    </g>
  );
};

export const Rocket: React.FC<P & { thrust?: number }> = ({ c = "#E8443E", thrust = 0, r = 0, ...p }) => {
  const f = useCurrentFrame();
  const j = Math.sin(f * 1.1) * 12;
  return (
    <g transform={`${at(p)} rotate(${r})`}>
      {thrust ? (
        <g transform={`scale(1 ${thrust})`}>
          <path d={`M -42 -30 Q -60 60 0 ${190 + j} Q 60 60 42 -30 Z`} fill="#FF7A2E" />
          <path d={`M -24 -30 Q -34 40 0 ${120 + j} Q 34 40 24 -30 Z`} fill="#FFE27A" />
        </g>
      ) : null}
      <path d="M -60 -140 Q -120 -90 -118 0 L -54 -40 Z M 60 -140 Q 120 -90 118 0 L 54 -40 Z" fill={c} />
      <path d="M -46 -22 H 46 L 36 -40 H -36 Z" fill="#33404E" />
      <path d="M -64 -40 Q -90 -260 0 -420 Q 90 -260 64 -40 Z" fill="#F4F6F9" />
      <path d="M 0 -420 Q 90 -260 64 -40 H 22 Q 50 -260 0 -420 Z" fill="#000" opacity={0.12} />
      <path d="M -46 -310 Q -28 -372 0 -420 Q 28 -372 46 -310 Q 0 -292 -46 -310 Z" fill={c} />
      <circle cy={-228} r={34} fill="#33404E" />
      <circle cy={-228} r={25} fill="#7FD0F0" />
      <path d="M -14 -236 a 16 16 0 0 1 14 -12" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
      <rect x={-72} y={-112} width={144} height={15} fill={c} />
      <path d="M -9 -130 H 9 V 0 H -9 Z" fill={shade(c, 0.8)} />
    </g>
  );
};
export const MoonLander: React.FC<P> = (p) => (
  <g transform={at(p)}>
    <ellipse cy={3} rx={150} ry={12} fill="#000" opacity={0.2} />
    <path d="M -70 -90 L -140 0 M 70 -90 L 140 0 M -30 -80 L -46 0 M 30 -80 L 46 0" stroke="#C8922A" strokeWidth={10} />
    <path d="M -164 0 H -116 M 116 0 H 164 M -66 0 H -26 M 26 0 H 66" stroke="#8792A0" strokeWidth={10} strokeLinecap="round" />
    <path d="M -86 -150 H 86 L 104 -110 L 86 -66 H -86 L -104 -110 Z" fill="#E8AE2E" />
    <path d="M 30 -150 H 86 L 104 -110 L 86 -66 H 30 Z" fill="#000" opacity={0.15} />
    <path d="M -70 -150 L -60 -240 L -20 -262 H 40 L 72 -220 V -150 Z" fill="#D9DEE4" />
    <path d="M -44 -222 L -10 -232 V -190 H -46 Z" fill="#33404E" />
    <rect x={14} y={-196} width={40} height={46} rx={4} fill="#8792A0" />
    <path d="M 20 -262 V -300 M 4 -304 Q 20 -286 36 -304" stroke="#8792A0" strokeWidth={6} fill="none" />
  </g>
);
export const PlanetRover: React.FC<P & { run?: number }> = ({ run = 1, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <ellipse cy={3} rx={140} ry={11} fill="#000" opacity={0.2} />
      <path d="M 60 -120 V -190" stroke="#8792A0" strokeWidth={10} />
      <rect x={30} y={-226} width={70} height={40} rx={7} fill="#F4F6F9" />
      <circle cx={48} cy={-206} r={10} fill="#33404E" />
      <circle cx={80} cy={-206} r={10} fill="#33404E" />
      <path d="M -120 -128 H 40 L 60 -110 H -130 Z" fill="#2F5AA0" />
      <path d="M -90 -128 V -110 M -56 -128 V -110 M -22 -128 V -110 M 12 -128 V -110" stroke="#7FA8E0" strokeWidth={4} />
      <rect x={-120} y={-110} width={220} height={52} rx={9} fill="#E4E8EE" />
      <path d="M -90 -58 L -96 -30 M 0 -58 V -30 M 84 -58 L 92 -30" stroke="#8792A0" strokeWidth={10} />
      {[-98, 0, 96].map((x) => (
        <g key={x} transform={`translate(${x} -30) rotate(${f * 4 * run})`}>
          <circle r={31} fill="#33404E" />
          <circle r={18} fill="#8792A0" />
          {range(6).map((i) => (
            <path key={i} d="M 0 -31 V -18" stroke="#1E2634" strokeWidth={6} transform={`rotate(${i * 60})`} />
          ))}
        </g>
      ))}
    </g>
  );
};
export const Satellite: React.FC<P> = ({ r = -14, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`}>
    {[-1, 1].map((k) => (
      <g key={k} transform={`scale(${k} 1)`}>
        <path d="M 40 0 H 76" stroke="#8792A0" strokeWidth={9} />
        <rect x={74} y={-40} width={150} height={80} fill="#2F5AA0" />
        <path d="M 104 -40 V 40 M 134 -40 V 40 M 164 -40 V 40 M 194 -40 V 40 M 74 0 H 224" stroke="#7FA8E0" strokeWidth={4} />
      </g>
    ))}
    <rect x={-42} y={-50} width={84} height={100} rx={7} fill="#E8AE2E" />
    <rect x={8} y={-50} width={34} height={100} fill="#000" opacity={0.14} />
    <path d="M -30 -50 Q 0 -90 30 -50 Z" fill="#F4F6F9" />
    <path d="M 0 -70 V -104" stroke="#8792A0" strokeWidth={5} />
    <circle cy={-106} r={6} fill="#E8322A" />
  </g>
);
export const SpaceStation: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  return (
    <g transform={`${at(p)} rotate(${Math.sin(f * 0.01) * 4})`}>
      <rect x={-300} y={-9} width={600} height={18} fill="#8792A0" />
      {[-270, -190, 190, 270].map((x) => (
        <g key={x}>
          <rect x={x - 32} y={-150} width={64} height={130} fill="#2F5AA0" />
          <rect x={x - 32} y={20} width={64} height={130} fill="#2F5AA0" />
          <path
            d={`M ${x} -150 V 150 M ${x - 32} -108 H ${x + 32} M ${x - 32} -64 H ${x + 32} M ${x - 32} 64 H ${x + 32} M ${x - 32} 108 H ${x + 32}`}
            stroke="#7FA8E0"
            strokeWidth={4}
          />
        </g>
      ))}
      <rect x={-130} y={-36} width={260} height={72} rx={30} fill="#EEF2F6" />
      <rect x={-36} y={-110} width={72} height={220} rx={26} fill="#DCE4EA" />
      <path d="M -130 10 Q 0 24 130 10 Q 128 36 100 36 H -100 Q -128 36 -130 10 Z" fill="#000" opacity={0.1} />
      {[-90, -60, 60, 90].map((x) => (
        <circle key={x} cx={x} cy={0} r={9} fill="#7FD0F0" />
      ))}
    </g>
  );
};
export const FlyingSaucer: React.FC<P & { beam?: number }> = ({ beam = 0, c = "#A3AEBC", ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`${at(p)} translate(0 ${Math.sin(f * 0.06) * 8})`}>
      {beam ? <path d="M -60 24 L -170 520 H 170 L 60 24 Z" fill="#A8FFB0" opacity={0.35 * beam} /> : null}
      <path d="M -74 -20 Q -70 -110 0 -112 Q 70 -110 74 -20 Z" fill="#BFF0E8" opacity={0.85} />
      <path d="M -26 -24 Q -30 -76 0 -78 Q 30 -76 26 -24 Z" fill="#6EC86A" />
      <ellipse cx={-10} cy={-54} rx={6} ry={9} fill="#16241A" />
      <ellipse cx={10} cy={-54} rx={6} ry={9} fill="#16241A" />
      <path d="M -190 4 Q -100 -40 0 -40 Q 100 -40 190 4 Q 100 44 0 44 Q -100 44 -190 4 Z" fill={c} />
      <path d="M -190 4 Q 0 40 190 4 Q 100 44 0 44 Q -100 44 -190 4 Z" fill={shade(c, 0.7)} />
      {range(7).map((i) => (
        <circle
          key={i}
          cx={-138 + i * 46}
          cy={8 + Math.sin((i / 6) * 3.14) * 12}
          r={10}
          fill={(Math.floor(f / 7) + i) % 3 ? "#FFD25A" : "#FF5A4E"}
        />
      ))}
    </g>
  );
};
