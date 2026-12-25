import React, { useId } from "react";
import { interpolateColors, random, useCurrentFrame } from "remotion";
import { FONTS, lerp } from "../theme";
import { Bush, Flame } from "./Nature";
import { Eyes, Mood, XY, at, range } from "./Shapes";

/* =============================================================================
 * Big old buildings and whole cities. Bottom-centre origins. Many have moods.
 * ========================================================================== */

const R = 480;

const TIERS = [168, 160, 152, 128];

const TOP = [0, 168, 328, 480, 608];

const rad = (a: number) => (a * Math.PI) / 180;

const px = (a: number, r = R) => Math.sin(rad(a)) * r;

const dip = (a: number) => (1 - Math.cos(rad(a))) * -74;

const quad = (a: number, b: number, y0: number, y1: number, r = R) =>
  `M ${px(a, r)} ${dip(a) - y0} L ${px(b, r)} ${dip(b) - y0} L ${px(b, r)} ${dip(b) - y1} L ${px(a, r)} ${dip(a) - y1} Z`;

const archPath = (a: number, half: number, y0: number, h: number, r = R) => {
  const x0 = px(a - half, r);
  const x1 = px(a + half, r);
  const y = dip(a) - y0;
  const w = x1 - x0;
  return `M ${x0} ${y} V ${y - h + w * 0.42} Q ${x0} ${y - h} ${(x0 + x1) / 2} ${y - h - w * 0.06} Q ${x1} ${y - h} ${x1} ${y - h + w * 0.42} V ${y} Z`;
};

const Face: React.FC<{ mood: Mood; look: [number, number]; blush?: boolean; shades?: number }> = ({ mood, look, blush, shades }) => {
  const f = useCurrentFrame();
  const blink = f % 150 > 143 ? 0.1 : 1;
  const big = mood === "shock" ? 1.2 : 1;
  const brow: Record<Mood, [number, number]> = {
    none: [0, 0],
    happy: [-8, -4],
    smug: [12, 0],
    shock: [-14, -18],
    sad: [-20, 0],
    worried: [-16, -6],
    wink: [4, -4],
    angry: [22, 8],
  };
  return (
    <g transform="translate(0 -424)">
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${k * 80} 0)`}>
          {mood === "wink" && k === 1 ? (
            <path d="M -42 6 Q 0 -28 42 6" stroke="#5E4028" strokeWidth={17} fill="none" strokeLinecap="round" />
          ) : (
            <g transform={`scale(${big} ${big * blink})`}>
              <ellipse
                rx={56}
                ry={mood === "smug" || mood === "angry" ? 45 : 58}
                fill="#fff"
                stroke="#000"
                strokeOpacity={0.15}
                strokeWidth={6}
              />
              <circle cx={look[0] * 21} cy={look[1] * 21} r={mood === "shock" ? 18 : 28} fill="#2B2430" />
              <circle cx={look[0] * 21 + 10} cy={look[1] * 21 - 10} r={9} fill="#fff" />
            </g>
          )}
          <path
            d="M -48 0 H 48"
            stroke="#5E4028"
            strokeWidth={18}
            strokeLinecap="round"
            transform={`translate(0 ${-84 + brow[mood][1]}) rotate(${-k * brow[mood][0]})`}
          />
          {blush ? <ellipse cx={k * 84} cy={60} rx={40} ry={20} fill="#F0705A" opacity={0.6} /> : null}
        </g>
      ))}
      {shades !== undefined ? (
        <g transform={`translate(0 ${(1 - Math.min(1, shades)) * -1000})`}>
          <path d="M -164 -46 H 164 L 158 -8 Q 142 68 84 64 Q 26 60 15 -8 H -15 Q -26 60 -84 64 Q -142 68 -158 -8 Z" fill="#15151B" />
          <path d="M -130 -28 H -84 L -122 32 Z M 38 -28 H 84 L 46 32 Z" fill="#fff" opacity={0.35} />
        </g>
      ) : null}
    </g>
  );
};

export interface AmphitheatreProps extends XY {
  /** 0..1: how much of the right-hand outer wall has fallen */
  ruin?: number;
  /** 0..1 storeys built */
  build?: number;
  mood?: Mood;
  look?: [number, number];
  blush?: boolean;
  shades?: number;
  /** 0..1 awning spread over the top */
  roof?: number;
  /** 0..1 plants growing over it */
  green?: number;
  holes?: boolean;
  /** 0..1 flames along the rim */
  fire?: number;
  /** 0..1 medieval battlements and flags on top */
  castle?: number;
  night?: boolean;
  children?: React.ReactNode;
}

const COLS = range(17).map((i) => -80 + i * 10);

const RUINED = (i: number) => (i < 9 ? 608 : i === 9 ? 566 : i === 10 ? 482 : i === 11 ? 404 : i === 12 ? 330 : i === 13 ? 262 : 172);

export const Amphitheatre: React.FC<AmphitheatreProps> = ({
  ruin = 1,
  build = 1,
  mood = "none",
  look = [0, 0],
  blush,
  shades,
  roof = 0,
  green = 0,
  holes,
  fire = 0,
  castle = 0,
  night,
  children,
  ...p
}) => {
  const id = useId();
  const f = useCurrentFrame();
  const tint = (a: number, back = false) => {
    const k = (a + 80) / 160;
    const c = interpolateColors(k, [0, 0.35, 1], night ? ["#7A6A78", "#8E7C84", "#4A4058"] : ["#E8CFA0", "#F0DAB0", "#B9945E"]);
    return back ? interpolateColors(0.35, [0, 1], [c, night ? "#2A2438" : "#6E4E30"]) : c;
  };
  const full = 608 * build;
  const hOf = (i: number) => Math.min(full, 608 + (RUINED(i) - 608) * ruin);
  return (
    <g transform={at(p)}>
      <path d="M -500 -20 Q 0 70 520 -20 L 640 30 Q 60 110 -440 40 Z" fill="#000" opacity={0.18} />
      {/* back of the bowl, seen over the front rim */}
      {build > 0.9 ? (
        <g clipPath={ruin > 0 ? `url(#${id}b)` : undefined}>
          <clipPath id={`${id}b`}>
            <path
              d={`M -600 -900 H ${520 - ruin * 610} L ${520 - ruin * 600} -716 l 20 12 l 12 26 l 30 8 l 8 24 l 34 10 l 6 40 V -500 H -600 Z`}
            />
          </clipPath>
          <ellipse cy={-664} rx={462} ry={66} fill={night ? "#3A3048" : "#A9824E"} />
          <ellipse cy={-650} rx={430} ry={52} fill={night ? "#2A2238" : "#8A6438"} />
          {range(5).map((i) => (
            <ellipse
              key={i}
              cy={-644 + i * 6}
              rx={410 - i * 26}
              ry={42 - i * 5}
              fill="none"
              stroke="#000"
              strokeOpacity={0.14}
              strokeWidth={4}
            />
          ))}
        </g>
      ) : null}
      {/* inner ring that the lost outer wall used to hide */}
      {ruin > 0 && build >= 1
        ? COLS.map((a, i) =>
            i > 8 ? (
              <g key={a}>
                <path d={quad(a - 5, a + 5.2, 0, i > 13 ? 330 : i > 11 ? 372 : 420, R * 0.93)} fill={tint(a, true)} />
                {[0, 1, 2].map((t) => (
                  <path key={t} d={archPath(a, 3.1, TOP[t] * 0.76 + 10, TIERS[t] * 0.58, R * 0.93)} fill={night ? "#1C1628" : "#4A3220"} />
                ))}
              </g>
            ) : null,
          )
        : null}
      {COLS.map((a, i) => {
        const h = hOf(i);
        if (h <= 2) return null;
        const c = tint(a);
        const mid = Math.abs(a) < 6;
        const jag = h < 600 && build >= 1 ? 1 : 0;
        return (
          <g key={a}>
            <path d={quad(a - 5, a + 5.2, 0, h)} fill={c} />
            {jag ? (
              <path d={`M ${px(a - 5)} ${dip(a) - h + 1} l 8 -20 l 14 8 l 9 -18 l 12 14 L ${px(a + 5.2)} ${dip(a) - h + 1} Z`} fill={c} />
            ) : null}
            {TIERS.map((th, t) => {
              if (h < TOP[t] + th * 0.62) return null;
              if (t === 3)
                return i % 2 === 0 && Math.abs(a) > 22 ? (
                  <path key={t} d={quad(a - 1.7, a + 1.7, TOP[3] + 40, TOP[3] + 84)} fill={night ? "#1C1628" : "#5E4028"} />
                ) : null;
              if (mid && t < 2) return null;
              if (t === 2 && Math.abs(a) < 18) return null;
              return (
                <g key={t}>
                  <path
                    d={archPath(a, 3.55, TOP[t] + 14, th * 0.76)}
                    fill={night ? (random(`lt${i}${t}`) > 0.55 ? "#FFC86A" : "#1C1628") : "#5E4028"}
                  />
                  <path d={archPath(a - 0.9, 2.5, TOP[t] + 14, th * 0.68)} fill="#000" opacity={0.22} />
                  {t > 0 && !night && i % 3 === 0 ? (
                    <path d={`M ${px(a)} ${dip(a) - TOP[t] - 16} v -44 q -8 -10 0 -26 q 9 16 1 26 Z`} fill="#F5E8CC" />
                  ) : null}
                </g>
              );
            })}
            {/* half columns */}
            <path d={quad(a + 4.4, a + 5.6, 0, Math.min(h, 480))} fill="#fff" opacity={0.2} />
            {holes && Math.abs(a) < 72
              ? range(7).map((q) => {
                  const y = random(`hx${i}${q}`) * Math.min(h, 590);
                  return <circle key={q} cx={px(a + (random(`hy${i}${q}`) - 0.5) * 8)} cy={dip(a) - y - 10} r={8.5} fill="#3A2416" />;
                })
              : null}
          </g>
        );
      })}
      {/* cornices follow the curve */}
      {TOP.slice(1).map((y, t) => {
        const cols = COLS.filter((_, i) => hOf(i) >= y - 4);
        if (!cols.length) return null;
        const d = range((cols.length - 1) * 2 + 2)
          .map((q) => {
            const a = cols[0] - 5 + q * 5;
            return `${q ? "L" : "M"} ${px(a)} ${dip(a) - y}`;
          })
          .join(" ");
        return (
          <g key={y}>
            <path d={d} stroke={night ? "#9A8890" : "#FBEBC8"} strokeWidth={t === 3 ? 20 : 15} fill="none" />
            <path d={d} stroke="#000" strokeOpacity={0.14} strokeWidth={7} fill="none" transform="translate(0 11)" />
          </g>
        );
      })}
      {/* the big entrance is the mouth */}
      {full > 300 ? (
        <g transform="translate(0 0)">
          <path d="M -86 0 V -196 Q -86 -290 0 -294 Q 86 -290 86 -196 V 0 Z" fill={night ? "#8E7C84" : "#FBEBC8"} />
          <path d="M -64 0 V -190 Q -64 -266 0 -270 Q 64 -266 64 -190 V 0 Z" fill="#4A2A20" />
          <path d="M -44 0 V -170 Q -44 -232 0 -236 Q 44 -232 44 -170 V 0 Z" fill="#2C1814" />
        </g>
      ) : null}
      {roof > 0 ? (
        <g>
          <clipPath id={id}>
            <path d="M -560 -900 H 560 V -604 Q 0 -500 -560 -604 Z" />
          </clipPath>
          <g opacity={Math.min(1, roof * 3)}>
            {range(13).map((i) => {
              const a = -84 + i * 14;
              const x = px(a);
              const y = dip(a) - 608;
              const nx = px(a + 14 * roof);
              return i < 12 ? (
                <path
                  key={i}
                  d={`M ${x} ${y - 34} Q ${(x + nx) / 2} ${y - 20} ${nx} ${dip(a + 14) - 642} L ${nx * 0.46} ${-706} L ${x * 0.46} -706 Z`}
                  fill={i % 2 ? "#F7EBD0" : "#D8452E"}
                />
              ) : null;
            })}
          </g>
          {range(13).map((i) => {
            const a = -84 + i * 14;
            return <path key={i} d={`M ${px(a)} ${dip(a) - 590} v -92`} stroke="#7A4B28" strokeWidth={10} strokeLinecap="round" />;
          })}
        </g>
      ) : null}
      {castle > 0 ? (
        <g opacity={Math.min(1, castle * 2)}>
          {COLS.map((a, i) =>
            i < 11 && i % 2 === 0 ? <path key={a} d={quad(a - 3, a + 3, 600, 600 + 44 * castle)} fill={tint(a)} /> : null,
          )}
          {[-300, 118].map((x, i) => (
            <g key={x} transform={`translate(${x} ${-600 + (1 - castle) * 120})`}>
              <rect x={-58} y={-190} width={116} height={200} fill="#9C8468" />
              <rect x={14} y={-190} width={44} height={200} fill="#7A6450" />
              {[-66, -22, 22].map((q) => (
                <rect key={q} x={q} y={-224} width={34} height={40} fill={q > 0 ? "#7A6450" : "#9C8468"} />
              ))}
              <path d="M -12 -90 V -134 Q 0 -152 12 -134 V -90 Z" fill="#2B2430" />
              <rect x={-4} y={-330} width={8} height={110} fill="#5E4028" />
              <path
                d={`M 4 -328 Q 50 ${-340 + Math.sin(f * 0.13 + i) * 9} 104 ${-314 + Math.sin(f * 0.13 + i) * 8} L 4 -270 Z`}
                fill="#B3282A"
              />
            </g>
          ))}
        </g>
      ) : null}
      {green > 0 ? (
        <g>
          {range(46).map((i) => {
            const col = Math.floor(random(`gc${i}`) * 17);
            const k = lerp(green, [random(`gk${i}`) * 0.7, random(`gk${i}`) * 0.7 + 0.3], [0, 1]);
            const a = COLS[col];
            const top = hOf(col);
            const y = i % 3 === 0 ? top : [150, 318, 470][i % 3] * 1.02;
            if (k <= 0 || y > top || (Math.abs(a) < 18 && y > 330)) return null;
            const s = k * (0.7 + random(`gs${i}`) * 0.7);
            return (
              <g key={i} transform={`translate(${px(a + (random(`gx${i}`) - 0.5) * 8)} ${dip(a) - y}) scale(${s})`}>
                <path
                  d={`M 0 0 Q -26 40 -8 84 Q ${8 + Math.sin(f * 0.05 + i) * 5} 40 6 0 Z M 14 0 Q 34 26 24 60 Q 6 30 8 0 Z`}
                  fill="#4F8A48"
                />
                <circle cx={-18} cy={-8} r={24} fill="#5E9C50" />
                <circle cx={14} cy={-14} r={30} fill="#76B45E" />
                <circle cx={36} cy={-2} r={18} fill="#4F8A48" />
                {i % 2 ? (
                  <g fill={["#FF6B8A", "#FFD166", "#fff"][i % 3]}>
                    <circle cx={-14} cy={-18} r={7} />
                    <circle cx={18} cy={-30} r={8} />
                    <circle cx={34} cy={-8} r={6} />
                  </g>
                ) : null}
              </g>
            );
          })}
        </g>
      ) : null}
      {fire > 0
        ? range(8).map((i) => {
            const a = -66 + i * 18;
            return (
              <Flame
                key={i}
                x={px(a)}
                y={dip(a) - Math.min(600, hOf(Math.min(16, Math.round((a + 80) / 10)))) + 10}
                s={fire * (0.7 + random(`fr${i}`) * 0.6)}
                seed={`cf${i}`}
              />
            );
          })
        : null}
      {mood !== "none" ? <Face mood={mood} look={look} blush={blush} shades={shades} /> : null}
      {children}
    </g>
  );
};

const SKINS = ["#E8B48F", "#C98E6A", "#A8724F", "#D9A57F"];

const CLOTH = ["#F3EBD8", "#D8574A", "#E8A23C", "#5E8CC0", "#8E6FB0", "#6A8E3E"];

export const ArenaInterior: React.FC<{ floor?: number; cheer?: number; awning?: boolean; empty?: boolean; sky?: string }> = ({
  floor = 1250,
  cheer = 0.3,
  awning,
  empty,
  sky = "#8CC8E8",
}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-600} width={1900} height={1800} fill={sky} />
      {awning
        ? range(9).map((i) => (
            <path
              key={i}
              d={`M ${-420 + i * 215} -500 h 215 L ${540 + (i - 3.5) * 74} 330 h -74 Z`}
              fill={i % 2 ? "#F7EBD0" : "#D8452E"}
              opacity={0.95}
            />
          ))
        : null}
      {range(6).map((r) => {
        const y = floor - 170 - (5 - r) * 92;
        const bow = 90 - r * 9;
        return (
          <g key={r}>
            <path
              d={`M -400 ${y - 70 - bow} Q 540 ${y - 70 + bow} 1480 ${y - 70 - bow} V ${y + 90} H -400 Z`}
              fill={r % 2 ? "#D9BC8A" : "#CBAA74"}
            />
            {empty
              ? null
              : range(19).map((i) => {
                  const x = -110 + i * 70 + (r % 2) * 35;
                  const t = (x - 540) / 940;
                  const yy =
                    y - 78 + bow * (1 - 2 * t * t) - bow * 0.5 - Math.abs(Math.sin(f * 0.22 + random(`cr${r}${i}`) * 6)) * 20 * cheer;
                  const q = Math.floor(random(`cc${r}${i}`) * 6);
                  return (
                    <g key={i} transform={`translate(${x} ${yy})`}>
                      <path d="M -26 40 Q -26 -4 0 -6 Q 26 -4 26 40 Z" fill={CLOTH[q]} />
                      {cheer > 0.6 && (i + r) % 2 ? (
                        <path d="M -20 6 L -34 -40 M 20 6 L 34 -40" stroke={SKINS[q % 4]} strokeWidth={9} strokeLinecap="round" />
                      ) : null}
                      <circle cy={-22} r={19} fill={SKINS[q % 4]} />
                      <path
                        d="M -19 -24 Q -16 -44 0 -43 Q 16 -44 19 -24 Q 0 -34 -19 -24 Z"
                        fill={["#3A2618", "#5E3A22", "#24160F"][q % 3]}
                      />
                    </g>
                  );
                })}
          </g>
        );
      })}
      <path d={`M -400 ${floor - 190} H 1480 V ${floor + 40} H -400 Z`} fill="#B98A54" />
      <path d={`M -400 ${floor - 190} H 1480 V ${floor - 166} H -400 Z`} fill="#F2DDB0" />
      {range(9).map((i) => (
        <path
          key={i}
          d={`M ${-130 + i * 160} ${floor + 10} V ${floor - 110} q 0 -34 34 -34 q 34 0 34 34 V ${floor + 10} Z`}
          fill="#8A5F36"
        />
      ))}
      <path d={`M -400 ${floor} Q 540 ${floor - 34} 1480 ${floor} V 2600 H -400 Z`} fill="#EBCB92" />
      <path d={`M -400 ${floor + 230} Q 420 ${floor + 150} 1480 ${floor + 300} V 2600 H -400 Z`} fill="#D9B274" opacity={0.7} />
      {range(16).map((i) => (
        <ellipse
          key={i}
          cx={random(`ap${i}`) * 1100}
          cy={floor + 60 + random(`aq${i}`) * 700}
          rx={18 + random(`ar${i}`) * 30}
          ry={7}
          fill="#C99E60"
          opacity={0.6}
        />
      ))}
    </g>
  );
};

export const OldTownRow: React.FC<XY & { burn?: number; seed?: string; n?: number; k?: number }> = ({
  burn = 0,
  seed = "rr",
  n = 7,
  k = 1,
  ...p
}) => (
  <g transform={at(p)}>
    {range(n).map((i) => {
      const w = 170 + random(`${seed}w${i}`) * 50;
      const h = (260 + random(`${seed}h${i}`) * 190) * k;
      const x = (i - (n - 1) / 2) * 186;
      const [a, b] = [
        ["#E8C48E", "#C49A60"],
        ["#D98E66", "#B06A46"],
        ["#F0DAB0", "#CDB180"],
        ["#C97E5A", "#A05E40"],
      ][Math.floor(random(`${seed}c${i}`) * 4)];
      const dark = burn > 0.6;
      return (
        <g key={i} transform={`translate(${x} 0)`}>
          <rect x={-w / 2} y={-h} width={w} height={h} fill={dark ? "#7A4636" : a} />
          <rect x={w * 0.2} y={-h} width={w * 0.3} height={h} fill={dark ? "#5A3028" : b} />
          <path
            d={`M ${-w / 2 - 16} ${-h} L ${-w / 2 + 24} ${-h - 56} H ${w / 2 - 24} L ${w / 2 + 16} ${-h} Z`}
            fill={dark ? "#6E2E22" : "#C8553A"}
          />
          {range(5).map((q) => (
            <path key={q} d={`M ${-w / 2 + 18 + (q * (w - 36)) / 4} ${-h - 2} v -48`} stroke="#000" strokeOpacity={0.12} strokeWidth={7} />
          ))}
          {range(Math.floor(h / 100)).map((r) =>
            [-0.28, 0.02].map((q) => (
              <rect
                key={`${r}${q}`}
                x={w * q}
                y={-h + 34 + r * 96}
                width={30}
                height={46}
                rx={13}
                fill={burn > 0.2 ? "#FFB84A" : "#5E3A24"}
              />
            )),
          )}
          {burn > 0 ? (
            <Flame
              x={(random(`${seed}f${i}`) - 0.5) * 60}
              y={-h - 30}
              s={burn * (0.9 + random(`${seed}g${i}`) * 0.7)}
              seed={`${seed}${i}`}
            />
          ) : null}
        </g>
      );
    })}
  </g>
);

export const GoldenPalace: React.FC<XY & { k?: number }> = ({ k = 1, ...p }) => (
  <g transform={`${at(p)} scale(1 ${Math.max(0.001, k)})`}>
    {[-1, 1].map((s) => (
      <g key={s} transform={`scale(${s} 1)`}>
        <rect x={130} y={-230} width={330} height={234} fill={s < 0 ? "#F4C64E" : "#DDA433"} />
        <path d="M 110 -230 H 480 L 460 -276 H 130 Z" fill="#C8553A" />
        {range(5).map((i) => (
          <g key={i}>
            <path d={`M ${156 + i * 62} 4 V -120 q 0 -28 24 -30 q 24 2 24 30 V 4 Z`} fill="#8E5A22" />
            <rect x={142 + i * 62} y={-206} width={13} height={210} fill="#FFF0B8" />
          </g>
        ))}
      </g>
    ))}
    <rect x={-150} y={-330} width={300} height={334} fill="#FFD766" />
    <rect x={60} y={-330} width={90} height={334} fill="#E3AA36" />
    <path d="M -176 -330 H 176 L 0 -424 Z" fill="#FFE79A" />
    <path d="M 0 -424 L 176 -330 H 40 Z" fill="#E3AA36" />
    <path d="M -116 -386 Q -116 -520 0 -530 Q 116 -520 116 -386 Z" fill="#F4C64E" />
    <path d="M 20 -529 Q 116 -510 116 -386 H 56 Q 70 -480 20 -529 Z" fill="#D69F2C" />
    <path d="M -46 4 V -190 Q -40 -236 0 -240 Q 40 -236 46 -190 V 4 Z" fill="#7A4718" />
    {[-128, -76, 76, 128].map((x) => (
      <rect key={x} x={x - 10} y={-316} width={20} height={320} fill="#FFF6D0" />
    ))}
  </g>
);

export const DomedChurch: React.FC<XY & { k?: number }> = ({ k = 1, ...p }) => (
  <g transform={`${at(p)} scale(1 ${Math.max(0.001, k)})`}>
    <path d="M -110 -430 Q -110 -580 0 -600 Q 110 -580 110 -430 Z" fill="#8FA8B8" />
    <path d="M 10 -599 Q 110 -570 110 -430 H 40 Q 70 -540 10 -599 Z" fill="#6E8898" />
    <rect x={-7} y={-690} width={14} height={96} fill="#E3B34A" />
    <rect x={-30} y={-664} width={60} height={13} fill="#E3B34A" />
    <rect x={-210} y={-330} width={420} height={334} fill="#F0DAB0" />
    <rect x={90} y={-330} width={120} height={334} fill="#CDB180" />
    <path d="M -236 -330 H 236 L 0 -446 Z" fill="#FBEBC8" />
    <path d="M 0 -446 L 236 -330 H 60 Z" fill="#D9BC8A" />
    {[-180, -100, 100, 180].map((x) => (
      <rect key={x} x={x - 14} y={-318} width={28} height={322} fill="#FFF6DE" />
    ))}
    <path d="M -46 4 V -150 Q -40 -196 0 -200 Q 40 -196 46 -150 V 4 Z" fill="#6E4024" />
    <circle cy={-258} r={30} fill="#5E88A8" />
  </g>
);

export interface StepTempleProps extends XY {
  /** 0 bare grey stone .. 1 fresh red plaster */
  red?: number;
  /** 0..1 trees growing over it */
  green?: number;
  /** 0..1 built from the ground up */
  build?: number;
  mood?: Mood;
  look?: [number, number];
  blush?: boolean;
  /** StepTemple Two: lower and wider, three big steps */
  low?: boolean;
  night?: boolean;
  fire?: number;
  children?: React.ReactNode;
}

export const StepTemple: React.FC<StepTempleProps> = ({
  red = 0,
  green = 0,
  build = 1,
  mood = "none",
  look = [0, 0],
  blush,
  low,
  night,
  fire = 0,
  children,
  ...p
}) => {
  const f = useCurrentFrame();
  const n = low ? 3 : 9;
  const H = low ? 380 : 540;
  const base = low ? 360 : 340;
  const top = low ? 210 : 168;
  const mix = (a: string, b: string) =>
    interpolateColors(
      Math.min(1, Math.max(0, red)),
      [0, 1],
      night ? [interpolateColors(0.55, [0, 1], [a, "#1C1A3A"]), interpolateColors(0.5, [0, 1], [b, "#1C1A3A"])] : [a, b],
    );
  const lit = mix("#D9D2BE", "#E0523C");
  const mid = mix("#BDB5A0", "#C23A2A");
  const dark = mix("#8E8672", "#8E2420");
  const cream = mix("#EDE7D6", "#FFE3B8");
  const step = H / n;
  const shown = Math.ceil(n * Math.min(1, build * 1.35));
  const crown = lerp(build, [0.74, 1], [0, 1]);
  const w = (i: number) => base + ((top - base) * i) / (n - 1);
  return (
    <g transform={at(p)}>
      <path d={`M ${-base - 20} 0 L ${base + 20} 0 L ${base + 190} 44 H ${-base + 60} Z`} fill="#000" opacity={0.2} />
      {range(shown).map((i) => {
        const y = -i * step;
        const a = w(i);
        const b = a - (low ? 26 : 12);
        return (
          <g key={i}>
            <path d={`M ${-a} ${y} L ${-b} ${y - step} H ${b} L ${a} ${y} Z`} fill={mid} />
            <path d={`M ${a * 0.42} ${y} L ${b * 0.42} ${y - step} H ${b} L ${a} ${y} Z`} fill={dark} />
            <path d={`M ${-b - 5} ${y - step} H ${b + 5} V ${y - step + (low ? 22 : 13)} H ${-b - 5} Z`} fill={lit} />
            {low
              ? range(6).map((q) => (
                  <rect
                    key={q}
                    x={-a + 40 + q * ((2 * a - 80) / 5) - 18}
                    y={y - step * 0.62}
                    width={36}
                    height={step * 0.34}
                    fill={q > 3 ? "#000" : dark}
                    opacity={q > 3 ? 0.18 : 0.5}
                  />
                ))
              : null}
          </g>
        );
      })}
      {/* stairway */}
      <path d={`M -82 0 L -66 ${-Math.min(shown, n) * step} H 66 L 82 0 Z`} fill={cream} />
      {range(low ? 20 : 30).map((i) => {
        const y = -(i + 0.5) * (H / (low ? 20 : 30));
        return -y < shown * step ? (
          <path key={i} d={`M ${-78 + (i / 30) * 14} ${y} H ${78 - (i / 30) * 14}`} stroke="#000" strokeOpacity={0.17} strokeWidth={6} />
        ) : null;
      })}
      <path
        d={`M -98 0 L -80 ${-Math.min(shown, n) * step} H -62 L -78 0 Z M 98 0 L 80 ${-Math.min(shown, n) * step} H 62 L 78 0 Z`}
        fill={lit}
      />
      {crown > 0 ? (
        <g transform={`translate(0 ${-H}) scale(1 ${crown})`}>
          {/* roof comb, the stone mohawk */}
          <path d="M -150 -148 L -112 -372 Q 0 -400 112 -372 L 150 -148 Z" fill={mid} />
          <path d="M 40 -148 L 46 -386 Q 90 -382 112 -372 L 150 -148 Z" fill={dark} />
          <path d="M -118 -340 H 118 V -316 H -118 Z" fill={lit} />
          {range(7).map((i) => (
            <path key={i} d={`M ${-104 + i * 32} -372 l 10 -40 l 10 40 Z`} fill={i % 2 ? lit : cream} />
          ))}
          {mood === "none" ? (
            <g fill={dark}>
              <rect x={-88} y={-300} width={44} height={56} rx={8} />
              <rect x={-22} y={-300} width={44} height={56} rx={8} />
              <rect x={44} y={-300} width={44} height={56} rx={8} />
              <rect x={-104} y={-222} width={208} height={34} rx={8} opacity={0.6} />
            </g>
          ) : null}
          {/* shrine */}
          <path d="M -176 0 L -164 -150 H 164 L 176 0 Z" fill={lit} />
          <path d="M 78 0 V -150 H 164 L 176 0 Z" fill={mid} />
          <path d="M -186 -150 H 186 L 176 -178 H -176 Z" fill={cream} />
          <path d="M -50 0 V -112 H 50 V 0 Z" fill="#2C1A1C" />
          <path d="M -64 0 V -126 H 64 V -112 H 50 V 0 H 64 V -126 V 0 H -64 Z" fill={cream} />
          <rect x={-64} y={-126} width={14} height={126} fill={cream} />
          <rect x={50} y={-126} width={14} height={126} fill={cream} />
          {[-124, 124].map((x) => (
            <g key={x} fill={dark}>
              <rect x={x - 24} y={-108} width={48} height={48} rx={8} />
              <circle cx={x} cy={-84} r={12} fill={cream} />
            </g>
          ))}
          {mood !== "none" ? <Eyes y={-246} gap={62} r={48} mood={mood} look={look} blush={blush} /> : null}
        </g>
      ) : null}
      {green > 0
        ? range(38).map((i) => {
            const k = lerp(green, [random(`tg${i}`) * 0.7, random(`tg${i}`) * 0.7 + 0.3], [0, 1]);
            if (k <= 0) return null;
            const lv = random(`tl${i}`);
            const half = base + (top - base) * lv;
            const side = i % 2 ? 1 : -1;
            const x = side * half * (0.36 + random(`tx${i}`) * 0.66);
            const y = i < 6 ? -H - 380 : -lv * H;
            return (
              <Bush
                key={i}
                x={i < 6 ? (i - 2.5) * 44 : x}
                y={y + 14}
                s={k * (0.7 + random(`ts${i}`) * 0.75)}
                seed={`tb${i}`}
                night={night}
                f={f}
              />
            );
          })
        : null}
      {fire > 0
        ? [
            [-120, -H],
            [120, -H],
            [0, -H - 370],
            [-200, -H * 0.5],
            [210, -H * 0.4],
          ].map(([x, y], i) => <Flame key={i} x={x} y={y} s={fire * (0.9 + i * 0.1)} seed={`tf${i}`} />)
        : null}
      {children}
    </g>
  );
};

const vault = (w: number, h: number) =>
  `M ${-w} 0 C ${-w} ${-h * 0.62} ${-w * 0.62} ${-h} 0 ${-h} C ${w * 0.62} ${-h} ${w} ${-h * 0.62} ${w} 0 Z`;

const vaultLine = (w: number, h: number) => vault(w, h).replace(" Z", "");

const HUES = [
  ["#E2B27A", "#BC854C"],
  ["#D79C66", "#AE7240"],
  ["#EBC592", "#C69A62"],
  ["#CC8A58", "#A26638"],
];

export const DesertCity: React.FC<XY & { k?: number; gone?: number; seed?: string; rows?: number; lit?: boolean; flags?: boolean }> = ({
  k = 1,
  gone = 0,
  seed = "cy",
  rows = 3,
  lit,
  flags = true,
  ...p
}) => {
  const f = useCurrentFrame();
  const items: React.ReactNode[] = [];
  const n = 8;
  for (let r = 0; r < rows; r++) {
    for (let i = 0; i < n; i++) {
      const key = `${seed}${r}-${i}`;
      const o = random(`${key}o`);
      const up = lerp(k, [o * 0.55, o * 0.55 + 0.45], [0, 1]);
      const out = lerp(gone, [o * 0.86, o * 0.86 + 0.1], [0, 1]);
      if (up <= 0.001 || out >= 1) continue;
      const w = 128 + random(`${key}w`) * 60;
      const h = (150 + random(`${key}h`) * 190) * (1 - r * 0.16);
      const x = (i - (n - 1) / 2) * 148 + (r % 2 ? 62 : 0) + (random(`${key}x`) - 0.5) * 30;
      const [a, b] = HUES[Math.floor(random(`${key}c`) * 4)];
      const kind = random(`${key}t`);
      const pane = lit && random(`${key}l`) > 0.35 ? "#FFD98A" : "#6E4024";
      items.push(
        <g key={key} transform={`translate(${x} ${-(rows - 1 - r) * 74}) scale(${1 - out} ${up * (1 - out)})`}>
          {kind > 0.72 ? (
            <g>
              <path
                d={`M ${-w * 0.36} ${-h} Q ${-w * 0.42} ${-h - 74} 0 ${-h - 100} Q ${w * 0.42} ${-h - 74} ${w * 0.36} ${-h} Z`}
                fill="#3E9C9C"
              />
              <path d={`M 0 ${-h - 100} Q ${w * 0.42} ${-h - 74} ${w * 0.36} ${-h} H 14 Q 34 ${-h - 60} 0 ${-h - 100} Z`} fill="#2B7578" />
            </g>
          ) : null}
          {kind < 0.2 ? (
            <g>
              <rect x={-w * 0.2} y={-h - 110} width={w * 0.4} height={114} fill={a} />
              <rect x={w * 0.04} y={-h - 110} width={w * 0.16} height={114} fill={b} />
              <rect x={-w * 0.26} y={-h - 124} width={w * 0.52} height={18} fill="#F6DDB0" />
            </g>
          ) : null}
          <rect x={-w / 2} y={-h} width={w} height={h + 4} fill={a} />
          <rect x={w * 0.2} y={-h} width={w * 0.3} height={h + 4} fill={b} />
          <rect x={-w / 2 - 5} y={-h - 12} width={w + 10} height={16} fill="#F6DDB0" />
          {kind > 0.2 && kind < 0.5
            ? range(4).map((q) => <rect key={q} x={-w / 2 + 6 + (q * (w - 28)) / 3} y={-h - 30} width={18} height={20} fill={a} />)
            : null}
          <path d={`M ${-w * 0.3} 0 V -52 Q ${-w * 0.3} -80 ${-w * 0.14} -84 Q ${w * 0.02} -80 ${w * 0.02} -52 V 0 Z`} fill="#6E4024" />
          {[0.72, 0.46].map((q) => (
            <rect key={q} x={-w * 0.3} y={-h * q - 26} width={24} height={34} rx={11} fill={pane} />
          ))}
          <rect x={w * 0.02} y={-h * 0.72 - 26} width={24} height={34} rx={11} fill={pane} />
          {flags && kind < 0.2 ? (
            <g transform={`translate(0 ${-h - 124})`}>
              <rect x={-3} y={-60} width={6} height={60} fill="#6E4024" />
              <path
                d={`M 3 -60 Q 30 ${-66 + Math.sin(f * 0.14 + i) * 6} 58 ${-50 + Math.sin(f * 0.14 + i) * 5} L 3 -30 Z`}
                fill="#8E3FA0"
              />
            </g>
          ) : null}
        </g>,
      );
    }
  }
  return <g transform={at(p)}>{items}</g>;
};

export const CityWall: React.FC<XY & { gate?: number; c?: string; d?: string; children?: React.ReactNode }> = ({
  gate = 0,
  c = "#D6A066",
  d = "#AE7842",
  children,
  ...p
}) => (
  <g transform={at(p)}>
    <rect x={-750} y={-240} width={1500} height={244} fill={c} />
    {range(6).map((i) => (
      <path
        key={i}
        d={`M -750 ${-20 - i * 40} H 750`}
        stroke="#000"
        strokeOpacity={0.08}
        strokeWidth={5}
        strokeDasharray="60 6"
        strokeDashoffset={i % 2 ? 33 : 0}
      />
    ))}
    {children}
    {range(22).map((i) => (
      <rect key={i} x={-744 + i * 69} y={-274} width={42} height={36} fill={c} />
    ))}
    {[-560, -210, 210, 560].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path d="M -78 4 L -66 -330 H 66 L 78 4 Z" fill={c} />
        <path d="M 18 -330 H 66 L 78 4 H 30 Z" fill={d} />
        <rect x={-78} y={-346} width={156} height={22} fill="#F2CB92" />
        {[-70, -18, 34].map((q) => (
          <rect key={q} x={q} y={-384} width={36} height={42} fill={q > 0 ? d : c} />
        ))}
        <path d="M -14 -190 V -244 Q 0 -264 14 -244 V -190 Z" fill="#5E3320" />
      </g>
    ))}
    <path d="M -110 4 V -150 Q -100 -224 0 -230 Q 100 -224 110 -150 V 4 Z" fill="#3A2018" />
    <path d="M -110 4 V -150 Q -100 -224 0 -230 V 4 Z" fill="#8A5630" transform={`translate(${-110 * gate} 0) scale(${1 - gate} 1)`} />
    <path d="M 110 4 V -150 Q 100 -224 0 -230 V 4 Z" fill="#6E4024" transform={`translate(${110 * gate} 0) scale(${1 - gate} 1)`} />
  </g>
);

export const RoundCity: React.FC<XY & { k?: number }> = ({ k = 1, ...p }) => {
  const r = (a: number) => lerp(k, [a, a + 0.4], [0, 1]);
  const house = (i: number) => {
    const a = (i / 26) * Math.PI * 2;
    const o = lerp(k, [0.25 + random(`rc${i}`) * 0.3, 0.55 + random(`rc${i}`) * 0.3], [0, 1]);
    const h = 50 + random(`rh${i}`) * 36;
    const [c1, c2] = HUES[i % 4];
    return (
      <g key={i} transform={`translate(${Math.cos(a) * 316} ${Math.sin(a) * 118}) scale(1 ${o})`}>
        <rect x={-28} y={-h} width={56} height={h} fill={c1} />
        <rect x={8} y={-h} width={20} height={h} fill={c2} />
        <rect x={-31} y={-h - 7} width={62} height={10} fill="#F6DDB0" />
      </g>
    );
  };
  const order = range(26).sort((a, b) => Math.sin((a / 26) * Math.PI * 2) - Math.sin((b / 26) * Math.PI * 2));
  const isFront = (i: number) => Math.sin((i / 26) * Math.PI * 2) > 0.2;
  const w = r(0.1);
  return (
    <g transform={at(p)}>
      <ellipse rx={450 * r(0)} ry={186 * r(0)} fill="#000" opacity={0.14} cy={24} />
      <ellipse rx={420 * r(0)} ry={168 * r(0)} fill="#E9C68E" />
      <path d="M -430 0 A 430 172 0 0 1 430 0 V -50 A 430 172 0 0 0 -430 -50 Z" fill="#AE7842" opacity={w} />
      {order.filter((i) => !isFront(i)).map(house)}
      <g transform={`scale(1 ${r(0.45)})`}>
        <rect x={-120} y={-130} width={240} height={150} fill="#F2DDB2" />
        <rect x={50} y={-130} width={70} height={150} fill="#CDAE78" />
        <path d="M -34 20 V -50 Q -34 -88 0 -94 Q 34 -88 34 -50 V 20 Z" fill="#6E4024" />
        <rect x={-130} y={-144} width={260} height={18} fill="#E3B760" />
        <path d="M -92 -142 Q -108 -236 0 -286 Q 108 -236 92 -142 Z" fill="#3FA06A" />
        <path d="M 0 -286 Q 108 -236 92 -142 H 34 Q 62 -226 0 -286 Z" fill="#2B7A4E" />
        <path d="M 0 -286 V -330" stroke="#E3B760" strokeWidth={9} />
        <circle cy={-336} r={12} fill="#E3B760" />
      </g>
      {order.filter(isFront).map(house)}
      <g opacity={w}>
        <path
          d="M -430 0 A 430 172 0 0 0 430 0 V -66 A 430 172 0 0 1 -430 -66 Z"
          fill="#D6A066"
          transform={`translate(0 ${(1 - w) * 60})`}
        />
        <path
          d="M -430 -66 A 430 172 0 0 0 430 -66"
          stroke="#FBE6BC"
          strokeWidth={18}
          fill="none"
          strokeDasharray="24 14"
          transform={`translate(0 ${(1 - w) * 60})`}
        />
        <path d="M -46 168 V 118 Q -40 84 0 80 Q 40 84 46 118 V 168 Z" fill="#6E4024" />
      </g>
    </g>
  );
};

export const VaultedHall: React.FC<{ glow?: number; lamps?: boolean }> = ({ glow = 1, lamps = true }) => {
  const f = useCurrentFrame();
  const id = useId();
  return (
    <g>
      <rect x={-500} y={-700} width={2100} height={3300} fill="#A9622F" />
      <g transform="translate(540 1560)">
        {range(8).map((i) => {
          const k = 1 - i * 0.092;
          return <path key={i} d={vault(660 * k, 1660 * k)} fill={i % 2 ? "#B97238" : "#CC8646"} />;
        })}
        <path d={vault(212, 520)} fill="#C9E4EC" />
        <radialGradient id={id} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF1BF" stopOpacity={0.7} />
          <stop offset="1" stopColor="#FFF1BF" stopOpacity={0} />
        </radialGradient>
        <circle cy={-250} r={620} fill={`url(#${id})`} opacity={glow} />
      </g>
      <path d="M -500 2600 L 328 1560 H 752 L 1600 2600 Z" fill="#8E4A34" />
      <path d="M -500 2600 V 1560 H 328 Z M 1600 2600 V 1560 H 752 Z" fill="#E3B47C" />
      {range(6).map((i) => (
        <path key={i} d={`M -500 ${1590 + i * i * 34} H 1600`} stroke="#000" strokeOpacity={0.09} strokeWidth={5 + i * 2} />
      ))}
      {(lamps ? [96, 984] : []).map((x, i) => (
        <g key={x} transform={`translate(${x} 1240)`}>
          <rect x={-12} y={0} width={24} height={360} fill="#7A4426" />
          <path d="M -50 -14 H 50 L 30 34 H -30 Z" fill="#F4C64E" />
          <Flame y={-10} s={0.72 + Math.sin(f * 0.3 + i) * 0.03} seed={`h${i}`} />
        </g>
      ))}
    </g>
  );
};

export const MudHouse: React.FC<XY & { w?: number; h?: number; sign?: "bread" | "beer"; seed?: string; smoke?: boolean }> = ({
  w = 300,
  h = 240,
  sign,
  seed = "mh",
  smoke,
  ...p
}) => {
  const f = useCurrentFrame();
  const c = random(seed) > 0.5 ? ["#D9A66A", "#B07F46"] : ["#CF9860", "#A6733E"];
  return (
    <g transform={at(p)}>
      {smoke
        ? [0, 1, 2, 3].map((i) => {
            const t = ((f + i * 26) % 104) / 104;
            return (
              <circle
                key={i}
                cx={w * 0.28 + Math.sin(t * 5 + i) * 18}
                cy={-h - 40 - t * 190}
                r={18 + t * 40}
                fill="#fff"
                opacity={0.45 * (1 - t)}
              />
            );
          })
        : null}
      <path d={`M ${-w / 2} 0 L ${-w / 2 + 12} ${-h} H ${w / 2 - 12} L ${w / 2} 0 Z`} fill={c[0]} />
      <path d={`M ${w * 0.2} 0 L ${w * 0.18} ${-h} H ${w / 2 - 12} L ${w / 2} 0 Z`} fill={c[1]} opacity={0.75} />
      <rect x={-w / 2 + 4} y={-h - 22} width={w - 8} height={26} rx={6} fill="#EBC48C" />
      {[0.2, 0.4, 0.6, 0.8].map((k) => (
        <circle key={k} cx={-w / 2 + k * w} cy={-h + 16} r={8} fill="#7A5232" />
      ))}
      <path d={`M -40 0 V -110 Q -40 -140 0 -140 Q 40 -140 40 -110 V 0 Z`} fill="#4A2E1C" />
      <rect x={w * 0.24} y={-h * 0.62} width={44} height={44} rx={5} fill="#4A2E1C" />
      {sign ? (
        <g transform={`translate(${-w * 0.33} ${-h * 0.62})`}>
          <circle r={46} fill="#FFF3D6" stroke="#7A5232" strokeWidth={8} />
          {sign === "bread" ? (
            <g>
              <path d="M -28 14 Q -30 -26 0 -28 Q 30 -26 28 14 Z" fill="#D08A3C" />
              <path d="M -12 -14 L -4 6 M 6 -18 L 14 4" stroke="#8A5222" strokeWidth={6} strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <path d="M -18 -18 H 18 L 14 26 H -14 Z" fill="#D9932E" />
              <path d="M -24 -16 Q -20 -34 -4 -28 Q 10 -38 24 -18 Q 10 -8 0 -14 Q -12 -8 -24 -16 Z" fill="#FFF9EA" />
            </g>
          )}
        </g>
      ) : null}
    </g>
  );
};

export const MinaretCity: React.FC<XY & { k?: number }> = ({ k = 1, ...p }) => {
  const rise = (d: number) => lerp(k, [d, d + 0.45], [0, 1]);
  const minaret = (x: number, h: number, d: number) => (
    <g transform={`translate(${x} 0) scale(1 ${rise(d)})`}>
      <rect x={-26} y={-h} width={52} height={h} fill="#F6EAD0" />
      <rect x={6} y={-h} width={20} height={h} fill="#D3C09A" />
      {[0.45, 0.72].map((q) => (
        <rect key={q} x={-38} y={-h * q} width={76} height={18} rx={4} fill="#E3B760" />
      ))}
      <path d={`M -26 ${-h} Q -34 ${-h - 46} 0 ${-h - 92} Q 34 ${-h - 46} 26 ${-h} Z`} fill="#3E8C8C" />
      <path d={`M 0 ${-h - 92} V ${-h - 122}`} stroke="#E3B760" strokeWidth={7} />
    </g>
  );
  return (
    <g transform={at(p)}>
      {minaret(-300, 480, 0.3)}
      {minaret(270, 560, 0.42)}
      <g transform={`scale(1 ${rise(0)})`}>
        <rect x={-250} y={-250} width={480} height={250} fill="#F6EAD0" />
        <rect x={90} y={-250} width={140} height={250} fill="#D3C09A" />
        {[-190, -90, 10, 110].map((x) => (
          <path key={x} d={`M ${x} 0 V -110 Q ${x} -170 ${x + 32} -190 Q ${x + 64} -170 ${x + 64} -110 V 0 Z`} fill="#7A5A3C" />
        ))}
        <rect x={-262} y={-266} width={504} height={22} fill="#E3B760" />
      </g>
      <g transform={`translate(-10 -262) scale(${rise(0.18)})`}>
        <path d="M -140 0 Q -160 -130 0 -200 Q 160 -130 140 0 Z" fill="#45A0A0" />
        <path d="M 20 -192 Q 160 -130 140 0 H 60 Q 90 -110 20 -192 Z" fill="#2F7A7E" />
        <path d="M 0 -200 V -242" stroke="#E3B760" strokeWidth={8} />
        <circle cx={0} cy={-250} r={12} fill="#E3B760" />
      </g>
    </g>
  );
};

export const RoundHall: React.FC<XY & { k?: number; mood?: Mood }> = ({ k = 1, mood = "none", ...p }) => {
  const n = 13;
  const roof = lerp(k, [0.6, 1], [0, 1]);
  return (
    <g transform={at(p)}>
      <ellipse rx={400} ry={44} fill="#000" opacity={0.2} />
      <path d="M -350 0 V -190 Q 0 -240 350 -190 V 0 Q 0 50 -350 0 Z" fill="#5E3A22" opacity={lerp(k, [0.3, 0.6], [0, 1])} />
      {range(n).map((i) => {
        const a = ((i + 0.5) / n) * Math.PI;
        const x = -Math.cos(a) * 350;
        const b = Math.sin(a) * 26;
        const h = 220 * Math.min(1, Math.max(0, k * 2 - i / n));
        return (
          <g key={i}>
            <rect x={x - 17} y={b - h} width={34} height={h} rx={8} fill={i % 2 ? "#A9713D" : "#94603A"} />
            <rect x={x - 17} y={b - h} width={12} height={h} rx={6} fill="#C08A52" opacity={0.6} />
          </g>
        );
      })}
      <path d="M -62 24 V -130 Q 0 -176 62 -130 V 24 Q 0 30 -62 24 Z" fill="#241410" opacity={lerp(k, [0.4, 0.6], [0, 1])} />
      <g transform={`translate(0 ${(1 - roof) * -260})`} opacity={roof > 0 ? 1 : 0}>
        <path d="M -440 -166 Q -160 -300 0 -560 Q 160 -300 440 -166 Q 0 -96 -440 -166 Z" fill="#D9B45E" />
        <path d="M 0 -560 Q 160 -300 440 -166 Q 260 -136 110 -130 Q 130 -330 0 -560 Z" fill="#B8903E" />
        {range(9).map((i) => (
          <path
            key={i}
            d={`M ${-360 + i * 90} ${-166 + Math.abs(i - 4) * -4 + 26} Q ${-170 + i * 42} -330 0 -540`}
            stroke="#A07C32"
            strokeWidth={5}
            fill="none"
            opacity={0.6}
          />
        ))}
        {mood === "none" ? null : <Eyes y={-270} gap={64} r={42} mood={mood} look={[0, 0.2]} />}
      </g>
    </g>
  );
};
