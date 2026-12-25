import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, EASE_IN_OUT, SMOOTH_REVEAL, W } from "../theme";

/* =============================================================================
 * Shot system + editorial transitions.
 *   cut       hard cut (tension spikes)
 *   diag      diagonal wipe 0.35 s with accent edge (location jumps)
 *   hwipe     horizontal wipe 0.4 s
 *   vwipe     vertical wipe 0.4 s
 *   iris      circular iris 0.5 s
 *   tri       triangle wipe 0.45 s
 *   dissolve  cross-dissolve 0.5–0.6 s (time skips)
 *   whip      whip pan with directional smear 0.3 s
 *   pan       horizontal pan-through 1.0 s
 * ========================================================================== */

export type Transition = "cut" | "diag" | "hwipe" | "vwipe" | "iris" | "tri" | "dissolve" | "whip" | "pan" | "flash";

export const TR_FRAMES: Record<Transition, number> = {
  cut: 0,
  diag: 21,
  hwipe: 24,
  vwipe: 24,
  iris: 30,
  tri: 27,
  dissolve: 33,
  whip: 18,
  pan: 60,
  flash: 8,
};

export interface SfxCue {
  at: number;
  s: string;
  v?: number;
  loop?: boolean;
  dur?: number;
}

export interface Shot {
  from: number;
  tr?: Transition;
  trFrames?: number;
  accent?: string;
  sfx?: SfxCue[];
  render: (dur: number) => React.ReactNode;
}

/** Plays an SFX file from public/sfx at a local frame. */
export const Sfx: React.FC<SfxCue> = ({ at, s, v = 0.5, loop, dur }) => (
  <Sequence from={Math.round(at)} durationInFrames={dur ? Math.round(dur) : undefined} layout="none">
    <Audio src={staticFile(`sfx/${s}.mp3`)} volume={v} loop={loop} />
  </Sequence>
);

/** Ambient bed with smooth fade in/out (J-cut friendly: can start before a shot). */
export const Ambience: React.FC<{ s: string; from: number; dur: number; v?: number; fade?: number }> = ({
  s,
  from,
  dur,
  v = 0.25,
  fade = 30,
}) => (
  <Sequence from={Math.round(from)} durationInFrames={Math.max(1, Math.round(dur))} layout="none">
    <Audio
      src={staticFile(`sfx/${s}.mp3`)}
      loop
      volume={(f) => {
        const a = Math.min(1, f / fade);
        const b = Math.min(1, (dur - f) / fade);
        return Math.max(0, v * Math.min(a, b));
      }}
    />
  </Sequence>
);

const clipFor = (tr: Transition, p: number): React.CSSProperties => {
  switch (tr) {
    case "diag": {
      const xt = p * 135 - 10;
      const xb = xt - 25;
      return { clipPath: `polygon(-5% -5%, ${xt}% -5%, ${xb}% 105%, -5% 105%)` };
    }
    case "hwipe":
      return { clipPath: `inset(0 ${100 - p * 100}% 0 0)` };
    case "vwipe":
      return { clipPath: `inset(0 0 ${100 - p * 100}% 0)` };
    case "iris":
      return { clipPath: `circle(${p * 120}% at 50% 48%)` };
    case "tri":
      return { clipPath: `polygon(50% ${50 - p * 180}%, ${50 + p * 200}% ${50 + p * 140}%, ${50 - p * 200}% ${50 + p * 140}%)` };
    case "dissolve":
      return { opacity: p };
    case "flash":
      return {};
    default:
      return {};
  }
};

const AccentEdge: React.FC<{ tr: Transition; p: number; color: string }> = ({ tr, p, color }) => {
  if (p <= 0 || p >= 1) return null;
  if (tr === "diag") {
    const xt = ((p * 135 - 10) / 100) * 1920;
    const xb = ((p * 135 - 35) / 100) * 1920;
    return (
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <polygon points={`${xt - 10},-50 ${xt + 14},-50 ${xb + 14},1130 ${xb - 10},1130`} fill={color} />
        <polygon points={`${xt + 14},-50 ${xt + 22},-50 ${xb + 22},1130 ${xb + 14},1130`} fill="#000" opacity={0.35} />
      </svg>
    );
  }
  if (tr === "hwipe" || tr === "vwipe") {
    const pos = p * (tr === "hwipe" ? 1920 : 1080);
    return (
      <div
        style={
          tr === "hwipe"
            ? { position: "absolute", top: 0, bottom: 0, left: pos - 8, width: 16, background: color, boxShadow: "6px 0 0 rgba(0,0,0,0.3)" }
            : { position: "absolute", left: 0, right: 0, top: pos - 8, height: 16, background: color, boxShadow: "0 6px 0 rgba(0,0,0,0.3)" }
        }
      />
    );
  }
  if (tr === "iris") {
    const r = (p * 120 * Math.hypot(1920, 1080)) / Math.SQRT2 / 100;
    return (
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <circle cx={960} cy={518} r={r} fill="none" stroke={color} strokeWidth={14} />
      </svg>
    );
  }
  return null;
};

const AUTO_SFX: Partial<Record<Transition, { s: string; v: number }>> = {
  diag: { s: "whoosh", v: 0.32 },
  hwipe: { s: "whoosh", v: 0.28 },
  vwipe: { s: "whoosh", v: 0.28 },
  iris: { s: "swoosh_bright", v: 0.3 },
  tri: { s: "whoosh", v: 0.3 },
  whip: { s: "whoosh", v: 0.4 },
  pan: { s: "whoosh_soft", v: 0.4 },
};

export const ShotStack: React.FC<{ shots: Shot[]; duration: number; accent?: string }> = ({ shots, duration, accent = C.red }) => {
  const frame = useCurrentFrame();
  const sorted = [...shots].sort((a, b) => a.from - b.from);
  return (
    <AbsoluteFill>
      {sorted.map((shot, i) => {
        const to = i + 1 < sorted.length ? sorted[i + 1].from : duration;
        const next = sorted[i + 1];
        const nextTr = next?.tr ?? "cut";
        const nextTrF = next ? (next.trFrames ?? TR_FRAMES[nextTr]) : 0;
        const start = Math.max(0, shot.from);
        const len = Math.max(1, to - start + nextTrF);
        if (frame < start - 1 || frame >= start + len) {
          // still mount sfx sequences (they are frame-gated by Sequence)
        }
        const tr = shot.tr ?? (i === 0 ? "cut" : "cut");
        const trF = shot.trFrames ?? TR_FRAMES[tr];
        const local = frame - start;
        const ease = tr === "pan" ? EASE_IN_OUT : SMOOTH_REVEAL;
        const pRaw = trF > 0 ? Math.min(1, Math.max(0, local / trF)) : 1;
        const p = ease(pRaw);
        let style: React.CSSProperties = {};
        if (i > 0 && pRaw < 1) style = clipFor(tr, p);
        if ((tr === "whip" || tr === "pan") && i > 0 && pRaw < 1) style = { transform: `translateX(${(1 - p) * W}px)` };
        // outgoing transform for whip/pan
        if (next && (nextTr === "whip" || nextTr === "pan")) {
          const nl = frame - next.from;
          if (nl >= 0 && nl < nextTrF) {
            const np = (nextTr === "pan" ? EASE_IN_OUT : SMOOTH_REVEAL)(nl / nextTrF);
            style = { ...style, transform: `translateX(${-np * W}px)` };
          }
        }
        const visible = frame >= start && frame < start + len;
        const auto = i > 0 ? AUTO_SFX[tr] : undefined;
        return (
          <React.Fragment key={i}>
            <Sequence from={start} durationInFrames={len} layout="none">
              {visible ? (
                <AbsoluteFill style={style}>
                  {shot.render(to - start)}
                  {tr === "whip" && pRaw < 1 ? (
                    <AbsoluteFill
                      style={{
                        background: "linear-gradient(90deg, rgba(255,255,255,0.0), rgba(255,255,255,0.18), rgba(255,255,255,0))",
                        opacity: 1 - pRaw,
                      }}
                    />
                  ) : null}
                </AbsoluteFill>
              ) : null}
              {auto ? <Sfx at={Math.max(0, -6)} s={auto.s} v={auto.v} /> : null}
              {(shot.sfx ?? []).map((c, k) => (
                <Sfx key={k} {...c} />
              ))}
            </Sequence>
            {i > 0 && visible && pRaw < 1 ? (
              <Sequence from={start} durationInFrames={trF} layout="none">
                <AccentEdge tr={tr} p={p} color={shot.accent ?? accent} />
              </Sequence>
            ) : null}
            {tr === "flash" && i > 0 && local >= 0 && local < trF ? (
              <AbsoluteFill style={{ background: "#fff", opacity: 1 - local / trF }} />
            ) : null}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

/** Scene-entry transition overlay: plays over the first frames of a scene. */
export const SceneEntry: React.FC<{
  kind: "fade" | "diag" | "iris" | "dissolve" | "cut" | "blackout";
  frames?: number;
  color?: string;
}> = ({ kind, frames = 30, color = "#000" }) => {
  const frame = useCurrentFrame();
  if (kind === "cut" || frame >= frames) return null;
  const p = SMOOTH_REVEAL(Math.min(1, frame / frames));
  if (kind === "fade" || kind === "dissolve" || kind === "blackout") return <AbsoluteFill style={{ background: color, opacity: 1 - p }} />;
  if (kind === "iris")
    return (
      <AbsoluteFill
        style={{
          background: color,
          clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, 50% 48%)`,
          WebkitMaskImage: `radial-gradient(circle at 50% 48%, transparent ${p * 75}%, black ${p * 75 + 0.5}%)`,
          maskImage: `radial-gradient(circle at 50% 48%, transparent ${p * 75}%, black ${p * 75 + 0.5}%)`,
        }}
      />
    );
  // diag: a colored panel sweeping off to the right
  const xt = p * 135 - 10;
  const xb = xt - 25;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: color, clipPath: `polygon(${xt}% -5%, 105% -5%, 105% 105%, ${xb}% 105%)` }} />
    </AbsoluteFill>
  );
};
