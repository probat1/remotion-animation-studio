import React from "react";
import { ParticleFX, ParticleKind } from "./components/ParticleFX";
import { Captions, Chip, Grade, Rig, RigProps, VStamp, VTitle } from "./kit";
import { H, W } from "./theme";

/* -----------------------------------------------------------------------------
 * Widescreen toolkit (1920x1080) for long-form videos.
 * Use it with Cut, Flash and Pop from kit.tsx, which work in both formats.
 * Safe zone: x 160-1760; titles y 110-330; captions sit on y 940, clear of the
 * player's progress bar. Sets from Sets.tsx and MoreSets.tsx fill the frame
 * as they are: give each layer to the matching camera plane.
 * --------------------------------------------------------------------------- */
export const WW = W;
export const WH = H;

/** Full-frame 1920x1080 SVG canvas; art may bleed past the edges for pans. */
export const Wv: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={WW} height={WH} viewBox={`0 0 ${WW} ${WH}`} style={{ position: "absolute", inset: 0, overflow: "visible", ...style }}>
    {children}
  </svg>
);

/** 4-plane camera for the wide frame. Same props as Rig; the focus defaults to the centre. */
export const WideRig: React.FC<RigProps> = ({ focus = [WW / 2, WH / 2], ...p }) => <Rig focus={focus} size={[WW, WH]} {...p} />;

/** Title that fits inside 1500 px. */
export const WideTitle: React.FC<React.ComponentProps<typeof VTitle>> = ({ x = WW / 2, max = 1500, size = 120, ...p }) => (
  <VTitle x={x} max={max} size={size} {...p} />
);

export const WideStamp: React.FC<React.ComponentProps<typeof VStamp>> = ({ x = WW / 2, max = 1100, size = 96, ...p }) => (
  <VStamp x={x} max={max} size={size} {...p} />
);

export const WideChip: React.FC<React.ComponentProps<typeof Chip>> = ({ x = WW / 2, ...p }) => <Chip x={x} {...p} />;

/** Captions along the bottom of the wide frame. */
export const WideCaptions: React.FC = () => <Captions x={WW / 2} y={940} width={1500} size={64} />;

export const WideGrade: React.FC<{ vig?: number; grain?: number }> = (p) => <Grade w={WW} h={WH} vig={0.36} {...p} />;

/** Particles over the wide frame. */
export const WideFx: React.FC<{ kind: ParticleKind; count?: number; color?: string; seed?: string; opacity?: number; wind?: number }> = (
  p,
) => <ParticleFX {...p} />;
