import React from "react";
import { random, useCurrentFrame } from "remotion";
import { FONTS, lerp, overshoot } from "../theme";

/**
 * Museum/archival frame. Wraps any SVG/HTML illustration and gives it a
 * gilded or evidence-board frame, sepia archival grade, deterministic vertical
 * film scratches and gentle gate jitter.
 */
export const ArtworkFrame: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  at?: number;
  kind?: "gilded" | "archival" | "polaroid" | "evidence";
  caption?: string;
  rot?: number;
  sepia?: boolean;
  children: React.ReactNode;
}> = ({ x, y, w, h, at = 0, kind = "archival", caption, rot = 0, sepia = true, children }) => {
  const frame = useCurrentFrame();
  const s = overshoot(frame, at, 15);
  if (s <= 0) return null;
  const jx = sepia ? (random(`jit-x-${Math.floor(frame / 2)}`) - 0.5) * 2.4 : 0;
  const jy = sepia ? (random(`jit-y-${Math.floor(frame / 2)}`) - 0.5) * 2.4 : 0;
  const flicker = sepia ? 0.92 + random(`fl-${frame}`) * 0.08 : 1;
  const border = kind === "gilded" ? 34 : kind === "polaroid" ? 22 : kind === "evidence" ? 14 : 18;
  const frameBg =
    kind === "gilded"
      ? "linear-gradient(135deg, #8A6420, #E8C46A 30%, #9A7428 55%, #F2D98A 75%, #7A5418)"
      : kind === "polaroid"
        ? "#F7F4EE"
        : kind === "evidence"
          ? "#E9E2D0"
          : "#2A2018";
  const scratches = sepia
    ? Array.from({ length: 4 }).map((_, i) => {
        const seed = `scr-${i}-${Math.floor(frame / 3)}`;
        if (random(seed) < 0.45) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${random(seed + "x") * 100}%`,
              top: 0,
              bottom: 0,
              width: 1.5,
              background: "rgba(255,245,220,0.55)",
            }}
          />
        );
      })
    : null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w + border * 2,
        transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${s})`,
        padding: border,
        paddingBottom: kind === "polaroid" ? border * 3 : border,
        background: frameBg,
        boxShadow: "0 30px 60px rgba(0,0,0,0.55), inset 0 0 0 3px rgba(0,0,0,0.25)",
        borderRadius: kind === "gilded" ? 6 : 3,
      }}
    >
      <div style={{ position: "relative", width: w, height: h, overflow: "hidden", background: "#1a1410" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translate(${jx}px, ${jy}px)`,
            filter: sepia ? "sepia(0.85) contrast(1.05) brightness(0.95)" : undefined,
            opacity: flicker,
          }}
        >
          {children}
        </div>
        {scratches}
        {sepia ? <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 90px rgba(40,20,5,0.75)" }} /> : null}
      </div>
      {caption ? (
        <div
          style={{
            position: kind === "polaroid" ? "absolute" : "relative",
            left: 0,
            right: 0,
            bottom: kind === "polaroid" ? border * 0.7 : undefined,
            marginTop: kind === "polaroid" ? 0 : 12,
            textAlign: "center",
            fontFamily: kind === "polaroid" ? FONTS.hand : FONTS.type,
            fontSize: kind === "polaroid" ? 40 : 26,
            color: kind === "archival" ? "#E9DCC2" : "#2B1D14",
            opacity: lerp(frame, [at + 10, at + 24], [0, 1]),
          }}
        >
          {caption}
        </div>
      ) : null}
    </div>
  );
};
