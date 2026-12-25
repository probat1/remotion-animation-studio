import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { EASE_IN_OUT, H, SMOOTH_REVEAL, W, trauma } from "../theme";

/**
 * 4-plane 2.5D parallax rig.
 *   far  0.30x  ·  mid 0.65x  ·  fore 1.00x  ·  fx 1.35x
 * The camera continuously pushes (2.5–3% by default) and drifts laterally,
 * supports pans, dolly pushes, damped trauma shake and 2-frame RGB split hits.
 */
export interface CameraRigProps {
  duration: number;
  far?: React.ReactNode;
  mid?: React.ReactNode;
  fore?: React.ReactNode;
  fx?: React.ReactNode;
  /** overlay that is NOT moved by the camera (vignettes, grades) */
  overlay?: React.ReactNode;
  /** scale at start / end of shot (default 1 → 1.028) */
  push?: [number, number];
  /** camera x travel in px over the shot (positive = camera moves right) */
  pan?: [number, number];
  /** camera y travel */
  tilt?: [number, number];
  /** frames for the pan to happen within (defaults to whole shot) */
  panWindow?: [number, number];
  panEase?: (t: number) => number;
  /** zoom focus point in screen px */
  focus?: [number, number];
  /** frames at which to trigger trauma shake: [frame, intensity] */
  shakes?: Array<[number, number]>;
  /** frames with 2-frame RGB split */
  rgbHits?: number[];
  /** rotation (deg) over shot, dutch angle */
  roll?: [number, number];
  background?: string;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  duration,
  far,
  mid,
  fore,
  fx,
  overlay,
  push = [1, 1.028],
  pan = [0, 0],
  tilt = [0, 0],
  panWindow,
  panEase = EASE_IN_OUT,
  focus = [W / 2, H * 0.48],
  shakes = [],
  rgbHits = [],
  roll = [0, 0],
  background = "#000",
}) => {
  const frame = useCurrentFrame();
  const d = Math.max(1, duration);
  const scale = interpolate(frame, [0, d], push, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SMOOTH_REVEAL,
  });
  const pw = panWindow ?? [0, d];
  const camX = interpolate(frame, pw, pan, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: panEase });
  const camY = interpolate(frame, pw, tilt, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: panEase });
  const rot = interpolate(frame, [0, d], roll, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  let sx = 0;
  let sy = 0;
  let sr = 0;
  for (const [hf, inten] of shakes) {
    const t = trauma(frame, hf, inten);
    sx += t.x;
    sy += t.y;
    sr += t.r;
  }
  const rgb = rgbHits.some((h) => frame >= h && frame < h + 2);

  const layer = (node: React.ReactNode, factor: number, key: string) => {
    if (!node) return null;
    const s = 1 + (scale - 1) * factor;
    return (
      <AbsoluteFill
        key={key}
        style={{
          transformOrigin: `${focus[0]}px ${focus[1]}px`,
          transform: `translate(${-camX * factor + sx * factor}px, ${-camY * factor + sy * factor}px) scale(${s}) rotate(${rot + sr}deg)`,
        }}
      >
        {node}
      </AbsoluteFill>
    );
  };

  const scene = (
    <>
      {layer(far, 0.3, "far")}
      {layer(mid, 0.65, "mid")}
      {layer(fore, 1, "fore")}
      {layer(fx, 1.35, "fx")}
    </>
  );

  return (
    <AbsoluteFill style={{ background, overflow: "hidden" }}>
      {scene}
      {rgb ? (
        <>
          <AbsoluteFill
            style={{
              transform: "translateX(-4px)",
              mixBlendMode: "screen",
              opacity: 0.55,
              filter: "sepia(1) saturate(6) hue-rotate(-50deg)",
            }}
          >
            {scene}
          </AbsoluteFill>
          <AbsoluteFill
            style={{
              transform: "translateX(4px)",
              mixBlendMode: "screen",
              opacity: 0.45,
              filter: "sepia(1) saturate(6) hue-rotate(160deg)",
            }}
          >
            {scene}
          </AbsoluteFill>
        </>
      ) : null}
      {overlay}
    </AbsoluteFill>
  );
};

/** Soft cinematic vignette + light grade overlay (cheap radial gradient, no filters). */
export const Vignette: React.FC<{ strength?: number; color?: string; tint?: string }> = ({ strength = 0.62, color = "0,0,0", tint }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {tint ? <AbsoluteFill style={{ background: tint, mixBlendMode: "soft-light" }} /> : null}
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 75% 70% at 50% 46%, rgba(${color},0) 45%, rgba(${color},${strength}) 100%)`,
      }}
    />
  </AbsoluteFill>
);

/** Lightweight tiled film grain: a tiny deterministic SVG pattern that shifts each frame. */
export const FilmGrain: React.FC<{ opacity?: number }> = ({ opacity = 0.07 }) => {
  const frame = useCurrentFrame();
  const ox = (frame * 37) % 96;
  const oy = (frame * 53) % 96;
  const dots: React.ReactNode[] = [];
  for (let i = 0; i < 70; i++) {
    const x = (i * 47.3) % 96;
    const y = (i * 71.9) % 96;
    dots.push(<rect key={i} x={x} y={y} width={1.4} height={1.4} fill={i % 3 ? "#fff" : "#000"} />);
  }
  return (
    <AbsoluteFill style={{ opacity, pointerEvents: "none", mixBlendMode: "overlay" }}>
      <svg width={W} height={H}>
        <defs>
          <pattern id="grainTile" width={96} height={96} patternUnits="userSpaceOnUse" patternTransform={`translate(${ox} ${oy})`}>
            {dots}
          </pattern>
        </defs>
        <rect width={W} height={H} fill="url(#grainTile)" />
      </svg>
    </AbsoluteFill>
  );
};
