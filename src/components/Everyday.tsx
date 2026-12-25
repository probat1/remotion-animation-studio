import React, { useId } from "react";
import { random, useCurrentFrame } from "remotion";
import { FONTS } from "../theme";
import { XY, at, range } from "./Shapes";
import { shade } from "./Wardrobe";

/* =============================================================================
 * Everyday objects: furniture, food, technology, school, medicine, money,
 * crime, sport, celebrations, street furniture and magic. They stand on their
 * origin (bottom centre) and match a 440-tall character at s = 1.
 * ========================================================================== */
type P = XY & { c?: string; r?: number };
const G: React.FC<P & { children: React.ReactNode; w?: number }> = ({ children, w, r = 0, c: _c, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`}>
    {w ? <ellipse cy={2} rx={w} ry={Math.min(14, w * 0.09)} fill="#000" opacity={0.18} /> : null}
    {children}
  </g>
);
const Dark: React.FC<{ d: string; o?: number }> = ({ d, o = 0.13 }) => <path d={d} fill="#000" opacity={o} />;
const Lite: React.FC<{ d: string; o?: number }> = ({ d, o = 0.3 }) => <path d={d} fill="#fff" opacity={o} />;

/* --------------------------------------------------------------- furniture */
export const Sofa: React.FC<P> = ({ c = "#3E8A8A", ...p }) => (
  <G {...p} w={250}>
    <path d="M -210 -170 Q -210 -210 -170 -210 H 170 Q 210 -210 210 -170 V -60 H -210 Z" fill={shade(c, 0.86)} />
    <path d="M 0 -206 V -100" stroke={shade(c, 0.7)} strokeWidth={5} />
    <rect x={-200} y={-112} width={198} height={56} rx={16} fill={c} />
    <rect x={2} y={-112} width={198} height={56} rx={16} fill={c} />
    <path
      d="M -250 -130 Q -250 -156 -222 -156 Q -194 -156 -194 -130 V -20 H -250 Z M 250 -130 Q 250 -156 222 -156 Q 194 -156 194 -130 V -20 H 250 Z"
      fill={shade(c, 1.1)}
    />
    <rect x={-206} y={-60} width={412} height={42} fill={shade(c, 0.78)} />
    <path d="M -220 -20 h 26 l -6 20 h -14 Z M 220 -20 h -26 l 6 20 h 14 Z" fill="#6E4A30" />
    <rect x={-168} y={-176} width={76} height={72} rx={12} fill="#F4B84E" transform="rotate(-9 -130 -140)" />
  </G>
);
export const Armchair: React.FC<P> = ({ c = "#B8503E", ...p }) => (
  <G {...p} w={120}>
    <path d="M -84 -60 V -190 Q -84 -240 0 -240 Q 84 -240 84 -190 V -60 Z" fill={shade(c, 0.86)} />
    {[
      [-40, -200],
      [0, -206],
      [40, -200],
      [-22, -166],
      [22, -166],
    ].map(([x, y]) => (
      <circle key={`${x}`} cx={x} cy={y} r={5} fill={shade(c, 0.6)} />
    ))}
    <rect x={-76} y={-112} width={152} height={52} rx={16} fill={c} />
    <path
      d="M -118 -120 Q -118 -150 -92 -150 Q -66 -150 -66 -120 V -20 H -118 Z M 118 -120 Q 118 -150 92 -150 Q 66 -150 66 -120 V -20 H 118 Z"
      fill={shade(c, 1.12)}
    />
    <rect x={-70} y={-62} width={140} height={42} fill={shade(c, 0.76)} />
    <path d="M -106 -20 h 22 l -5 20 h -12 Z M 106 -20 h -22 l 5 20 h 12 Z" fill="#5A3A28" />
  </G>
);
export const Chair: React.FC<P> = ({ c = "#A06C42", ...p }) => (
  <G {...p} w={60}>
    <path d="M -46 -210 H -32 V 0 H -46 Z M 32 -110 H 46 V 0 H 32 Z" fill={shade(c, 0.8)} />
    <path d="M -46 -200 H 40 V -180 H -46 Z M -46 -160 H 40 V -146 H -46 Z M 28 -210 H 42 V -100 H 28 Z" fill={c} />
    <rect x={-56} y={-116} width={112} height={18} rx={5} fill={shade(c, 1.15)} />
  </G>
);
export const DiningTable: React.FC<P & { children?: React.ReactNode }> = ({ c = "#9A623A", children, ...p }) => (
  <G {...p} w={220}>
    <path d="M -186 -124 H -160 L -166 0 H -182 Z M 186 -124 H 160 L 166 0 H 182 Z" fill={shade(c, 0.76)} />
    <rect x={-190} y={-126} width={380} height={24} fill={shade(c, 0.86)} />
    <rect x={-214} y={-144} width={428} height={22} rx={7} fill={c} />
    <g transform="translate(0 -144)">{children}</g>
  </G>
);
export const Closet: React.FC<P> = ({ c = "#8E5E3A", ...p }) => (
  <G {...p} w={140}>
    <rect x={-126} y={-410} width={252} height={396} fill={shade(c, 0.8)} />
    <rect x={-138} y={-428} width={276} height={24} rx={5} fill={c} />
    <rect x={-114} y={-394} width={110} height={290} fill={c} />
    <rect x={4} y={-394} width={110} height={290} fill={shade(c, 0.92)} />
    <rect x={-114} y={-92} width={228} height={62} fill={c} />
    <circle cx={-18} cy={-240} r={8} fill="#F4C64E" />
    <circle cx={18} cy={-240} r={8} fill="#F4C64E" />
    <rect x={-26} y={-66} width={52} height={9} rx={4} fill="#F4C64E" />
    <path d="M -112 -14 h 22 v 14 h -22 Z M 112 -14 h -22 v 14 h 22 Z" fill="#4A3020" />
  </G>
);
export const BunkBed: React.FC<P> = ({ c = "#C8945A", ...p }) => (
  <G {...p} w={220}>
    {[-260, -100].map((y, i) => (
      <g key={y}>
        <rect x={-200} y={y - 26} width={400} height={30} fill="#F6F2EA" />
        <path d={`M -100 ${y - 40} Q 60 ${y - 60} 200 ${y - 36} V ${y + 4} H -100 Z`} fill={i ? "#4A8AC8" : "#E8703E"} />
        <rect x={-190} y={y - 52} width={78} height={32} rx={12} fill="#fff" />
        <rect x={-206} y={y} width={412} height={26} fill={shade(c, 0.86)} />
      </g>
    ))}
    <path d="M -216 -350 H -196 V 0 H -216 Z M 196 -350 H 216 V 0 H 196 Z" fill={c} />
    <path
      d="M 110 -290 V 0 M 160 -290 V 0 M 110 -230 H 160 M 110 -180 H 160 M 110 -130 H 160 M 110 -80 H 160 M 110 -30 H 160"
      stroke={shade(c, 0.7)}
      strokeWidth={9}
    />
  </G>
);
export const Fridge: React.FC<P> = ({ c = "#DCE4EA", ...p }) => (
  <G {...p} w={100}>
    <rect x={-88} y={-360} width={176} height={350} rx={16} fill={c} />
    <path d="M 50 -360 H 72 Q 88 -360 88 -344 V -10 H 50 Z" fill="#000" opacity={0.1} />
    <path d="M -88 -244 H 88" stroke="#A3AEBC" strokeWidth={6} />
    <rect x={-72} y={-320} width={11} height={58} rx={5} fill="#8792A0" />
    <rect x={-72} y={-222} width={11} height={96} rx={5} fill="#8792A0" />
    <rect x={-20} y={-206} width={48} height={56} fill="#FFF6C8" transform="rotate(5 0 -180)" />
    <circle cx={4} cy={-206} r={7} fill="#E8553E" />
    <circle cx={40} cy={-306} r={9} fill="#4FA86A" />
    <rect x={-74} y={-12} width={148} height={12} fill="#4A5260" />
  </G>
);
export const Stove: React.FC<P & { on?: boolean }> = ({ on = true, c = "#E8E4DA", ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={110}>
      <rect x={-98} y={-190} width={196} height={182} rx={7} fill={c} />
      <rect x={-104} y={-202} width={208} height={18} rx={5} fill="#3A3F4A" />
      <rect x={-72} y={-126} width={144} height={92} rx={9} fill="#2B2E38" />
      <rect x={-60} y={-114} width={120} height={66} rx={5} fill={on ? "#F2923E" : "#4A5260"} opacity={0.9} />
      <rect x={-72} y={-140} width={144} height={8} rx={4} fill="#8792A0" />
      {[-66, -22, 22, 66].map((x) => (
        <circle key={x} cx={x} cy={-164} r={11} fill="#4A5260" />
      ))}
      {on ? <path d="M -80 -202 q 8 -16 16 0 q 8 -18 16 0 q 8 -16 16 0 Z" fill="#4FA0F0" /> : null}
      <path d="M -92 -250 H -20 V -212 Q -20 -204 -30 -204 H -82 Q -92 -204 -92 -212 Z" fill="#C8443E" />
      <path d="M -20 -238 H 20" stroke="#33353F" strokeWidth={10} strokeLinecap="round" />
      {on
        ? range(3).map((i) => (
            <path
              key={i}
              d={`M ${-76 + i * 20} ${-262 - ((f + i * 12) % 40)} q 9 -12 0 -24 q -9 -12 0 -22`}
              stroke="#fff"
              strokeOpacity={0.6 * (1 - ((f + i * 12) % 40) / 40)}
              strokeWidth={6}
              fill="none"
              strokeLinecap="round"
            />
          ))
        : null}
    </G>
  );
};
export const WashingMachine: React.FC<P & { spin?: number }> = ({ spin = 6, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={104}>
      <rect x={-94} y={-210} width={188} height={202} rx={11} fill="#EEF2F6" />
      <rect x={-94} y={-210} width={188} height={42} rx={11} fill="#CBD4DD" />
      <circle cx={60} cy={-190} r={12} fill="#5E6874" />
      <rect x={-76} y={-200} width={66} height={20} rx={5} fill="#8FA0B4" />
      <circle cy={-86} r={66} fill="#A3AEBC" />
      <circle cy={-86} r={52} fill="#2F5A80" />
      <g transform={`translate(0 -86) rotate(${f * spin})`}>
        <path d="M -44 0 Q -20 -44 12 -26 Q -8 0 -44 0 Z" fill="#E8553E" />
        <path d="M 40 12 Q 20 46 -10 32 Q 8 10 40 12 Z" fill="#F4C64E" />
        <path d="M 10 -40 Q 44 -26 34 2 Q 14 -10 10 -40 Z" fill="#fff" />
      </g>
      <Lite d="M -36 -110 Q -20 -134 6 -132 Q -20 -118 -26 -96 Z" />
    </G>
  );
};
export const Bathtub: React.FC<P & { full?: boolean }> = ({ full = true, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={200}>
      <path d="M 150 -120 V -190 Q 150 -210 126 -210 Q 108 -208 108 -190" stroke="#A3AEBC" strokeWidth={12} fill="none" />
      {full
        ? range(9).map((i) => (
            <circle
              key={i}
              cx={-130 + i * 32}
              cy={-128 - (i % 3) * 12 + Math.sin(f * 0.05 + i) * 4}
              r={24 + (i % 2) * 7}
              fill={i % 2 ? "#EAF6FC" : "#fff"}
            />
          ))
        : null}
      <path d="M -186 -124 H 186 Q 180 -20 110 -18 H -110 Q -180 -20 -186 -124 Z" fill="#F6F8FA" />
      <Dark d="M 60 -124 H 186 Q 180 -20 110 -18 H 30 Q 74 -50 60 -124 Z" o={0.08} />
      <rect x={-198} y={-134} width={396} height={20} rx={10} fill="#DCE4EA" />
      <path d="M -130 -20 L -146 0 H -112 L -100 -20 Z M 130 -20 L 146 0 H 112 L 100 -20 Z" fill="#C8922A" />
    </G>
  );
};
export const Toilet: React.FC<P> = (p) => (
  <G {...p} w={76}>
    <rect x={-76} y={-204} width={56} height={116} rx={9} fill="#EEF2F6" />
    <rect x={-82} y={-214} width={68} height={16} rx={6} fill="#CBD4DD" />
    <rect x={-34} y={-184} width={16} height={8} rx={4} fill="#8792A0" />
    <path d="M -34 -104 H 70 Q 70 -50 24 -40 L 30 0 H -44 L -40 -40 Z" fill="#F6F8FA" />
    <path d="M 26 -104 H 70 Q 70 -50 24 -40 L 30 0 H 8 Q 10 -60 26 -104 Z" fill="#000" opacity={0.08} />
    <rect x={-42} y={-116} width={118} height={15} rx={7} fill="#CBD4DD" />
  </G>
);
export const Television: React.FC<P & { children?: React.ReactNode }> = ({ children, ...p }) => (
  <G {...p} w={170}>
    <rect x={-150} y={-70} width={300} height={60} fill="#8E5E3A" />
    <path d="M -142 -58 H -6 V -20 H -142 Z M 6 -58 H 142 V -20 H 6 Z" fill="#A87448" />
    <path d="M -130 -10 h 16 v 10 h -16 Z M 130 -10 h -16 v 10 h 16 Z M -40 -84 H 40 L 50 -70 H -50 Z" fill="#33353F" />
    <rect x={-176} y={-292} width={352} height={210} rx={10} fill="#1E2128" />
    <rect x={-164} y={-280} width={328} height={186} rx={4} fill="#4FA0C8" />
    {children ?? (
      <g>
        <path d="M -164 -150 Q -60 -200 20 -150 T 164 -160 V -94 H -164 Z" fill="#6EB45A" />
        <circle cx={90} cy={-236} r={22} fill="#FFE27A" />
      </g>
    )}
    <Lite d="M -164 -94 L -40 -280 H 20 L -104 -94 Z" o={0.12} />
  </G>
);
export const FloorLamp: React.FC<P & { on?: boolean }> = ({ on = true, c = "#F4B84E", ...p }) => (
  <G {...p} w={54}>
    {on ? <path d="M -70 -326 L -190 0 H 190 L 70 -326 Z" fill="#FFF0B4" opacity={0.28} /> : null}
    <ellipse cy={-6} rx={46} ry={10} fill="#4A4A56" />
    <path d="M 0 -8 V -330" stroke="#4A4A56" strokeWidth={10} />
    <path d="M -44 -420 H 44 L 72 -320 H -72 Z" fill={on ? shade(c, 1.12) : c} />
    <Dark d="M 20 -420 H 44 L 72 -320 H 34 Z" />
  </G>
);
export const Fireplace: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={190}>
      <rect x={-160} y={-270} width={320} height={270} fill="#A85A44" />
      {range(24).map((i) => (
        <rect
          key={i}
          x={-154 + (i % 6) * 53}
          y={-262 + Math.floor(i / 6) * 66}
          width={46}
          height={26}
          rx={3}
          fill={i % 3 ? "#BA6A52" : "#96503C"}
        />
      ))}
      <rect x={-186} y={-294} width={372} height={30} rx={5} fill="#7A4A2E" />
      <path d="M -100 0 V -130 Q 0 -210 100 -130 V 0 Z" fill="#2A1A1A" />
      {range(5).map((i) => (
        <path
          key={i}
          d={`M ${-60 + i * 24} -22 Q ${-74 + i * 24} -70 ${-48 + i * 24 + Math.sin(f * 0.3 + i) * 8} ${-110 - (i % 2) * 24} Q ${-22 + i * 24} -70 ${-36 + i * 24} -22 Z`}
          fill={["#F0562E", "#FF9F2E", "#FFD25A"][i % 3]}
        />
      ))}
      <path d="M -70 -22 H 70 V -4 H -70 Z" fill="#6E4426" />
      <circle cx={-70} cy={-13} r={10} fill="#C89A62" />
      <circle cx={70} cy={-13} r={10} fill="#C89A62" />
      <path d="M -150 -294 v -36 h 20 v 36 Z" fill="#F4F0E6" />
      <circle cx={120} cy={-318} r={24} fill="#F4C64E" />
      <circle cx={120} cy={-318} r={17} fill="#fff" />
      <path d="M 120 -318 V -330 M 120 -318 H 129" stroke="#33353F" strokeWidth={3} />
    </G>
  );
};
export const GrandfatherClock: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={70}>
      <path d="M -56 -430 Q 0 -490 56 -430 V -320 H -56 Z" fill="#8E5030" />
      <rect x={-42} y={-324} width={84} height={234} fill="#7A4226" />
      <rect x={-58} y={-94} width={116} height={94} fill="#8E5030" />
      <rect x={-28} y={-306} width={56} height={200} rx={5} fill="#33201A" />
      <g transform={`translate(0 -306) rotate(${Math.sin(f * 0.105) * 9})`}>
        <path d="M 0 0 V 150" stroke="#D9A83A" strokeWidth={5} />
        <circle cy={156} r={17} fill="#F4C64E" />
      </g>
      <circle cy={-384} r={42} fill="#FBF6E6" stroke="#D9A83A" strokeWidth={6} />
      {range(12).map((i) => (
        <path key={i} d="M 0 -35 V -29" stroke="#4A3020" strokeWidth={3} transform={`translate(0 -384) rotate(${i * 30})`} />
      ))}
      <path d="M 0 -384 V -410 M 0 -384 L 18 -374" stroke="#33201A" strokeWidth={5} strokeLinecap="round" />
    </G>
  );
};
export const GrandPiano: React.FC<P> = (p) => (
  <G {...p} w={210}>
    <path d="M -190 -230 L 150 -400 Q 190 -360 180 -230 Z" fill="#24262E" />
    <path d="M -170 -230 L 146 -384" stroke="#5E6474" strokeWidth={6} />
    <path d="M 90 -230 L 120 -330" stroke="#8792A0" strokeWidth={6} />
    <path d="M -200 -232 H 190 Q 206 -190 180 -164 H -200 Z" fill="#33353F" />
    <rect x={-226} y={-190} width={100} height={26} fill="#fff" />
    {range(6).map((i) => (
      <rect key={i} x={-218 + i * 15} y={-190} width={8} height={16} fill="#1E1E26" />
    ))}
    <path d="M -186 -164 H -164 L -170 0 H -180 Z M 150 -164 H 172 L 166 0 H 156 Z M -20 -164 H 0 L -6 0 H -14 Z" fill="#24262E" />
  </G>
);
export const MirrorStand: React.FC<P> = (p) => (
  <G {...p} w={76}>
    <path d="M -40 -40 L -60 0 M 40 -40 L 60 0" stroke="#A87A3A" strokeWidth={11} strokeLinecap="round" />
    <ellipse cy={-200} rx={80} ry={172} fill="#C8922A" />
    <ellipse cy={-200} rx={66} ry={156} fill="#BFDDEA" />
    <Lite d="M -46 -130 L 20 -330 L 44 -300 L -20 -80 Z" />
  </G>
);
export const RugOval: React.FC<P> = ({ c = "#A83A44", ...p }) => (
  <G {...p}>
    <ellipse rx={280} ry={46} fill={shade(c, 0.8)} />
    <ellipse cy={-4} rx={272} ry={42} fill={c} />
    <ellipse cy={-4} rx={220} ry={32} fill="none" stroke="#F4D88A" strokeWidth={7} />
    <ellipse cy={-4} rx={130} ry={18} fill="#F4D88A" opacity={0.7} />
  </G>
);
export const PottedPlant: React.FC<P> = ({ c = "#C8704A", ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={60}>
      {range(9).map((i) => (
        <path
          key={i}
          d="M 0 0 Q -30 -90 0 -190 Q 30 -90 0 0 Z"
          fill={i % 2 ? "#4F9A54" : "#3A7E44"}
          transform={`translate(0 -86) rotate(${-64 + i * 16 + Math.sin(f * 0.04 + i) * 2}) scale(${1 - Math.abs(i - 4) * 0.08})`}
        />
      ))}
      <path d="M -54 -96 H 54 L 40 0 H -40 Z" fill={c} />
      <Dark d="M 16 -96 H 54 L 40 0 H 10 Z" />
      <rect x={-60} y={-108} width={120} height={20} rx={5} fill={shade(c, 1.12)} />
    </G>
  );
};

/* -------------------------------------------------------------------- food */
export const Pizza: React.FC<P> = (p) => (
  <G {...p}>
    <ellipse cy={-12} rx={150} ry={12} fill="#000" opacity={0.15} />
    <g transform="translate(0 -140)">
      <circle r={136} fill="#D9964A" />
      <circle r={116} fill="#F6CE5A" />
      {[
        [-50, -50],
        [40, -66],
        [70, 20],
        [-10, 20],
        [-74, 34],
        [16, 80],
        [-30, 90],
      ].map(([x, y]) => (
        <g key={`${x}`}>
          <circle cx={x} cy={y} r={21} fill="#C8382E" />
          <circle cx={x - 6} cy={y - 5} r={4} fill="#E8685A" />
        </g>
      ))}
      {[
        [0, -40],
        [-60, -6],
        [44, 56],
        [30, -16],
      ].map(([x, y]) => (
        <path key={`${x}`} d={`M ${x} ${y} q 14 -12 22 4 q -12 10 -22 -4 Z`} fill="#4F9A44" />
      ))}
      <path d="M 0 0 L -130 -30 M 0 0 L 90 -100 M 0 0 L 40 130" stroke="#C88A34" strokeWidth={5} />
    </g>
  </G>
);
export const PizzaSlice: React.FC<P> = (p) => (
  <G {...p}>
    <path d="M -80 -150 Q 0 -190 80 -150 L 0 0 Z" fill="#F6CE5A" />
    <path d="M -88 -146 Q 0 -196 88 -146 L 78 -124 Q 0 -166 -78 -124 Z" fill="#D9964A" />
    <circle cx={-22} cy={-108} r={16} fill="#C8382E" />
    <circle cx={26} cy={-96} r={16} fill="#C8382E" />
    <circle cx={0} cy={-56} r={14} fill="#C8382E" />
    <path d="M -10 -30 q -4 24 4 28" stroke="#F6CE5A" strokeWidth={8} fill="none" strokeLinecap="round" />
  </G>
);
export const Burger: React.FC<P> = (p) => (
  <G {...p} w={100}>
    <path d="M -92 -36 H 92 Q 92 0 60 0 H -60 Q -92 0 -92 -36 Z" fill="#D98E3E" />
    <rect x={-98} y={-62} width={196} height={30} rx={14} fill="#6E3A24" />
    <path d="M -100 -62 H 100 L 60 -62 L 40 -44 L 16 -62 Z" fill="#F6C23A" />
    <path d="M -102 -72 q 17 20 34 0 q 17 20 34 0 q 17 20 34 0 q 17 20 34 0 q 17 20 34 0 q 17 20 34 0 V -84 H -102 Z" fill="#6EB84A" />
    <rect x={-94} y={-92} width={188} height={14} rx={7} fill="#D8382E" />
    <path d="M -96 -90 Q -96 -176 0 -178 Q 96 -176 96 -90 Z" fill="#E8A048" />
    <Dark d="M 40 -170 Q 96 -156 96 -90 H 60 Q 72 -140 40 -170 Z" />
    {[
      [-50, -132],
      [-20, -156],
      [16, -140],
      [44, -150],
      [60, -120],
      [-10, -118],
    ].map(([x, y]) => (
      <ellipse key={`${x}`} cx={x} cy={y} rx={7} ry={4} fill="#FFF0C8" />
    ))}
  </G>
);
export const HotDog: React.FC<P> = (p) => (
  <G {...p} w={110}>
    <path d="M -110 -50 Q -110 0 -60 0 H 60 Q 110 0 110 -50 Z" fill="#D98E3E" />
    <rect x={-126} y={-76} width={252} height={48} rx={24} fill="#C2502E" />
    <path
      d="M -110 -56 q 14 -16 28 0 t 28 0 t 28 0 t 28 0 t 28 0 t 28 0 t 28 0"
      stroke="#F6C23A"
      strokeWidth={9}
      fill="none"
      strokeLinecap="round"
    />
    <path d="M -112 -46 Q -100 -34 0 -34 Q 100 -34 112 -46 Q 112 0 60 0 H -60 Q -112 0 -112 -46 Z" fill="#E8A652" />
  </G>
);
export const Fries: React.FC<P> = (p) => (
  <G {...p} w={56}>
    {range(8).map((i) => (
      <rect
        key={i}
        x={-48 + i * 12}
        y={-170 + (i % 3) * 20}
        width={13}
        height={110}
        rx={3}
        fill={i % 2 ? "#F6C84A" : "#E8AE32"}
        transform={`rotate(${(i - 3.5) * 2.4} ${-42 + i * 12} -60)`}
      />
    ))}
    <path d="M -62 -104 Q 0 -70 62 -104 L 46 0 H -46 Z" fill="#D8322E" />
    <Dark d="M 24 -92 Q 44 -94 62 -104 L 46 0 H 18 Z" />
    <circle cy={-44} r={18} fill="#F6C84A" />
  </G>
);
export const BirthdayCake: React.FC<P & { candles?: number }> = ({ candles = 5, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={150}>
      <ellipse cy={-8} rx={156} ry={16} fill="#DCE4EA" />
      <rect x={-126} y={-96} width={252} height={88} rx={9} fill="#F2A0B8" />
      <rect x={-88} y={-170} width={176} height={78} rx={9} fill="#FBE2EA" />
      <path
        d="M -126 -92 q 0 32 21 32 q 21 0 21 -20 q 0 34 21 34 q 21 0 21 -34 q 0 26 21 26 q 21 0 21 -26 q 0 34 21 34 q 21 0 21 -34 q 0 26 21 26 q 21 0 21 -26 q 0 24 21 24 q 21 0 21 -36 Z"
        fill="#fff"
      />
      <path
        d="M -88 -166 q 0 26 22 26 q 22 0 22 -18 q 0 28 22 28 q 22 0 22 -28 q 0 22 22 22 q 22 0 22 -22 q 0 24 22 24 q 22 0 22 -32 Z"
        fill="#E8708E"
      />
      {range(candles).map((i) => {
        const x = -60 + (i * 120) / Math.max(1, candles - 1);
        return (
          <g key={i}>
            <rect x={x - 5} y={-210} width={10} height={42} fill={["#4FA0D8", "#F4C64E", "#6EB84A"][i % 3]} />
            <path d={`M ${x} -238 Q ${x + 11 + Math.sin(f * 0.4 + i) * 3} -218 ${x} -210 Q ${x - 11} -218 ${x} -238 Z`} fill="#FF9F2E" />
          </g>
        );
      })}
    </G>
  );
};
export const IceCream: React.FC<P> = ({ c = "#F6A8C0", ...p }) => (
  <G {...p}>
    <path d="M -44 -120 H 44 L 0 0 Z" fill="#E0A458" />
    <path d="M -34 -100 L 22 -60 M -20 -60 L 38 -100 M -10 -34 L 28 -72 M 10 -34 L -30 -76" stroke="#B87E38" strokeWidth={4} />
    <circle cx={-24} cy={-146} r={40} fill="#FFF2D0" />
    <circle cx={26} cy={-146} r={40} fill="#8A5A3A" />
    <circle cy={-192} r={42} fill={c} />
    <path d="M -54 -128 q 12 22 24 0 q 12 26 26 0 q 12 22 26 0 q 14 22 30 0 V -146 H -54 Z" fill="#FFF2D0" />
    <circle cx={6} cy={-240} r={13} fill="#D8322E" />
    <path d="M 6 -252 Q 12 -270 26 -272" stroke="#4F7A34" strokeWidth={4} fill="none" />
  </G>
);
export const Donut: React.FC<P> = ({ c = "#F28AB0", ...p }) => (
  <G {...p}>
    <g transform="translate(0 -80)">
      <path
        fillRule="evenodd"
        d="M -84 0 A 84 80 0 1 1 84 0 A 84 80 0 1 1 -84 0 Z M -26 0 A 26 24 0 1 0 26 0 A 26 24 0 1 0 -26 0 Z"
        fill="#D99A54"
      />
      <path
        fillRule="evenodd"
        d="M -76 -4 Q -76 -74 0 -74 Q 76 -74 76 -4 Q 70 40 48 30 Q 30 60 8 44 Q -20 66 -36 40 Q -70 44 -76 -4 Z M -26 0 A 26 24 0 1 0 26 0 A 26 24 0 1 0 -26 0 Z"
        fill={c}
      />
      {range(12).map((i) => {
        const a = i * 0.52;
        const r = 42 + (i % 3) * 7;
        return (
          <rect
            key={i}
            x={Math.cos(a) * r - 7}
            y={Math.sin(a) * r * 0.8 - 8}
            width={13}
            height={5}
            rx={2}
            fill={["#F6D24A", "#4FA0D8", "#fff", "#6EB84A"][i % 4]}
            transform={`rotate(${i * 47} ${Math.cos(a) * r} ${Math.sin(a) * r * 0.8 - 6})`}
          />
        );
      })}
    </g>
  </G>
);
export const BreadLoaf: React.FC<P> = (p) => (
  <G {...p} w={110}>
    <path d="M -106 0 Q -124 -70 -84 -92 Q 0 -120 84 -92 Q 124 -70 106 0 Z" fill="#C8823E" />
    <path d="M -92 -14 Q -108 -66 -76 -80 Q 0 -104 76 -80 Q 100 -66 92 -30 Q 0 -56 -92 -14 Z" fill="#E0A458" />
    {[-50, 0, 50].map((x) => (
      <path key={x} d={`M ${x - 14} -92 L ${x + 14} -46`} stroke="#F6DCA8" strokeWidth={11} strokeLinecap="round" />
    ))}
  </G>
);
export const Banana: React.FC<P> = (p) => (
  <G {...p}>
    <path d="M -84 -96 Q -60 -10 40 -14 Q 84 -20 96 -50 Q 40 -40 0 -66 Q -44 -88 -66 -118 Z" fill="#F6D03E" />
    <path d="M -84 -96 Q -60 -10 40 -14 Q 84 -20 96 -50 Q 40 -20 -14 -40 Q -60 -60 -84 -96 Z" fill="#DDB22A" />
    <path d="M -84 -96 L -92 -122 L -76 -128 L -66 -114 Z" fill="#6E5A24" />
  </G>
);
export const Watermelon: React.FC<P> = (p) => (
  <G {...p}>
    <path d="M -120 -110 H 120 Q 110 0 0 0 Q -110 0 -120 -110 Z" fill="#3F8A44" />
    <path d="M -108 -110 H 108 Q 98 -14 0 -14 Q -98 -14 -108 -110 Z" fill="#EAF4C8" />
    <path d="M -98 -110 H 98 Q 88 -24 0 -24 Q -88 -24 -98 -110 Z" fill="#E8484E" />
    {[
      [-60, -90],
      [-20, -84],
      [24, -92],
      [62, -86],
      [-36, -56],
      [6, -50],
      [44, -60],
    ].map(([x, y]) => (
      <ellipse key={`${x}`} cx={x} cy={y} rx={5} ry={8} fill="#2B2024" />
    ))}
  </G>
);
export const CheeseWedge: React.FC<P> = (p) => (
  <G {...p} w={90}>
    <path d="M -90 -56 L 70 -120 Q 96 -100 90 -56 Z" fill="#FBE08A" />
    <rect x={-90} y={-58} width={180} height={58} fill="#F4C24A" />
    <circle cx={-50} cy={-30} r={14} fill="#D9A02E" />
    <circle cx={10} cy={-20} r={10} fill="#D9A02E" />
    <circle cx={54} cy={-38} r={16} fill="#D9A02E" />
  </G>
);
export const CoffeeCup: React.FC<P & { label?: string }> = ({ c = "#fff", label, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={56}>
      {range(2).map((i) => {
        const t = ((f + i * 24) % 50) / 50;
        return (
          <path
            key={i}
            d={`M ${-14 + i * 26} ${-104 - t * 30} q 10 -14 0 -26 q -10 -14 0 -26`}
            stroke="#fff"
            strokeWidth={7}
            strokeOpacity={0.7 * (1 - t)}
            fill="none"
            strokeLinecap="round"
          />
        );
      })}
      <path d="M 46 -74 Q 86 -78 80 -46 Q 74 -20 40 -24" stroke={c} strokeWidth={13} fill="none" />
      <path d="M -52 -94 H 52 L 42 -8 Q 40 0 30 0 H -30 Q -40 0 -42 -8 Z" fill={c} />
      <Dark d="M 20 -94 H 52 L 42 -8 Q 40 0 30 0 H 12 Z" o={0.1} />
      <ellipse cy={-94} rx={52} ry={11} fill="#EAE2D6" />
      <ellipse cy={-93} rx={44} ry={8} fill="#5A3420" />
      {label ? (
        <text y={-34} textAnchor="middle" fontFamily={FONTS.display} fontSize={26} fill="#C8443E">
          {label}
        </text>
      ) : null}
    </G>
  );
};
export const Sushi: React.FC<P> = (p) => (
  <G {...p} w={150}>
    <rect x={-150} y={-20} width={300} height={12} rx={3} fill="#A06C42" />
    <path d="M -116 -8 h 24 v 8 h -24 Z M 92 -8 h 24 v 8 h -24 Z" fill="#7A4E2C" />
    {[-94, 0].map((x) => (
      <g key={x}>
        <rect x={x - 38} y={-52} width={76} height={34} rx={15} fill="#FBF8F0" />
        <path d={`M ${x - 46} -48 Q ${x} -86 ${x + 46} -48 Q ${x} -60 ${x - 46} -48 Z`} fill="#F2804E" />
        <path d={`M ${x - 20} -62 l 8 12 M ${x + 6} -68 l 8 14`} stroke="#FBD0B8" strokeWidth={5} />
      </g>
    ))}
    <rect x={60} y={-68} width={64} height={50} rx={7} fill="#22342E" />
    <ellipse cx={92} cy={-68} rx={32} ry={12} fill="#FBF8F0" />
    <ellipse cx={92} cy={-68} rx={14} ry={6} fill="#F2804E" />
  </G>
);
export const Taco: React.FC<P> = (p) => (
  <G {...p} w={100}>
    <path d="M -92 -60 q 14 -34 34 -26 q 14 -28 36 -14 q 18 -22 36 0 q 24 -16 36 12 q 24 -4 34 28 Z" fill="#6EB84A" />
    <circle cx={-40} cy={-80} r={15} fill="#D8382E" />
    <circle cx={30} cy={-88} r={15} fill="#D8382E" />
    <path
      d="M -100 -6 Q -96 -104 0 -104 Q 96 -104 100 -6 Q 100 0 90 0 H -90 Q -100 0 -100 -6 Z"
      fill="#F0BC54"
      transform="translate(0 20) scale(1 0.88) translate(0 -23)"
    />
    <g fill="#D99A32">
      {[
        [-50, -30],
        [-10, -50],
        [30, -24],
        [60, -44],
        [-20, -16],
      ].map(([x, y]) => (
        <circle key={`${x}`} cx={x} cy={y} r={6} />
      ))}
    </g>
  </G>
);
export const EggFried: React.FC<P> = (p) => (
  <G {...p}>
    <path d="M -100 -20 Q -110 -64 -50 -58 Q -10 -92 40 -64 Q 104 -64 96 -24 Q 70 4 10 -2 Q -60 14 -100 -20 Z" fill="#fff" />
    <ellipse cx={-4} cy={-36} rx={36} ry={24} fill="#F6B22E" />
    <Lite d="M -26 -46 Q -12 -58 6 -54 Q -10 -48 -18 -38 Z" o={0.6} />
  </G>
);
export const Cookie: React.FC<P> = (p) => (
  <G {...p}>
    <g transform="translate(0 -60)">
      <path d="M -58 0 Q -58 -58 0 -58 Q 20 -56 24 -42 Q 34 -30 48 -32 Q 60 -10 58 0 Q 56 58 0 58 Q -56 56 -58 0 Z" fill="#D29A54" />
      {[
        [-28, -24],
        [6, -14],
        [-10, 22],
        [30, 18],
        [-38, 12],
        [10, 40],
      ].map(([x, y]) => (
        <circle key={`${x}`} cx={x} cy={y} r={9} fill="#5A3420" />
      ))}
    </g>
  </G>
);
export const FruitBowl: React.FC<P> = (p) => (
  <G {...p} w={90}>
    <circle cx={-46} cy={-96} r={34} fill="#D8322E" />
    <circle cx={6} cy={-112} r={36} fill="#F2923E" />
    <circle cx={54} cy={-94} r={32} fill="#6EB84A" />
    {range(6).map((i) => (
      <circle key={i} cx={-8 + (i % 3) * 17} cy={-76 + Math.floor(i / 3) * 14} r={12} fill="#6A3E9A" />
    ))}
    <path d="M -104 -76 H 104 Q 90 -10 40 -8 V 0 H -40 V -8 Q -90 -10 -104 -76 Z" fill="#4A8AC8" />
    <Dark d="M 50 -76 H 104 Q 90 -10 40 -8 V 0 H 20 Q 60 -20 50 -76 Z" />
  </G>
);
export const RoastChicken: React.FC<P> = (p) => (
  <G {...p} w={140}>
    <ellipse cy={-12} rx={150} ry={18} fill="#DCE4EA" />
    {[-100, -70, 80, 108].map((x) => (
      <circle key={x} cx={x} cy={-24} r={15} fill={x % 3 ? "#6EB84A" : "#E8842E"} />
    ))}
    <path d="M -90 -24 Q -110 -110 -10 -118 Q 100 -116 96 -24 Z" fill="#C8742E" />
    <path d="M 20 -60 Q 90 -100 110 -56 L 150 -72 M 110 -56 Q 90 -10 30 -24 Z" fill="#B0621E" />
    <path d="M 110 -60 L 146 -74" stroke="#FBF4E0" strokeWidth={14} strokeLinecap="round" />
    <Lite d="M -70 -60 Q -60 -100 -10 -104 Q -44 -84 -50 -50 Z" />
  </G>
);
export const MilkCarton: React.FC<P & { label?: string }> = ({ label = "MILK", ...p }) => (
  <G {...p} w={50}>
    <path d="M -48 0 V -130 L -24 -168 H 24 L 48 -130 V 0 Z" fill="#F4F8FB" />
    <Dark d="M 16 0 V -130 L 24 -168 L 48 -130 V 0 Z" o={0.1} />
    <rect x={-26} y={-186} width={52} height={20} fill="#D6E2EC" />
    <path d="M -48 -90 H 48 V -40 H -48 Z" fill="#3A8AD0" />
    <text y={-54} textAnchor="middle" fontFamily={FONTS.display} fontSize={34} fill="#fff">
      {label}
    </text>
  </G>
);

/* -------------------------------------------------------------- technology */
export const DesktopComputer: React.FC<P & { children?: React.ReactNode }> = ({ children, ...p }) => (
  <G {...p} w={150}>
    <rect x={-144} y={-250} width={288} height={180} rx={11} fill="#2B2E38" />
    <rect x={-132} y={-238} width={264} height={156} fill="#22405E" />
    {children ?? (
      <g>
        {range(6).map((i) => (
          <rect
            key={i}
            x={-114 + (i % 3) * 14}
            y={-222 + i * 22}
            width={80 + ((i * 37) % 100)}
            height={9}
            rx={4}
            fill={["#7FE0A8", "#F4C64E", "#7FC0FF"][i % 3]}
          />
        ))}
      </g>
    )}
    <path d="M -26 -70 H 26 L 34 -32 H -34 Z" fill="#8792A0" />
    <rect x={-66} y={-34} width={132} height={10} rx={5} fill="#A3AEBC" />
    <rect x={-110} y={-18} width={180} height={18} rx={5} fill="#DCE4EA" />
    <path d="M -100 -9 H 60" stroke="#8792A0" strokeWidth={5} strokeDasharray="10 5" />
    <ellipse cx={106} cy={-8} rx={17} ry={9} fill="#DCE4EA" />
  </G>
);
export const LaptopOpen: React.FC<P & { children?: React.ReactNode }> = ({ children, ...p }) => (
  <G {...p} w={150}>
    <rect x={-116} y={-170} width={232} height={156} rx={9} fill="#3A3F4C" />
    <rect x={-104} y={-158} width={208} height={132} fill="#4FA0C8" />
    {children ?? (
      <g>
        <rect x={-90} y={-144} width={90} height={60} fill="#fff" opacity={0.85} />
        <path d="M 14 -140 H 90 M 14 -122 H 76 M 14 -104 H 86 M -90 -66 H 88 M -90 -48 H 50" stroke="#fff" strokeWidth={8} opacity={0.7} />
      </g>
    )}
    <path d="M -150 -14 H 150 L 140 0 H -140 Z" fill="#A3AEBC" />
    <rect x={-26} y={-14} width={52} height={6} fill="#6E7886" />
  </G>
);
export const BigPhone: React.FC<P & { children?: React.ReactNode }> = ({ children, c = "#24262E", ...p }) => (
  <G {...p}>
    <rect x={-90} y={-380} width={180} height={380} rx={26} fill={c} />
    <rect x={-79} y={-366} width={158} height={352} rx={16} fill="#EAF2F8" />
    <rect x={-28} y={-360} width={56} height={13} rx={6} fill={c} />
    {children ?? (
      <g>
        {range(12).map((i) => (
          <rect
            key={i}
            x={-64 + (i % 3) * 46}
            y={-326 + Math.floor(i / 3) * 56}
            width={36}
            height={36}
            rx={9}
            fill={["#E8553E", "#4FA0D8", "#6EB84A", "#F4B84E", "#9A6AD0", "#F28AB0"][i % 6]}
          />
        ))}
      </g>
    )}
    <rect x={-28} y={-26} width={56} height={5} rx={2} fill="#8792A0" />
  </G>
);
export const GameController: React.FC<P> = ({ c = "#33353F", ...p }) => (
  <G {...p}>
    <path
      d="M -90 -110 H 90 Q 130 -110 136 -40 Q 138 4 108 4 Q 84 0 66 -34 H -66 Q -84 0 -108 4 Q -138 4 -136 -40 Q -130 -110 -90 -110 Z"
      fill={c}
    />
    <path d="M -90 -90 h 18 v 14 h 14 v 18 h -14 v 14 h -18 v -14 h -14 v -18 h 14 Z" fill="#DCE4EA" />
    <circle cx={80} cy={-90} r={9} fill="#F4C64E" />
    <circle cx={98} cy={-68} r={9} fill="#E8553E" />
    <circle cx={80} cy={-48} r={9} fill="#6EB84A" />
    <circle cx={62} cy={-68} r={9} fill="#4FA0D8" />
    <circle cx={-32} cy={-48} r={16} fill="#5E6474" />
    <circle cx={30} cy={-48} r={16} fill="#5E6474" />
  </G>
);
export const PhotoCamera: React.FC<P & { flash?: number }> = ({ flash = 0, ...p }) => (
  <G {...p} w={80}>
    <path d="M -88 -120 H -40 L -26 -144 H 30 L 44 -120 H 88 V 0 H -88 Z" fill="#33353F" />
    <rect x={-88} y={-92} width={176} height={62} fill="#5E6474" />
    <circle cx={2} cy={-58} r={46} fill="#1E2028" />
    <circle cx={2} cy={-58} r={34} fill="#3A6A9A" />
    <circle cx={-8} cy={-70} r={10} fill="#fff" opacity={0.6} />
    <rect x={54} y={-114} width={24} height={16} rx={3} fill="#FFF6D0" />
    {flash ? <circle cx={66} cy={-106} r={140 * flash} fill="#fff" opacity={0.8 * flash} /> : null}
    <circle cx={-62} cy={-124} r={9} fill="#E8322A" />
  </G>
);
export const Headphones: React.FC<P> = ({ c = "#E8553E", ...p }) => (
  <G {...p}>
    <path d="M -70 -60 Q -76 -160 0 -162 Q 76 -160 70 -60" stroke="#33353F" strokeWidth={16} fill="none" />
    <rect x={-92} y={-86} width={38} height={82} rx={17} fill={c} />
    <rect x={54} y={-86} width={38} height={82} rx={17} fill={shade(c, 0.86)} />
  </G>
);
export const Radio: React.FC<P> = ({ c = "#C8704A", ...p }) => (
  <G {...p} w={110}>
    <path d="M 70 -130 L 116 -220" stroke="#8792A0" strokeWidth={6} />
    <rect x={-110} y={-134} width={220} height={130} rx={17} fill={c} />
    <circle cx={-54} cy={-66} r={42} fill="#33201A" />
    <circle cx={-54} cy={-66} r={32} fill="#5A3A2E" />
    <circle cx={-54} cy={-66} r={12} fill="#8A6A54" />
    <rect x={10} y={-114} width={84} height={38} rx={5} fill="#FFE9B0" />
    <path d="M 20 -94 H 84 M 50 -110 V -80" stroke="#A8442E" strokeWidth={4} />
    <circle cx={30} cy={-40} r={14} fill="#F4E8D0" />
    <circle cx={74} cy={-40} r={14} fill="#F4E8D0" />
  </G>
);
export const ServerRack: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={90}>
      <rect x={-80} y={-380} width={160} height={380} rx={7} fill="#24262E" />
      {range(9).map((i) => (
        <g key={i}>
          <rect x={-68} y={-368 + i * 40} width={136} height={32} rx={3} fill="#3A3F4C" />
          <path d={`M -58 ${-352 + i * 40} H 0`} stroke="#1E2028" strokeWidth={12} strokeDasharray="5 4" />
          {[24, 40, 56].map((x, k) => (
            <circle
              key={x}
              cx={x}
              cy={-352 + i * 40}
              r={5}
              fill={random(`sr${i}${k}${Math.floor(f / 9)}`) > 0.4 ? ["#5EE08A", "#F4C64E", "#4FA0FF"][k] : "#1E2028"}
            />
          ))}
        </g>
      ))}
    </G>
  );
};
export const RobotArm: React.FC<P> = ({ c = "#F2923E", ...p }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f * 0.04) * 14;
  return (
    <G {...p} w={90}>
      <path d="M -70 0 L -50 -40 H 50 L 70 0 Z" fill="#4A5260" />
      <circle cy={-50} r={32} fill={c} />
      <g transform={`translate(0 -50) rotate(${-20 + a})`}>
        <rect x={-18} y={-170} width={36} height={170} rx={16} fill={c} />
        <g transform={`translate(0 -166) rotate(${100 - a * 1.6})`}>
          <circle r={27} fill="#4A5260" />
          <rect x={-14} y={-140} width={28} height={134} rx={12} fill={shade(c, 0.86)} />
          <path
            d="M -10 -140 L -34 -166 L -26 -204 M 10 -140 L 34 -166 L 26 -204"
            stroke="#4A5260"
            strokeWidth={13}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </G>
  );
};
export const SatelliteDish: React.FC<P> = (p) => (
  <G {...p} w={100}>
    <path d="M -60 0 L -10 -130 H 10 L 60 0 Z" fill="#8792A0" />
    <g transform="translate(0 -160) rotate(-34)">
      <path d="M -120 0 Q 0 110 120 0 Z" fill="#DCE4EA" />
      <path d="M 40 0 H 120 Q 70 50 20 54 Q 40 30 40 0 Z" fill="#000" opacity={0.1} />
      <ellipse rx={120} ry={20} fill="#F6F8FA" />
      <path d="M -70 4 L 0 -90 L 70 4" stroke="#8792A0" strokeWidth={6} fill="none" />
      <circle cy={-92} r={12} fill="#E8553E" />
    </g>
  </G>
);

/* ----------------------------------------------------------- school, study */
export const DeskGlobe: React.FC<P & { spin?: number }> = ({ spin = 1, ...p }) => {
  const f = useCurrentFrame();
  const id = `globe${useId().replace(/:/g, "")}`;
  const k = (f * spin) % 200;
  return (
    <G {...p} w={70}>
      <path d="M -56 0 Q 0 -34 56 0 Z" fill="#8E5030" />
      <path d="M 0 -20 V -36" stroke="#8E5030" strokeWidth={12} />
      <path d="M 54 -190 A 84 84 0 1 1 -50 -56" stroke="#C8922A" strokeWidth={9} fill="none" transform="rotate(8 0 -116)" />
      <circle cy={-116} r={70} fill="#4A9AD0" />
      <clipPath id={id}>
        <circle cy={-116} r={70} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${-k} -116)`} fill="#6EB85A">
          {[0, 200].map((o) => (
            <path
              key={o}
              transform={`translate(${o} 0)`}
              d="M -60 -40 q 30 -20 46 4 q -6 20 -22 22 q 4 30 -8 48 q -14 -20 -12 -40 q -14 -14 -4 -34 Z M 20 -46 q 40 -14 70 8 q 10 26 -20 30 q -20 -6 -24 8 q 6 30 -10 44 q -20 -24 -20 -48 q -10 -24 4 -42 Z"
            />
          ))}
        </g>
      </g>
      <Dark d="M 20 -183 A 70 70 0 0 1 20 -49 Q 60 -116 20 -183 Z" />
    </G>
  );
};
export const Blackboard: React.FC<P & { children?: React.ReactNode; w?: number }> = ({ children, w = 520, ...p }) => (
  <G {...p}>
    <path d={`M ${-w * 0.36} 0 L ${-w * 0.3} -130 M ${w * 0.36} 0 L ${w * 0.3} -130`} stroke="#8E5E3A" strokeWidth={15} />
    <rect x={-w / 2} y={-400} width={w} height={280} rx={5} fill="#9A683E" />
    <rect x={-w / 2 + 15} y={-385} width={w - 30} height={250} fill="#2E5A4A" />
    <g transform="translate(0 -260)">
      {children ?? (
        <g fill="none" stroke="#EAF4EC" strokeWidth={6} strokeLinecap="round">
          <path d="M -190 -60 h 60 M -160 -90 v 60" />
          <circle cx={-70} cy={-60} r={27} />
          <path d="M 0 -72 h 40 M 0 -50 h 40 M 80 -30 l 34 -62 l 34 62 Z M -190 30 q 30 -40 60 0 t 60 0 t 60 0 t 60 0" />
        </g>
      )}
    </g>
    <rect x={-w / 2 + 40} y={-128} width={w - 80} height={11} fill="#7A4E2C" />
    <rect x={-60} y={-136} width={34} height={9} rx={4} fill="#fff" />
    <rect x={30} y={-142} width={50} height={16} rx={3} fill="#C8443E" />
  </G>
);
export const BookStack: React.FC<P & { n?: number }> = ({ n = 5, ...p }) => (
  <G {...p} w={90}>
    {range(n).map((i) => {
      const w = 150 - (i % 3) * 14;
      const o = ((i * 23) % 17) - 8;
      const c = ["#C8443E", "#3A7AB0", "#4F9A54", "#E8A23C", "#7A4FA0"][i % 5];
      return (
        <g key={i} transform={`translate(${o} ${-i * 30})`}>
          <rect x={-w / 2} y={-29} width={w} height={28} rx={5} fill={c} />
          <rect x={-w / 2 + 11} y={-24} width={w - 9} height={18} fill="#FBF6E6" />
          <path d={`M ${-w / 2 + 14} -18 H ${w / 2} M ${-w / 2 + 14} -11 H ${w / 2}`} stroke="#D9CFB8" strokeWidth={2} />
        </g>
      );
    })}
  </G>
);
export const OpenBook: React.FC<P> = ({ c = "#A8443A", ...p }) => (
  <G {...p}>
    <path d="M -150 -14 L -140 -120 Q -70 -140 0 -112 Q 70 -140 140 -120 L 150 -14 Q 70 -30 0 0 Q -70 -30 -150 -14 Z" fill={c} />
    <path d="M -138 -26 L -130 -126 Q -66 -146 0 -116 V -8 Q -66 -40 -138 -26 Z" fill="#FBF6E6" />
    <path d="M 138 -26 L 130 -126 Q 66 -146 0 -116 V -8 Q 66 -40 138 -26 Z" fill="#EFE6D0" />
    {range(4).map((i) => (
      <path
        key={i}
        d={`M -112 ${-108 + i * 19} Q -60 ${-122 + i * 20} -18 ${-100 + i * 20} M 112 ${-108 + i * 19} Q 60 ${-122 + i * 20} 18 ${-100 + i * 20}`}
        stroke="#A89A7A"
        strokeWidth={5}
        fill="none"
      />
    ))}
  </G>
);
export const Pencil: React.FC<P> = ({ c = "#F4B72E", ...p }) => (
  <G {...p}>
    <path d="M -16 -40 L 0 0 L 16 -40 Z" fill="#F0D2A0" />
    <path d="M -6 -15 L 0 0 L 6 -15 Z" fill="#33353F" />
    <rect x={-16} y={-230} width={32} height={192} fill={c} />
    <rect x={6} y={-230} width={10} height={192} fill="#000" opacity={0.15} />
    <rect x={-17} y={-250} width={34} height={22} fill="#A3AEBC" />
    <path d="M -16 -250 V -266 Q 0 -284 16 -266 V -250 Z" fill="#F08A9A" />
  </G>
);
export const SchoolBag: React.FC<P> = ({ c = "#4A8AC8", ...p }) => (
  <G {...p} w={76}>
    <path d="M -26 -190 Q 0 -226 26 -190" stroke={shade(c, 0.7)} strokeWidth={11} fill="none" />
    <path d="M -78 0 V -130 Q -76 -194 0 -196 Q 76 -194 78 -130 V 0 Z" fill={c} />
    <path d="M -58 0 V -86 H 58 V 0 Z" fill={shade(c, 0.82)} />
    <path d="M -58 -86 H 58 V -62 H -58 Z" fill="#F4C64E" />
    <rect x={-13} y={-74} width={26} height={24} rx={4} fill="#fff" />
    <path d="M -62 -124 Q 0 -146 62 -124" stroke={shade(c, 0.7)} strokeWidth={6} fill="none" />
  </G>
);
export const Calculator: React.FC<P & { value?: string }> = ({ value = "1234", ...p }) => (
  <G {...p}>
    <rect x={-76} y={-220} width={152} height={220} rx={15} fill="#4A5260" />
    <rect x={-60} y={-204} width={120} height={46} rx={5} fill="#C8DCB4" />
    <text x={52} y={-168} textAnchor="end" fontFamily={FONTS.display} fontSize={36} fill="#33423A">
      {value}
    </text>
    {range(16).map((i) => (
      <rect
        key={i}
        x={-60 + (i % 4) * 31}
        y={-146 + Math.floor(i / 4) * 34}
        width={26}
        height={27}
        rx={5}
        fill={i % 4 === 3 ? "#F2923E" : "#DCE4EA"}
      />
    ))}
  </G>
);
export const Microscope: React.FC<P> = (p) => (
  <G {...p} w={90}>
    <path d="M -76 0 V -22 H 76 V 0 Z" fill="#33404E" />
    <path d="M 30 -22 Q 96 -70 60 -170 L 34 -160 Q 60 -80 4 -44 L 0 -22 Z" fill="#5E7086" />
    <rect x={-62} y={-72} width={96} height={13} fill="#33404E" />
    <g transform="rotate(-22 0 -150)">
      <rect x={-22} y={-236} width={44} height={130} rx={7} fill="#EEF2F6" />
      <rect x={-17} y={-264} width={34} height={32} rx={5} fill="#33404E" />
      <rect x={-13} y={-108} width={26} height={26} fill="#C8922A" />
    </g>
    <circle cx={66} cy={-120} r={17} fill="#33404E" />
  </G>
);
export const Telescope: React.FC<P> = (p) => (
  <G {...p} w={90}>
    <path d="M 0 -170 L -74 0 M 0 -170 L 74 0 M 0 -170 V 0" stroke="#7A4E2C" strokeWidth={12} strokeLinecap="round" />
    <g transform="translate(0 -184) rotate(-32)">
      <rect x={-96} y={-20} width={90} height={40} rx={5} fill="#C8922A" />
      <rect x={-10} y={-27} width={110} height={54} rx={5} fill="#33476A" />
      <rect x={96} y={-34} width={24} height={68} rx={6} fill="#C8922A" />
      <rect x={-120} y={-13} width={26} height={26} rx={4} fill="#33404E" />
    </g>
  </G>
);
export const Flask: React.FC<P> = ({ c = "#5EC88A", ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={64}>
      <path d="M -20 -170 V -104 L -72 -16 Q -78 0 -60 0 H 60 Q 78 0 72 -16 L 20 -104 V -170 Z" fill="#DDF0F6" opacity={0.85} />
      <path d="M -44 -64 H 44 L 72 -16 Q 78 0 60 0 H -60 Q -78 0 -72 -16 Z" fill={c} />
      {range(6).map((i) => {
        const t = ((f + i * 11) % 60) / 60;
        return <circle key={i} cx={-30 + i * 12} cy={-10 - t * 56} r={5 + (i % 3) * 2} fill="#fff" opacity={0.6 * (1 - t)} />;
      })}
      <rect x={-27} y={-182} width={54} height={15} rx={6} fill="#B8D4DE" />
      <Lite d="M -12 -160 V -100 L -52 -30 L -42 -28 L -2 -100 V -160 Z" o={0.45} />
    </G>
  );
};
export const TestTubes: React.FC<P> = (p) => (
  <G {...p} w={110}>
    <rect x={-108} y={-14} width={216} height={14} fill="#A06C42" />
    {range(4).map((i) => {
      const x = -72 + i * 48;
      const c = ["#E8553E", "#F4C64E", "#4FA0D8", "#9A6AD0"][i];
      return (
        <g key={i}>
          <path d={`M ${x - 15} -140 V -26 Q ${x} -6 ${x + 15} -26 V -140 Z`} fill="#DDF0F6" opacity={0.9} />
          <path d={`M ${x - 15} ${-90 + i * 12} V -26 Q ${x} -6 ${x + 15} -26 V ${-90 + i * 12} Z`} fill={c} />
          <rect x={x - 19} y={-148} width={38} height={10} rx={4} fill="#B8D4DE" />
        </g>
      );
    })}
    <rect x={-108} y={-76} width={216} height={16} fill="#B87E4E" />
    <path d="M -108 -76 H -94 V 0 H -108 Z M 94 -76 H 108 V 0 H 94 Z" fill="#A06C42" />
  </G>
);

/* ---------------------------------------------------------------- medicine */
export const HospitalBed: React.FC<P & { children?: React.ReactNode }> = ({ children, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={220}>
      <path d="M -200 -84 H 200 V -64 H -200 Z" fill="#A3AEBC" />
      <path d="M -170 -64 L -120 -20 H 120 L 170 -64" stroke="#8792A0" strokeWidth={10} fill="none" />
      {[-150, 150].map((x) => (
        <g key={x}>
          <path d={`M ${x} -64 V -16`} stroke="#8792A0" strokeWidth={10} />
          <circle cx={x} cy={-13} r={13} fill="#33404E" />
        </g>
      ))}
      <rect x={-214} y={-190} width={17} height={130} rx={6} fill="#8792A0" />
      <rect x={197} y={-150} width={17} height={90} rx={6} fill="#8792A0" />
      <path d="M -196 -110 L -120 -116 H 196 V -84 H -196 Z" fill="#fff" />
      <rect x={-190} y={-142} width={92} height={36} rx={15} fill="#F6F8FA" stroke="#DCE4EA" strokeWidth={3} />
      {children}
      <path d="M -84 -134 Q 60 -160 196 -124 V -72 H -84 Z" fill="#6EC0C8" />
      <path d="M -84 -134 L -60 -136 V -72 H -84 Z" fill="#fff" />
      <path d="M -250 0 V -290 M -274 0 H -226" stroke="#A3AEBC" strokeWidth={7} />
      <path d="M -266 -292 H -234 L -238 -236 H -262 Z" fill="#CDEAF2" />
      <path d={`M -250 -236 Q -240 -170 -170 -130`} stroke="#CDEAF2" strokeWidth={4} fill="none" />
      <circle cx={-250} cy={-234 + ((f * 2) % 40)} r={3} fill="#7FC0E0" />
    </G>
  );
};
export const Wheelchair: React.FC<P> = ({ c = "#3A7AB0", ...p }) => (
  <G {...p} w={90}>
    <path
      d="M -56 -210 H -84 M -56 -210 V -90 H 40 L 60 -24 H 90"
      stroke="#5E6874"
      strokeWidth={10}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x={-56} y={-196} width={17} height={98} rx={6} fill={c} />
    <rect x={-54} y={-108} width={104} height={19} rx={7} fill={c} />
    <path d="M -46 -146 H 30 V -108" stroke="#5E6874" strokeWidth={9} fill="none" />
    <circle cx={-20} cy={-64} r={60} fill="none" stroke="#2B2E38" strokeWidth={11} />
    {range(6).map((i) => (
      <path key={i} d="M 0 -56 V 56" stroke="#A3AEBC" strokeWidth={3} transform={`translate(-20 -64) rotate(${i * 30})`} />
    ))}
    <circle cx={-20} cy={-64} r={9} fill="#5E6874" />
    <circle cx={62} cy={-16} r={16} fill="none" stroke="#2B2E38" strokeWidth={8} />
  </G>
);
export const Syringe: React.FC<P> = ({ c = "#6EC88A", ...p }) => (
  <G {...p}>
    <path d="M 0 0 V -60" stroke="#8792A0" strokeWidth={5} />
    <path d="M -9 -58 H 9 L 15 -78 H -15 Z" fill="#8792A0" />
    <rect x={-24} y={-210} width={48} height={134} rx={7} fill="#DDF0F6" />
    <rect x={-24} y={-150} width={48} height={74} rx={5} fill={c} />
    <path d="M 24 -190 h -14 M 24 -166 h -14 M 24 -142 h -14 M 24 -118 h -14 M 24 -94 h -14" stroke="#5E6874" strokeWidth={4} />
    <rect x={-38} y={-220} width={76} height={13} rx={5} fill="#8792A0" />
    <path d="M 0 -152 V -270" stroke="#A3AEBC" strokeWidth={13} />
    <rect x={-30} y={-282} width={60} height={15} rx={6} fill="#8792A0" />
  </G>
);
export const PillBottle: React.FC<P> = ({ c = "#F2923E", ...p }) => (
  <G {...p} w={52}>
    <rect x={-46} y={-124} width={92} height={124} rx={12} fill={c} />
    <Dark d="M 16 -124 H 36 Q 46 -124 46 -112 V -12 Q 46 0 34 0 H 16 Z" />
    <rect x={-52} y={-156} width={104} height={36} rx={7} fill="#F6F8FA" />
    <rect x={-46} y={-92} width={92} height={62} fill="#fff" />
    <path d="M -34 -76 H 20 M -34 -60 H 32 M -34 -44 H 6" stroke="#8792A0" strokeWidth={5} />
    <g transform="translate(86 -12) rotate(-18)">
      <rect x={-26} y={-11} width={52} height={22} rx={11} fill="#fff" />
      <path d="M 0 -11 H 15 A 11 11 0 0 1 15 11 H 0 Z" fill="#E8553E" />
    </g>
  </G>
);
export const FirstAidKit: React.FC<P> = (p) => (
  <G {...p} w={100}>
    <path d="M -34 -138 V -160 H 34 V -138" stroke="#A8281E" strokeWidth={13} fill="none" />
    <rect x={-104} y={-140} width={208} height={140} rx={15} fill="#D8322E" />
    <Dark d="M 50 -140 H 90 Q 104 -140 104 -126 V -14 Q 104 0 90 0 H 50 Z" />
    <circle cy={-70} r={46} fill="#fff" />
    <path d="M -11 -100 H 11 V -81 H 30 V -59 H 11 V -40 H -11 V -59 H -30 V -81 H -11 Z" fill="#D8322E" />
  </G>
);
export const HeartMonitor: React.FC<P & { flat?: boolean }> = ({ flat, ...p }) => {
  const f = useCurrentFrame();
  const w = (f * 5) % 230;
  const pts = range(47).map((i) => {
    const x = i * 5;
    const k = x % 78;
    const y = flat ? 0 : k > 34 && k < 40 ? -52 : k >= 40 && k < 46 ? 30 : k > 18 && k < 26 ? -9 : 0;
    return `${-115 + x},${-250 + y}`;
  });
  return (
    <G {...p} w={90}>
      <path d="M 0 -170 V -20 M -60 0 L 0 -26 L 60 0" stroke="#8792A0" strokeWidth={11} fill="none" />
      <rect x={-140} y={-340} width={280} height={176} rx={15} fill="#DCE4EA" />
      <rect x={-124} y={-324} width={248} height={128} rx={6} fill="#12241E" />
      <polyline points={pts.join(" ")} fill="none" stroke={flat ? "#FF5A4E" : "#5EF08A"} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-115 + w} y={-322} width={26} height={124} fill="#12241E" />
      <circle cx={-100} cy={-180} r={7} fill="#6EB84A" />
      <circle cx={-76} cy={-180} r={7} fill="#E8553E" />
    </G>
  );
};
export const SkeletonModel: React.FC<P> = (p) => (
  <G {...p} w={60}>
    <path d="M 0 0 H -40 M 0 0 H 40 M 0 0 V -400" stroke="#5E6874" strokeWidth={7} />
    <g fill="none" stroke="#F6F0E0" strokeWidth={12} strokeLinecap="round">
      <path d="M 0 -318 V -170" />
      <path d="M -44 -304 H 44" strokeWidth={10} />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M 0 ${-292 + i * 21} Q ${-44 + i * 3} ${-298 + i * 21} ${-40 + i * 4} ${-272 + i * 21} M 0 ${-292 + i * 21} Q ${44 - i * 3} ${-298 + i * 21} ${40 - i * 4} ${-272 + i * 21}`}
          strokeWidth={7}
        />
      ))}
      <path d="M -46 -300 L -64 -230 L -58 -162 M 46 -300 L 64 -230 L 58 -162 M -22 -160 L -28 -86 L -26 -14 M 22 -160 L 28 -86 L 26 -14" />
    </g>
    <path
      d="M -34 -178 Q 0 -190 34 -178 Q 30 -146 0 -146 Q -30 -146 -34 -178 Z M -40 -16 h 24 v 12 h -30 Z M 40 -16 h -24 v 12 h 30 Z"
      fill="#F6F0E0"
    />
    <path d="M -40 -366 Q -40 -416 0 -416 Q 40 -416 40 -366 Q 36 -344 22 -342 V -324 H -22 V -342 Q -36 -344 -40 -366 Z" fill="#FBF6E8" />
    <circle cx={-15} cy={-368} r={11} fill="#33292A" />
    <circle cx={15} cy={-368} r={11} fill="#33292A" />
    <path d="M 0 -356 l -6 11 h 12 Z M -12 -338 v 12 M 0 -338 v 12 M 12 -338 v 12" fill="#33292A" stroke="#33292A" strokeWidth={2.5} />
  </G>
);

/* ------------------------------------------------------------ money, crime */
export const CashStack: React.FC<P & { n?: number }> = ({ n = 4, ...p }) => (
  <G {...p} w={110}>
    {range(n).map((i) => (
      <g key={i} transform={`translate(${((i * 13) % 9) - 4} ${-i * 32})`}>
        <rect x={-100} y={-31} width={200} height={30} rx={3} fill="#4F9A62" />
        <path d="M -96 -22 H 96 M -96 -14 H 96 M -96 -7 H 96" stroke="#3A7A4C" strokeWidth={2} />
        <rect x={-24} y={-31} width={48} height={30} fill="#F4E8C0" />
      </g>
    ))}
    <g transform={`translate(0 ${-n * 32})`}>
      <path d="M -100 0 L -76 -34 H 116 L 100 0 Z" fill="#6EBE82" />
      <ellipse cx={10} cy={-17} rx={26} ry={11} fill="#A8DDB4" />
    </g>
  </G>
);
export const MoneyBag: React.FC<P & { sign?: string }> = ({ sign = "$", c = "#C89A5A", ...p }) => (
  <G {...p} w={80}>
    <path d="M -26 -150 Q -48 -184 -30 -190 Q 0 -176 30 -190 Q 48 -184 26 -150 Z" fill={c} />
    <path d="M -26 -148 Q -96 -96 -84 -30 Q -76 0 0 0 Q 76 0 84 -30 Q 96 -96 26 -148 Z" fill={c} />
    <Dark d="M 26 -148 Q 96 -96 84 -30 Q 76 0 10 0 Q 62 -60 26 -148 Z" />
    <rect x={-32} y={-158} width={64} height={14} rx={6} fill="#7A4E2C" />
    <text y={-42} textAnchor="middle" fontFamily={FONTS.display} fontSize={76} fill="#5A7A34">
      {sign}
    </text>
  </G>
);
export const GoldBars: React.FC<P> = (p) => (
  <G {...p} w={130}>
    {[
      [-66, 0],
      [66, 0],
      [0, -48],
    ].map(([x, y]) => (
      <g key={`${x}`} transform={`translate(${x} ${y})`}>
        <path d="M -62 0 L -46 -46 H 46 L 62 0 Z" fill="#E8AE2E" />
        <path d="M -46 -46 L -36 -58 H 56 L 46 -46 Z" fill="#FFE28A" />
        <path d="M 46 -46 L 56 -58 L 72 -10 L 62 0 Z" fill="#B8821E" />
        <rect x={-26} y={-32} width={52} height={17} rx={3} fill="none" stroke="#B8821E" strokeWidth={4} />
      </g>
    ))}
  </G>
);
export const TreasureChest: React.FC<P & { open?: number }> = ({ open = 1, ...p }) => (
  <G {...p} w={140}>
    <g transform={`translate(0 ${-96 - open * 50}) scale(1 ${1 - open * 0.25})`}>
      <path d="M -130 0 V -20 Q -126 -90 0 -92 Q 126 -90 130 -20 V 0 Z" fill="#7A4626" />
      <path d="M -84 -78 V 0 H -62 V -86 Z M 84 -78 V 0 H 62 V -86 Z" fill="#E8B23A" />
    </g>
    {open > 0.2 ? (
      <g>
        <path d="M -124 -96 V -128 H 124 V -96 Z" fill="#33201A" />
        {range(16).map((i) => (
          <circle
            key={i}
            cx={-108 + i * 14.5}
            cy={-102 - (i % 4) * 10}
            r={15}
            fill={i % 3 ? "#F6C83A" : "#FFE27A"}
            stroke="#C8922A"
            strokeWidth={3}
          />
        ))}
        <path d="M 30 -140 L 48 -156 L 66 -140 L 48 -112 Z" fill="#4FC0E8" />
        <path d="M -60 -140 L -46 -152 L -32 -140 L -46 -118 Z" fill="#E8446A" />
      </g>
    ) : null}
    <rect x={-134} y={-100} width={268} height={100} rx={7} fill="#8E5430" />
    <path d="M -134 -66 H 134 M -134 -32 H 134" stroke="#6E3E20" strokeWidth={5} />
    <path d="M -84 -100 V 0 H -60 V -100 Z M 84 -100 V 0 H 60 V -100 Z" fill="#E8B23A" />
    <rect x={-24} y={-108} width={48} height={50} rx={7} fill="#F6C83A" />
    <path d="M 0 -92 m -7 0 a 7 7 0 1 1 14 0 l -3 20 h -8 Z" fill="#33201A" />
  </G>
);
export const Diamond: React.FC<P> = ({ c = "#5EC8E8", ...p }) => {
  const f = useCurrentFrame();
  const k = Math.max(0, Math.sin(f * 0.08));
  return (
    <G {...p}>
      <path d="M -60 -130 H 60 L 96 -90 L 0 0 L -96 -90 Z" fill={c} />
      <path d="M -60 -130 L -36 -90 L -96 -90 Z M 60 -130 L 96 -90 H 36 Z M 0 -130 L 36 -90 H -36 Z" fill={shade(c, 1.24)} />
      <path d="M 36 -90 H 96 L 0 0 Z" fill={shade(c, 0.76)} />
      <path d="M -36 -90 H 36 L 0 0 Z" fill="#fff" opacity={0.35} />
      <path d="M 0 -30 Q 4 -4 30 0 Q 4 4 0 30 Q -4 4 -30 0 Q -4 -4 0 -30 Z" fill="#fff" transform={`translate(66 -134) scale(${k})`} />
    </G>
  );
};
export const Handcuffs: React.FC<P> = (p) => (
  <G {...p}>
    <path d="M -24 -60 H 24" stroke="#8792A0" strokeWidth={12} strokeDasharray="13 6" />
    <circle cx={-76} cy={-62} r={46} fill="none" stroke="#C3CBD4" strokeWidth={17} />
    <circle cx={76} cy={-62} r={46} fill="none" stroke="#A3AEBC" strokeWidth={17} />
    <rect x={-46} y={-82} width={26} height={40} rx={6} fill="#8792A0" />
    <rect x={20} y={-82} width={26} height={40} rx={6} fill="#6E7886" />
  </G>
);
export const Padlock: React.FC<P & { open?: boolean }> = ({ open, c = "#E8AE2E", ...p }) => (
  <G {...p} w={64}>
    <path
      d="M -38 -100 V -144 Q -38 -186 0 -186 Q 38 -186 38 -144 V -100"
      stroke="#A3AEBC"
      strokeWidth={19}
      fill="none"
      transform={open ? "rotate(-28 -38 -100)" : undefined}
    />
    <rect x={-66} y={-108} width={132} height={108} rx={15} fill={c} />
    <Dark d="M 26 -108 H 52 Q 66 -108 66 -94 V -14 Q 66 0 52 0 H 26 Z" />
    <circle cy={-62} r={14} fill="#33292A" />
    <path d="M -6 -58 H 6 L 10 -26 H -10 Z" fill="#33292A" />
  </G>
);
export const KeyGold: React.FC<P> = ({ c = "#F4C23E", ...p }) => (
  <G {...p}>
    <path
      fillRule="evenodd"
      d="M -110 -50 A 44 44 0 1 1 -24 -62 L 110 -62 V -38 H 96 V -14 H 76 V -38 H 62 V -20 H 42 V -38 H -24 A 44 44 0 0 1 -110 -50 Z M -88 -50 a 20 20 0 1 0 40 0 a 20 20 0 1 0 -40 0 Z"
      fill={c}
    />
    <path d="M -24 -44 H 110 V -38 H 96 V -14 H 90 V -38 H -24 Z" fill="#000" opacity={0.14} />
  </G>
);
export const BankSafe: React.FC<P & { open?: boolean }> = ({ open, c = "#5E6E82", ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={150}>
      <rect x={-140} y={-280} width={280} height={264} rx={11} fill={shade(c, 0.7)} />
      <rect x={-116} y={-256} width={232} height={216} rx={7} fill={open ? "#1E2028" : c} />
      {open ? (
        <g>
          <rect x={-116} y={-150} width={232} height={8} fill="#4A5260" />
          {[-70, 0, 70].map((x) => (
            <rect key={x} x={x - 28} y={-190} width={56} height={40} fill="#6EBE82" />
          ))}
          {range(6).map((i) => (
            <rect
              key={i}
              x={-106 + (i % 3) * 70}
              y={-66 - Math.floor(i / 3) * 26}
              width={62}
              height={24}
              fill="#F4C23E"
              stroke="#B8821E"
              strokeWidth={3}
            />
          ))}
        </g>
      ) : (
        <g>
          <circle cy={-148} r={52} fill="#DCE4EA" />
          <g transform={`translate(0 -148) rotate(${Math.sin(f * 0.04) * 90})`}>
            {range(12).map((i) => (
              <path key={i} d="M 0 -48 V -38" stroke="#33404E" strokeWidth={5} transform={`rotate(${i * 30})`} />
            ))}
            <circle r={26} fill="#8792A0" />
            <path d="M 0 -22 V 0" stroke="#E8322A" strokeWidth={7} strokeLinecap="round" />
          </g>
          <rect x={72} y={-170} width={15} height={48} rx={6} fill="#DCE4EA" />
        </g>
      )}
      <path d="M -116 -16 h 36 v 16 h -36 Z M 116 -16 h -36 v 16 h 36 Z" fill="#2B2E38" />
    </G>
  );
};
export const CashMachine: React.FC<P> = (p) => (
  <G {...p} w={104}>
    <path d="M -96 0 V -370 Q -96 -390 -76 -390 H 76 Q 96 -390 96 -370 V 0 Z" fill="#3A7AB0" />
    <Dark d="M 50 -390 H 76 Q 96 -390 96 -370 V 0 H 50 Z" />
    <rect x={-74} y={-372} width={148} height={40} rx={6} fill="#fff" />
    <text y={-341} textAnchor="middle" fontFamily={FONTS.display} fontSize={33} letterSpacing={6} fill="#24406E">
      ATM
    </text>
    <rect x={-64} y={-316} width={128} height={90} rx={5} fill="#12243A" />
    <path d="M -50 -294 H 40 M -50 -274 H 20 M -50 -254 H 32" stroke="#7FE0A8" strokeWidth={7} />
    <path d="M -80 -206 H 80 L 90 -150 H -90 Z" fill="#DCE4EA" />
    {range(12).map((i) => (
      <rect key={i} x={-60 + (i % 4) * 24} y={-200 + Math.floor(i / 4) * 16} width={19} height={11} rx={2} fill="#5E6874" />
    ))}
    <rect x={46} y={-190} width={28} height={7} fill="#1E2028" />
    <rect x={-56} y={-126} width={112} height={15} rx={4} fill="#1E2028" />
    <rect x={-44} y={-118} width={88} height={36} fill="#6EBE82" />
    <circle cy={-100} r={11} fill="#A8DDB4" />
  </G>
);
export const EnvelopeSealed: React.FC<P> = ({ c = "#F4E8CC", ...p }) => (
  <G {...p}>
    <rect x={-110} y={-146} width={220} height={146} rx={5} fill={c} />
    <path d="M -110 0 L -20 -84 M 110 0 L 20 -84" stroke={shade(c, 0.76)} strokeWidth={4} />
    <path d="M -110 -142 L 0 -56 L 110 -142 Q 108 -146 104 -146 H -104 Z" fill={shade(c, 0.9)} />
    <circle cy={-66} r={22} fill="#B8282E" />
    <circle cy={-66} r={13} fill="#D8444A" />
  </G>
);
export const CartoonBomb: React.FC<P & { lit?: boolean }> = ({ lit = true, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={70}>
      <circle cy={-74} r={74} fill="#2B2E38" />
      <Lite d="M -48 -92 Q -40 -128 -8 -130 Q -34 -112 -34 -84 Z" />
      <rect x={16} y={-164} width={38} height={26} rx={5} fill="#4A5260" transform="rotate(24 34 -150)" />
      <path d="M 42 -164 Q 60 -204 92 -184" stroke="#C89A5A" strokeWidth={7} fill="none" />
      {lit ? (
        <g transform={`translate(94 -184) rotate(${f * 20}) scale(${0.8 + (f % 6) * 0.06})`}>
          {range(8).map((i) => (
            <path key={i} d="M -5 0 L 0 -28 L 5 0 Z" fill={i % 2 ? "#FFD25A" : "#FF7A2E"} transform={`rotate(${i * 45})`} />
          ))}
        </g>
      ) : null}
    </G>
  );
};
export const Fingerprint: React.FC<P> = ({ c = "#3A4A6A", ...p }) => (
  <G {...p}>
    <g fill="none" stroke={c} strokeWidth={9} strokeLinecap="round">
      <path d="M -8 -20 Q -30 -90 0 -96 Q 26 -94 14 -30" />
      <path d="M -34 -24 Q -56 -124 0 -126 Q 54 -122 38 -24" />
      <path d="M -60 -34 Q -78 -154 0 -156 Q 78 -152 62 -40" />
      <path d="M -78 -72 Q -86 -184 0 -186 Q 86 -182 82 -84" />
      <path d="M 2 -66 V -4" />
    </g>
  </G>
);
export const EvidenceBag: React.FC<P & { children?: React.ReactNode }> = ({ children, ...p }) => (
  <G {...p}>
    <rect x={-90} y={-230} width={180} height={230} rx={7} fill="#DDEBF2" opacity={0.85} />
    <rect x={-90} y={-230} width={180} height={50} fill="#D8322E" />
    <text y={-194} textAnchor="middle" fontFamily={FONTS.display} fontSize={34} fill="#fff" letterSpacing={2}>
      EVIDENCE
    </text>
    <g transform="translate(0 -40) scale(0.7)">{children ?? <KeyGold />}</g>
    <Lite d="M -70 -170 L -20 -170 L -60 -20 H -76 Z" />
  </G>
);
export const EvidenceMarker: React.FC<P & { n?: number }> = ({ n = 1, ...p }) => (
  <G {...p} w={40}>
    <path d="M -40 0 L -26 -86 H 26 L 40 0 Z" fill="#F4C62E" />
    <Dark d="M 10 -86 H 26 L 40 0 H 16 Z" />
    <text y={-20} textAnchor="middle" fontFamily={FONTS.display} fontSize={58} fill="#24262E">
      {n}
    </text>
  </G>
);

/* -------------------------------------------------------- sport, celebrate */
export const SoccerBall: React.FC<P> = ({ r = 0, ...p }) => (
  <g transform={at(p)}>
    <g transform={`translate(0 -60) rotate(${r})`}>
      <circle r={60} fill="#fff" />
      <path
        d="M 0 -20 L 19 -6 L 12 17 H -12 L -19 -6 Z M 0 -60 L 16 -57 L 0 -42 L -16 -57 Z M 57 -18 L 56 14 L 41 -10 Z M -57 -18 L -56 14 L -41 -10 Z M 35 49 L 14 58 L 26 38 Z M -35 49 L -14 58 L -26 38 Z"
        fill="#24262E"
      />
      <path d="M 0 -20 V -42 M 19 -6 L 41 -10 M 12 17 L 26 38 M -12 17 L -26 38 M -19 -6 L -41 -10" stroke="#24262E" strokeWidth={4} />
    </g>
  </g>
);
export const Basketball: React.FC<P> = ({ r = 0, ...p }) => (
  <g transform={at(p)}>
    <g transform={`translate(0 -60) rotate(${r})`}>
      <circle r={60} fill="#E8782E" />
      <path d="M -60 0 H 60 M 0 -60 V 60 M -42 -42 Q -10 0 -42 42 M 42 -42 Q 10 0 42 42" stroke="#33201A" strokeWidth={5} fill="none" />
    </g>
  </g>
);
export const Trophy: React.FC<P & { label?: string }> = ({ label = "1", c = "#F4C23E", ...p }) => (
  <G {...p} w={70}>
    <path
      d="M -56 -210 Q -112 -206 -96 -152 Q -80 -120 -40 -122 M 56 -210 Q 112 -206 96 -152 Q 80 -120 40 -122"
      stroke={shade(c, 0.8)}
      strokeWidth={14}
      fill="none"
    />
    <path d="M -64 -230 H 64 Q 62 -110 14 -96 V -56 H -14 V -96 Q -62 -110 -64 -230 Z" fill={c} />
    <Dark d="M 24 -230 H 64 Q 62 -110 14 -96 V -56 H 4 Q 40 -140 24 -230 Z" />
    <text y={-150} textAnchor="middle" fontFamily={FONTS.display} fontSize={64} fill="#8A5A14">
      {label}
    </text>
    <path d="M -40 -56 H 40 L 48 -40 H -48 Z" fill={shade(c, 0.8)} />
    <rect x={-60} y={-42} width={120} height={42} rx={5} fill="#5A3420" />
  </G>
);
export const Medal: React.FC<P & { label?: string }> = ({ label = "1", c = "#F4C23E", ...p }) => (
  <G {...p}>
    <path d="M -50 -230 H -10 L 20 -110 L -10 -100 Z" fill="#3A7AB0" />
    <path d="M 50 -230 H 10 L -20 -110 L 10 -100 Z" fill="#D8322E" />
    <circle cy={-60} r={60} fill={shade(c, 0.8)} />
    <circle cy={-60} r={48} fill={c} />
    <text y={-36} textAnchor="middle" fontFamily={FONTS.display} fontSize={68} fill="#8A5A14">
      {label}
    </text>
  </G>
);
export const Dumbbell: React.FC<P> = (p) => (
  <G {...p}>
    <rect x={-90} y={-54} width={180} height={17} fill="#8792A0" />
    <rect x={-112} y={-92} width={32} height={92} rx={7} fill="#33353F" />
    <rect x={-136} y={-76} width={28} height={60} rx={7} fill="#4A4E5C" />
    <rect x={80} y={-92} width={32} height={92} rx={7} fill="#33353F" />
    <rect x={108} y={-76} width={28} height={60} rx={7} fill="#4A4E5C" />
  </G>
);
export const GiftBox: React.FC<P> = ({ c = "#D8443E", ...p }) => (
  <G {...p} w={90}>
    <path d="M 0 -138 Q -70 -200 -76 -156 Q -74 -132 0 -138 Q 70 -200 76 -156 Q 74 -132 0 -138 Z" fill="#F4C64E" />
    <rect x={-80} y={-108} width={160} height={108} fill={c} />
    <Dark d="M 40 -108 H 80 V 0 H 40 Z" />
    <rect x={-92} y={-138} width={184} height={36} rx={5} fill={shade(c, 1.15)} />
    <rect x={-17} y={-138} width={34} height={138} fill="#F4C64E" />
  </G>
);
export const PartyBalloons: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  return (
    <G {...p}>
      {(
        [
          [-50, -300, "#E8553E"],
          [46, -320, "#4FA0D8"],
          [0, -380, "#F4C64E"],
        ] as const
      ).map(([x, y, c], i) => {
        const o = Math.sin(f * 0.05 + i) * 9;
        return (
          <g key={c}>
            <path d={`M ${x + o} ${y + 66} Q ${x * 0.4} ${y * 0.4} 0 0`} stroke="#fff" strokeWidth={3} fill="none" />
            <g transform={`translate(${x + o} ${y})`}>
              <path d="M -7 70 H 7 L 0 58 Z" fill={shade(c, 0.8)} />
              <ellipse rx={48} ry={60} fill={c} />
              <Lite d="M -28 -14 Q -24 -42 -4 -44 Q -18 -28 -18 -8 Z" o={0.5} />
            </g>
          </g>
        );
      })}
    </G>
  );
};
export const ChristmasTree: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={110}>
      <rect x={-17} y={-46} width={34} height={46} fill="#6E4426" />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M ${-120 + i * 28} ${-36 - i * 96} L 0 ${-200 - i * 88} L ${120 - i * 28} ${-36 - i * 96} Q 0 ${-10 - i * 96} ${-120 + i * 28} ${-36 - i * 96} Z`}
          fill={["#2F7A46", "#388A50", "#44995C"][i]}
        />
      ))}
      {range(16).map((i) => {
        const r = Math.floor(i / 4);
        const w = 88 - r * 22;
        return (
          <circle
            key={i}
            cx={-w + ((i % 4) * w * 2) / 3}
            cy={-54 - r * 74 + (i % 2) * 11}
            r={9}
            fill={(Math.floor(f / 14) + i) % 3 ? ["#E8553E", "#F4C64E", "#4FA0D8", "#F28AB0"][i % 4] : "#FFF6D0"}
          />
        );
      })}
      <path d="M 0 -424 L 11 -396 L 40 -394 L 17 -376 L 25 -348 L 0 -364 L -25 -348 L -17 -376 L -40 -394 L -11 -396 Z" fill="#FFD25A" />
    </G>
  );
};
export const Snowman: React.FC<P> = ({ c = "#D8443E", ...p }) => (
  <G {...p} w={90}>
    <circle cy={-70} r={78} fill="#F6FAFD" />
    <circle cy={-178} r={56} fill="#F6FAFD" />
    <circle cy={-262} r={42} fill="#FBFDFF" />
    <Dark d="M 30 -140 Q 84 -110 78 -70 Q 70 0 10 6 Q 60 -50 30 -140 Z" o={0.07} />
    <path
      d="M -50 -186 L -120 -226 M -100 -214 L -112 -244 M 50 -186 L 122 -220 M 104 -212 L 128 -198"
      stroke="#6E4A30"
      strokeWidth={8}
      strokeLinecap="round"
    />
    <path d="M -42 -236 Q 0 -212 42 -236 L 44 -216 Q 0 -190 -44 -216 Z M 20 -214 L 40 -150 L 14 -152 L 6 -206 Z" fill={c} />
    <circle cx={-14} cy={-272} r={6} fill="#24262E" />
    <circle cx={14} cy={-272} r={6} fill="#24262E" />
    <path d="M 0 -262 L 44 -252 L 0 -248 Z" fill="#F2802E" />
    <circle cy={-190} r={6} fill="#24262E" />
    <circle cy={-164} r={6} fill="#24262E" />
    <rect x={-52} y={-306} width={104} height={12} rx={5} fill="#24262E" />
    <rect x={-34} y={-362} width={68} height={60} fill="#24262E" />
    <rect x={-34} y={-320} width={68} height={13} fill={c} />
  </G>
);
export const Firework: React.FC<P & { at0?: number; every?: number }> = ({ c = "#FFD25A", at0 = 0, every = 70, ...p }) => {
  const f = useCurrentFrame();
  const t = ((((f - at0) % every) + every) % every) / every;
  const e = 1 - (1 - t) ** 3;
  return (
    <g transform={at(p)}>
      {range(16).map((i) => (
        <g key={i} transform={`rotate(${i * 22.5})`}>
          <path
            d={`M 0 ${-e * 70} V ${-e * 170}`}
            stroke={i % 2 ? c : "#F2607A"}
            strokeWidth={8 * (1 - t)}
            strokeLinecap="round"
            opacity={1 - t * t}
          />
          <circle cy={-e * 196} r={7 * (1 - t)} fill="#fff" />
        </g>
      ))}
    </g>
  );
};

/* -------------------------------------------------------- street, workshop */
export const Barrel: React.FC<P> = ({ c = "#A06C3E", ...p }) => (
  <G {...p} w={76}>
    <path d="M -58 0 Q -84 -80 -58 -160 H 58 Q 84 -80 58 0 Z" fill={c} />
    <Dark d="M 22 -160 H 58 Q 84 -80 58 0 H 26 Q 46 -80 22 -160 Z" />
    <path d="M -20 -160 Q -30 -80 -20 0 M 20 -160 Q 30 -80 20 0" stroke={shade(c, 0.74)} strokeWidth={4} fill="none" />
    <path d="M -66 -134 H 66 M -66 -26 H 66" stroke="#4A4E5C" strokeWidth={14} />
    <ellipse cy={-160} rx={58} ry={11} fill={shade(c, 1.2)} />
  </G>
);
export const WoodCrate: React.FC<P & { label?: string }> = ({ c = "#C8945A", label, ...p }) => (
  <G {...p} w={90}>
    <rect x={-80} y={-150} width={160} height={150} fill={c} />
    <path d="M -80 -112 H 80 M -80 -75 H 80 M -80 -38 H 80" stroke={shade(c, 0.76)} strokeWidth={4} />
    <path d="M -80 -20 L 60 -150 H 80 V -130 L -60 0 H -80 Z" fill={shade(c, 0.86)} />
    <path fillRule="evenodd" d="M -84 -154 H 84 V 4 H -84 Z M -64 -134 H 64 V -16 H -64 Z" fill={shade(c, 1.14)} />
    {label ? (
      <text y={-58} textAnchor="middle" fontFamily={FONTS.display} fontSize={40} fill="#6E2A1E" transform="rotate(-8 0 -74)">
        {label}
      </text>
    ) : null}
  </G>
);
export const TrafficCone: React.FC<P> = (p) => (
  <G {...p} w={60}>
    <rect x={-62} y={-16} width={124} height={16} rx={5} fill="#D9581E" />
    <path d="M -44 -16 L -10 -150 H 10 L 44 -16 Z" fill="#F2742E" />
    <path d="M -31 -66 L -23 -98 H 23 L 31 -66 Z" fill="#fff" />
    <Dark d="M 2 -150 H 10 L 44 -16 H 14 Z" />
  </G>
);
export const StopSign: React.FC<P & { text?: string }> = ({ text = "STOP", ...p }) => (
  <G {...p}>
    <rect x={-7} y={-240} width={14} height={240} fill="#8792A0" />
    <path d="M -34 -384 H 34 L 82 -336 V -268 L 34 -220 H -34 L -82 -268 V -336 Z" fill="#fff" />
    <path d="M -30 -374 H 30 L 72 -332 V -272 L 30 -230 H -30 L -72 -272 V -332 Z" fill="#D8322E" />
    <text y={-284} textAnchor="middle" fontFamily={FONTS.display} fontSize={56} fill="#fff">
      {text}
    </text>
  </G>
);
export const Signpost: React.FC<P & { a?: string; b?: string }> = ({ a = "THIS WAY", b = "THAT WAY", ...p }) => (
  <G {...p} w={40}>
    <rect x={-10} y={-330} width={20} height={330} fill="#7A4E2C" />
    <path d="M -30 -310 H 130 L 158 -280 L 130 -250 H -30 Z" fill="#C8945A" />
    <text x={56} y={-268} textAnchor="middle" fontFamily={FONTS.display} fontSize={34} fill="#4A2E1C">
      {a}
    </text>
    <path d="M 30 -230 H -130 L -158 -200 L -130 -170 H 30 Z" fill="#B87E48" />
    <text x={-54} y={-188} textAnchor="middle" fontFamily={FONTS.display} fontSize={34} fill="#4A2E1C">
      {b}
    </text>
  </G>
);
export const TrafficLight: React.FC<P & { on?: "red" | "amber" | "green" }> = ({ on = "red", ...p }) => (
  <G {...p}>
    <rect x={-8} y={-220} width={16} height={220} fill="#4A5260" />
    <rect x={-40} y={-400} width={80} height={186} rx={15} fill="#2B2E38" />
    {(
      [
        ["red", "#FF4A3E"],
        ["amber", "#FFC23E"],
        ["green", "#4AE07A"],
      ] as const
    ).map(([k, c], i) => (
      <g key={k}>
        {on === k ? <circle cy={-368 + i * 56} r={40} fill={c} opacity={0.3} /> : null}
        <circle cy={-368 + i * 56} r={22} fill={on === k ? c : "#4A4E5C"} />
      </g>
    ))}
  </G>
);
export const FireHydrant: React.FC<P> = ({ c = "#D8322E", ...p }) => (
  <G {...p} w={56}>
    <rect x={-46} y={-16} width={92} height={16} rx={5} fill={shade(c, 0.76)} />
    <rect x={-32} y={-120} width={64} height={106} fill={c} />
    <Dark d="M 10 -120 H 32 V -14 H 10 Z" />
    <path d="M -40 -118 Q -36 -164 0 -166 Q 36 -164 40 -118 Z" fill={shade(c, 1.1)} />
    <rect x={-10} y={-182} width={20} height={20} rx={4} fill="#F4C64E" />
    <rect x={-56} y={-96} width={26} height={30} rx={6} fill="#F4C64E" />
    <rect x={30} y={-96} width={26} height={30} rx={6} fill="#D9A22E" />
    <circle cy={-70} r={17} fill="#F4C64E" />
  </G>
);
export const PostBox: React.FC<P> = ({ c = "#3A6AB0", ...p }) => (
  <G {...p} w={56}>
    <path d="M -40 0 V -26 H -24 V 0 Z M 40 0 V -26 H 24 V 0 Z" fill="#2B3A5A" />
    <path d="M -56 -24 V -150 Q -56 -204 0 -204 Q 56 -204 56 -150 V -24 Z" fill={c} />
    <Dark d="M 20 -200 Q 56 -190 56 -150 V -24 H 20 Z" />
    <rect x={-38} y={-148} width={76} height={15} rx={5} fill="#1E2844" />
    <text y={-86} textAnchor="middle" fontFamily={FONTS.display} fontSize={34} fill="#fff">
      MAIL
    </text>
  </G>
);
export const ParkBench: React.FC<P> = ({ c = "#A06C3E", ...p }) => (
  <G {...p} w={170}>
    <path d="M -130 0 V -150 M 130 0 V -150 M -150 0 H -110 M 110 0 H 150" stroke="#33404E" strokeWidth={12} />
    {[-150, -122, -94].map((y) => (
      <rect key={y} x={-160} y={y} width={320} height={19} rx={5} fill={c} />
    ))}
    <rect x={-170} y={-70} width={340} height={19} rx={5} fill={shade(c, 1.14)} />
  </G>
);
export const TrashCan: React.FC<P> = (p) => (
  <G {...p} w={56}>
    <path d="M -48 -130 H 48 L 38 0 H -38 Z" fill="#8792A0" />
    <path d="M -26 -116 L -20 -10 M 0 -116 V -10 M 26 -116 L 20 -10" stroke="#5E6874" strokeWidth={7} />
    <rect x={-58} y={-148} width={116} height={19} rx={7} fill="#A3AEBC" />
    <path d="M -16 -148 V -162 H 16 V -148" stroke="#5E6874" strokeWidth={7} fill="none" />
  </G>
);
export const PhoneBooth: React.FC<P & { sign?: string }> = ({ c = "#C8282E", sign = "TELEPHONE", ...p }) => (
  <G {...p} w={90}>
    <path d="M -84 -400 Q 0 -446 84 -400 Z" fill={shade(c, 0.86)} />
    <rect x={-84} y={-402} width={168} height={402} fill={c} />
    <rect x={-66} y={-390} width={132} height={32} fill="#FBF6E6" />
    <text y={-365} textAnchor="middle" fontFamily={FONTS.display} fontSize={25} fill="#24262E">
      {sign}
    </text>
    <rect x={-60} y={-340} width={120} height={300} fill="#A8D4E0" />
    {range(7).map((i) => (
      <path key={i} d={`M -60 ${-298 + i * 43} H 60`} stroke={c} strokeWidth={7} />
    ))}
    <path d="M -22 -340 V -40 M 22 -340 V -40" stroke={c} strokeWidth={7} />
    <rect x={-92} y={-14} width={184} height={14} fill={shade(c, 0.7)} />
  </G>
);
export const Ladder: React.FC<P & { h?: number }> = ({ h = 380, c = "#C8945A", ...p }) => (
  <G {...p}>
    <path d={`M -36 0 V ${-h} M 36 0 V ${-h}`} stroke={c} strokeWidth={13} strokeLinecap="round" />
    {range(Math.floor(h / 46)).map((i) => (
      <path key={i} d={`M -36 ${-30 - i * 46} H 36`} stroke={shade(c, 0.8)} strokeWidth={10} />
    ))}
  </G>
);
export const BucketPail: React.FC<P & { fill?: string }> = ({ c = "#A3AEBC", fill = "#5EB4D8", ...p }) => (
  <G {...p} w={54}>
    <path d="M -54 -96 Q 0 -190 54 -96" stroke="#5E6874" strokeWidth={6} fill="none" />
    <path d="M -56 -100 H 56 L 42 0 H -42 Z" fill={c} />
    <Dark d="M 20 -100 H 56 L 42 0 H 14 Z" />
    <ellipse cy={-100} rx={56} ry={12} fill={shade(c, 0.76)} />
    <ellipse cy={-98} rx={48} ry={8} fill={fill} />
  </G>
);
export const Toolbox: React.FC<P> = ({ c = "#D8443E", ...p }) => (
  <G {...p} w={110}>
    <path d="M -44 -106 V -136 H 44 V -106" stroke="#33353F" strokeWidth={13} fill="none" />
    <path d="M -112 -78 L -92 -108 H 92 L 112 -78 Z" fill={shade(c, 1.12)} />
    <rect x={-112} y={-80} width={224} height={80} rx={5} fill={c} />
    <rect x={-20} y={-92} width={40} height={30} rx={5} fill="#F4C64E" />
    <path d="M -112 -34 H 112" stroke={shade(c, 0.7)} strokeWidth={5} />
  </G>
);
export const Anvil: React.FC<P> = (p) => (
  <G {...p} w={100}>
    <path
      d="M -120 -130 Q -60 -106 -50 -106 V -132 H 96 V -92 Q 40 -88 36 -50 H 60 L 76 0 H -76 L -60 -50 H -30 Q -34 -86 -60 -92 Q -100 -100 -120 -130 Z"
      fill="#4A5260"
    />
    <rect x={-50} y={-138} width={150} height={13} rx={3} fill="#6E7886" />
  </G>
);
export const Gears: React.FC<P & { speed?: number }> = ({ speed = 1, c = "#8792A0", ...p }) => {
  const f = useCurrentFrame();
  const gear = (r: number, n: number, col: string) => (
    <g>
      <path
        fillRule="evenodd"
        d={`${range(n * 2)
          .map((i) => {
            const a0 = ((i - 0.25) * Math.PI) / n;
            const a1 = ((i + 0.25) * Math.PI) / n;
            const R = i % 2 ? r : r + 17;
            return `${i ? "L" : "M"} ${Math.cos(a0) * R} ${Math.sin(a0) * R} L ${Math.cos(a1) * R} ${Math.sin(a1) * R}`;
          })
          .join(" ")} Z M ${r * 0.34} 0 A ${r * 0.34} ${r * 0.34} 0 1 0 ${-r * 0.34} 0 A ${r * 0.34} ${r * 0.34} 0 1 0 ${r * 0.34} 0 Z`}
        fill={col}
      />
    </g>
  );
  return (
    <G {...p}>
      <g transform={`translate(-50 -90) rotate(${f * speed})`}>{gear(72, 12, c)}</g>
      <g transform={`translate(74 -58) rotate(${-f * speed * 1.5 + 11})`}>{gear(44, 8, "#E8A23C")}</g>
      <g transform={`translate(60 -166) rotate(${-f * speed * 1.5 + 4})`}>{gear(36, 8, "#C8704A")}</g>
    </G>
  );
};
export const Hourglass: React.FC<P & { k?: number }> = ({ k, ...p }) => {
  const f = useCurrentFrame();
  const t = k ?? (f % 300) / 300;
  return (
    <G {...p} w={62}>
      <path
        d="M -48 -204 H 48 Q 48 -140 10 -108 Q 48 -76 48 -12 H -48 Q -48 -76 -10 -108 Q -48 -140 -48 -204 Z"
        fill="#DDF0F6"
        opacity={0.9}
      />
      <path
        d={`M ${-42 + t * 30} ${-184 + t * 66} H ${42 - t * 30} Q 34 -136 6 -110 H -6 Q -34 -136 ${-42 + t * 30} ${-184 + t * 66} Z`}
        fill="#F0C05A"
      />
      <path d={`M -44 -14 Q -30 ${-20 - t * 60} 0 ${-22 - t * 66} Q 30 ${-20 - t * 60} 44 -14 Z`} fill="#F0C05A" />
      {t < 1 ? <path d="M 0 -110 V -16" stroke="#F0C05A" strokeWidth={5} /> : null}
      <rect x={-62} y={-220} width={124} height={19} rx={6} fill="#8E5030" />
      <rect x={-62} y={-18} width={124} height={18} rx={6} fill="#8E5030" />
      <path d="M -54 -202 V -18 M 54 -202 V -18" stroke="#A86A40" strokeWidth={8} />
    </G>
  );
};
export const JusticeScales: React.FC<P & { tilt?: number }> = ({ tilt = 0, c = "#D9A83A", ...p }) => {
  const t = tilt * 14;
  const y = Math.sin((t * Math.PI) / 180) * 120;
  return (
    <G {...p} w={76}>
      <path d="M -66 0 Q 0 -40 66 0 Z" fill={shade(c, 0.8)} />
      <rect x={-9} y={-270} width={18} height={254} fill={c} />
      <circle cy={-278} r={17} fill={shade(c, 1.15)} />
      <path
        d="M -124 0 Q -60 -20 0 0 Q 60 -20 124 0"
        stroke={c}
        strokeWidth={12}
        fill="none"
        transform={`translate(0 -248) rotate(${t})`}
      />
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 122} ${-248 + s * y})`}>
          <path d="M 0 0 L -44 100 M 0 0 L 44 100" stroke={shade(c, 0.8)} strokeWidth={4} />
          <path d="M -54 100 H 54 Q 44 134 0 134 Q -44 134 -54 100 Z" fill={c} />
        </g>
      ))}
    </G>
  );
};
export const Magnet: React.FC<P> = (p) => (
  <G {...p}>
    <path d="M -76 0 V -90 Q -76 -170 0 -170 Q 76 -170 76 -90 V 0 H 32 V -90 Q 32 -126 0 -126 Q -32 -126 -32 -90 V 0 Z" fill="#D8322E" />
    <path d="M -76 0 V -38 H -32 V 0 Z M 32 0 V -38 H 76 V 0 Z" fill="#DCE4EA" />
  </G>
);
export const Compass: React.FC<P & { r?: number }> = ({ r = 30, ...p }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(p)}>
      <g transform="translate(0 -90)">
        <circle r={90} fill="#C8922A" />
        <circle r={74} fill="#FBF6E6" />
        {(["N", "E", "S", "W"] as const).map((t, i) => (
          <text
            key={t}
            x={Math.sin(i * 1.571) * 55}
            y={-Math.cos(i * 1.571) * 55 + 10}
            textAnchor="middle"
            fontFamily={FONTS.serif}
            fontWeight={900}
            fontSize={28}
            fill="#5A3420"
          >
            {t}
          </text>
        ))}
        <g transform={`rotate(${r + Math.sin(f * 0.09) * 6})`}>
          <path d="M -10 0 L 0 -50 L 10 0 Z" fill="#D8322E" />
          <path d="M -10 0 L 0 50 L 10 0 Z" fill="#33404E" />
        </g>
        <circle r={6} fill="#C8922A" />
      </g>
    </g>
  );
};
export const AlarmClock: React.FC<P & { ring?: boolean; hour?: number }> = ({ ring, hour = 7, c = "#E8553E", ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} r={ring ? Math.sin(f * 1.6) * 5 : 0} w={64}>
      <path d="M -46 -24 L -62 0 M 46 -24 L 62 0" stroke="#33404E" strokeWidth={12} strokeLinecap="round" />
      <circle cx={-48} cy={-166} r={28} fill="#F4C64E" />
      <circle cx={48} cy={-166} r={28} fill="#F4C64E" />
      <circle cy={-86} r={78} fill={c} />
      <circle cy={-86} r={60} fill="#fff" />
      {range(12).map((i) => (
        <path key={i} d="M 0 -52 V -42" stroke="#33404E" strokeWidth={5} transform={`translate(0 -86) rotate(${i * 30})`} />
      ))}
      <path d="M 0 0 V -30" stroke="#33404E" strokeWidth={8} strokeLinecap="round" transform={`translate(0 -86) rotate(${hour * 30})`} />
      <path d="M 0 0 V -44" stroke="#33404E" strokeWidth={5} strokeLinecap="round" transform="translate(0 -86)" />
    </G>
  );
};
export const Suitcase: React.FC<P> = ({ c = "#A06C3E", ...p }) => (
  <G {...p} w={110}>
    <path d="M -32 -150 V -176 H 32 V -150" stroke="#5A3420" strokeWidth={12} fill="none" />
    <rect x={-114} y={-152} width={228} height={152} rx={13} fill={c} />
    <path d="M -74 -152 H -50 V 0 H -74 Z M 74 -152 H 50 V 0 H 74 Z" fill={shade(c, 0.72)} />
    <rect x={-34} y={-104} width={56} height={38} rx={4} fill="#4FA0D8" transform="rotate(-8 -6 -84)" />
    <circle cx={16} cy={-44} r={19} fill="#F4C64E" />
  </G>
);

/* --------------------------------------------------------- magic, spooky */
export const Cauldron: React.FC<P> = ({ c = "#6EDC6A", ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={110}>
      {range(5).map((i) => (
        <path
          key={i}
          d={`M ${-60 + i * 28} 0 Q ${-74 + i * 28} -22 ${-52 + i * 28 + Math.sin(f * 0.3 + i) * 5} -46 Q ${-34 + i * 28} -22 ${-40 + i * 28} 0 Z`}
          fill={i % 2 ? "#FF9F2E" : "#F0562E"}
        />
      ))}
      <path d="M -104 -150 Q -120 -26 0 -22 Q 120 -26 104 -150 Z" fill="#33353F" />
      <Lite d="M -84 -130 Q -90 -66 -50 -46 Q -66 -90 -62 -130 Z" o={0.12} />
      <ellipse cy={-150} rx={112} ry={20} fill="#4A4E5C" />
      <ellipse cy={-150} rx={92} ry={13} fill={c} />
      {range(7).map((i) => {
        const t = ((f + i * 13) % 60) / 60;
        return <circle key={i} cx={-66 + i * 22} cy={-152 - t * 100} r={13 * (1 - t * 0.5)} fill={c} opacity={0.8 * (1 - t)} />;
      })}
    </G>
  );
};
export const CrystalBall: React.FC<P> = ({ c = "#8A6AE0", ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={66}>
      <path d="M -56 0 Q -50 -36 0 -36 Q 50 -36 56 0 Z" fill="#C8922A" />
      <circle cy={-104} r={78} fill={c} />
      <path
        d={`M -50 -90 Q -20 ${-130 + Math.sin(f * 0.06) * 14} 10 -100 T 56 -110 Q 50 -46 0 -42 Q -44 -46 -50 -90 Z`}
        fill="#fff"
        opacity={0.25}
      />
      <circle cx={-28} cy={-134} r={16} fill="#fff" opacity={0.6} />
      {range(4).map((i) => (
        <circle key={i} cx={-30 + i * 22} cy={-90 + Math.sin(f * 0.08 + i * 2) * 18} r={4} fill="#FFF6D0" />
      ))}
    </G>
  );
};
export const MagicLamp: React.FC<P & { smoke?: boolean }> = ({ smoke = true, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={90}>
      {smoke
        ? range(7).map((i) => (
            <circle
              key={i}
              cx={108 + Math.sin(f * 0.06 + i) * (i * 7)}
              cy={-94 - i * 30}
              r={10 + i * 6}
              fill="#B890F0"
              opacity={0.7 - i * 0.08}
            />
          ))
        : null}
      <path d="M -60 -76 Q -118 -104 -110 -58 Q -100 -34 -60 -44" stroke="#D9A02E" strokeWidth={12} fill="none" />
      <path d="M -74 -74 Q 0 -96 60 -74 Q 84 -74 100 -98 L 118 -92 Q 100 -40 50 -30 Q 0 -20 -50 -36 Q -76 -50 -74 -74 Z" fill="#F4C23E" />
      <path d="M -40 -84 Q 0 -128 40 -84 Z" fill="#E8AE2E" />
      <circle cy={-116} r={11} fill="#F4C23E" />
      <path d="M -24 -30 H 24 L 44 0 H -44 Z" fill="#D9A02E" />
    </G>
  );
};
export const PotionBottle: React.FC<P> = ({ c = "#C04AD0", ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} w={52}>
      <rect x={-13} y={-150} width={26} height={24} rx={4} fill="#B08050" />
      <path d="M -18 -132 H 18 V -104 Q 60 -88 60 -48 Q 58 0 0 0 Q -58 0 -60 -48 Q -60 -88 -18 -104 Z" fill="#DDF0F6" opacity={0.9} />
      <path d="M -58 -60 Q -20 -74 58 -60 Q 64 -4 0 -4 Q -64 -4 -58 -60 Z" fill={c} />
      {range(4).map((i) => (
        <circle key={i} cx={-26 + i * 17} cy={-20 - ((f + i * 9) % 32)} r={5} fill="#fff" opacity={0.5} />
      ))}
      <Lite d="M -44 -50 Q -40 -82 -18 -90 Q -30 -70 -30 -44 Z" o={0.5} />
    </G>
  );
};
export const Coffin: React.FC<P & { open?: number }> = ({ open = 0, c = "#6E4426", ...p }) => (
  <G {...p} w={90}>
    <path d="M -50 0 L -84 -260 L -44 -370 H 44 L 84 -260 L 50 0 Z" fill={open ? "#7A1E2E" : c} />
    <path d="M -50 0 L -84 -260 L -44 -370 H 44 L 84 -260 L 50 0 Z" fill="none" stroke={shade(c, 0.7)} strokeWidth={11} />
    <g transform={`translate(${open * 130} 0)`}>
      {open ? <path d="M -50 0 L -84 -260 L -44 -370 H 44 L 84 -260 L 50 0 Z" fill={c} stroke={shade(c, 0.7)} strokeWidth={8} /> : null}
      <path d="M -9 -300 H 9 V -250 H 40 V -232 H 9 V -140 H -9 V -232 H -40 V -250 H -9 Z" fill="#E8B23A" />
    </g>
  </G>
);
export const JackOLantern: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  const g = f % 40 > 34 ? "#F4A83E" : "#FFE27A";
  return (
    <G {...p} w={84}>
      <path d="M -8 -126 Q -14 -160 14 -166 L 22 -150 Q 8 -146 12 -124 Z" fill="#4F7A34" />
      {[
        [-46, 44],
        [46, 44],
        [-22, 42],
        [22, 42],
        [0, 40],
      ].map(([x, r], i) => (
        <ellipse key={i} cx={x} cy={-64} rx={r} ry={64} fill={i > 1 ? "#F2842E" : "#D96A1E"} />
      ))}
      <path
        d="M -54 -84 L -34 -108 L -16 -80 Z M 54 -84 L 34 -108 L 16 -80 Z M -60 -52 L -40 -44 L -32 -56 L -16 -40 L 0 -54 L 16 -40 L 32 -56 L 40 -44 L 60 -52 Q 40 -12 0 -12 Q -40 -12 -60 -52 Z"
        fill={g}
      />
    </G>
  );
};
export const Skull: React.FC<P & { talk?: number }> = ({ talk = 0, ...p }) => (
  <G {...p}>
    <path
      d={`M -34 ${-34 + talk * 14} H 34 V ${-10 + talk * 14} Q 30 ${4 + talk * 14} 0 ${4 + talk * 14} Q -30 ${4 + talk * 14} -34 ${-10 + talk * 14} Z`}
      fill="#E4DAC4"
    />
    <path d="M -76 -100 Q -76 -186 0 -186 Q 76 -186 76 -100 Q 74 -66 46 -58 V -30 H -46 V -58 Q -74 -66 -76 -100 Z" fill="#FBF6E8" />
    <circle cx={-32} cy={-98} r={22} fill="#2B2024" />
    <circle cx={32} cy={-98} r={22} fill="#2B2024" />
    <path d="M 0 -78 L -11 -56 H 11 Z" fill="#2B2024" />
    <path d="M -28 -44 V -30 M -10 -44 V -30 M 10 -44 V -30 M 28 -44 V -30" stroke="#2B2024" strokeWidth={5} />
  </G>
);
export const BonePile: React.FC<P> = (p) => (
  <G {...p} w={110}>
    {[
      [-50, -16, 8],
      [40, -14, -10],
      [-8, -36, 24],
      [10, -22, -30],
    ].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} fill={i % 2 ? "#EFE6D0" : "#FBF6E8"}>
        <rect x={-46} y={-8} width={92} height={16} rx={6} />
        <circle cx={-48} cy={-9} r={12} />
        <circle cx={-48} cy={9} r={12} />
        <circle cx={48} cy={-9} r={12} />
        <circle cx={48} cy={9} r={12} />
      </g>
    ))}
  </G>
);
