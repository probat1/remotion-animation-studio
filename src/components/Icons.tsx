import React from "react";
import { random, useCurrentFrame } from "remotion";
import { FONTS } from "../theme";
import { XY, at, range } from "./Shapes";
import { shade } from "./Wardrobe";

/* =============================================================================
 * Icons and comic marks, all centred on their origin and about 200 across.
 * Use them for reactions, lists, counters and punchlines.
 * ========================================================================== */
type P = XY & { c?: string; r?: number };
const G: React.FC<P & { children: React.ReactNode }> = ({ r = 0, children, c: _c, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`}>{children}</g>
);
const Letter: React.FC<{ t: string; c?: string; size?: number; y?: number }> = ({ t, c = "#fff", size = 150, y = 0.36 }) => (
  <text y={size * y} textAnchor="middle" fontFamily={FONTS.display} fontSize={size} fill={c}>
    {t}
  </text>
);

export const TickIcon: React.FC<P> = ({ c = "#3FAE62", ...p }) => (
  <G {...p}>
    <circle r={100} fill={c} />
    <path d="M -46 4 L -14 38 L 50 -36" stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </G>
);
export const CrossIcon: React.FC<P> = ({ c = "#E2362E", ...p }) => (
  <G {...p}>
    <circle r={100} fill={c} />
    <path d="M -38 -38 L 38 38 M 38 -38 L -38 38" stroke="#fff" strokeWidth={26} strokeLinecap="round" />
  </G>
);
export const QuestionIcon: React.FC<P> = ({ c = "#4A8AD8", ...p }) => (
  <G {...p}>
    <circle r={100} fill={c} />
    <Letter t="?" />
  </G>
);
export const ExclaimIcon: React.FC<P> = ({ c = "#F4B72E", ...p }) => (
  <G {...p}>
    <path d="M -16 -92 Q 0 -112 16 -92 L 112 74 Q 118 98 94 98 H -94 Q -118 98 -112 74 Z" fill={c} />
    <path d="M 0 -44 V 22" stroke="#33292A" strokeWidth={25} strokeLinecap="round" />
    <circle cy={62} r={14} fill="#33292A" />
  </G>
);
export const ArrowIcon: React.FC<P> = ({ c = "#E2362E", ...p }) => (
  <G {...p}>
    <path d="M -110 -28 H 20 V -76 L 116 0 L 20 76 V 28 H -110 Z" fill={c} />
  </G>
);
export const CurvedArrow: React.FC<P> = ({ c = "#E2362E", ...p }) => (
  <G {...p}>
    <path d="M -90 60 Q -70 -70 60 -50" stroke={c} strokeWidth={24} fill="none" strokeLinecap="round" />
    <path d="M 44 -100 L 112 -44 L 34 2 Z" fill={c} />
  </G>
);
export const StarIcon: React.FC<P> = ({ c = "#FFC83A", ...p }) => (
  <G {...p}>
    <path d="M 0 -104 L 30 -36 L 104 -30 L 48 18 L 66 92 L 0 52 L -66 92 L -48 18 L -104 -30 L -30 -36 Z" fill={c} />
    <path d="M 0 -104 L 30 -36 L 104 -30 L 48 18 L 66 92 L 0 52 Z" fill="#000" opacity={0.1} />
  </G>
);
export const Stars5: React.FC<P & { n?: number }> = ({ n = 3.5, ...p }) => (
  <G {...p}>
    {range(5).map((i) => {
      const k = Math.max(0, Math.min(1, n - i));
      return (
        <g key={i} transform={`translate(${-160 + i * 80} 0) scale(0.36)`}>
          <StarIcon c="#8792A0" />
          {k > 0 ? (
            <svg x={-104} y={-104} width={208 * k} height={208} viewBox={`-104 -104 ${208 * k} 208`}>
              <StarIcon />
            </svg>
          ) : null}
        </g>
      );
    })}
  </G>
);
export const LightbulbIcon: React.FC<P & { on?: boolean }> = ({ on = true, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p}>
      {on
        ? range(8).map((i) => (
            <path
              key={i}
              d={`M 0 ${-104 - Math.sin(f * 0.2) * 4} V -128`}
              stroke="#FFD25A"
              strokeWidth={11}
              strokeLinecap="round"
              transform={`translate(0 -20) rotate(${i * 32 - 112})`}
            />
          ))
        : null}
      <path
        d="M -30 48 Q -30 24 -52 4 Q -76 -20 -72 -44 Q -62 -98 0 -100 Q 62 -98 72 -44 Q 76 -20 52 4 Q 30 24 30 48 Z"
        fill={on ? "#FFE27A" : "#C3CBD4"}
      />
      <path d="M -18 44 L -22 -14 L 0 6 L 22 -14 L 18 44" stroke="#D9962E" strokeWidth={6} fill="none" />
      <rect x={-30} y={48} width={60} height={34} rx={6} fill="#8792A0" />
      <path d="M -30 60 H 30 M -30 72 H 30" stroke="#5E6874" strokeWidth={4} />
      <path d="M -16 82 H 16 L 8 96 H -8 Z" fill="#4A5260" />
    </G>
  );
};
export const SpeechBubble: React.FC<P & { text?: string; w?: number; h?: number; ink?: string; size?: number; flip?: boolean }> = ({
  text = "",
  w = 260,
  h = 140,
  c = "#fff",
  ink = "#24262E",
  size = 58,
  flip,
  ...p
}) => (
  <G {...p}>
    <path
      d={`M ${flip ? w * 0.1 : -w * 0.1} ${h / 2 - 10} L ${flip ? w * 0.34 : -w * 0.34} ${h / 2 + 56} L ${flip ? w * 0.34 : -w * 0.34} ${h / 2 - 20} Z`}
      fill={c}
    />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(h / 2, 44)} fill={c} />
    <Letter t={text} c={ink} size={size} />
  </G>
);
export const ShoutBubble: React.FC<P & { text?: string; size?: number }> = ({ text = "WOW!", c = "#FFD23A", size = 70, ...p }) => (
  <G {...p}>
    <path
      d={`${range(28)
        .map((i) => {
          const a = (i / 28) * Math.PI * 2;
          const k = i % 2 ? 0.76 : 1 + (i % 3) * 0.06;
          return `${i ? "L" : "M"} ${Math.cos(a) * 170 * k} ${Math.sin(a) * 112 * k}`;
        })
        .join(" ")} Z`}
      fill={c}
      stroke="#24262E"
      strokeWidth={8}
      strokeLinejoin="round"
    />
    <Letter t={text} c="#24262E" size={size} />
  </G>
);
export const ThoughtBubble: React.FC<P & { children?: React.ReactNode; flip?: boolean }> = ({ c = "#fff", children, flip, ...p }) => (
  <G {...p}>
    <g transform={flip ? "scale(-1 1)" : undefined} fill={c}>
      <circle cx={-104} cy={112} r={13} />
      <circle cx={-82} cy={82} r={21} />
      <path d="M -110 30 Q -160 0 -120 -44 Q -110 -96 -50 -84 Q -10 -120 40 -88 Q 100 -104 112 -50 Q 156 -20 120 26 Q 100 70 46 54 Q 0 86 -44 56 Q -96 72 -110 30 Z" />
    </g>
    {children}
  </G>
);
export const BoomIcon: React.FC<P & { text?: string }> = ({ text = "BOOM!", ...p }) => (
  <G {...p}>
    {(
      [
        [190, "#E2362E"],
        [150, "#FF8A2E"],
        [112, "#FFE27A"],
      ] as const
    ).map(([q, c], k) => (
      <path
        key={c}
        d={`${range(24)
          .map((i) => {
            const a = (i / 24) * Math.PI * 2;
            const z = i % 2 ? 0.66 : 0.92 + random(`bm${k}${i}`) * 0.2;
            return `${i ? "L" : "M"} ${Math.cos(a) * q * z} ${Math.sin(a) * q * z * 0.8}`;
          })
          .join(" ")} Z`}
        fill={c}
      />
    ))}
    <Letter t={text} c="#24262E" size={66} />
  </G>
);
export const PoofCloud: React.FC<P & { k?: number }> = ({ k = 0.4, c = "#fff", ...p }) => (
  <G {...p}>
    {range(9).map((i) => {
      const a = (i / 9) * 6.283;
      return (
        <circle
          key={i}
          cx={Math.cos(a) * (40 + k * 130)}
          cy={Math.sin(a) * (30 + k * 90)}
          r={56 * (1 - k * 0.7)}
          fill={c}
          opacity={1 - k * k}
        />
      );
    })}
    <circle r={70 * (1 - k)} fill={c} />
  </G>
);
export const SweatDrops: React.FC<P> = ({ c = "#7FD0F0", ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p}>
      {[-50, 0, 50].map((x, i) => (
        <path
          key={x}
          d="M 0 -34 Q 22 0 0 16 Q -22 0 0 -34 Z"
          fill={c}
          transform={`translate(${x} ${((f * 2 + i * 14) % 44) - 22}) rotate(${x * 0.5})`}
        />
      ))}
    </G>
  );
};
export const AngerMark: React.FC<P> = ({ c = "#E2362E", ...p }) => (
  <G {...p}>
    <path
      d="M -76 -26 Q -24 -24 -26 -76 M 76 -26 Q 24 -24 26 -76 M -76 26 Q -24 24 -26 76 M 76 26 Q 24 24 26 76"
      stroke={c}
      strokeWidth={21}
      fill="none"
      strokeLinecap="round"
    />
  </G>
);
export const Zzz: React.FC<P> = ({ c = "#7FB0F0", ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p}>
      {[0, 1, 2].map((i) => (
        <text
          key={i}
          x={-60 + i * 54}
          y={56 - i * 52 + Math.sin(f * 0.08 + i) * 6}
          fontFamily={FONTS.display}
          fontSize={60 + i * 24}
          fill={c}
        >
          Z
        </text>
      ))}
    </G>
  );
};
export const DizzyStars: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  return (
    <G {...p}>
      {range(4).map((i) => {
        const a = f * 0.1 + i * 1.571;
        return (
          <g key={i} transform={`translate(${Math.cos(a) * 90} ${Math.sin(a) * 26}) scale(0.24)`}>
            <StarIcon />
          </g>
        );
      })}
    </G>
  );
};
export const HeartIcon: React.FC<P & { broken?: boolean }> = ({ c = "#E2364E", broken, ...p }) => (
  <G {...p}>
    <path d="M 0 92 Q -124 6 -98 -58 Q -66 -108 0 -50 Q 66 -108 98 -58 Q 124 6 0 92 Z" fill={c} />
    <path d="M -70 -44 Q -56 -66 -34 -58" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.6} />
    {broken ? <path d="M 4 -56 L -20 -14 L 18 8 L -8 46 L 2 96" stroke="#fff" strokeWidth={13} fill="none" /> : null}
  </G>
);
export const ThumbIcon: React.FC<P & { down?: boolean }> = ({ down, c, ...p }) => (
  <G {...p}>
    <g transform={down ? "scale(1 -1)" : undefined}>
      <path
        d="M -26 -8 Q 10 -46 4 -92 Q 40 -100 38 -28 H 88 Q 106 -20 94 0 Q 106 16 90 28 Q 98 48 80 56 Q 84 78 58 82 H 0 Q -16 82 -26 72 Z"
        fill="#F4C08A"
      />
      <path d="M 44 28 H 90 M 40 56 H 80 M 46 0 H 94" stroke="#D09458" strokeWidth={6} />
      <rect x={-94} y={-20} width={66} height={104} rx={9} fill={c ?? (down ? "#E2362E" : "#3A7AD0")} />
    </g>
  </G>
);
export const EyeIcon: React.FC<P & { look?: number }> = ({ look = 0, c = "#4A9AD8", ...p }) => (
  <G {...p}>
    <path d="M -116 0 Q 0 -110 116 0 Q 0 110 -116 0 Z" fill="#fff" />
    <circle cx={look * 34} r={46} fill={c} />
    <circle cx={look * 38} r={24} fill="#1E2028" />
    <circle cx={look * 38 + 13} cy={-13} r={10} fill="#fff" />
    <path d="M -116 0 Q 0 -110 116 0" stroke="#24262E" strokeWidth={14} fill="none" strokeLinecap="round" />
  </G>
);
export const ClockIcon: React.FC<P & { speed?: number }> = ({ c = "#33476A", speed = 1, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p}>
      <circle r={100} fill={c} />
      <circle r={80} fill="#fff" />
      {range(12).map((i) => (
        <path key={i} d="M 0 -70 V -58" stroke={c} strokeWidth={7} transform={`rotate(${i * 30})`} />
      ))}
      <path d="M 0 0 V -36" stroke={c} strokeWidth={12} strokeLinecap="round" transform={`rotate(${120 + f * speed * 0.25})`} />
      <path d="M 0 0 V -58" stroke="#E2362E" strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * speed * 3})`} />
      <circle r={9} fill={c} />
    </G>
  );
};
export const MapPin: React.FC<P> = ({ c = "#E2362E", ...p }) => (
  <G {...p}>
    <ellipse cy={104} rx={34} ry={8} fill="#000" opacity={0.2} />
    <path d="M 0 104 Q -76 10 -70 -36 Q -60 -104 0 -104 Q 60 -104 70 -36 Q 76 10 0 104 Z" fill={c} />
    <circle cy={-34} r={30} fill="#fff" />
  </G>
);
export const LockIcon: React.FC<P> = ({ c = "#33476A", ...p }) => (
  <G {...p}>
    <path d="M -40 -20 V -56 Q -40 -96 0 -96 Q 40 -96 40 -56 V -20" stroke={c} strokeWidth={22} fill="none" />
    <rect x={-70} y={-24} width={140} height={116} rx={17} fill={c} />
    <circle cy={24} r={16} fill="#fff" />
    <rect x={-7} y={28} width={14} height={36} rx={5} fill="#fff" />
  </G>
);
export const MailIcon: React.FC<P & { badge?: string }> = ({ c = "#4A8AD8", badge, ...p }) => (
  <G {...p}>
    <rect x={-104} y={-70} width={208} height={140} rx={17} fill={c} />
    <path d="M -86 -50 L 0 20 L 86 -50" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {badge ? (
      <g transform="translate(96 -66)">
        <circle r={36} fill="#E2362E" />
        <Letter t={badge} size={48} />
      </g>
    ) : null}
  </G>
);
export const BellIcon: React.FC<P & { ring?: boolean }> = ({ c = "#F4B72E", ring = true, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} r={ring ? Math.sin(f * 0.5) * 12 : 0}>
      <circle cy={74} r={20} fill={shade(c, 0.76)} />
      <path d="M -86 66 Q -58 40 -58 -14 Q -56 -82 0 -84 Q 56 -82 58 -14 Q 58 40 86 66 Z" fill={c} />
      <circle cy={-90} r={13} fill={c} />
    </G>
  );
};
export const PlayIcon: React.FC<P> = ({ c = "#E2362E", ...p }) => (
  <G {...p}>
    <rect x={-116} y={-80} width={232} height={160} rx={40} fill={c} />
    <path d="M -32 -44 L 50 0 L -32 44 Z" fill="#fff" />
  </G>
);
export const CursorIcon: React.FC<P & { click?: boolean }> = ({ click, c = "#fff", ...p }) => (
  <G {...p}>
    {click
      ? range(5).map((i) => (
          <path
            key={i}
            d="M 0 -30 V -56"
            stroke="#F4B72E"
            strokeWidth={9}
            strokeLinecap="round"
            transform={`translate(-60 -80) rotate(${-120 + i * 40})`}
          />
        ))
      : null}
    <path
      d="M -60 -80 L 60 30 L 6 36 L 38 100 L 8 114 L -22 50 L -60 84 Z"
      fill={c}
      stroke="#24262E"
      strokeWidth={11}
      strokeLinejoin="round"
    />
  </G>
);
export const TrendArrow: React.FC<P & { down?: boolean; k?: number }> = ({ down, k = 1, c, ...p }) => {
  const col = c ?? (down ? "#E2362E" : "#3FAE62");
  const s = down ? -1 : 1;
  return (
    <G {...p}>
      <path
        d={`M -110 ${60 * s} L -40 ${-4 * s} L 6 ${34 * s} L 84 ${-52 * s}`}
        stroke={col}
        strokeWidth={22}
        fill="none"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={`${k} 2`}
      />
      <path d={`M 46 ${-76 * s} L 118 ${-88 * s} L 104 ${-16 * s} Z`} fill={col} opacity={k >= 0.95 ? 1 : 0} />
    </G>
  );
};
export const BarChartIcon: React.FC<P & { bars?: number[]; k?: number }> = ({ bars = [0.3, 0.5, 0.42, 0.75, 1], k = 1, ...p }) => (
  <G {...p}>
    <path d="M -110 -90 V 90 H 116" stroke="#33476A" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {bars.map((b, i) => {
      const w = 190 / bars.length;
      const h = 160 * b * k;
      return (
        <rect
          key={i}
          x={-92 + i * w}
          y={82 - h}
          width={w - 10}
          height={h}
          rx={5}
          fill={["#4A8AD8", "#3FAE62", "#F4B72E", "#F2742E", "#E2362E"][i % 5]}
        />
      );
    })}
  </G>
);
export const PieIcon: React.FC<P & { k?: number }> = ({ k = 0.3, c = "#E2362E", ...p }) => {
  const a = Math.min(0.9999, k) * Math.PI * 2;
  return (
    <G {...p}>
      <circle r={100} fill="#4A8AD8" />
      <path d={`M 0 0 V -100 A 100 100 0 ${k > 0.5 ? 1 : 0} 1 ${Math.sin(a) * 100} ${-Math.cos(a) * 100} Z`} fill={c} />
    </G>
  );
};
export const CoinIcon: React.FC<P & { sign?: string }> = ({ sign = "$", c = "#F4C23E", ...p }) => (
  <G {...p}>
    <circle r={100} fill={shade(c, 0.78)} />
    <circle r={84} fill={c} />
    <Letter t={sign} c={shade(c, 0.6)} size={124} />
  </G>
);
export const RadioactiveIcon: React.FC<P> = (p) => (
  <G {...p}>
    <circle r={100} fill="#F4C62E" />
    {[0, 120, 240].map((a) => (
      <path
        key={a}
        d="M -16 -28 L -42 -74 A 86 86 0 0 1 42 -74 L 16 -28 A 32 32 0 0 0 -16 -28 Z"
        fill="#24262E"
        transform={`rotate(${a})`}
      />
    ))}
    <circle r={19} fill="#24262E" />
  </G>
);
export const PoisonIcon: React.FC<P> = ({ c = "#24262E", ...p }) => (
  <G {...p}>
    <circle r={100} fill={c} />
    <path d="M -62 40 L 62 74 M 62 40 L -62 74" stroke="#fff" strokeWidth={15} strokeLinecap="round" />
    <path d="M -50 -26 Q -50 -74 0 -74 Q 50 -74 50 -26 Q 48 -4 30 2 V 26 H -30 V 2 Q -48 -4 -50 -26 Z" fill="#fff" />
    <circle cx={-20} cy={-26} r={14} fill={c} />
    <circle cx={20} cy={-26} r={14} fill={c} />
    <path d="M 0 -12 L -7 4 H 7 Z" fill={c} />
  </G>
);
export const FlameIcon: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  const j = Math.sin(f * 0.3) * 6;
  return (
    <G {...p}>
      <path
        d={`M 0 98 Q -86 90 -78 14 Q -70 -30 -36 -50 Q -40 -10 -16 0 Q -20 -70 ${20 + j} -108 Q 24 -54 58 -28 Q 86 2 78 40 Q 66 96 0 98 Z`}
        fill="#F0562E"
      />
      <path d={`M 0 98 Q -46 90 -42 44 Q -30 16 ${-6 + j * 0.5} -4 Q 0 24 22 30 Q 46 40 40 64 Q 30 98 0 98 Z`} fill="#FFC23E" />
    </G>
  );
};
export const SnowflakeIcon: React.FC<P> = ({ c = "#8AD0F4", ...p }) => (
  <G {...p}>
    {range(6).map((i) => (
      <path
        key={i}
        d="M 0 0 V -96 M 0 -60 L -24 -84 M 0 -60 L 24 -84 M 0 -34 L -18 -52 M 0 -34 L 18 -52"
        stroke={c}
        strokeWidth={13}
        fill="none"
        strokeLinecap="round"
        transform={`rotate(${i * 60})`}
      />
    ))}
  </G>
);
export const ShieldIcon: React.FC<P> = ({ c = "#3A7AD0", ...p }) => (
  <G {...p}>
    <path d="M 0 -104 Q 44 -76 92 -76 Q 96 50 0 106 Q -96 50 -92 -76 Q -44 -76 0 -104 Z" fill={c} />
    <path d="M 0 -104 Q 44 -76 92 -76 Q 96 50 0 106 Z" fill="#000" opacity={0.14} />
    <path d="M -36 0 L -10 28 L 40 -30" stroke="#fff" strokeWidth={21} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </G>
);
export const GearIcon: React.FC<P & { speed?: number }> = ({ c = "#5E6E82", speed = 1, ...p }) => {
  const f = useCurrentFrame();
  return (
    <G {...p} r={f * speed}>
      {range(8).map((i) => (
        <rect key={i} x={-19} y={-104} width={38} height={50} rx={7} fill={c} transform={`rotate(${i * 45})`} />
      ))}
      <circle r={76} fill={c} />
      <circle r={34} fill="#fff" />
    </G>
  );
};
export const PersonIcon: React.FC<P> = ({ c = "#33476A", ...p }) => (
  <G {...p}>
    <circle cy={-52} r={46} fill={c} />
    <path d="M -80 100 Q -80 6 0 6 Q 80 6 80 100 Z" fill={c} />
  </G>
);
/** A crowd counter: n of total people are filled in. */
export const PeopleGrid: React.FC<P & { n?: number; total?: number; cols?: number }> = ({
  n = 3,
  total = 10,
  cols = 5,
  c = "#E2362E",
  ...p
}) => (
  <G {...p}>
    {range(total).map((i) => (
      <g
        key={i}
        transform={`translate(${((i % cols) - (cols - 1) / 2) * 64} ${(Math.floor(i / cols) - (Math.ceil(total / cols) - 1) / 2) * 84}) scale(0.34)`}
      >
        <PersonIcon c={i < n ? c : "#A3AEBC"} />
      </g>
    ))}
  </G>
);
export const VsBadge: React.FC<P & { text?: string }> = ({ text = "VS", c = "#E2362E", ...p }) => (
  <G {...p}>
    <path d="M 20 -120 L -84 14 H -14 L -34 120 L 84 -20 H 14 Z" fill="#FFD23A" />
    <circle r={74} fill={c} stroke="#fff" strokeWidth={11} />
    <Letter t={text} size={80} />
  </G>
);
export const Ribbon: React.FC<P & { text?: string; w?: number }> = ({ text = "WINNER", w = 380, c = "#C8282E", ...p }) => (
  <G {...p}>
    <path
      d={`M ${-w / 2 - 60} -20 H ${-w / 2 + 30} V 60 H ${-w / 2 - 60} L ${-w / 2 - 26} 20 Z M ${w / 2 + 60} -20 H ${w / 2 - 30} V 60 H ${w / 2 + 60} L ${w / 2 + 26} 20 Z`}
      fill={shade(c, 0.7)}
    />
    <rect x={-w / 2} y={-42} width={w} height={84} fill={c} />
    <Letter t={text} size={60} />
  </G>
);
export const StampMark: React.FC<P & { text?: string }> = ({ text = "GUILTY", c = "#C8282E", r = -12, ...p }) => {
  const w = text.length * 44 + 60;
  return (
    <G {...p} r={r}>
      <rect x={-w / 2} y={-58} width={w} height={116} rx={13} fill="none" stroke={c} strokeWidth={13} />
      <rect x={-w / 2 + 14} y={-44} width={w - 28} height={88} rx={7} fill="none" stroke={c} strokeWidth={4} />
      <Letter t={text} c={c} size={84} />
    </G>
  );
};
