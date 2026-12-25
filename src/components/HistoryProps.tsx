import React from "react";
import { interpolateColors, random, useCurrentFrame } from "remotion";
import { useId } from "react";
import { FONTS, lerp } from "../theme";
import { Bush } from "./Nature";
import { Mood, XY, at, range } from "./Shapes";

/* =============================================================================
 * Royal treasure, market goods, building materials and machines from the past.
 * ========================================================================== */

export const BigCrown: React.FC<XY & { r?: number }> = ({ r = 0, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`}>
    <circle cy={-196} r={74} fill="#C8344A" />
    <path d="M 20 -267 A 74 74 0 0 1 20 -125 Q 62 -196 20 -267 Z" fill="#93203A" />
    <path d="M -60 -230 Q 0 -200 60 -230 M -72 -190 Q 0 -160 72 -190" stroke="#F4C64E" strokeWidth={8} fill="none" />
    <path d="M -64 -116 Q -60 -60 0 -56 Q 60 -60 64 -116 Q 40 -84 0 -84 Q -40 -84 -64 -116 Z" fill="#FBE08A" />
    <path
      d="M -150 0 V -96 H -128 V -124 H -100 V -96 H -78 V -60 H -52 V -96 H -30 V -124 H 30 V -96 H 52 V -60 H 78 V -96 H 100 V -124 H 128 V -96 H 150 V 0 Q 0 28 -150 0 Z"
      fill="#F4C64E"
    />
    <path d="M 78 -96 H 100 V -124 H 128 V -96 H 150 V 0 Q 116 8 78 11 Z" fill="#D69F2C" />
    <path d="M -150 -24 Q 0 4 150 -24 V 0 Q 0 28 -150 0 Z" fill="#FBE08A" />
    {(
      [
        [-108, -58, "#2F8FB0"],
        [0, -76, "#C8344A"],
        [108, -58, "#2F8FB0"],
        [-54, -28, "#3FA06A"],
        [54, -28, "#3FA06A"],
      ] as const
    ).map(([x, y, c], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={15} fill={c} />
        <circle cx={x - 5} cy={y - 5} r={5} fill="#fff" opacity={0.7} />
      </g>
    ))}
  </g>
);

export const Chain: React.FC<{ x: number; y1: number; y2: number }> = ({ x, y1, y2 }) => (
  <g>
    {range(Math.max(0, Math.floor((y2 - y1) / 34))).map((i) => (
      <ellipse
        key={i}
        cx={x}
        cy={y2 - 16 - i * 34}
        rx={i % 2 ? 5 : 13}
        ry={21}
        fill="none"
        stroke={i % 2 ? "#D69F2C" : "#F4C64E"}
        strokeWidth={8}
      />
    ))}
  </g>
);

export const Throne: React.FC<XY> = (p) => (
  <g transform={at(p)}>
    <path d="M -230 0 H 230 V -46 H -230 Z" fill="#B4733C" />
    <path d="M -190 -46 H 190 V -88 H -190 Z" fill="#D99A5B" />
    <path d="M -230 -46 H 230 V -34 H -230 Z M -190 -88 H 190 V -76 H -190 Z" fill="#F4C64E" />
    <path d="M -130 -88 V -470 Q -120 -570 0 -590 Q 120 -570 130 -470 V -88 Z" fill="#E0AE3C" />
    <path d="M -98 -120 V -456 Q -90 -532 0 -548 Q 90 -532 98 -456 V -120 Z" fill="#8E2F4A" />
    <path d="M 40 -540 Q 92 -520 98 -456 V -120 H 40 Z" fill="#6C2038" />
    <circle cy={-590} r={26} fill="#F4C64E" />
    {[-1, 1].map((k) => (
      <g key={k} transform={`scale(${k} 1)`}>
        <path d="M 104 -88 V -290 H 190 V -88 Z" fill="#F4C64E" />
        <path d="M 160 -88 V -290 H 190 V -88 Z" fill="#C8922A" />
        <circle cx={148} cy={-306} r={40} fill="#F4C64E" />
        <circle cx={148} cy={-306} r={18} fill="#2F8FB0" />
      </g>
    ))}
    <rect x={-112} y={-222} width={224} height={52} rx={22} fill="#C8344A" />
  </g>
);

export const Carpet: React.FC<XY & { w?: number; h?: number; split?: number; bloom?: number }> = ({
  w = 760,
  h = 560,
  split = 0,
  bloom = 1,
  ...p
}) => {
  const id = useId();
  const f = useCurrentFrame();
  const cross = `M ${-w / 2 + 58} 0 H ${w / 2 - 58} M 0 ${-h / 2 + 58} V ${h / 2 - 58}`;
  const art = (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#E3A82E" />
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} fill="#A3263C" />
      {range(22).map((i) => {
        const per = (i / 22) * 4;
        const s = Math.floor(per);
        const t = per - s;
        const a = w / 2 - 36;
        const b = h / 2 - 36;
        const [x, y] = [
          [-a + 2 * a * t, -b],
          [a, -b + 2 * b * t],
          [a - 2 * a * t, b],
          [-a, b - 2 * b * t],
        ][s];
        return <path key={i} d="M 0 -14 L 14 0 L 0 14 L -14 0 Z" transform={`translate(${x} ${y})`} fill={i % 2 ? "#FBE08A" : "#4FB6C9"} />;
      })}
      <rect x={-w / 2 + 58} y={-h / 2 + 58} width={w - 116} height={h - 116} fill="#2F7A4C" />
      <path d={cross} stroke="#F4C64E" strokeWidth={62} />
      <path d={cross} stroke="#4FB6E0" strokeWidth={36} />
      {range(12).map((i) => {
        const t = ((i * 0.5 + f * 0.012) % 3) / 3;
        const v = i >= 6;
        const d = (v ? h : w) / 2 - 74;
        return (
          <path
            key={i}
            d="M -13 -7 q 6.5 -8 13 0 t 13 0"
            stroke="#D6F4FF"
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
            opacity={Math.sin(t * Math.PI)}
            transform={`${v ? "rotate(90) " : ""}translate(${(i % 2 ? 1 : -1) * (54 + t * (d - 54))} ${((i * 7) % 3) * 5 - 2})`}
          />
        );
      })}
      {range(26).map((i) => {
        const v = i % 2;
        const u = 86 + (Math.floor(i / 4) / 6) * ((v ? h : w) / 2 - 170);
        return (
          <circle
            key={i}
            cx={0}
            cy={0}
            r={8}
            fill={["#FFFFFF", "#8AF0FF", "#FF6B8A"][i % 3]}
            transform={`${v ? "rotate(90) " : ""}translate(${(i % 4 < 2 ? 1 : -1) * u} ${i % 8 < 4 ? -40 : 40})`}
          />
        );
      })}
      <circle r={58} fill="#F4C64E" />
      <circle r={42} fill="#4FB6E0" />
      <circle r={18 + Math.sin(f * 0.1) * 4} fill="#D6F4FF" />
      {range(46).map((i) => {
        const x = (i % 2 ? 1 : -1) * (62 + random(`cx${i}`) * (w / 2 - 158));
        const y = (i % 4 < 2 ? 1 : -1) * (62 + random(`cy${i}`) * (h / 2 - 158));
        const s = lerp(bloom, [random(`cb${i}`) * 0.7, random(`cb${i}`) * 0.7 + 0.3], [0, 1]);
        const c = ["#FF6B8A", "#FFD166", "#FFFFFF", "#C77DFF", "#FF9F45"][i % 5];
        if (i % 5 === 1)
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <path
                d="M -20 -8 L -11 -20 H 11 L 20 -8 L 0 18 Z"
                fill={["#E8322A", "#4FD0F0", "#B46CFF"][i % 3]}
                stroke="#F4C64E"
                strokeWidth={5}
                strokeLinejoin="round"
              />
              <path d="M -9 -8 L 0 -18 L 6 -8 Z" fill="#fff" opacity={0.7} />
            </g>
          );
        return i % 7 === 0 ? (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-6} y={0} width={12} height={30} fill="#7A4426" />
            <circle cy={-14} r={32} fill="#6CC070" />
            <circle cx={10} cy={-6} r={18} fill="#4B9C55" />
            {[
              [-12, -20],
              [10, -26],
              [2, -4],
            ].map(([a, b], q) => (
              <circle key={q} cx={a} cy={b} r={6} fill="#FF6B5A" />
            ))}
          </g>
        ) : (
          <g key={i} transform={`translate(${x} ${y}) scale(${s * 0.9})`}>
            {range(5).map((q) => (
              <ellipse key={q} cy={-13} rx={8} ry={12} fill={c} transform={`rotate(${q * 72})`} />
            ))}
            <circle r={7} fill="#8A3A12" />
          </g>
        );
      })}
    </g>
  );
  if (split <= 0) return <g transform={at(p)}>{art}</g>;
  return (
    <g transform={at(p)}>
      {range(9).map((i) => {
        const cx = (i % 3) - 1;
        const cy = Math.floor(i / 3) - 1;
        return (
          <g
            key={i}
            transform={`translate(${cx * 74 * split} ${cy * 84 * split}) rotate(${(random(`cr${i}`) - 0.5) * 16 * split} ${(cx * w) / 3} ${(cy * h) / 3})`}
          >
            <clipPath id={`${id}${i}`}>
              <rect x={-w / 2 + ((cx + 1) * w) / 3} y={-h / 2 + ((cy + 1) * h) / 3} width={w / 3} height={h / 3} />
            </clipPath>
            <g clipPath={`url(#${id}${i})`}>{art}</g>
          </g>
        );
      })}
    </g>
  );
};

export const CarpetRoll: React.FC<XY> = (p) => (
  <g transform={at(p)}>
    <ellipse cx={0} cy={6} rx={380} ry={26} fill="#000" opacity={0.2} />
    <rect x={-330} y={-200} width={660} height={204} rx={12} fill="#A3263C" />
    <rect x={-330} y={-70} width={660} height={74} fill="#7A1A2E" />
    {range(7).map((i) => (
      <path
        key={i}
        d="M 0 -44 L 34 0 L 0 44 L -34 0 Z"
        transform={`translate(${-270 + i * 90} -110)`}
        fill={i % 2 ? "#F4C64E" : "#2F7A4C"}
      />
    ))}
    <rect x={-330} y={-196} width={660} height={18} fill="#F4C64E" />
    <rect x={-330} y={-26} width={660} height={18} fill="#C8922A" />
    <g transform="translate(330 -98)">
      <ellipse rx={52} ry={102} fill="#E3A82E" />
      {[82, 60, 38, 16].map((q, i) => (
        <ellipse key={q} rx={q * 0.5} ry={q} fill={i % 2 ? "#E3A82E" : "#A3263C"} />
      ))}
    </g>
  </g>
);

export const Stall: React.FC<XY & { children?: React.ReactNode }> = ({ children, ...p }) => (
  <g transform={at(p)}>
    <rect x={-400} y={-640} width={24} height={640} fill="#7A4B28" />
    <rect x={376} y={-640} width={24} height={640} fill="#7A4B28" />
    <rect x={-376} y={-600} width={752} height={410} fill="#8E5A34" />
    {children}
    <rect x={-430} y={-200} width={860} height={204} fill="#C08048" />
    <rect x={-430} y={-200} width={860} height={26} fill="#E3B47C" />
    {range(7).map((i) => (
      <rect key={i} x={-300 + i * 100} y={-174} width={6} height={178} fill="#8E5A34" />
    ))}
    {range(8).map((i) => (
      <path key={i} d={`M ${-440 + i * 110} -730 h 110 v 110 a 55 44 0 0 1 -110 0 Z`} fill={i % 2 ? "#FFF3D6" : "#D8452E"} />
    ))}
    <rect x={-452} y={-748} width={904} height={26} rx={8} fill="#7A4B28" />
  </g>
);

export const SilverCoin: React.FC<XY & { spin?: number }> = ({ spin = 0, ...p }) => (
  <g transform={`${at(p)} scale(${Math.max(0.12, Math.abs(Math.cos(spin)))} 1)`}>
    <circle r={44} fill="#AEB8C4" />
    <circle r={36} fill="#DDE4EC" />
    <path d="M -14 14 V -4 L -20 -16 L -8 -8 L 0 -20 L 8 -8 L 20 -16 L 14 -4 V 14 Z" fill="#8792A0" />
  </g>
);

export const Block: React.FC<XY & { r?: number; white?: boolean; w?: number; h?: number }> = ({ r = 0, white, w = 220, h = 140, ...p }) => {
  const c = white ? ["#FFFDF2", "#D9D3C0", "#FFFFFF"] : ["#EBCB92", "#A9763E", "#FBE6BC"];
  return (
    <g transform={`${at(p)} rotate(${r})`}>
      <path d={`M ${-w / 2} ${-h} L ${-w / 2 + 34} ${-h - 34} H ${w / 2 + 34} L ${w / 2} ${-h} Z`} fill={c[2]} />
      <path d={`M ${w / 2} ${-h} L ${w / 2 + 34} ${-h - 34} V -30 L ${w / 2} 0 Z`} fill={c[1]} />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={c[0]} />
      {[
        [0.2, 0.3],
        [0.7, 0.24],
        [0.44, 0.62],
        [0.82, 0.74],
        [0.14, 0.8],
      ].map(([a, b], i) => (
        <ellipse key={i} cx={-w / 2 + a * w} cy={-h + b * h} rx={9} ry={5} fill={c[1]} opacity={0.6} />
      ))}
    </g>
  );
};

export const Sledge: React.FC<XY & { white?: boolean }> = ({ white, ...p }) => (
  <g transform={at(p)}>
    <ellipse cx={0} cy={8} rx={210} ry={18} fill="#000" opacity={0.2} />
    <Block y={-34} white={white} w={250} h={160} />
    <path d="M -190 -6 H 150 Q 196 -8 206 -48 L 226 -44 Q 216 16 156 14 H -190 Z" fill="#8A5F3A" />
    <rect x={-190} y={-34} width={340} height={22} rx={5} fill="#A9774A" />
    {[-150, -40, 70].map((x) => (
      <rect key={x} x={x} y={-34} width={26} height={44} fill="#6B4730" />
    ))}
    <path d="M -100 -32 Q -96 -150 -92 -194 M 60 -32 Q 64 -150 68 -194" stroke="#E3CF9A" strokeWidth={11} fill="none" />
  </g>
);

export const CopperTool: React.FC<XY & { r?: number }> = ({ r = 0, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`}>
    <rect x={-22} y={-170} width={44} height={190} rx={10} fill="#8A5F3A" />
    <path d="M -28 20 H 28 L 40 150 Q 0 176 -40 150 Z" fill="#E08A4A" />
    <path d="M 4 20 H 28 L 40 150 Q 24 162 8 164 Z" fill="#B4602A" />
  </g>
);

export const RopeCoil: React.FC<XY> = (p) => (
  <g transform={at(p)} fill="none">
    <ellipse rx={130} ry={110} stroke="#C9A35E" strokeWidth={44} />
    <ellipse rx={130} ry={110} stroke="#8F6B30" strokeWidth={44} strokeDasharray="6 26" opacity={0.6} />
    <path d="M 90 80 Q 160 130 190 90" stroke="#C9A35E" strokeWidth={34} strokeLinecap="round" />
  </g>
);

export const Logs: React.FC<XY> = (p) => (
  <g transform={at(p)}>
    {[
      [-70, 60],
      [70, 60],
      [0, -56],
    ].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <rect x={-10} y={-62} width={170} height={124} fill="#6B4426" />
        <circle r={64} fill="#D9A66A" />
        <circle r={42} fill="none" stroke="#A8743A" strokeWidth={8} />
        <circle r={18} fill="none" stroke="#A8743A" strokeWidth={8} />
      </g>
    ))}
  </g>
);

export const Brick: React.FC<XY & { r?: number; c?: number }> = ({ r = 0, c = 0, ...p }) => {
  const [a, b, t] = [
    ["#D98A4E", "#A85C2C", "#F0B27C"],
    ["#CC7A42", "#984F24", "#E8A46C"],
    ["#E09C60", "#B06C36", "#F6C492"],
  ][c % 3];
  return (
    <g transform={`${at(p)} rotate(${r})`}>
      <path d="M -60 -44 L -40 -64 H 80 L 60 -44 Z" fill={t} />
      <path d="M 60 -44 L 80 -64 V -20 L 60 0 Z" fill={b} />
      <rect x={-60} y={-44} width={120} height={44} fill={a} />
    </g>
  );
};

export const BrickPile: React.FC<XY & { rows?: number; n?: number; k?: number }> = ({ rows = 4, n = 5, k = 1, ...p }) => {
  const list: Array<[number, number]> = [];
  for (let r = 0; r < rows; r++) for (let i = 0; i < n - r; i++) list.push([(i - (n - r - 1) / 2) * 124, -r * 46]);
  return (
    <g transform={at(p)}>
      <ellipse cx={20} cy={4} rx={n * 66} ry={18} fill="#000" opacity={0.18} />
      {list.slice(0, Math.round(list.length * k)).map(([x, y], i) => (
        <Brick key={i} x={x} y={y} c={Math.floor(random(`bp${i}`) * 3)} />
      ))}
    </g>
  );
};

export const BrickCart: React.FC<XY & { spin?: number; load?: number }> = ({ spin = 0, load = 9, ...p }) => (
  <g transform={at(p)}>
    <ellipse cx={0} cy={4} rx={190} ry={16} fill="#000" opacity={0.2} />
    {range(load).map((i) => {
      const r = Math.floor(i / 3);
      return <Brick key={i} x={((i % 3) - 1) * 112 - 6 + (r % 2) * 14} y={-104 - r * 45} c={i} s={0.92} />;
    })}
    <path d="M -180 -108 H 186 L 168 -52 H -162 Z" fill="#9A6536" />
    <path d="M -180 -108 H 186 L 182 -92 H -176 Z" fill="#B87E48" />
    <rect x={168} y={-90} width={190} height={13} rx={6} fill="#7A4B28" />
    <g transform={`translate(-30 -52) rotate(${spin})`}>
      <circle r={56} fill="#6B4122" />
      <circle r={42} fill="#A9713D" />
      <path d="M 0 -46 V 46 M -46 0 H 46 M -32 -32 L 32 32 M 32 -32 L -32 32" stroke="#6B4122" strokeWidth={10} />
      <circle r={13} fill="#3A2618" />
    </g>
  </g>
);

export const Ticket: React.FC<XY & { r?: number; n?: string }> = ({ r = 0, n = "XXXVII", ...p }) => (
  <g transform={`${at(p)} rotate(${r})`}>
    <path
      d="M -250 -110 L -120 -150 L 40 -134 L 200 -156 L 264 -40 L 236 96 L 110 146 L -60 128 L -210 150 L -270 30 Z"
      fill="#000"
      opacity={0.2}
      transform="translate(12 18)"
    />
    <path d="M -250 -110 L -120 -150 L 40 -134 L 200 -156 L 264 -40 L 236 96 L 110 146 L -60 128 L -210 150 L -270 30 Z" fill="#D9794A" />
    <path d="M 264 -40 L 236 96 L 110 146 L -60 128 L -210 150 L -230 118 L -60 100 L 104 116 L 212 76 L 240 -46 Z" fill="#B05A32" />
    <text textAnchor="middle" y={6} fontFamily={FONTS.display} fontSize={124} fill="#4A2214">
      {n}
    </text>
    <text textAnchor="middle" y={66} fontFamily={FONTS.display} fontSize={42} fill="#7A3A20">
      GATE · ROW · SEAT
    </text>
  </g>
);

export const Winch: React.FC<XY & { turn?: number }> = ({ turn = 0, ...p }) => (
  <g transform={at(p)}>
    <rect x={-26} y={-300} width={52} height={300} fill="#7A4B28" />
    <rect x={6} y={-300} width={20} height={300} fill="#5E3820" />
    {range(6).map((i) => (
      <rect key={i} x={-34} y={-290 + i * 18} width={68} height={12} rx={6} fill="#D9B98A" />
    ))}
    {range(4).map((i) => {
      const a = turn + (i * Math.PI) / 2;
      return (
        <path
          key={i}
          d={`M 0 -120 L ${Math.cos(a) * 170} ${-120 + Math.sin(a) * 26}`}
          stroke="#A9713D"
          strokeWidth={20}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

export const Cage: React.FC<XY & { children?: React.ReactNode }> = ({ children, ...p }) => (
  <g transform={at(p)}>
    <rect x={-190} y={-290} width={380} height={290} fill="#3A2618" opacity={0.65} />
    {children}
    {range(7).map((i) => (
      <rect key={i} x={-190 + i * 62} y={-290} width={11} height={290} fill="#A9713D" />
    ))}
    <rect x={-204} y={-306} width={408} height={26} rx={6} fill="#8A5630" />
    <rect x={-204} y={-14} width={408} height={28} rx={6} fill="#8A5630" />
  </g>
);

export const WoolBall: React.FC<XY & { r?: number }> = ({ r = 0, ...p }) => (
  <g transform={`${at(p)} rotate(${r})`}>
    <circle r={120} fill="#E86A8A" />
    <path d="M 40 -113 A 120 120 0 0 1 40 113 Q 96 0 40 -113 Z" fill="#C04A6C" />
    {range(5).map((i) => (
      <path
        key={i}
        d={`M ${-104 + i * 20} ${-50 - i * 12} Q ${10 + i * 14} ${-60 + i * 26} ${60 + i * 10} ${96 - i * 22}`}
        stroke="#FFB0C4"
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
      />
    ))}
  </g>
);

export const CarvedStone: React.FC<XY & { label: string; moss?: number; crack?: boolean }> = ({ label, moss = 0, crack, ...p }) => (
  <g transform={at(p)}>
    <ellipse cy={6} rx={200} ry={24} fill="#000" opacity={0.2} />
    <path d="M -150 0 V -470 Q -150 -590 0 -596 Q 150 -590 150 -470 V 0 Z" fill="#BDB5A0" />
    <path d="M 90 0 V -470 Q 90 -560 24 -595 Q 150 -586 150 -470 V 0 Z" fill="#928A74" />
    <g fill="#8E8672">
      <path d="M -70 -480 Q 0 -560 70 -480 L 52 -440 H -52 Z" />
      <circle cy={-396} r={44} />
      <rect x={-56} y={-340} width={112} height={120} rx={20} />
      <rect x={-110} y={-330} width={36} height={150} rx={14} />
      <rect x={74} y={-330} width={36} height={150} rx={14} />
    </g>
    <g fill="#D9D2BE">
      <circle cx={-14} cy={-402} r={8} />
      <circle cx={16} cy={-402} r={8} />
      <path d="M -18 -378 q 18 14 36 0" stroke="#D9D2BE" strokeWidth={7} fill="none" />
    </g>
    <rect x={-116} y={-176} width={232} height={112} rx={14} fill="#E8E1CE" />
    <text textAnchor="middle" y={-92} fontFamily={FONTS.display} fontSize={92} fill="#5E3A24">
      {label}
    </text>
    {crack ? <path d="M -40 -590 L -10 -500 L -50 -420 L 20 -330" stroke="#5E5646" strokeWidth={10} fill="none" /> : null}
    {moss > 0 ? (
      <g opacity={moss}>
        <Bush x={-120} y={-560} s={0.8} seed="ms1" />
        <Bush x={110} y={-590} s={0.9} seed="ms2" />
        <Bush x={-150} y={-60} s={0.9} seed="ms3" />
        <Bush x={150} y={-20} s={1} seed="ms4" />
      </g>
    ) : null}
  </g>
);

export const JadeSkeleton: React.FC<XY & { glow?: number }> = ({ glow = 1, ...p }) => (
  <g transform={at(p)}>
    <path d="M -300 60 Q -290 -30 -160 -40 H 160 Q 290 -30 300 60 Z" fill="#E8E1CE" />
    <g fill="#FFF6E2">
      <path d="M -84 -210 Q -84 -310 0 -314 Q 84 -310 84 -210 Q 84 -170 56 -160 V -128 H -56 V -160 Q -84 -170 -84 -210 Z" />
      <rect x={-14} y={-130} width={28} height={50} />
      <path d="M -160 -40 Q -150 -96 0 -100 Q 150 -96 160 -40 Z" />
    </g>
    <g fill="#3A2A34">
      <ellipse cx={-34} cy={-214} rx={22} ry={26} />
      <ellipse cx={34} cy={-214} rx={22} ry={26} />
      <path d="M -9 -176 L 0 -196 L 9 -176 Z" />
      {[-34, -17, 0, 17, 34].map((x) => (
        <rect key={x} x={x - 3} y={-156} width={6} height={26} />
      ))}
    </g>
    {range(3).map((r) =>
      range(11 + r * 2).map((i) => {
        const n = 11 + r * 2;
        const a = Math.PI * (0.08 + (0.84 * i) / (n - 1));
        return (
          <circle
            key={`${r}${i}`}
            cx={Math.cos(a) * (96 + r * 34)}
            cy={-96 + Math.sin(a) * (54 + r * 32)}
            r={15}
            fill={["#3FBF9A", "#2FA06A", "#6FE0B8"][(i + r) % 3]}
          />
        );
      }),
    )}
    <circle cx={0} cy={36} r={30} fill="#6FE0B8" />
    <circle cx={0} cy={36} r={14} fill="#1F7A5A" />
    {[-104, 104].map((x) => (
      <circle key={x} cx={x} cy={-206} r={20} fill="#3FBF9A" />
    ))}
    <circle cy={-20} r={260} fill="#6FE0B8" opacity={0.14 * glow} />
  </g>
);

export const TurnipLantern: React.FC<XY & { pumpkin?: boolean; glow?: number }> = ({ pumpkin, glow = 1, ...p }) => {
  const f = useCurrentFrame();
  const fl = glow * (0.85 + Math.sin(f * 0.37) * 0.08 + Math.sin(f * 0.91) * 0.07);
  const light = interpolateColors(fl, [0, 1], ["#2A1410", "#FFD65A"]);
  return (
    <g transform={at(p)}>
      <circle cy={-130} r={250} fill="#FFB04A" opacity={0.16 * fl} />
      <ellipse rx={150} ry={16} fill="#000" opacity={0.25} />
      {pumpkin ? (
        <>
          <path d="M -12 -250 Q -20 -310 26 -318 L 40 -296 Q 14 -290 18 -246 Z" fill="#5E8A3A" />
          {[
            [-104, 74],
            [104, 74],
            [-56, 90],
            [56, 90],
            [0, 80],
          ].map(([x, r], i) => (
            <ellipse key={i} cx={x} cy={-126} rx={r} ry={128} fill={["#D8661E", "#C4561A", "#EE7E2A", "#E2701F", "#F8923A"][i]} />
          ))}
          <path d="M -110 -160 L -64 -210 L -30 -150 Z M 110 -160 L 64 -210 L 30 -150 Z M -14 -110 L 0 -140 L 14 -110 Z" fill={light} />
          <path
            d="M -122 -96 L -84 -78 L -70 -96 L -40 -66 L -22 -84 L 0 -62 L 22 -84 L 40 -66 L 70 -96 L 84 -78 L 122 -96 Q 90 -14 0 -14 Q -90 -14 -122 -96 Z"
            fill={light}
          />
        </>
      ) : (
        <>
          <path
            d="M -30 -270 Q -60 -350 -96 -372 M 0 -276 Q 0 -360 10 -400 M 30 -270 Q 60 -340 100 -350"
            stroke="#6A9A4A"
            strokeWidth={20}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M -136 -160 Q -130 -280 0 -284 Q 130 -280 136 -160 Q 132 -50 34 -14 Q 8 10 0 40 Q -8 10 -34 -14 Q -132 -50 -136 -160 Z"
            fill="#EADFC2"
          />
          <path d="M -136 -160 Q -130 -280 0 -284 Q 130 -280 136 -160 Q 70 -206 0 -204 Q -70 -206 -136 -160 Z" fill="#9A5A8A" />
          <path d="M 60 -274 Q 130 -250 136 -160 Q 132 -50 34 -14 Q 110 -110 60 -274 Z" fill="#000" opacity={0.12} />
          <ellipse cx={-50} cy={-156} rx={28} ry={24} fill={light} />
          <ellipse cx={50} cy={-150} rx={24} ry={28} fill={light} />
          <path d="M -10 -112 L 2 -136 L 14 -112 Z" fill={light} />
          <path d="M -76 -92 Q 0 -70 78 -96 Q 60 -34 0 -34 Q -60 -34 -76 -92 Z" fill={light} />
          {[-44, -8, 32].map((x) => (
            <rect key={x} x={x} y={-88} width={18} height={24} fill="#EADFC2" />
          ))}
        </>
      )}
    </g>
  );
};

export const Ruins: React.FC<XY> = (p) => {
  const wall = (x: number, w: number, h: number, k: string) => (
    <g key={k}>
      <path
        d={`M ${x} 0 L ${x + 4} ${-h * 0.7} L ${x + w * 0.2} ${-h} L ${x + w * 0.42} ${-h * 0.86} L ${x + w * 0.6} ${-h * 0.55} L ${x + w * 0.8} ${-h * 0.62} L ${x + w} ${-h * 0.2} L ${x + w} 0 Z`}
        fill="#A9A08E"
      />
      <path
        d={`M ${x + w * 0.55} 0 L ${x + w * 0.6} ${-h * 0.55} L ${x + w * 0.8} ${-h * 0.62} L ${x + w} ${-h * 0.2} L ${x + w} 0 Z`}
        fill="#7F7768"
      />
      {[0.12, 0.3, 0.46].map((k2, i) => (
        <ellipse key={i} cx={x + w * k2} cy={-h * (0.24 + i * 0.12)} rx={9} ry={6} fill="#D6CDB9" />
      ))}
    </g>
  );
  return (
    <g transform={at(p)}>
      {wall(-150, 90, 120, "a")}
      {wall(-40, 70, 60, "b")}
      <path
        d="M 50 0 V -128 Q 60 -150 82 -146 L 86 -80 Q 100 -112 126 -100 L 128 -64 L 146 -52 V 0 H 118 V -48 Q 100 -66 86 -44 V 0 Z"
        fill="#B7AE9B"
      />
      <path d="M 126 -100 L 128 -64 L 146 -52 V 0 H 118 V -48 L 110 -56 Z" fill="#7F7768" />
    </g>
  );
};

export const Well: React.FC<XY & { drop?: number }> = ({ drop = 0, ...p }) => (
  <g transform={at(p)}>
    <ellipse cx={0} cy={6} rx={230} ry={26} fill="#000" opacity={0.25} />
    <rect x={-176} y={-520} width={26} height={400} fill="#6B4730" />
    <rect x={150} y={-520} width={26} height={400} fill="#553723" />
    <path d="M -230 -500 L 0 -640 L 230 -500 L 200 -484 L 0 -600 L -200 -484 Z" fill="#8C5A3C" />
    <path d="M -200 -484 L 0 -600 L 200 -484 Z" fill="#A06A46" />
    <rect x={-160} y={-440} width={320} height={24} rx={12} fill="#7A5236" />
    <path d="M 0 -420 V -300" stroke="#D9C79A" strokeWidth={8} />
    <g transform={`rotate(${lerp(drop, [0, 1], [0, 128])} 0 -290)`}>
      <path d="M -60 -300 L 60 -300 L 46 -190 L -46 -190 Z" fill="#9A6A40" />
      <path d="M 16 -300 L 60 -300 L 46 -190 L 14 -190 Z" fill="#6E4829" />
      <rect x={-62} y={-282} width={124} height={12} fill="#5C6470" />
      <path d="M -56 -300 Q 0 -370 56 -300" stroke="#5C6470" strokeWidth={8} fill="none" />
    </g>
    <path d="M -200 0 L -186 -150 L 186 -150 L 200 0 Z" fill="#B9AFA0" />
    <path d="M 70 0 L 66 -150 L 186 -150 L 200 0 Z" fill="#8F8578" />
    {[
      [-170, -130],
      [-80, -130],
      [10, -130],
      [100, -130],
      [-130, -84],
      [-30, -84],
      [66, -84],
      [-180, -40],
      [-80, -40],
      [20, -40],
      [110, -40],
    ].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width={72} height={34} rx={8} fill="#D3CABB" opacity={0.55} />
    ))}
    <ellipse cx={0} cy={-150} rx={190} ry={34} fill="#D3CABB" />
    <ellipse cx={0} cy={-148} rx={150} ry={23} fill="#2A2430" />
  </g>
);

export const Banknote: React.FC<XY & { r?: number; flip?: number }> = ({ r = 0, flip = 1, ...p }) => (
  <g transform={`${at(p)} rotate(${r}) scale(1 ${flip})`}>
    <rect x={-90} y={-48} width={180} height={96} rx={8} fill="#9CCB8C" />
    <rect x={-80} y={-38} width={160} height={76} rx={5} fill="none" stroke="#4E8A4C" strokeWidth={5} />
    <circle r={27} fill="#4E8A4C" />
    <path
      d="M -8 14 H 12 M -8 14 Q 0 4 -4 -4 Q -8 -18 6 -16 M -10 0 H 6"
      stroke="#E3F4D8"
      strokeWidth={5}
      fill="none"
      strokeLinecap="round"
    />
  </g>
);

export const MintBench: React.FC<XY> = (p) => (
  <g transform={at(p)}>
    <ellipse cx={0} cy={6} rx={210} ry={24} fill="#000" opacity={0.25} />
    <path d="M -170 0 L -150 -210 L 150 -210 L 170 0 Z" fill="#8A5F3A" />
    <path d="M 50 0 L 46 -210 L 150 -210 L 170 0 Z" fill="#65432A" />
    <ellipse cx={0} cy={-210} rx={152} ry={36} fill="#B98855" />
    <ellipse cx={0} cy={-210} rx={96} ry={21} fill="none" stroke="#9A6D42" strokeWidth={7} />
    <path d="M -44 -212 L -34 -268 H 34 L 44 -212 Z" fill="#5C6470" />
    <ellipse cx={0} cy={-268} rx={36} ry={10} fill="#9AA4B0" />
  </g>
);
