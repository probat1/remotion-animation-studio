import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, COMIC_SNAP, FONTS, HEAVY_IMPACT, POP_BOUNCE, lerp, overshoot, sp, stagger } from "../theme";

/* Kinetic editorial cards: date badges, title slams, stat cards, quotes,
 * speech bubbles, location stamps and memorial name cards. Screen-space HTML. */

const abs = (x: number, y: number): React.CSSProperties => ({
  position: "absolute",
  left: x,
  top: y,
  transform: "translate(-50%, -50%)",
});

/** Calendar date badge that drops from the top with a spring overshoot. */
export const DateBadge: React.FC<{
  at: number;
  x?: number;
  y?: number;
  month: string;
  day?: string;
  year: string;
  tone?: string;
  scale?: number;
}> = ({ at, x = 960, y = 300, month, day, year, tone = C.red, scale = 1 }) => {
  const frame = useCurrentFrame();
  const s = sp(frame, at, { damping: 12, stiffness: 240, mass: 0.8 });
  if (frame < at) return null;
  const drop = interpolate(s, [0, 1], [-520, 0]);
  const rot = interpolate(s, [0, 1], [-10, -3]);
  return (
    <div style={{ ...abs(x, y), transform: `translate(-50%, -50%) translateY(${drop}px) rotate(${rot}deg) scale(${scale})` }}>
      <div style={{ width: 300, borderRadius: 22, overflow: "hidden", background: "#F7F1E3", boxShadow: "0 24px 50px rgba(0,0,0,0.45)" }}>
        <div
          style={{
            background: tone,
            color: "#fff",
            fontFamily: FONTS.display,
            fontSize: 46,
            letterSpacing: 6,
            textAlign: "center",
            padding: "10px 0 6px",
          }}
        >
          {month}
        </div>
        {day ? (
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 150,
              lineHeight: 1,
              textAlign: "center",
              color: "#1A1A1A",
              paddingTop: 14,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {day}
          </div>
        ) : null}
        <div
          style={{
            fontFamily: FONTS.type,
            fontSize: 44,
            textAlign: "center",
            color: "#7A2F2B",
            padding: "6px 0 18px",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {year}
        </div>
      </div>
    </div>
  );
};

/** Big heavy title slam (HEAVY_IMPACT scale-down). */
export const TitleSlam: React.FC<{
  at: number;
  text: string;
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  sub?: string;
  stroke?: string;
  font?: string;
  rot?: number;
}> = ({ at, text, x = 960, y = 420, size = 150, color = "#FFFFFF", sub, stroke = "rgba(0,0,0,0.55)", font = FONTS.display, rot = -2 }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = sp(frame, at, HEAVY_IMPACT);
  const sc = interpolate(s, [0, 1], [2.3, 1]);
  const op = lerp(frame, [at, at + 5], [0, 1]);
  const subS = sp(frame, at + 10, POP_BOUNCE);
  return (
    <div
      style={{
        ...abs(x, y),
        transform: `translate(-50%, -50%) scale(${sc}) rotate(${rot}deg)`,
        opacity: op,
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      <div
        style={{
          fontFamily: font,
          fontSize: size,
          color,
          letterSpacing: 2,
          lineHeight: 1,
          textShadow: `0 8px 0 ${stroke}, 0 18px 40px rgba(0,0,0,0.5)`,
        }}
      >
        {text}
      </div>
      {sub ? (
        <div
          style={{
            marginTop: 18,
            fontFamily: FONTS.body,
            fontWeight: 800,
            fontSize: 34,
            letterSpacing: 8,
            color: C.gold,
            transform: `scale(${subS})`,
            textTransform: "uppercase",
          }}
        >
          {sub}
        </div>
      ) : null}
    </div>
  );
};

/** Big tabular number stat card. */
export const StatCard: React.FC<{
  at: number;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  x?: number;
  y?: number;
  color?: string;
  countFrames?: number;
}> = ({ at, value, prefix = "", suffix = "", label, x = 960, y = 420, color = C.gold, countFrames = 50 }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = overshoot(frame, at, 15);
  const n = Math.round(lerp(frame, [at, at + countFrames], [0, value]));
  return (
    <div style={{ ...abs(x, y), transform: `translate(-50%, -50%) scale(${s})`, textAlign: "center" }}>
      <div
        style={{
          background: "rgba(14,10,16,0.82)",
          border: `3px solid ${color}`,
          borderRadius: 26,
          padding: "26px 60px 22px",
          boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
        }}
      >
        <div style={{ fontFamily: FONTS.display, fontSize: 170, lineHeight: 1, color, fontVariantNumeric: "tabular-nums" }}>
          {prefix}
          {n.toLocaleString("en-US")}
          {suffix}
        </div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontWeight: 800,
            fontSize: 32,
            letterSpacing: 6,
            color: "#F3E6C8",
            textTransform: "uppercase",
            marginTop: 6,
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};

/** Speech bubble with tail; 0→105→100% pop in 0.2 s. */
export const SpeechBubble: React.FC<{
  at: number;
  x: number;
  y: number;
  text: string;
  tail?: "left" | "right" | "down";
  width?: number;
  tone?: "light" | "dark" | "red";
  size?: number;
  until?: number;
  font?: string;
}> = ({ at, x, y, text, tail = "down", width = 520, tone = "light", size = 40, until, font = FONTS.body }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  let s = overshoot(frame, at, 12);
  if (until !== undefined) s *= lerp(frame, [until, until + 8], [1, 0]);
  if (s <= 0) return null;
  const bg = tone === "light" ? "#FFFDF6" : tone === "red" ? C.red : "#16121C";
  const fg = tone === "light" ? "#1A1420" : "#FFFFFF";
  const tailStyle: React.CSSProperties =
    tail === "down"
      ? {
          left: "42%",
          bottom: -26,
          borderLeft: "22px solid transparent",
          borderRight: "22px solid transparent",
          borderTop: `30px solid ${bg}`,
        }
      : tail === "left"
        ? {
            left: -26,
            top: "55%",
            borderTop: "18px solid transparent",
            borderBottom: "18px solid transparent",
            borderRight: `30px solid ${bg}`,
          }
        : {
            right: -26,
            top: "55%",
            borderTop: "18px solid transparent",
            borderBottom: "18px solid transparent",
            borderLeft: `30px solid ${bg}`,
          };
  return (
    <div style={{ ...abs(x, y), transform: `translate(-50%, -50%) scale(${s})` }}>
      <div
        style={{
          position: "relative",
          maxWidth: width,
          background: bg,
          color: fg,
          borderRadius: 30,
          padding: "20px 34px",
          fontFamily: font,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.2,
          boxShadow: "0 16px 34px rgba(0,0,0,0.35)",
          textAlign: "center",
        }}
      >
        {text}
        <div style={{ position: "absolute", width: 0, height: 0, ...tailStyle }} />
      </div>
    </div>
  );
};

/** Thought bubble with jitter (12 Hz, 2 px) used for shocked realizations. */
export const ThoughtBubble: React.FC<{
  at: number;
  x: number;
  y: number;
  children: React.ReactNode;
  w?: number;
  h?: number;
  jitter?: boolean;
}> = ({ at, x, y, children, w = 360, h = 260, jitter }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = overshoot(frame, at, 14);
  const jx = jitter ? Math.sin(frame * ((Math.PI * 2 * 12) / 60)) * 2 : 0;
  const jy = jitter ? Math.cos(frame * ((Math.PI * 2 * 12) / 60) + 1) * 2 : 0;
  return (
    <div style={{ ...abs(x + jx, y + jy), transform: `translate(-50%, -50%) scale(${s})` }}>
      <div
        style={{
          position: "relative",
          width: w,
          height: h,
          borderRadius: "50%",
          background: "#FFFDF6",
          boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
      <div style={{ position: "absolute", left: "30%", bottom: -40, width: 40, height: 40, borderRadius: "50%", background: "#FFFDF6" }} />
      <div style={{ position: "absolute", left: "24%", bottom: -74, width: 22, height: 22, borderRadius: "50%", background: "#FFFDF6" }} />
    </div>
  );
};

/** Typewriter location stamp, e.g. "HARBOUR TOWN · 1920" */
export const LocationStamp: React.FC<{ at: number; text: string; x?: number; y?: number; color?: string; align?: "left" | "center" }> = ({
  at,
  text,
  x = 120,
  y = 120,
  color = "#F3E6C8",
  align = "left",
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const chars = Math.floor(lerp(frame, [at, at + text.length * 1.6], [0, text.length], (t) => t));
  const bar = lerp(frame, [at, at + 14], [0, 1]);
  return (
    <div
      style={{ position: "absolute", left: x, top: y, transform: align === "center" ? "translateX(-50%)" : undefined, textAlign: align }}
    >
      <div
        style={{
          height: 5,
          width: 90 * bar,
          background: C.red,
          marginBottom: 10,
          marginLeft: align === "center" ? "auto" : 0,
          marginRight: align === "center" ? "auto" : 0,
        }}
      />
      <div style={{ fontFamily: FONTS.type, fontSize: 38, color, letterSpacing: 3, textShadow: "0 3px 10px rgba(0,0,0,0.6)" }}>
        {text.slice(0, chars)}
      </div>
    </div>
  );
};

/** Word-by-word kinetic phrase that lands each word with a stagger. */
export const KineticWords: React.FC<{
  at: number;
  words: string[];
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  accent?: number[];
  accentColor?: string;
  seed?: string;
  gap?: number;
}> = ({ at, words, x = 960, y = 440, size = 96, color = "#FFFFFF", accent = [], accentColor = C.gold, seed = "kw", gap = 7 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ ...abs(x, y), display: "flex", gap: 26, flexWrap: "nowrap", whiteSpace: "nowrap" }}>
      {words.map((w, i) => {
        const d = at + stagger(i, seed, gap);
        const s = sp(frame, d, COMIC_SNAP);
        if (frame < d)
          return (
            <span key={i} style={{ opacity: 0, fontFamily: FONTS.display, fontSize: size }}>
              {w}
            </span>
          );
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontFamily: FONTS.display,
              fontSize: size,
              lineHeight: 1,
              color: accent.includes(i) ? accentColor : color,
              transform: `translateY(${(1 - s) * 60}px) scale(${0.6 + 0.4 * s})`,
              opacity: Math.min(1, s * 1.5),
              textShadow: "0 6px 0 rgba(0,0,0,0.45), 0 14px 30px rgba(0,0,0,0.4)",
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** Stamp that slams onto paper (e.g. APPROVED, SOLD, CLOSED). */
export const Stamp: React.FC<{ at: number; text: string; x: number; y: number; color?: string; rot?: number; size?: number }> = ({
  at,
  text,
  x,
  y,
  color = C.red,
  rot = -12,
  size = 110,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = sp(frame, at, HEAVY_IMPACT);
  const sc = interpolate(s, [0, 1], [2.6, 1]);
  const op = lerp(frame, [at, at + 4], [0, 0.92]);
  return (
    <div style={{ ...abs(x, y), transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${sc})`, opacity: op }}>
      <div
        style={{
          border: `8px solid ${color}`,
          borderRadius: 14,
          padding: "4px 26px",
          fontFamily: FONTS.display,
          fontSize: size,
          color,
          letterSpacing: 6,
          lineHeight: 1.1,
          mixBlendMode: "multiply",
        }}
      >
        {text}
      </div>
    </div>
  );
};
