import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { ParticleFX, ParticleKind } from "./components/ParticleFX";
import { CAPTIONS, CaptionCue } from "./captions";
import { C, COMIC_SNAP, EASE_IN_OUT, FONTS, FPS, HEAVY_IMPACT, SMOOTH_REVEAL, lerp, sp, trauma } from "./theme";

/* -----------------------------------------------------------------------------
 * Vertical video toolkit (1080x1920):
 * hard cuts on measured words, one subject per shot, 4-plane parallax camera.
 * Safe zone: x 70-920, titles y 170-480, captions centred on y 1380.
 * --------------------------------------------------------------------------- */
export const VW = 1080;
export const VH = 1920;

export const V: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0, overflow: "visible", ...style }}>
    {children}
  </svg>
);

export interface RigProps {
  d: number;
  far?: React.ReactNode;
  mid?: React.ReactNode;
  fore?: React.ReactNode;
  fx?: React.ReactNode;
  push?: [number, number];
  pan?: [number, number];
  tilt?: [number, number];
  roll?: [number, number];
  focus?: [number, number];
  shakes?: Array<[number, number]>;
  bg?: string;
  ease?: (t: number) => number;
}

/** 4-plane vertical camera: far 0.3x, mid 0.65x, fore 1x, fx 1.35x. */
export const Rig: React.FC<RigProps> = ({ d, far, mid, fore, fx, push = [1, 1.06], pan = [0, 0], tilt = [0, 0], roll = [0, 0], focus = [540, 900], shakes = [], bg = "#000", ease = SMOOTH_REVEAL }) => {
  const frame = useCurrentFrame();
  const k = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
  const span = [0, Math.max(1, d)];
  const scale = interpolate(frame, span, push, { ...k, easing: ease });
  const cx = interpolate(frame, span, pan, { ...k, easing: EASE_IN_OUT });
  const cy = interpolate(frame, span, tilt, { ...k, easing: EASE_IN_OUT });
  const rot = interpolate(frame, span, roll, k);
  let sx = 0;
  let sy = 0;
  let sr = 0;
  for (const [at, i] of shakes) {
    const t = trauma(frame, at, i);
    sx += t.x;
    sy += t.y;
    sr += t.r;
  }
  const plane = (node: React.ReactNode, f: number) =>
    node ? (
      <AbsoluteFill
        style={{
          transformOrigin: `${focus[0]}px ${focus[1]}px`,
          transform: `translate(${(-cx + sx) * f}px, ${(-cy + sy) * f}px) scale(${1 + (scale - 1) * f}) rotate(${(rot + sr) * f}deg)`,
        }}
      >
        {node}
      </AbsoluteFill>
    ) : null;
  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      {plane(far, 0.3)}
      {plane(mid, 0.65)}
      {plane(fore, 1)}
      {plane(fx, 1.35)}
    </AbsoluteFill>
  );
};

/** Shows a 1920x1080 set (see components/Sets.tsx) full-height in the vertical
 *  frame. `focusX` is the x of the wide set that lands in the centre. */
export const WideStage: React.FC<{ focusX?: number; children: React.ReactNode }> = ({ focusX = 960, children }) => {
  const k = VH / 1080;
  return <div style={{ position: "absolute", left: VW / 2 - focusX * k, top: 0, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: "0 0" }}>{children}</div>;
};

/** Particle field stretched over the vertical frame. */
export const Fx: React.FC<{ kind: ParticleKind; count?: number; color?: string; seed?: string; opacity?: number; wind?: number }> = (p) => (
  <div style={{ position: "absolute", left: (VW - 1920 * 1.8) / 2, top: -12, width: 1920, height: 1080, transform: "scale(1.8)", transformOrigin: "0 0" }}>
    <ParticleFX {...p} />
  </div>
);

export const Cut: React.FC<{ from: number; to: number; flash?: string | null; children: React.ReactNode }> = ({ from, to, flash, children }) => (
  <Sequence from={Math.round(from)} durationInFrames={Math.max(1, Math.round(to) - Math.round(from))}>
    {children}
    {flash ? <Flash color={flash} /> : null}
  </Sequence>
);

export const Flash: React.FC<{ at?: number; color?: string; frames?: number; peak?: number }> = ({ at = 0, color = "#FFFFFF", frames = 4, peak = 0.7 }) => {
  const frame = useCurrentFrame();
  const o = lerp(frame, [at, at + frames], [peak, 0]);
  if (frame < at || o <= 0) return null;
  return <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none" }} />;
};

/** Vignette plus full-frame film grain. */
export const Grade: React.FC<{ vig?: number; grain?: number; w?: number; h?: number }> = ({ vig = 0.42, grain = 0.05, w = VW, h = VH }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 88% 72% at 50% 46%, rgba(0,0,0,0) 50%, rgba(6,4,14,${vig}) 100%)` }} />
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: grain, mixBlendMode: "overlay" }}>
        <defs>
          <pattern id="vgrain" width={96} height={96} patternUnits="userSpaceOnUse" patternTransform={`translate(${(frame * 37) % 96} ${(frame * 53) % 96})`}>
            {Array.from({ length: 70 }).map((_, i) => (
              <rect key={i} x={(i * 47.3) % 96} y={(i * 71.9) % 96} width={1.6} height={1.6} fill={i % 3 ? "#fff" : "#000"} />
            ))}
          </pattern>
        </defs>
        <rect width={w} height={h} fill="url(#vgrain)" />
      </svg>
    </AbsoluteFill>
  );
};

const EXTRUDE = "0 3px 0 rgba(20,14,28,0.9), 0 6px 0 rgba(20,14,28,0.9), 0 9px 0 rgba(20,14,28,0.85), 0 18px 34px rgba(0,0,0,0.45)";

/** Anton title. Auto-fits to 900 px so it can never leave the safe zone. */
export const VTitle: React.FC<{ at: number; text: string; y: number; x?: number; size?: number; color?: string; bg?: string; rot?: number; out?: number; max?: number; font?: string }> = ({
  at, text, y, x = VW / 2, size = 130, color = "#FFFFFF", bg, rot = 0, out, max = 880, font = FONTS.display,
}) => {
  const frame = useCurrentFrame();
  if (frame < at || (out !== undefined && frame > out + 8)) return null;
  const s = sp(frame, at, COMIC_SNAP);
  const lines = text.split("\n");
  const longest = Math.max(...lines.map((l) => l.length));
  const fs = Math.min(size, max / (longest * 0.475));
  const o = Math.min(1, s * 1.6) * (out !== undefined ? lerp(frame, [out, out + 8], [1, 0]) : 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.55 + 0.45 * s}) rotate(${rot}deg)`, opacity: o, textAlign: "center", fontFamily: font, fontSize: fs, lineHeight: 1.08, color, letterSpacing: 1, whiteSpace: "nowrap", textShadow: bg ? "none" : EXTRUDE }}>
      {lines.map((l, i) => (
        <div key={i}>{bg ? <span style={{ display: "inline-block", background: bg, padding: "2px 28px 8px", borderRadius: 14, boxShadow: "0 12px 28px rgba(0,0,0,0.35)" }}>{l}</span> : l}</div>
      ))}
    </div>
  );
};

export const VStamp: React.FC<{ at: number; text: string; y: number; x?: number; color?: string; rot?: number; size?: number; bg?: string; max?: number }> = ({ at, text, y, x = VW / 2, color = C.red, rot = -8, size = 100, bg = "rgba(12,8,14,0.55)", max = 780 }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = sp(frame, at, HEAVY_IMPACT);
  const fs = Math.min(size, max / (text.length * 0.52));
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${2.4 - 1.4 * s}) rotate(${rot}deg)`, opacity: Math.min(1, s * 2), border: `10px solid ${color}`, borderRadius: 16, padding: "6px 30px 10px", color, fontFamily: FONTS.display, fontSize: fs, letterSpacing: 4, whiteSpace: "nowrap", background: bg }}>{text}</div>
  );
};

export const Chip: React.FC<{ at: number; text: string; y: number; x?: number; color?: string; ink?: string }> = ({ at, text, y, x = VW / 2, color = C.red, ink = "#fff" }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = sp(frame, at, COMIC_SNAP);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - s) * -40}px)`, opacity: Math.min(1, s * 1.6), background: color, color: ink, fontFamily: FONTS.body, fontWeight: 900, fontSize: 38, letterSpacing: 5, padding: "8px 26px", borderRadius: 999, whiteSpace: "nowrap" }}>{text}</div>
  );
};

/** Pops an svg group in at a point with a springy scale. */
export const Pop: React.FC<{ at: number; x: number; y: number; out?: number; heavy?: boolean; children: React.ReactNode }> = ({ at, x, y, out, heavy, children }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = sp(frame, at, heavy ? HEAVY_IMPACT : COMIC_SNAP) * (out !== undefined ? lerp(frame, [out, out + 8], [1, 0]) : 1);
  return <g transform={`translate(${x} ${y}) scale(${Math.max(0.001, s)})`}>{children}</g>;
};

/* ----------------------------------------------------------------- captions */
const findCue = (t: number): CaptionCue | null => CAPTIONS.find((c) => t >= c.startSec && t < c.endSec) ?? null;

/** Word-by-word captions. The defaults suit the vertical frame; WideCaptions in wide.tsx passes wide ones. */
export const Captions: React.FC<{ x?: number; y?: number; width?: number; size?: number }> = ({ x = 500, y = 1390, width = 860, size = 82 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cue = findCue(t);
  if (!cue) return null;
  const pop = lerp((t - cue.startSec) * FPS, [0, 6], [0.86, 1]);
  const chars = cue.words.reduce((a, w) => a + w.w.length + 1, 0);
  const fs = Math.min(size, (width - 60) / (chars * 0.5));
  return (
    <div style={{ position: "absolute", left: x, top: y, width, transform: `translate(-50%,-50%) scale(${pop})`, textAlign: "center", whiteSpace: "nowrap" }}>
      {cue.words.map((w, i) => {
        const active = t >= w.s && t < w.e + 0.05;
        const color = w.h === "red" ? C.capRed : active || w.h === "gold" ? C.capGold : "#FFFFFF";
        return (
          <span key={i} style={{ display: "inline-block", margin: `0 ${Math.round(fs * 0.2)}px`, fontFamily: FONTS.display, fontSize: fs, lineHeight: 1.1, textTransform: "uppercase", color, transform: active ? "scale(1.1)" : "none", WebkitTextStroke: "7px #0B0910", paintOrder: "stroke fill", textShadow: "0 7px 0 rgba(0,0,0,0.85), 0 12px 26px rgba(0,0,0,0.55)" }}>{w.w}</span>
        );
      })}
    </div>
  );
};
