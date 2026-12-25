import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { FONTS, FPS, overshoot } from "../theme";

/* =============================================================================
 * Tactile, lived-in props: cork boards, case photos, posters, newspapers,
 * CRT terminals, rotary phones, courtroom & prison hardware.
 * All are positioned with a translate(x,y) and drawn around their own origin.
 * ========================================================================== */

/** Soft memorial portrait: a respectful silhouette in a photo frame. */
export const Portrait: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  hair?: "long" | "short" | "bob";
  tone?: string;
  rot?: number;
  label?: string;
  sepia?: boolean;
}> = ({ x, y, w = 150, h = 190, hair = "long", tone = "#C9B79A", rot = 0, label, sepia = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + (label ? 54 : 30)} fill="#F7F1E3" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={sepia ? "#8A7356" : "#5A6A82"} />
    <g transform={`translate(0 ${h * 0.12}) scale(${w / 150})`} fill={tone} opacity={0.9}>
      {hair === "long" ? <path d="M -46 -10 Q -56 -70 0 -76 Q 56 -70 46 -10 L 50 50 L -50 50 Z" /> : null}
      {hair === "bob" ? <path d="M -48 -20 Q -52 -74 0 -78 Q 52 -74 48 -20 L 46 18 L -46 18 Z" /> : null}
      <ellipse cx={0} cy={-24} rx={34} ry={40} />
      <path d="M -70 95 Q -66 30 0 26 Q 66 30 70 95 Z" />
      {hair === "short" ? <path d="M -34 -40 Q -32 -72 0 -72 Q 32 -72 34 -40 Q 18 -56 0 -54 Q -18 -56 -34 -40 Z" fill="#5A4636" /> : null}
    </g>
    {label ? (
      <text x={0} y={h / 2 + 30} textAnchor="middle" fontFamily={FONTS.hand} fontSize={30} fill="#2B1D14">
        {label}
      </text>
    ) : null}
  </g>
);

export const Pin: React.FC<{ x: number; y: number; color?: string; s?: number }> = ({ x, y, color = "#FF3B30", s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={3} cy={8} rx={8} ry={4} fill="#000" opacity={0.25} />
    <circle r={10} fill={color} />
    <circle cx={-3} cy={-3} r={3} fill="#FFFFFF" opacity={0.6} />
  </g>
);

export const Corkboard: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode }> = ({
  x,
  y,
  w,
  h,
  children,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36} rx={6} fill="#6B4A2E" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#B8875A" />
    {Array.from({ length: 160 }).map((_, i) => (
      <circle
        key={i}
        cx={-w / 2 + random(`ck-x-${i}`) * w}
        cy={-h / 2 + random(`ck-y-${i}`) * h}
        r={1.5 + random(`ck-r-${i}`) * 2}
        fill={i % 2 ? "#9C6F45" : "#C9996A"}
      />
    ))}
    {children}
  </g>
);

/** Red string between pins that self-draws with progress 0..1 */
export const RedString: React.FC<{ pts: Array<[number, number]>; progress: number; color?: string }> = ({
  pts,
  progress,
  color = "#E02B2B",
}) => {
  const segs: React.ReactNode[] = [];
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) {
    const t = Math.max(0, Math.min(1, progress * n - i));
    if (t <= 0) continue;
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    segs.push(
      <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * t} y2={y1 + (y2 - y1) * t} stroke={color} strokeWidth={4} strokeLinecap="round" />,
    );
  }
  return <g>{segs}</g>;
};

export const WantedPoster: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  title?: string;
  sub?: string;
  children?: React.ReactNode;
}> = ({ x, y, s = 1, rot = 0, title = "WANTED", sub = "INFORMATION", children }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-150} y={-200} width={300} height={400} fill="#EFE2C2" />
    <rect x={-138} y={-188} width={276} height={376} fill="none" stroke="#2B1D14" strokeWidth={3} />
    <text x={0} y={-130} textAnchor="middle" fontFamily={FONTS.display} fontSize={74} fill="#2B1D14">
      {title}
    </text>
    <text x={0} y={-96} textAnchor="middle" fontFamily={FONTS.type} fontSize={22} fill="#7A2F2B">
      {sub}
    </text>
    <rect x={-90} y={-80} width={180} height={190} fill="#D8C8A4" />
    {children}
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-110} y={128 + i * 14} width={220 - i * 30} height={6} fill="#2B1D14" opacity={0.45} />
    ))}
  </g>
);

export const Newspaper: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  headline: string;
  sub?: string;
  masthead?: string;
  children?: React.ReactNode;
  fold?: number;
}> = ({ x, y, s = 1, rot = 0, headline, sub, masthead = "THE EVENING CHRONICLE", children, fold = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-310} y={-400} width={620} height={800} fill="#000" opacity={0.25} transform="translate(12 14)" />
    <g transform={`scale(1 ${1 - fold * 0.5}) translate(0 ${-fold * 200})`}>
      <rect x={-310} y={-400} width={620} height={800} fill="#EFE8D8" />
      <text x={0} y={-340} textAnchor="middle" fontFamily={FONTS.serif} fontWeight={900} fontSize={46} fill="#1A1A1A">
        {masthead}
      </text>
      <rect x={-280} y={-322} width={560} height={4} fill="#1A1A1A" />
      <rect x={-280} y={-314} width={560} height={1.5} fill="#1A1A1A" />
      <text x={0} y={-230} textAnchor="middle" fontFamily={FONTS.display} fontSize={headline.length > 18 ? 64 : 86} fill="#111">
        {headline}
      </text>
      {sub ? (
        <text x={0} y={-180} textAnchor="middle" fontFamily={FONTS.serif} fontWeight={700} fontSize={30} fill="#333">
          {sub}
        </text>
      ) : null}
      <rect x={-280} y={-150} width={300} height={260} fill="#CFC6B2" />
      {children}
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x={40} y={-146 + i * 17} width={240 - (i % 4) * 18} height={7} fill="#3A3A3A" opacity={0.35} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={`b${i}`} x={-280} y={130 + i * 18} width={560 - (i % 3) * 40} height={7} fill="#3A3A3A" opacity={0.3} />
      ))}
    </g>
  </g>
);

export const CRT: React.FC<{
  x: number;
  y: number;
  s?: number;
  lines?: string[];
  scroll?: number;
  result?: React.ReactNode;
  flash?: number;
}> = ({ x, y, s = 1, lines = [], scroll = 0, result, flash = 0 }) => {
  const frame = useCurrentFrame();
  const visible = 9;
  const start = Math.floor(scroll);
  const shown = Array.from({ length: visible }).map((_, i) => lines[(start + i) % Math.max(1, lines.length)] ?? "");
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-270} width={660} height={500} rx={34} fill="#D6CFBE" />
      <rect x={-330} y={-270} width={660} height={500} rx={34} fill="none" stroke="#B8B09C" strokeWidth={6} />
      <rect x={-290} y={-232} width={580} height={400} rx={40} fill="#071A0E" />
      <clipPath id="crt-clip">
        <rect x={-282} y={-224} width={564} height={384} rx={36} />
      </clipPath>
      <g clipPath="url(#crt-clip)">
        {result ? (
          result
        ) : (
          <g>
            {shown.map((l, i) => (
              <text
                key={i}
                x={-260}
                y={-180 + i * 40 - (scroll % 1) * 40}
                fontFamily={FONTS.crt}
                fontSize={38}
                fill="#5BFF8A"
                opacity={0.92}
              >
                {l}
              </text>
            ))}
          </g>
        )}
        {Array.from({ length: 48 }).map((_, i) => (
          <rect key={i} x={-290} y={-232 + i * 8.4} width={580} height={3} fill="#000" opacity={0.22} />
        ))}
        <rect x={-290} y={-232 + ((frame * 4) % 420)} width={580} height={30} fill="#5BFF8A" opacity={0.05} />
        <rect x={-290} y={-232} width={580} height={400} fill="#BFFFD0" opacity={flash} />
      </g>
      <rect x={-200} y={230} width={400} height={40} rx={8} fill="#BDB5A2" />
      <circle cx={250} cy={196} r={10} fill={frame % 30 < 15 ? "#5BFF8A" : "#2A6A3A"} />
    </g>
  );
};

export const RotaryPhone: React.FC<{
  x: number;
  y: number;
  s?: number;
  lift?: number;
  ringing?: boolean;
  color?: string;
  dialSpin?: number;
}> = ({ x, y, s = 1, lift = 0, ringing, color = "#2A2A2E", dialSpin = 0 }) => {
  const frame = useCurrentFrame();
  const shake = ringing ? Math.sin(frame * 2.4) * 4 : 0;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={10} rx={130} ry={16} fill="#000" opacity={0.28} />
      <path d="M -120 0 L -90 -110 Q 0 -140 90 -110 L 120 0 Z" fill={color} />
      <g transform={`rotate(${dialSpin} 0 -50)`}>
        <circle cx={0} cy={-50} r={52} fill="#E9E4D8" />
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 1.6 + Math.PI * 0.7;
          return <circle key={i} cx={Math.cos(a) * 36} cy={-50 + Math.sin(a) * 36} r={8} fill="#3A3A40" />;
        })}
        <circle cx={0} cy={-50} r={16} fill="#C9C2B2" />
      </g>
      <g transform={`translate(0 ${-lift * 160}) rotate(${-lift * 18})`}>
        <path
          d="M -150 -150 Q -150 -180 -110 -176 L 110 -176 Q 150 -180 150 -150 L 150 -130 L 104 -130 L 90 -152 L -90 -152 L -104 -130 L -150 -130 Z"
          fill={color}
        />
      </g>
      {ringing
        ? [0, 1, 2].map((k) => {
            const ph = ((frame + k * 10) % 30) / 30;
            return (
              <path
                key={k}
                d={`M ${150 + ph * 40} ${-200 - ph * 10} q 20 30 0 60`}
                stroke="#FFD166"
                strokeWidth={6}
                fill="none"
                opacity={1 - ph}
                strokeLinecap="round"
              />
            );
          })
        : null}
    </g>
  );
};

export const Desk: React.FC<{ x: number; y: number; w?: number; color?: string; top?: string }> = ({
  x,
  y,
  w = 700,
  color = "#5A3A28",
  top = "#7A5238",
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={34} rx={4} fill={top} />
    <rect x={-w / 2 + 20} y={34} width={w - 40} height={200} fill={color} />
    <rect x={-w / 2 + 40} y={60} width={w / 3} height={60} rx={4} fill={top} />
    <rect x={-w / 2 + 40} y={130} width={w / 3} height={60} rx={4} fill={top} />
    <rect x={-w / 2 + 40 + w / 6 - 20} y={86} width={40} height={8} rx={4} fill="#D9B35A" />
    <rect x={-w / 2 + 40 + w / 6 - 20} y={156} width={40} height={8} rx={4} fill="#D9B35A" />
  </g>
);

export const Gavel: React.FC<{ x: number; y: number; s?: number; angle?: number }> = ({ x, y, s = 1, angle = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={90} ry={22} fill="#4A2E1E" />
    <rect x={-80} y={0} width={160} height={22} rx={8} fill="#6B4A2E" />
    <g transform={`translate(110 -20) rotate(${angle})`}>
      <rect x={-130} y={-8} width={150} height={16} rx={8} fill="#7A5238" />
      <rect x={-170} y={-36} width={58} height={72} rx={14} fill="#5A3A22" />
      <rect x={-172} y={-26} width={62} height={10} fill="#D9B35A" />
      <rect x={-172} y={16} width={62} height={10} fill="#D9B35A" />
    </g>
  </g>
);

export const DigitalClock: React.FC<{ x: number; y: number; s?: number; time?: string }> = ({ x, y, s = 1, time = "02:00" }) => {
  const frame = useCurrentFrame();
  const colon = Math.floor((frame / FPS) * 2) % 2 === 0; // 1 Hz blink
  const [hh, mm] = time.split(":");
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={-50} width={220} height={100} rx={18} fill="#2A2028" />
      <rect x={-96} y={-38} width={192} height={76} rx={10} fill="#140A0C" />
      <text x={-12} y={22} textAnchor="end" fontFamily={FONTS.crt} fontSize={72} fill="#FF4A3A">
        {hh}
      </text>
      <text x={0} y={18} textAnchor="middle" fontFamily={FONTS.crt} fontSize={72} fill="#FF4A3A" opacity={colon ? 1 : 0.15}>
        :
      </text>
      <text x={12} y={22} textAnchor="start" fontFamily={FONTS.crt} fontSize={72} fill="#FF4A3A">
        {mm}
      </text>
    </g>
  );
};

export const Bed: React.FC<{ x: number; y: number; s?: number; sheet?: string; lump?: boolean }> = ({
  x,
  y,
  s = 1,
  sheet = "#C9D3E6",
  lump = true,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-260} width={40} height={260} rx={8} fill="#5A3A28" />
    <rect x={-300} y={-120} width={600} height={70} rx={10} fill="#E9E4D8" />
    <path d={`M -270 -120 Q ${lump ? "-60 -220 120 -140" : "0 -130 120 -130"} Q 220 -120 300 -120 L 300 -60 L -270 -60 Z`} fill={sheet} />
    <ellipse cx={-210} cy={-140} rx={60} ry={26} fill="#F7F4EE" />
    <rect x={-290} y={-50} width={20} height={50} fill="#4A2E1E" />
    <rect x={270} y={-50} width={20} height={50} fill="#4A2E1E" />
  </g>
);

export const BarCounter: React.FC<{ y: number; color?: string; top?: string }> = ({ y, color = "#4A2618", top = "#7A3F24" }) => (
  <g>
    <rect x={-800} y={y} width={3520} height={30} fill={top} />
    <rect x={-800} y={y + 30} width={3520} height={400} fill={color} />
    {Array.from({ length: 40 }).map((_, i) => (
      <rect key={i} x={-800 + i * 110} y={y + 40} width={6} height={400} fill="#000" opacity={0.15} />
    ))}
    <rect x={-800} y={y + 160} width={3520} height={10} fill="#C9962E" opacity={0.7} />
  </g>
);

export const Bottle: React.FC<{ x: number; y: number; color: string; h?: number }> = ({ x, y, color, h = 140 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-18} y={-h} width={36} height={h * 0.7} rx={10} fill={color} />
    <rect x={-7} y={-h - h * 0.35} width={14} height={h * 0.4} rx={4} fill={color} />
    <rect x={-14} y={-h * 0.75} width={28} height={30} fill="#F3E6C8" opacity={0.85} />
    <rect x={-12} y={-h + 6} width={5} height={h * 0.5} rx={2} fill="#FFFFFF" opacity={0.25} />
  </g>
);

export const Nameplate: React.FC<{ x: number; y: number; text: string; sub?: string; s?: number }> = ({ x, y, text, sub, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -230 0 L 230 0 L 250 50 L -250 50 Z" fill="#3A2418" />
    <rect x={-220} y={-70} width={440} height={70} rx={4} fill="#C9962E" />
    <rect x={-210} y={-62} width={420} height={54} rx={3} fill="#1E1E24" />
    <text x={0} y={-24} textAnchor="middle" fontFamily={FONTS.serif} fontWeight={700} fontSize={sub ? 28 : 34} fill="#E9D49A">
      {text}
    </text>
    {sub ? (
      <text x={0} y={-6} textAnchor="middle" fontFamily={FONTS.body} fontWeight={600} fontSize={13} letterSpacing={3} fill="#C9B47A">
        {sub}
      </text>
    ) : null}
  </g>
);

export const MagazineCover: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  title?: string;
  cover?: string;
  children?: React.ReactNode;
}> = ({ x, y, s = 1, rot = 0, title = "TODAY", cover = "#C8322E", children }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-230} y={-310} width={460} height={620} fill="#000" opacity={0.3} transform="translate(14 16)" />
    <rect x={-230} y={-310} width={460} height={620} fill="#EADFC8" />
    <rect x={-230} y={-310} width={460} height={620} fill="none" stroke={cover} strokeWidth={22} />
    <text x={0} y={-220} textAnchor="middle" fontFamily={FONTS.serif} fontWeight={900} fontSize={96} fill={cover}>
      {title}
    </text>
    {children}
  </g>
);

export const TapeRecorder: React.FC<{ x: number; y: number; s?: number; spin?: number }> = ({ x, y, s = 1, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-70} width={340} height={140} rx={14} fill="#3A3A42" />
    <rect x={-150} y={-56} width={300} height={70} rx={8} fill="#1A1A20" />
    {[-70, 70].map((cx) => (
      <g key={cx} transform={`translate(${cx} -21) rotate(${spin})`}>
        <circle r={26} fill="#E9E4D8" />
        {[0, 120, 240].map((a) => (
          <rect key={a} x={-3} y={-22} width={6} height={14} fill="#3A3A42" transform={`rotate(${a})`} />
        ))}
        <circle r={7} fill="#3A3A42" />
      </g>
    ))}
    {[-110, -50, 10, 70].map((bx, i) => (
      <rect key={bx} x={bx} y={28} width={44} height={26} rx={4} fill={i === 0 ? "#C8322E" : "#9A9AA4"} />
    ))}
  </g>
);

export const GasPump: React.FC<{ x: number; y: number; s?: number; nozzle?: number; price?: string }> = ({
  x,
  y,
  s = 1,
  nozzle = 0,
  price = "0.62",
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-360} width={160} height={360} rx={14} fill="#C8322E" />
    <rect x={-60} y={-330} width={120} height={110} rx={8} fill="#F2EDE2" />
    <text x={0} y={-260} textAnchor="middle" fontFamily={FONTS.crt} fontSize={44} fill="#1A1A1A">
      {price}
    </text>
    <circle cx={0} cy={-400} r={50} fill="#F2EDE2" />
    <circle cx={0} cy={-400} r={40} fill="#E0B13A" />
    <path d={`M 80 -200 Q 140 -160 120 ${-60 - nozzle * 30}`} stroke="#1A1A1A" strokeWidth={10} fill="none" />
    <g transform={`translate(110 ${-170 - nozzle * 30}) rotate(${nozzle * -30})`}>
      <rect x={-10} y={0} width={20} height={70} rx={6} fill="#2A2A30" />
      <rect x={-6} y={-30} width={12} height={34} fill="#9AA4B5" />
    </g>
  </g>
);

export const Searchlight: React.FC<{ x: number; y: number; angle: number; len?: number; color?: string }> = ({
  x,
  y,
  angle,
  len = 1500,
  color = "#F4F0D8",
}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path d={`M 0 -10 L ${len} -170 L ${len} 170 L 0 10 Z`} fill={color} opacity={0.16} />
    <path d={`M 0 -6 L ${len} -80 L ${len} 80 L 0 6 Z`} fill={color} opacity={0.12} />
  </g>
);

export const Watchtower: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#14101A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
    <path d="M -60 0 L -30 -420 L 30 -420 L 60 0 Z" />
    <rect x={-110} y={-520} width={220} height={110} />
    <path d="M -130 -520 L 0 -600 L 130 -520 Z" />
    <rect x={-90} y={-500} width={180} height={50} fill="#3A3020" />
    <circle cx={60} cy={-470} r={22} fill="#F4F0D8" />
  </g>
);

/** Hand-drawn calendar page that the DateBadge flips onto */
export const CalendarPage: React.FC<{ month: string; day: string; year?: string }> = ({ month, day, year }) => (
  <g>
    <rect x={-130} y={-150} width={260} height={300} rx={18} fill="#F7F1E3" />
    <rect x={-130} y={-150} width={260} height={80} rx={18} fill="#C8322E" />
    <rect x={-130} y={-90} width={260} height={20} fill="#C8322E" />
    <text x={0} y={-96} textAnchor="middle" fontFamily={FONTS.display} fontSize={48} fill="#FFFFFF" letterSpacing={4}>
      {month}
    </text>
    <text x={0} y={60} textAnchor="middle" fontFamily={FONTS.display} fontSize={140} fill="#1A1A1A">
      {day}
    </text>
    {year ? (
      <text x={0} y={122} textAnchor="middle" fontFamily={FONTS.type} fontSize={36} fill="#7A2F2B">
        {year}
      </text>
    ) : null}
    {[-80, 80].map((rx) => (
      <rect key={rx} x={rx - 8} y={-170} width={16} height={40} rx={8} fill="#5A5A64" />
    ))}
  </g>
);

/** Floating sheets that flutter out of a binder; staggered 0.05 s apart. */
export const PaperSpill: React.FC<{ x: number; y: number; start: number; count?: number }> = ({ x, y, start, count = 9 }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: count }).map((_, i) => {
        const t0 = start + i * 3;
        const t = Math.max(0, frame - t0) / FPS;
        if (frame < t0) return null;
        const dir = random(`ps-d-${i}`) * 2 - 1;
        const px = dir * 260 * Math.min(1, t / 1.2) + Math.sin(t * 4 + i) * 20;
        const py = -140 * Math.sin(Math.min(Math.PI, (t / 1.2) * Math.PI)) + Math.min(1, t / 1.2) * 60;
        const rot = dir * 200 * Math.min(1, t / 1.2) + Math.sin(t * 6 + i) * 10;
        const settle = interpolate(t, [0, 1.2], [1, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${rot}) scale(1 ${settle})`}>
            <rect x={-40} y={-52} width={80} height={104} fill="#F7F1E3" />
            {[0, 1, 2, 3, 4].map((k) => (
              <rect key={k} x={-30} y={-40 + k * 16} width={60 - (k % 2) * 14} height={4} fill="#7A8AA8" opacity={0.6} />
            ))}
          </g>
        );
      })}
    </g>
  );
};

/** Pop-in helper for any SVG group using the shared 0→105→100% overshoot. */
export const PopIn: React.FC<{ at: number; x: number; y: number; dur?: number; children: React.ReactNode }> = ({
  at,
  x,
  y,
  dur = 13,
  children,
}) => {
  const frame = useCurrentFrame();
  const s = overshoot(frame, at, dur);
  if (s <= 0) return null;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
};
