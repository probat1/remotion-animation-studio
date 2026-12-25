import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { FPS, H, W } from "../theme";

export type ParticleKind = "dust" | "rain" | "snow" | "embers" | "fireflies" | "motes" | "ash" | "leaves";

/**
 * Deterministic 60 FPS atmospheric particles. Positions are pure functions of
 * frame + seeded randoms, so every render is identical.
 */
export const ParticleFX: React.FC<{
  kind: ParticleKind;
  count?: number;
  color?: string;
  seed?: string;
  opacity?: number;
  /** wind push in px/sec */
  wind?: number;
}> = ({ kind, count = 60, color, seed = "p", opacity = 1, wind = 0 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const els: React.ReactNode[] = [];
  for (let i = 0; i < count; i++) {
    const r1 = random(`${seed}-${kind}-a-${i}`);
    const r2 = random(`${seed}-${kind}-b-${i}`);
    const r3 = random(`${seed}-${kind}-c-${i}`);
    const r4 = random(`${seed}-${kind}-d-${i}`);
    switch (kind) {
      case "rain": {
        const speed = 1400 + r3 * 700;
        const y = ((r2 * (H + 200) + t * speed) % (H + 200)) - 100;
        const x = ((((r1 * (W + 300) + t * (wind - 180)) % (W + 300)) + W + 300) % (W + 300)) - 150;
        els.push(
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x - 9}
            y2={y + 34 + r4 * 20}
            stroke={color ?? "#B8C8FF"}
            strokeWidth={1.4 + r4}
            strokeOpacity={0.25 + r3 * 0.35}
            strokeLinecap="round"
          />,
        );
        break;
      }
      case "snow": {
        const speed = 50 + r3 * 70;
        const y = ((r2 * (H + 60) + t * speed) % (H + 60)) - 30;
        const x = r1 * W + Math.sin(t * (0.6 + r4) + i) * 30 + wind * t;
        els.push(<circle key={i} cx={((x % W) + W) % W} cy={y} r={2 + r4 * 4} fill={color ?? "#fff"} opacity={0.5 + r3 * 0.4} />);
        break;
      }
      case "embers": {
        const speed = 40 + r3 * 90;
        const y = H + 40 - ((r2 * (H + 80) + t * speed) % (H + 80));
        const x = r1 * W + Math.sin(t * (1 + r4 * 2) + i * 3) * 40;
        const flick = 0.5 + 0.5 * Math.sin(t * (6 + r4 * 8) + i);
        els.push(<circle key={i} cx={x} cy={y} r={1.5 + r4 * 3} fill={color ?? "#FF9A4D"} opacity={(0.35 + 0.6 * flick) * (y / H)} />);
        break;
      }
      case "fireflies": {
        const x = r1 * W + Math.sin(t * (0.4 + r3) + i) * 60;
        const y = H * 0.35 + r2 * H * 0.6 + Math.cos(t * (0.5 + r4) + i * 2) * 40;
        const glow = Math.max(0, Math.sin(t * (1.2 + r3 * 2) + i * 5));
        els.push(<circle key={i} cx={x} cy={y} r={3 + r4 * 2} fill={color ?? "#FFE27A"} opacity={glow * 0.9} />);
        break;
      }
      case "ash":
      case "dust":
      case "motes": {
        const x = (((r1 * W + t * (12 + r3 * 20 + wind)) % W) + W) % W;
        const y = (((r2 * H - t * (6 + r4 * 14)) % H) + H) % H;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.8 + r3) + i));
        const rr = kind === "motes" ? 1.5 + r4 * 2.5 : 1 + r4 * 2;
        els.push(
          <circle
            key={i}
            cx={x}
            cy={y}
            r={rr}
            fill={color ?? (kind === "ash" ? "#CFC6BD" : "#FFE9C2")}
            opacity={tw * (kind === "motes" ? 0.55 : 0.4)}
          />,
        );
        break;
      }
      case "leaves": {
        const speed = 60 + r3 * 60;
        const y = ((r2 * (H + 80) + t * speed) % (H + 80)) - 40;
        const x = (((r1 * W + t * (wind + 40) + Math.sin(t * 2 + i) * 50) % W) + W) % W;
        const rot = (t * (90 + r4 * 120) + i * 40) % 360;
        els.push(
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={7}
            ry={3.2}
            fill={color ?? (i % 2 ? "#8A5A2B" : "#5E6B2E")}
            opacity={0.75}
            transform={`rotate(${rot} ${x} ${y})`}
          />,
        );
        break;
      }
    }
  }
  return (
    <AbsoluteFill style={{ opacity, pointerEvents: "none" }}>
      <svg width={W} height={H}>
        {els}
      </svg>
    </AbsoluteFill>
  );
};
