import React from "react";
import { random, useCurrentFrame } from "remotion";
import { lerp } from "../theme";
import { Mood, XY, at, range } from "./Shapes";

/* =============================================================================
 * A pyramid with a face, shiny casing, stages of building and three ramp ideas.
 * 500 wide each side, 636 tall at s = 1.
 * ========================================================================== */

export const PW = 500;

export const PH = 636;

const FX = 130; // near corner

const FD = 74;

const N = 24;

const L = (t: number) => [-PW * (1 - t), -PH * t];

const M = (t: number) => [FX * (1 - t), -PH * t + FD * (1 - t)];

const R = (t: number) => [PW * (1 - t), -PH * t];

const pt = (p: number[], dy = 0) => `${p[0].toFixed(1)},${(p[1] + dy).toFixed(1)}`;

export interface PyramidProps extends XY {
  /** 0..1 part of the height covered by smooth white casing, measured from the top */
  casing?: number;
  /** 0..1 courses built */
  build?: number;
  cap?: number;
  gash?: number;
  mood?: Mood;
  look?: [number, number];
  blush?: boolean;
  shades?: number;
  stone?: string;
  shade?: string;
  /** height still standing, 1 = full point */
  top?: number;
  children?: React.ReactNode;
}

export const Pyramid: React.FC<PyramidProps> = ({
  casing = 0,
  build = 1,
  cap = 0,
  gash = 0,
  mood = "none",
  look = [0, 0],
  blush,
  shades,
  stone = "#D9AE6C",
  shade = "#A87B45",
  top = 1,
  children,
  ...p
}) => {
  const frame = useCurrentFrame();
  const courses = Math.round(N * Math.min(build, top));
  const lvl = 1 - casing; // casing covers t from lvl to 1
  const jag = (t: number, k: string) => t + (random(k) - 0.5) * 0.05;
  const edge = casing > 0.01 && casing < 0.99;
  const cols = 9;
  const face = (a: (t: number) => number[], b: (t: number) => number[], k: string) => {
    if (!edge) return [a(0), b(0), [0, -PH]];
    const pts: number[][] = [];
    for (let i = 0; i <= cols; i++) {
      const u = i / cols;
      const t = Math.min(0.99, Math.max(0, jag(lvl, `${k}${i}`)));
      const pa = a(t);
      const pb = b(t);
      const q = [pa[0] + (pb[0] - pa[0]) * u, pa[1] + (pb[1] - pa[1]) * u];
      if (i > 0) pts.push([q[0], pts[pts.length - 1][1]]);
      pts.push(q);
    }
    return [...pts, [0, -PH]];
  };
  const shine = ((frame * 5) % 1500) - 500;
  return (
    <g transform={at(p)}>
      <path d={`M ${-PW - 20} 6 L ${FX} ${FD + 14} L ${PW + 190} 34 L ${PW} -20 Z`} fill="#000" opacity={0.16} />
      {Array.from({ length: courses }).map((_, i) => {
        const t0 = i / N;
        const t1 = (i + 1) / N;
        const h = PH / N;
        const l0 = L(t0);
        const m0 = M(t0);
        const r0 = R(t0);
        const v = random(`cs${i}`);
        if (casing > 0.01 && t0 > lvl + 0.04) return null;
        if (casing > 0.99) return null;
        return (
          <g key={i}>
            <polygon points={`${pt(l0)} ${pt(m0)} ${pt(m0, -h)} ${pt(l0, -h)}`} fill={stone} />
            <polygon points={`${pt(m0)} ${pt(r0)} ${pt(r0, -h)} ${pt(m0, -h)}`} fill={shade} />
            <path
              d={`M ${pt(l0, -h / 2)} L ${pt(m0, -h / 2)}`}
              stroke="#000"
              strokeOpacity={0.09}
              strokeWidth={h}
              strokeDasharray={`3 ${34 + v * 14}`}
              strokeDashoffset={v * 40}
            />
            <path
              d={`M ${pt(m0, -h / 2)} L ${pt(r0, -h / 2)}`}
              stroke="#000"
              strokeOpacity={0.12}
              strokeWidth={h}
              strokeDasharray={`3 ${30 + v * 12}`}
              strokeDashoffset={v * 30}
            />
            <polygon points={`${pt(l0, -h)} ${pt(m0, -h)} ${pt(M(t1), -0)} ${pt(L(t1), 0)}`} fill="#fff" opacity={0.3} />
            <polygon points={`${pt(m0, -h)} ${pt(r0, -h)} ${pt(R(t1), 0)} ${pt(M(t1), 0)}`} fill="#fff" opacity={0.12} />
          </g>
        );
      })}
      {build < 0.999 && courses > 0 ? (
        <polygon
          points={`${pt(L(courses / N))} ${pt(M(courses / N))} ${pt(R(courses / N))} ${pt([R(courses / N)[0] - FX * (1 - courses / N) * 2, R(courses / N)[1] - FD * (1 - courses / N)])}`}
          fill="#EFD19A"
        />
      ) : null}
      {gash > 0 ? (
        <g opacity={Math.min(1, gash * 3)}>
          <path
            d={`M -150 ${-330 + 60 * (1 - gash)} L -96 ${-300} L -84 -210 L -100 -130 L ${-110 - 0} ${-300 + 250 * gash} L -186 ${-300 + 240 * gash} L -200 -160 L -184 -260 Z`}
            fill="#4A3020"
          />
          <path d={`M -150 ${-330 + 60 * (1 - gash)} L -96 -300 L -84 -210 L -100 -130 L -124 -180 L -118 -270 Z`} fill="#6E4A30" />
        </g>
      ) : null}
      {casing > 0.01 ? (
        <g>
          <polygon
            points={face(L, M, "a")
              .map((q) => pt(q))
              .join(" ")}
            fill="#FFFDF2"
          />
          <polygon
            points={face(M, R, "b")
              .map((q) => pt(q))
              .join(" ")}
            fill="#D9D3C0"
          />
          {casing > 0.95 ? (
            <path d={`M ${-PW + shine * 0.5} 0 L 0 ${-PH} L ${-PW + 70 + shine * 0.5} 10 Z`} fill="#fff" opacity={0.0} />
          ) : null}
          {edge
            ? null
            : [0.18, 0.36, 0.54, 0.72].map((t) => (
                <path
                  key={t}
                  d={`M ${pt(L(t))} L ${pt(M(t))} L ${pt(R(t))}`}
                  stroke="#B9B29A"
                  strokeOpacity={0.35}
                  strokeWidth={3}
                  fill="none"
                />
              ))}
        </g>
      ) : null}
      {cap > 0 ? (
        <g transform={`translate(0 ${-PH}) scale(${cap})`}>
          <path d={`M ${L(0.86)[0]} ${L(0.86)[1] + PH} L ${M(0.86)[0]} ${M(0.86)[1] + PH} L 0 0 Z`} fill="#FFD34E" />
          <path d={`M ${M(0.86)[0]} ${M(0.86)[1] + PH} L ${R(0.86)[0]} ${R(0.86)[1] + PH} L 0 0 Z`} fill="#D9971E" />
        </g>
      ) : null}
      {mood !== "none" ? <PyraFace mood={mood} look={look} blush={blush} shades={shades} light={casing > 0.6} /> : null}
      {children}
    </g>
  );
};

const PyraFace: React.FC<{ mood: Mood; look: [number, number]; blush?: boolean; shades?: number; light: boolean }> = ({
  mood,
  look,
  blush,
  shades,
  light,
}) => {
  const frame = useCurrentFrame();
  const blink = frame % 140 > 133 ? 0.1 : 1;
  const big = mood === "shock" ? 1.25 : 1;
  const line = light ? "#6B5B48" : "#4A3020";
  const brow: Record<Mood, [number, number]> = {
    none: [0, 0],
    happy: [-6, 0],
    smug: [12, -6],
    shock: [-14, -22],
    sad: [-18, 0],
    worried: [-16, -6],
    wink: [4, -4],
    angry: [22, 6],
  };
  const mouth: Record<Mood, string> = {
    none: "",
    happy: "M -60 -92 Q 0 -40 60 -92",
    smug: "M -46 -82 Q 14 -62 58 -104",
    shock: "",
    sad: "M -48 -64 Q 0 -104 48 -64",
    worried: "M -50 -78 Q -24 -96 0 -78 T 50 -78",
    wink: "M -50 -90 Q 6 -46 58 -96",
    angry: "M -46 -66 Q 0 -96 46 -66",
  };
  return (
    <g transform="translate(-40 -20)">
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${k * 74} -186)`}>
          {mood === "wink" && k === 1 ? (
            <path d="M -40 4 Q 0 -26 40 4" stroke={line} strokeWidth={15} fill="none" strokeLinecap="round" />
          ) : (
            <g transform={`scale(${big} ${big * blink})`}>
              <ellipse rx={50} ry={mood === "smug" ? 42 : 56} fill="#fff" stroke="#000" strokeOpacity={0.12} strokeWidth={5} />
              <circle cx={look[0] * 20} cy={look[1] * 22} r={mood === "shock" ? 17 : 26} fill="#2B2430" />
              <circle cx={look[0] * 20 + 9} cy={look[1] * 22 - 10} r={9} fill="#fff" />
            </g>
          )}
          <path
            d="M -42 0 H 42"
            stroke={line}
            strokeWidth={15}
            strokeLinecap="round"
            transform={`translate(0 ${-82 + brow[mood][1]}) rotate(${-k * brow[mood][0]})`}
          />
          {blush ? <ellipse cx={k * 40} cy={78} rx={42} ry={22} fill="#F0705A" opacity={0.55} /> : null}
        </g>
      ))}
      {mood === "shock" ? (
        <ellipse cx={0} cy={-70} rx={34} ry={44} fill="#4A2024" />
      ) : (
        <path d={mouth[mood]} stroke={line} strokeWidth={15} fill="none" strokeLinecap="round" />
      )}
      {shades !== undefined ? (
        <g transform={`translate(0 ${(1 - shades) * -900})`}>
          <path
            d="M -152 -232 H 152 L 146 -196 Q 130 -126 76 -130 Q 24 -134 14 -196 H -14 Q -24 -134 -76 -130 Q -130 -126 -146 -196 Z"
            fill="#15151B"
          />
          <path d="M -120 -214 H -76 L -112 -160 Z M 32 -214 H 76 L 40 -160 Z" fill="#fff" opacity={0.35} />
        </g>
      ) : null}
    </g>
  );
};

export const RampPyramid: React.FC<XY & { kind: "straight" | "zigzag" | "spiral"; k: number }> = ({ kind, k, ...p }) => {
  const line = (pts: number[][], w = 40) => {
    const d = `M ${pts.map((q) => q.map((n) => n.toFixed(0)).join(" ")).join(" L ")}`;
    return (
      <g fill="none" strokeLinejoin="round">
        <path d={d} stroke="#7A4A2A" strokeWidth={w + 14} transform="translate(0 14)" pathLength={1} strokeDasharray={`${k} 2`} />
        <path d={d} stroke="#F0913E" strokeWidth={w} pathLength={1} strokeDasharray={`${k} 2`} />
      </g>
    );
  };
  const spiral: number[][] = [];
  if (kind === "spiral")
    for (let i = 0; i <= 8; i++) {
      const t = i * 0.085;
      spiral.push(i % 3 === 0 ? L(t) : i % 3 === 1 ? M(t) : R(t));
    }
  const zig: number[][] = [];
  if (kind === "zigzag")
    for (let i = 0; i <= 7; i++) {
      const t = i * 0.095;
      const u = i % 2 ? 0.82 : 0.14;
      const a = L(t);
      const b = M(t);
      zig.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
    }
  return (
    <g transform={at(p)}>
      <Pyramid build={0.71} />
      {kind === "straight" ? (
        <g opacity={k > 0 ? 1 : 0}>
          <path
            d={`M ${lerp(k, [0, 1], [-480, -70])} ${lerp(k, [0, 1], [330, -440])} L ${lerp(k, [0, 1], [-400, 10])} ${lerp(k, [0, 1], [350, -430])} L -330 370 L -520 330 Z`}
            fill="#F0913E"
          />
          <path d={`M ${lerp(k, [0, 1], [-400, 10])} ${lerp(k, [0, 1], [350, -430])} L 60 ${FD - 10} L -330 370 Z`} fill="#A85E28" />
        </g>
      ) : kind === "zigzag" ? (
        line(zig)
      ) : (
        line(spiral)
      )}
    </g>
  );
};
