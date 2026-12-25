import React from "react";
import { random, useCurrentFrame } from "remotion";
import { FPS, breathe } from "../theme";
import { ExtraHold, extraHeld } from "./HeldItems";
import {
  BackExtras,
  BodyExtras,
  Extra,
  ExtraHair,
  ExtraHat,
  ExtraOutfit,
  FaceBase,
  FaceExtras,
  FaceShape,
  Nose,
  NoseShape,
  Species,
  SpeciesBack,
  SpeciesFace,
  SpeciesMuzzle,
  extraHairBack,
  extraHairFront,
  extraHat,
  extraOutfit,
  eyeShift,
  shade,
} from "./Wardrobe";

/* =============================================================================
 * Articulated flat-color 2D puppet. No heavy outlines: 2-tone cel shading,
 * soft ground shadow, tracking pupils, seeded blinks, 0.35 Hz breathing,
 * 4-frame follow-through on arms, walk cycle, expressions and gag overlays.
 * Origin = point between the feet. Height ≈ 440 px at scale 1.
 * ========================================================================== */

export type HairStyle = "wavy" | "long" | "short" | "bob" | "bald" | "curly" | "bun" | "none" | "tonsure" | "wig" | ExtraHair;
export type HatStyle =
  | "none"
  | "police"
  | "trooper"
  | "beanie"
  | "nasal"
  | "roman"
  | "viking"
  | "mitre"
  | "crown"
  | "tricorn"
  | "topper"
  | "hood"
  | "cap"
  | "nemes"
  | "turban"
  | "pith"
  | "cloth"
  | "laurel"
  | "stepCrown"
  | "gladiator"
  | "lion"
  | "feather"
  | "snake"
  | ExtraHat;
export type Outfit = "mail" | "lorica" | "tunic" | "cloak" | "vestment" | "habit" | "apron" | "coat" | "kilt" | ExtraOutfit;
export type Expression =
  "neutral" | "smile" | "smirk" | "grin" | "shock" | "worried" | "angry" | "sad" | "focused" | "sing" | "shout" | "squint";
export type Hold =
  | "none"
  | "books"
  | "briefcase"
  | "crowbar"
  | "glass"
  | "phone"
  | "magnifier"
  | "binder"
  | "flashlight"
  | "pen"
  | "paper"
  | "crutch"
  | "spear"
  | "sword"
  | "shield"
  | "roundShield"
  | "scutum"
  | "hammer"
  | "scroll"
  | "crosier"
  | "quill"
  | "pick"
  | "trowel"
  | "coinbag"
  | "cross"
  | "candle"
  | "bundle"
  | "standard"
  | "jug"
  | "mug"
  | "beef"
  | "brush"
  | ExtraHold;
/** Body shape. Heads stay the same size, so children look like children. */
export type Build = "average" | "slim" | "broad" | "heavy" | "tall" | "short" | "child" | "toddler";

export interface Look {
  skin: string;
  skinShade: string;
  hair: string;
  hairStyle: HairStyle;
  top: string;
  topShade: string;
  bottom: string;
  bottomStyle: "pants" | "flares" | "skirt" | "robe";
  shoes: string;
  jacket?: { color: string; shade: string };
  tie?: string;
  hat?: HatStyle;
  hatColor?: string;
  badge?: boolean;
  collar?: string;
  glasses?: boolean;
  mustache?: boolean;
  beard?: string;
  outfit?: Outfit;
  trim?: string;
  cape?: string;
  build?: Build;
  face?: FaceShape;
  nose?: NoseShape;
  species?: Species;
  /** scarves, medals, wings, freckles, earrings... as many as you like */
  extras?: Extra[];
  /** colour of scarf, necklace, sash, bowtie, flower */
  accent?: string;
  sleeves?: "long" | "short" | "none";
  lashes?: boolean;
  lips?: string;
  glassesStyle?: "square" | "round" | "cat";
  mustacheStyle?: "plain" | "handlebar" | "walrus";
  beardStyle?: "full" | "goatee" | "long";
  /** cloth over nose and mouth */
  faceMask?: string;
  /** what this character carries unless you pass your own `hold` */
  hold?: Hold;
  holdL?: Hold;
}

export { CAST, FANTASY, HISTORY, LOOKS, MODERN, cast, vary } from "./Characters";
export type { Role } from "./Characters";

export interface ArmPose {
  /** outward / up rotation of the upper arm, deg (0 = hanging) */
  raise: number;
  /** elbow bend toward body / up, deg */
  bend: number;
}
export interface Pose {
  l: ArmPose;
  r: ArmPose;
}
export const POSES: Record<string, Pose> = {
  idle: { l: { raise: 6, bend: 8 }, r: { raise: 6, bend: 8 } },
  wave: { l: { raise: 6, bend: 8 }, r: { raise: 140, bend: 35 } },
  point: { l: { raise: 6, bend: 10 }, r: { raise: 82, bend: 4 } },
  reach: { l: { raise: 6, bend: 10 }, r: { raise: 62, bend: 18 } },
  carry: { l: { raise: 18, bend: 105 }, r: { raise: 18, bend: 105 } },
  handsUp: { l: { raise: 150, bend: 20 }, r: { raise: 150, bend: 20 } },
  shrug: { l: { raise: 40, bend: 115 }, r: { raise: 40, bend: 115 } },
  phone: { l: { raise: 6, bend: 8 }, r: { raise: 28, bend: 150 } },
  glass: { l: { raise: 6, bend: 10 }, r: { raise: 24, bend: 128 } },
  toast: { l: { raise: 6, bend: 10 }, r: { raise: 118, bend: 30 } },
  crowbarUp: { l: { raise: 6, bend: 10 }, r: { raise: 165, bend: 12 } },
  hips: { l: { raise: 32, bend: 120 }, r: { raise: 32, bend: 120 } },
  think: { l: { raise: 22, bend: 100 }, r: { raise: 20, bend: 150 } },
  cuffed: { l: { raise: -8, bend: 40 }, r: { raise: -8, bend: 40 } },
  inspect: { l: { raise: 10, bend: 30 }, r: { raise: 48, bend: 60 } },
  present: { l: { raise: 38, bend: 30 }, r: { raise: 38, bend: 30 } },
  staff: { l: { raise: 6, bend: 10 }, r: { raise: 22, bend: -58 } },
  guard: { l: { raise: 22, bend: 40 }, r: { raise: 22, bend: -58 } },
  bless: { l: { raise: 26, bend: -50 }, r: { raise: 60, bend: -80 } },
  accuse: { l: { raise: 30, bend: 110 }, r: { raise: 96, bend: -4 } },
  cheer: { l: { raise: 152, bend: 10 }, r: { raise: 152, bend: 10 } },
  pray: { l: { raise: 14, bend: 128 }, r: { raise: 14, bend: 128 } },
  ear: { l: { raise: 80, bend: 138 }, r: { raise: 6, bend: 10 } },
  strikeUp: { l: { raise: 24, bend: 70 }, r: { raise: 150, bend: 20 } },
  strikeDown: { l: { raise: 24, bend: 70 }, r: { raise: 48, bend: 26 } },
  stoop: { l: { raise: 30, bend: 10 }, r: { raise: 44, bend: 10 } },
};

export const mixPose = (a: Pose, b: Pose, t: number): Pose => {
  const m = (x: number, y: number) => x + (y - x) * t;
  return {
    l: { raise: m(a.l.raise, b.l.raise), bend: m(a.l.bend, b.l.bend) },
    r: { raise: m(a.r.raise, b.r.raise), bend: m(a.r.bend, b.r.bend) },
  };
};

export interface PuppetProps {
  id: string;
  look: Look;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: Pose;
  /** frame-offset driven pose function: overrides `pose` (enables follow-through) */
  poseAt?: (f: number) => Pose;
  expression?: Expression;
  talking?: boolean;
  /** -1..1 pupil direction */
  lookAt?: [number, number];
  walking?: boolean;
  /** steps per second */
  walkRate?: number;
  hold?: Hold;
  holdLeft?: Hold;
  sling?: boolean;
  crutches?: boolean;
  silhouette?: string;
  sweat?: boolean;
  blush?: boolean;
  steam?: boolean;
  lean?: number;
  /** extra rotation of whole body (deg) */
  tilt?: number;
  /** squash/stretch scale y */
  squash?: number;
  opacity?: number;
  headTilt?: number;
  /** moves the face sideways inside the head, so the head looks turned (-8..8) */
  turn?: number;
  /** moves the head down (px); negative is up */
  nod?: number;
  mask?: "none" | "ski";
  cuffs?: boolean;
  shades?: number;
  /** hides the body below the chest line (cheap close-ups) */
  noShadow?: boolean;
}

/** [torso width, body scale] */
const BUILDS: Record<Build, [number, number]> = {
  average: [1, 1],
  slim: [0.88, 1],
  broad: [1.14, 1.02],
  heavy: [1.32, 0.98],
  tall: [0.96, 1.1],
  short: [1.08, 0.84],
  child: [0.94, 0.62],
  toddler: [1.06, 0.46],
};

export const PuppetCharacter: React.FC<PuppetProps> = (p) => {
  const frame = useCurrentFrame();
  const {
    look,
    scale = 1,
    facing = 1,
    expression = "neutral",
    lookAt = [0.25, 0],
    walking = false,
    walkRate = 2,
    hold = p.look.hold ?? "none",
    holdLeft = p.look.holdL ?? "none",
    silhouette,
    opacity = 1,
  } = p;
  const sil = silhouette;
  const [bw, bs] = BUILDS[look.build ?? "average"];
  const extras = look.extras ?? [];
  const species = look.species ?? "human";
  const human = species === "human" || species === "elf" || species === "goblin";
  const fill = (c: string) => sil ?? c;

  // breathing + walk
  const br = breathe(frame, 0.35, 1);
  const phase = walking ? (frame / FPS) * walkRate * Math.PI : 0;
  const legSwing = walking ? Math.sin(phase) * 22 : 0;
  const bob = walking ? Math.abs(Math.sin(phase)) * -6 : br * 1.6;

  // pose with 4-frame follow-through on the arms
  const basePose = p.poseAt ? p.poseAt(frame) : (p.pose ?? (look.hold && hold !== "none" ? POSES.staff : POSES.idle));
  const lagPose = p.poseAt ? p.poseAt(frame - 4) : basePose;
  const pose = mixPose(basePose, lagPose, 0.45);
  const armSwing = walking ? Math.sin(phase) * 16 : breathe(frame + 20, 0.35, 1.5);

  // blink: seeded intervals
  const blinkPeriod = 170 + Math.floor(random(`blink-${p.id}`) * 140);
  const blinkOff = Math.floor(random(`blink-off-${p.id}`) * blinkPeriod);
  const bp = (frame + blinkOff) % blinkPeriod;
  const blink = bp < 7 ? Math.abs(Math.cos((bp / 7) * Math.PI)) : 1;

  // talking mouth openness
  const talk = p.talking ? Math.max(0, Math.sin(frame * 0.85) * 0.6 + Math.sin(frame * 1.9 + 1) * 0.4) : 0;

  const fo = 5 + (p.turn ?? 0); // face offset applied in local (mirrored) space
  const shoulderY = -330;
  const hipY = -198;

  const sx = scale * facing;
  const lean = p.lean ?? 0;

  const shirtShadow = sil ? undefined : look.topShade;

  /* ------------------------------------------------------------- arms */
  const renderArm = (side: "l" | "r") => {
    const ap = pose[side];
    const sgn = side === "l" ? 1 : -1; // svg rotation sign for outward
    const shoulderX = (side === "l" ? -60 : 60) * bw;
    let raise = ap.raise + (side === "l" ? armSwing : -armSwing);
    let bend = ap.bend;
    const isSling = side === "l" && p.sling;
    if (isSling) {
      raise = 10;
      bend = 100;
    }
    if (p.crutches) {
      raise = 14;
      bend = 6;
    }
    const cloth = p.look.jacket ?? { color: p.look.top, shade: p.look.topShade };
    const bareArm = { color: look.skin, shade: look.skinShade };
    const upper = look.sleeves === "none" ? bareArm : cloth;
    const lower = look.sleeves === "none" || look.sleeves === "short" ? bareArm : cloth;
    const heldHere = side === "r" ? hold : holdLeft;
    return (
      <g transform={`translate(${shoulderX} ${shoulderY + 6}) rotate(${sgn * raise})`}>
        <rect x={-14} y={-6} width={28} height={88} rx={14} fill={fill(upper.color)} />
        {!sil ? <rect x={sgn * 2} y={-6} width={10} height={88} rx={5} fill={upper.shade} opacity={0.7} /> : null}
        <g transform={`translate(0 78) rotate(${-sgn * bend})`}>
          <rect x={-12} y={-6} width={24} height={80} rx={12} fill={fill(isSling ? "#F7F4EE" : lower.color)} />
          {!sil && !isSling ? <rect x={sgn * 1} y={-6} width={9} height={80} rx={4.5} fill={lower.shade} opacity={0.6} /> : null}
          {isSling && !sil ? (
            <>
              <rect x={-12} y={10} width={24} height={6} fill="#E3DDD2" />
              <rect x={-12} y={34} width={24} height={6} fill="#E3DDD2" />
            </>
          ) : null}
          <circle cx={0} cy={78} r={14} fill={fill(look.skin)} />
          {!sil ? <circle cx={sgn * 4} cy={80} r={8} fill={look.skinShade} opacity={0.6} /> : null}
          {heldHere !== "none" ? <g transform="translate(0 80)">{renderHeld(heldHere, sil, -sgn * (raise - bend), frame)}</g> : null}
          {p.cuffs ? (
            <g transform="translate(0 64)">
              <rect x={-15} y={-4} width={30} height={9} rx={4} fill="#B9C2CC" />
              <rect x={-15} y={-4} width={30} height={3} rx={2} fill="#E8EEF4" />
            </g>
          ) : null}
        </g>
        {p.crutches ? (
          <g transform="translate(0 150)">
            <rect x={-5} y={-80} width={10} height={250} rx={4} fill="#B8BCC2" />
            <rect x={-16} y={-84} width={32} height={10} rx={5} fill="#5A5048" />
            <rect x={-14} y={0} width={28} height={8} rx={4} fill="#5A5048" />
            <rect x={-7} y={165} width={14} height={10} rx={3} fill="#2A2A2A" />
          </g>
        ) : null}
      </g>
    );
  };

  /* ------------------------------------------------------------- legs */
  const renderLeg = (side: "l" | "r") => {
    const hx = (side === "l" ? -24 : 24) * bw;
    const rot = side === "l" ? legSwing : -legSwing;
    const flare = look.bottomStyle === "flares";
    const skirt = look.bottomStyle === "skirt";
    const legColor = skirt ? look.skin : look.bottom;
    const w0 = skirt ? 22 : 34;
    const w1 = flare ? 46 : skirt ? 20 : 32;
    const len = 192;
    return (
      <g transform={`translate(${hx} ${hipY}) rotate(${rot})`}>
        <path d={`M ${-w0 / 2} 0 L ${w0 / 2} 0 L ${w1 / 2} ${len - 14} Q 0 ${len - 8} ${-w1 / 2} ${len - 14} Z`} fill={fill(legColor)} />
        {!sil ? (
          <path
            d={`M ${w0 / 2 - 9} 0 L ${w0 / 2} 0 L ${w1 / 2} ${len - 14} L ${w1 / 2 - 11} ${len - 14} Z`}
            fill={skirt ? look.skinShade : "#000"}
            opacity={skirt ? 0.6 : 0.18}
          />
        ) : null}
        <ellipse cx={8} cy={len - 6} rx={26} ry={11} fill={fill(look.shoes)} />
      </g>
    );
  };

  /* ------------------------------------------------------------- torso */
  const jacket = look.jacket;
  const robe = look.bottomStyle === "robe";
  const hem = (c: string, w = 74, y = -104) => (
    <path d={`M -56 ${hipY - 6} L 56 ${hipY - 6} L ${w} ${y} Q 0 ${y + 12} ${-w} ${y} Z`} fill={fill(c)} />
  );
  const outfit = () => {
    const tr = look.trim ?? "#E0B04A";
    const sy = shoulderY;
    if (!look.outfit) return null;
    const extra = extraOutfit(look, sy, hipY);
    if (extra)
      return sil
        ? ["dress", "gown", "raincoat", "plate", "chefJacket"].includes(look.outfit)
          ? hem(sil, look.outfit === "gown" ? 108 : 82, look.outfit === "gown" ? -12 : -88)
          : null
        : extra;
    if (sil) return look.outfit === "vestment" || look.outfit === "habit" ? null : hem(sil);
    const belt = (c = "#5A3A22", b = "#E0B04A") => (
      <g>
        <path d={`M -57 ${hipY - 12} L 57 ${hipY - 12} L 58 ${hipY + 2} L -58 ${hipY + 2} Z`} fill={c} />
        <rect x={-11} y={hipY - 15} width={22} height={20} rx={4} fill={b} />
        <rect x={-5} y={hipY - 10} width={10} height={10} rx={2} fill={c} />
      </g>
    );
    switch (look.outfit) {
      case "mail":
        return (
          <g>
            {hem(look.top)}
            {Array.from({ length: 13 }).map((_, i) => {
              const y = sy + 10 + i * 18;
              const w = y < hipY ? 52 : 56 + (y - hipY) * 0.17;
              return (
                <path
                  key={i}
                  d={`M ${-w} ${y} L ${w} ${y}`}
                  stroke={look.topShade}
                  strokeWidth={6}
                  strokeDasharray="7 7"
                  strokeDashoffset={i % 2 ? 7 : 0}
                  opacity={0.8}
                />
              );
            })}
            <path d="M -74 -104 Q 0 -92 74 -104 L 72 -116 Q 0 -104 -72 -116 Z" fill={tr} />
            {belt()}
          </g>
        );
      case "lorica":
        return (
          <g>
            {hem("#A62A2A", 70, -112)}
            {[-52, -34, -17, 0, 17, 34, 52].map((a, i) => (
              <path
                key={i}
                d={`M ${a - 7} ${hipY} L ${a + 7} ${hipY} L ${a * 1.2 + 7} -126 L ${a * 1.2 - 7} -126 Z`}
                fill={i % 2 ? "#7A4A2A" : "#8C5733"}
              />
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <rect x={-62 + i * 1.6} y={sy - 2 + i * 26} width={124 - i * 3.2} height={24} rx={7} fill="#C3CBD4" />
                <rect x={-62 + i * 1.6} y={sy + 13 + i * 26} width={124 - i * 3.2} height={9} rx={4} fill="#93A0AD" />
                <circle cx={-6} cy={sy + 9 + i * 26} r={4} fill="#D8A24A" />
                <circle cx={12} cy={sy + 9 + i * 26} r={4} fill="#D8A24A" />
              </g>
            ))}
            {belt("#7A4A2A")}
          </g>
        );
      case "tunic":
        return (
          <g>
            {hem(look.top, 72, -110)}
            <path d={`M 22 ${hipY - 6} L 56 ${hipY - 6} L 72 -110 Q 50 -104 34 -102 Z`} fill={look.topShade} opacity={0.85} />
            <path d="M -72 -110 Q 0 -98 72 -110 L 70 -124 Q 0 -112 -70 -124 Z" fill={tr} />
            <path d={`M -20 ${sy - 5} L 20 ${sy - 5} L 6 ${sy + 34} L -6 ${sy + 34} Z`} fill={tr} />
            <path d={`M -12 ${sy - 5} L 12 ${sy - 5} L 0 ${sy + 22} Z`} fill={look.skinShade} />
            {belt()}
          </g>
        );
      case "cloak":
        return (
          <g>
            {hem(look.top, 72, -110)}
            <path d="M -72 -110 Q 0 -98 72 -110 L 70 -124 Q 0 -112 -70 -124 Z" fill={tr} />
            {belt()}
            <path
              d={`M -66 ${sy + 8} Q -40 ${sy - 14} 0 ${sy - 8} Q 40 ${sy - 14} 66 ${sy + 8} Q 40 ${sy + 46} 0 ${sy + 40} Q -40 ${sy + 46} -66 ${sy + 8} Z`}
              fill={look.cape ?? "#8C2F2B"}
            />
            <circle cx={0} cy={sy + 26} r={11} fill="#E8BE55" />
            <circle cx={0} cy={sy + 26} r={5} fill="#A87A24" />
          </g>
        );
      case "vestment":
        return (
          <g>
            <path d={`M 24 ${sy} L 70 ${sy} L 92 -14 L 34 -14 Z`} fill={look.topShade} opacity={0.8} />
            <path
              d={`M -66 ${sy + 2} Q 0 ${sy - 14} 66 ${sy + 2} L 82 ${hipY + 40} Q 0 ${hipY + 130} -82 ${hipY + 40} Z`}
              fill={look.cape ?? "#8C2F2B"}
            />
            <path
              d={`M 26 ${sy - 8} Q 50 ${sy - 6} 66 ${sy + 2} L 82 ${hipY + 40} Q 60 ${hipY + 66} 34 ${hipY + 76} Z`}
              fill="#000"
              opacity={0.16}
            />
            <path d={`M -11 ${sy - 6} L 11 ${sy - 6} L 11 ${hipY + 84} L -11 ${hipY + 84} Z`} fill={tr} />
            <path d={`M -44 ${sy + 48} L 44 ${sy + 48} L 44 ${sy + 66} L -44 ${sy + 66} Z`} fill={tr} />
            <path d="M -92 -14 L 92 -14 L 90 -30 L -90 -30 Z" fill={tr} />
          </g>
        );
      case "habit":
        return (
          <g>
            <path d={`M 24 ${sy} L 70 ${sy} L 92 -14 L 34 -14 Z`} fill={look.topShade} opacity={0.85} />
            <path
              d={`M -58 ${sy - 2} Q 0 ${sy + 54} 58 ${sy - 2} Q 40 ${sy - 18} 0 ${sy - 14} Q -40 ${sy - 18} -58 ${sy - 2} Z`}
              fill={look.topShade}
            />
            <path d={`M -66 ${hipY - 10} L 66 ${hipY - 10} L 67 ${hipY} L -67 ${hipY} Z`} fill={tr} />
            <path
              d={`M -26 ${hipY} L -18 ${hipY} L -20 ${hipY + 74} L -30 ${hipY + 74} Z M -40 ${hipY} L -32 ${hipY} L -38 ${hipY + 60} L -47 ${hipY + 60} Z`}
              fill={tr}
            />
          </g>
        );
      case "apron":
        return (
          <g>
            {hem(look.top, 70, -112)}
            <path d={`M -34 ${sy + 34} L 34 ${sy + 34} L 48 ${hipY} L 54 -100 Q 0 -88 -54 -100 L -48 ${hipY} Z`} fill={tr} />
            <path d={`M 14 ${sy + 34} L 34 ${sy + 34} L 48 ${hipY} L 54 -100 Q 38 -95 24 -93 Z`} fill="#000" opacity={0.15} />
            <path d={`M -30 ${sy + 36} L -44 ${sy - 2} M 30 ${sy + 36} L 44 ${sy - 2}`} stroke={tr} strokeWidth={8} />
            <path d={`M -56 ${hipY - 4} L 56 ${hipY - 4}`} stroke="#4A2C18" strokeWidth={9} />
          </g>
        );
      case "kilt":
        return (
          <g>
            <path d={`M -57 ${hipY - 10} L 57 ${hipY - 10} L 70 -96 Q 0 -84 -70 -96 Z`} fill="#F7F0DF" />
            <path d={`M 20 ${hipY - 10} L 57 ${hipY - 10} L 70 -96 Q 50 -90 28 -89 Z`} fill="#D8CDB2" />
            <path d={`M -14 ${hipY} L 14 ${hipY} L 22 -90 L -8 -89 Z`} fill={look.collar ? tr : "#E8DEC6"} />
            <path d={`M -58 ${hipY - 14} L 58 ${hipY - 14} L 59 ${hipY + 2} L -59 ${hipY + 2} Z`} fill={tr} />
            {look.collar ? (
              <g>
                <path d={`M -62 ${sy} Q 0 ${sy - 20} 62 ${sy} Q 48 ${sy + 66} 0 ${sy + 68} Q -48 ${sy + 66} -62 ${sy} Z`} fill={tr} />
                <path
                  d={`M -52 ${sy} Q 0 ${sy - 16} 52 ${sy} Q 38 ${sy + 48} 0 ${sy + 50} Q -38 ${sy + 48} -52 ${sy} Z`}
                  fill={look.collar}
                />
                <path
                  d={`M -40 ${sy - 2} Q 0 ${sy - 14} 40 ${sy - 2} Q 28 ${sy + 30} 0 ${sy + 32} Q -28 ${sy + 30} -40 ${sy - 2} Z`}
                  fill="#C0392B"
                />
                <path
                  d={`M -28 ${sy - 4} Q 0 ${sy - 14} 28 ${sy - 4} Q 18 ${sy + 14} 0 ${sy + 15} Q -18 ${sy + 14} -28 ${sy - 4} Z`}
                  fill={tr}
                />
              </g>
            ) : (
              <path
                d={`M -26 ${sy + 46} Q -14 ${sy + 56} -4 ${sy + 48} M 26 ${sy + 46} Q 14 ${sy + 56} 4 ${sy + 48}`}
                stroke={look.skinShade}
                strokeWidth={5}
                fill="none"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      case "coat":
        return (
          <g>
            <path
              d={`M -64 ${sy + 8} Q -60 ${sy - 4} -48 ${sy - 4} L -14 ${sy - 4} L -22 ${hipY + 4} L -34 -92 Q -60 -84 -84 -96 L -56 ${hipY - 4} Z`}
              fill={look.cape ?? look.top}
            />
            <path
              d={`M 64 ${sy + 8} Q 60 ${sy - 4} 48 ${sy - 4} L 14 ${sy - 4} L 22 ${hipY + 4} L 34 -92 Q 60 -84 84 -96 L 56 ${hipY - 4} Z`}
              fill={look.cape ?? look.top}
            />
            <path
              d={`M 64 ${sy + 8} Q 60 ${sy - 4} 48 ${sy - 4} L 32 ${sy - 4} L 40 ${hipY + 4} L 60 -89 Q 74 -92 84 -96 L 56 ${hipY - 4} Z`}
              fill="#000"
              opacity={0.18}
            />
            <path
              d={`M -14 ${sy - 4} L -22 ${hipY + 4} L -34 -92 M 14 ${sy - 4} L 22 ${hipY + 4} L 34 -92`}
              stroke={tr}
              strokeWidth={6}
              fill="none"
            />
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} cx={0} cy={sy + 56 + i * 21} r={4} fill={tr} />
            ))}
            <path
              d={`M -14 ${sy - 8} L 14 ${sy - 8} L 18 ${sy + 14} L 8 ${sy + 44} L 0 ${sy + 36} L -8 ${sy + 44} L -18 ${sy + 14} Z`}
              fill="#FAF6EC"
            />
            <path d={`M -12 ${sy + 12} L 12 ${sy + 12}`} stroke="#D8CFBC" strokeWidth={4} />
          </g>
        );
    }
  };
  const torso = (
    <g transform={`translate(0 ${hipY}) scale(${bw} ${1 + br * 0.008}) translate(0 ${-hipY})`}>
      {robe ? <path d={`M -70 ${shoulderY} L 70 ${shoulderY} L 92 -14 L -92 -14 Z`} fill={fill(look.top)} /> : null}
      <path
        d={`M -66 ${shoulderY + 12} Q -66 ${shoulderY} -50 ${shoulderY - 4} L 50 ${shoulderY - 4} Q 66 ${shoulderY} 66 ${shoulderY + 12} L 54 ${hipY + 8} L -54 ${hipY + 8} Z`}
        fill={fill(jacket ? jacket.color : look.top)}
      />
      {!sil ? (
        <path
          d={`M 18 ${shoulderY - 4} L 50 ${shoulderY - 4} Q 66 ${shoulderY} 66 ${shoulderY + 12} L 54 ${hipY + 8} L 26 ${hipY + 8} Z`}
          fill={jacket ? jacket.shade : look.topShade}
          opacity={0.85}
        />
      ) : null}
      {jacket && !sil ? (
        <>
          <path d={`M -22 ${shoulderY - 4} L 22 ${shoulderY - 4} L 8 ${shoulderY + 70} L -8 ${shoulderY + 70} Z`} fill={look.top} />
          <path d={`M -22 ${shoulderY - 4} L -4 ${shoulderY + 72} L -34 ${shoulderY + 40} Z`} fill={jacket.shade} />
          <path d={`M 22 ${shoulderY - 4} L 4 ${shoulderY + 72} L 34 ${shoulderY + 40} Z`} fill={jacket.shade} />
          <circle cx={-6} cy={shoulderY + 96} r={4} fill={jacket.shade} />
          <circle cx={-6} cy={shoulderY + 118} r={4} fill={jacket.shade} />
        </>
      ) : null}
      {look.tie && !sil ? (
        <path
          d={`M -7 ${shoulderY} L 7 ${shoulderY} L 10 ${shoulderY + 62} L 0 ${shoulderY + 74} L -10 ${shoulderY + 62} Z`}
          fill={look.tie}
        />
      ) : null}
      {!jacket && !sil && !robe ? <rect x={-54} y={hipY - 2} width={108} height={10} fill="#000" opacity={0.16} /> : null}
      {look.badge && !sil ? (
        <g transform={`translate(-32 ${shoulderY + 40})`}>
          <path d="M 0 -11 L 9 -4 L 7 9 L -7 9 L -9 -4 Z" fill="#F4C64E" />
          <circle cx={0} cy={0} r={3} fill="#C9962E" />
        </g>
      ) : null}
      {outfit()}
      {!sil ? <BodyExtras list={extras.filter((x) => x !== "scarf")} sy={shoulderY} hy={hipY} look={look} /> : null}
      {robe && !sil && !look.outfit ? (
        <path d={`M -14 ${shoulderY - 4} L 14 ${shoulderY - 4} L 0 ${shoulderY + 30} Z`} fill="#F2F2F2" />
      ) : null}
      {/* sling strap */}
      {p.sling && !sil ? (
        <path
          d={`M -14 ${shoulderY - 8} L 40 ${shoulderY - 4} L -30 ${shoulderY + 120} L -64 ${shoulderY + 112} Z`}
          fill="#F7F4EE"
          opacity={0.92}
        />
      ) : null}
    </g>
  );

  /* ------------------------------------------------------------- head */
  const eyeOpen =
    expression === "shock" ? 1.25 : expression === "focused" ? 0.7 : expression === "squint" ? 0.22 : expression === "sing" ? 0.35 : 1;
  const pupilR = expression === "shock" ? 4.5 : 6.5;
  const px = lookAt[0] * 4.5;
  const py = lookAt[1] * 4;
  const browAngle: Record<Expression, number> = {
    neutral: 0,
    smile: -4,
    smirk: 6,
    grin: -6,
    shock: -14,
    worried: -18,
    angry: 20,
    sad: -16,
    focused: 10,
    sing: -12,
    shout: 22,
    squint: 14,
  };
  const ba = browAngle[expression];
  const lip = look.lips ?? (species === "robot" ? "#6FE0E8" : "#5A2A22");
  const mouth = () => {
    if (look.faceMask) return null;
    const m = fo;
    const open = talk;
    switch (expression) {
      case "smile":
        return (
          <path
            d={`M ${m - 15} 24 Q ${m} ${38 + open * 8} ${m + 15} 24`}
            stroke={lip}
            strokeWidth={4.5}
            fill={open > 0.2 ? "#7A2E2E" : "none"}
            strokeLinecap="round"
          />
        );
      case "grin":
        return (
          <g>
            <path d={`M ${m - 20} 20 Q ${m} 46 ${m + 20} 20 Z`} fill="#6A2424" />
            <path d={`M ${m - 17} 21 L ${m + 17} 21 L ${m + 14} 28 L ${m - 14} 28 Z`} fill="#FFFFFF" />
          </g>
        );
      case "smirk":
        return <path d={`M ${m - 14} 28 Q ${m + 2} 32 ${m + 16} 20`} stroke={lip} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
      case "shock":
        return <ellipse cx={m} cy={30} rx={9} ry={12 + open * 3} fill="#5A1E1E" />;
      case "worried":
        return (
          <path
            d={`M ${m - 12} 30 Q ${m - 6} 25 ${m} 30 Q ${m + 6} 35 ${m + 12} 29`}
            stroke={lip}
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
          />
        );
      case "sing":
        return (
          <g>
            <ellipse cx={m} cy={31} rx={11 + Math.sin(frame * 0.16) * 2} ry={11 + Math.sin(frame * 0.21) * 5} fill="#5A1E1E" />
            <ellipse cx={m} cy={38 + Math.sin(frame * 0.21) * 3} rx={7} ry={4} fill="#D9695F" />
          </g>
        );
      case "shout":
        return (
          <g>
            <path
              d={`M ${m - 19} 22 Q ${m} ${14} ${m + 19} 22 Q ${m + 18} ${40 + talk * 12} ${m} ${42 + talk * 12} Q ${m - 18} ${40 + talk * 12} ${m - 19} 22 Z`}
              fill="#5A1E1E"
            />
            <path d={`M ${m - 16} 21 Q ${m} 14 ${m + 16} 21 L ${m + 14} 26 Q ${m} 20 ${m - 14} 26 Z`} fill="#FFFFFF" />
          </g>
        );
      case "squint":
        return (
          <path
            d={`M ${m - 16} 32 Q ${m} 22 ${m + 16} 31 L ${m + 14} 35 Q ${m} 28 ${m - 14} 36 Z`}
            fill="#FFFFFF"
            stroke={lip}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        );
      case "angry":
        return <path d={`M ${m - 13} 32 Q ${m} 24 ${m + 13} 32`} stroke={lip} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
      case "sad":
        return <path d={`M ${m - 13} 33 Q ${m} 24 ${m + 13} 33`} stroke={lip} strokeWidth={4} fill="none" strokeLinecap="round" />;
      default:
        return open > 0.05 ? (
          <ellipse cx={m} cy={28} rx={11} ry={2 + open * 9} fill="#6A2828" />
        ) : (
          <path d={`M ${m - 11} 28 Q ${m} 31 ${m + 11} 28`} stroke={lip} strokeWidth={4} fill="none" strokeLinecap="round" />
        );
    }
  };

  const hairBack = () => {
    if (sil) {
      if (look.hairStyle === "long") return <path d="M -56 -20 Q -66 60 -50 104 L 50 104 Q 66 60 56 -20 Q 0 -90 -56 -20 Z" fill={sil} />;
      return null;
    }
    switch (look.hairStyle) {
      case "long":
        return (
          <path d="M -58 -24 Q -70 50 -54 108 Q -30 118 -20 96 L 20 96 Q 30 118 54 108 Q 70 50 58 -24 Q 0 -96 -58 -24 Z" fill={look.hair} />
        );
      case "bob":
        return <path d="M -60 -20 Q -66 30 -56 50 L 56 50 Q 66 30 60 -20 Q 0 -94 -60 -20 Z" fill={look.hair} />;
      case "wig":
        return <path d="M -62 -6 Q -70 40 -52 58 L 52 58 Q 70 40 62 -6 Q 0 -100 -62 -6 Z" fill="#D9D3C6" />;
      case "curly":
        return (
          <g fill={look.hair}>
            {[-50, -30, -8, 14, 36, 54].map((cx, i) => (
              <circle key={i} cx={cx} cy={-34 + (i % 2) * 6} r={26} />
            ))}
            <circle cx={-58} cy={2} r={22} />
            <circle cx={58} cy={2} r={22} />
          </g>
        );
      default:
        return extraHairBack(look.hairStyle, look.hair);
    }
  };

  const hairFront = () => {
    if (sil) return null;
    switch (look.hairStyle) {
      case "tonsure":
        return (
          <g>
            <path d="M -53 0 Q -58 -40 -42 -50 Q 0 -30 42 -50 Q 58 -40 53 0 Q 46 -26 0 -31 Q -46 -26 -53 0 Z" fill={look.hair} />
            <ellipse cx={-14} cy={-49} rx={12} ry={4} fill="#fff" opacity={0.3} transform="rotate(-14 -14 -49)" />
          </g>
        );
      case "wig":
        return (
          <g>
            <path d="M -54 -10 Q -60 -78 0 -80 Q 60 -78 54 -10 Q 42 -42 0 -44 Q -42 -42 -54 -10 Z" fill="#F1ECE1" />
            <path
              d="M -36 -58 Q 0 -74 36 -58 M -30 -48 Q 0 -60 30 -48"
              stroke="#D9D3C6"
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
            />
            {[-1, 1].map((k) =>
              [0, 1].map((j) => (
                <g key={`${k}${j}`}>
                  <ellipse cx={k * 58} cy={-2 + j * 24} rx={15} ry={12} fill="#F1ECE1" />
                  <ellipse cx={k * 58} cy={-2 + j * 24} rx={7} ry={5} fill="#D9D3C6" />
                </g>
              )),
            )}
          </g>
        );
      case "wavy":
        return (
          <g>
            <path
              d="M -52 -16 Q -58 -60 -18 -66 Q 20 -78 48 -52 Q 60 -36 54 -12 Q 44 -38 16 -40 Q -10 -30 -30 -44 Q -40 -30 -52 -16 Z"
              fill={look.hair}
            />
            <path d="M -18 -66 Q 22 -82 48 -52 Q 30 -62 6 -60 Z" fill={shade(look.hair, 1.5)} />
          </g>
        );
      case "long":
        return (
          <g>
            <path d="M -54 -10 Q -56 -62 0 -64 Q 56 -62 54 -10 Q 40 -44 4 -50 L 0 -40 L -4 -50 Q -40 -44 -54 -10 Z" fill={look.hair} />
            <path d="M 0 -64 L 0 -42" stroke="#000" strokeOpacity={0.18} strokeWidth={2} />
          </g>
        );
      case "short":
        return <path d="M -50 -18 Q -54 -64 0 -66 Q 54 -64 50 -18 Q 44 -44 0 -46 Q -44 -44 -50 -18 Z" fill={look.hair} />;
      case "bob":
        return <path d="M -56 -6 Q -58 -66 0 -66 Q 58 -66 56 -6 Q 44 -40 0 -40 Q -44 -40 -56 -6 Z" fill={look.hair} />;
      case "bald":
        return (
          <g fill={look.hair}>
            <path d="M -52 -6 Q -54 -24 -44 -30 L -40 6 Z" />
            <path d="M 52 -6 Q 54 -24 44 -30 L 40 6 Z" />
          </g>
        );
      case "bun":
        return (
          <g fill={look.hair}>
            <circle cx={0} cy={-70} r={20} />
            <path d="M -52 -12 Q -54 -64 0 -64 Q 54 -64 52 -12 Q 40 -44 0 -46 Q -40 -44 -52 -12 Z" />
          </g>
        );
      default:
        return extraHairFront(look.hairStyle, look.hair);
    }
  };

  const hat = () => {
    const f = (c: string) => c;
    if (!look.hat || look.hat === "none" || sil) return null;
    const hc = look.hatColor ?? "#1B2640";
    const face = "M 5 -44 A 41 50 0 1 0 5.1 -44 Z";
    switch (look.hat) {
      case "nasal":
        return (
          <g>
            <path
              fillRule="evenodd"
              d={`M -58 -14 Q -64 58 -40 84 L 40 84 Q 64 58 58 -14 Q 50 -64 0 -64 Q -50 -64 -58 -14 Z ${face}`}
              fill="#7E8894"
            />
            <path d="M -50 62 Q 0 84 50 62 M -46 74 Q 0 94 46 74" stroke="#5F6873" strokeWidth={4} strokeDasharray="5 5" fill="none" />
            <path d="M -56 -22 Q -52 -72 0 -122 Q 52 -72 56 -22 Q 0 -40 -56 -22 Z" fill="#AEB8C4" />
            <path d="M 0 -122 Q 52 -72 56 -22 Q 32 -31 14 -32 Q 26 -76 0 -122 Z" fill="#8792A0" />
            <path d="M -57 -18 Q 0 -38 57 -18 L 57 -30 Q 0 -50 -57 -30 Z" fill="#C79A3F" />
            <rect x={-1} y={-38} width={12} height={44} rx={4} fill="#C79A3F" />
          </g>
        );
      case "roman":
        return (
          <g>
            <path d="M -66 -34 Q -76 -140 8 -140 Q 66 -136 62 -62 Q 34 -86 0 -86 Q -44 -86 -66 -34 Z" fill="#C22E2B" />
            <path
              d="M -56 -96 L -40 -76 M -32 -124 L -24 -84 M 0 -136 L 0 -86 M 32 -130 L 24 -84 M 54 -106 L 42 -76"
              stroke="#8E1D1F"
              strokeWidth={5}
              strokeLinecap="round"
            />
            <path d="M -58 -16 Q -58 -84 0 -86 Q 58 -84 58 -16 Q 0 -36 -58 -16 Z" fill="#D8A24A" />
            <path d="M 18 -84 Q 58 -76 58 -16 Q 46 -22 30 -26 Q 40 -60 18 -84 Z" fill="#B47F31" />
            <path d="M -60 -14 Q 0 -36 60 -14 L 60 -24 Q 0 -46 -60 -24 Z" fill="#F0C46E" />
            <path d="M -58 -14 L -58 30 Q -44 52 -32 44 Q -40 20 -42 -18 Z" fill="#D8A24A" />
            <path d="M 58 -14 L 58 30 Q 46 52 36 44 Q 46 20 48 -18 Z" fill="#B47F31" />
          </g>
        );
      case "viking":
        return (
          <g>
            <path d="M -56 -20 Q -56 -84 0 -90 Q 56 -84 56 -20 Q 0 -38 -56 -20 Z" fill="#8D97A3" />
            <path d="M 16 -88 Q 56 -80 56 -20 Q 42 -25 28 -28 Q 38 -62 16 -88 Z" fill="#6F7984" />
            <path d="M -6 -92 L 8 -92 L 10 -34 L -6 -34 Z" fill="#B98B3E" />
            <path d="M -58 -18 Q 0 -38 58 -18 L 58 -28 Q 0 -50 -58 -28 Z" fill="#B98B3E" />
            <circle cx={fo - 19} cy={-6} r={18} fill="none" stroke="#8D97A3" strokeWidth={6} />
            <circle cx={fo + 19} cy={-6} r={18} fill="none" stroke="#7B8591" strokeWidth={6} />
            <rect x={fo - 4} y={-14} width={8} height={28} rx={4} fill="#8D97A3" />
          </g>
        );
      case "mitre":
        return (
          <g>
            <path d="M -50 -34 L -60 -92 Q -30 -122 0 -158 Q 30 -122 60 -92 L 50 -34 Q 0 -50 -50 -34 Z" fill="#F6EBD2" />
            <path d="M 0 -158 Q 30 -122 60 -92 L 50 -34 Q 36 -40 20 -42 Q 34 -100 0 -158 Z" fill="#DCCBA6" />
            <path d="M -8 -146 L 0 -158 L 8 -146 L 8 -46 L -8 -46 Z" fill={hc} />
            <path d="M -53 -52 Q 0 -70 53 -52 L 50 -32 Q 0 -50 -50 -32 Z" fill={hc} />
            <circle cx={0} cy={-52} r={7} fill="#C22E2B" />
            <circle cx={-30} cy={-47} r={5} fill="#2F6FB0" />
            <circle cx={30} cy={-47} r={5} fill="#2F6FB0" />
          </g>
        );
      case "crown":
        return (
          <g>
            <path d="M -50 -30 L -60 -92 L -32 -66 L 0 -108 L 32 -66 L 60 -92 L 50 -30 Q 0 -48 -50 -30 Z" fill="#F4C64E" />
            <path d="M 0 -108 L 32 -66 L 60 -92 L 50 -30 Q 34 -37 16 -40 Q 24 -74 0 -108 Z" fill="#D69F2C" />
            <path d="M -52 -40 Q 0 -60 52 -40 L 50 -28 Q 0 -48 -50 -28 Z" fill="#FBE08A" />
            {[
              [-60, -94],
              [0, -110],
              [60, -94],
            ].map(([a, b], i) => (
              <circle key={i} cx={a} cy={b} r={7} fill="#FBE08A" />
            ))}
            <circle cx={0} cy={-62} r={8} fill="#C22E2B" />
            <circle cx={-34} cy={-54} r={6} fill="#2F6FB0" />
            <circle cx={34} cy={-54} r={6} fill="#2F6FB0" />
          </g>
        );
      case "tricorn":
        return (
          <g>
            <path d="M -40 -44 Q -40 -104 4 -104 Q 44 -102 42 -44 Z" fill={hc} />
            <path d="M -92 -62 Q -44 -66 0 -92 Q 44 -66 92 -62 Q 66 -22 0 -40 Q -66 -22 -92 -62 Z" fill={hc} />
            <path
              d="M -92 -62 Q -44 -66 0 -92 Q 44 -66 92 -62"
              stroke={look.trim ?? "#D9B35A"}
              strokeWidth={6}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M 0 -92 Q 44 -66 92 -62 Q 66 -22 0 -40 Z" fill="#000" opacity={0.18} />
          </g>
        );
      case "topper":
        return (
          <g>
            <path d="M -40 -44 L -46 -140 Q 0 -152 46 -140 L 40 -44 Z" fill={hc} />
            <path d="M 14 -147 Q 34 -146 46 -140 L 40 -44 L 20 -44 Z" fill="#000" opacity={0.25} />
            <path d="M -41 -58 L 41 -58 L 40 -42 L -40 -42 Z" fill={look.trim ?? "#7A2F2F"} />
            <ellipse cx={0} cy={-42} rx={72} ry={12} fill={hc} />
          </g>
        );
      case "hood":
        return (
          <g>
            <path
              fillRule="evenodd"
              d={`M -62 0 Q -66 60 -50 82 L 50 82 Q 66 60 62 0 Q 56 -78 0 -78 Q -56 -78 -62 0 Z ${face}`}
              fill={hc}
            />
            <path d="M 20 -76 Q 58 -66 62 0 Q 66 60 50 82 L 34 82 Q 56 40 50 -4 Q 46 -56 20 -76 Z" fill="#000" opacity={0.16} />
          </g>
        );
      case "nemes":
        return (
          <g>
            <path
              fillRule="evenodd"
              d={`M -54 -24 Q -62 -78 0 -84 Q 62 -78 54 -24 L 84 66 Q 70 92 40 88 L 46 20 Q 54 -10 44 -30 Q 0 -48 -44 -30 Q -54 -10 -46 20 L -40 88 Q -70 92 -84 66 Z`}
              fill="#F4C64E"
            />
            {[-6, 14, 34, 54, 74].map((y, i) => (
              <path
                key={y}
                d={`M ${-57 - i * 6} ${y - 6} L ${-49 + i * 1.5} ${y - 6} L ${-48 + i * 1.6} ${y + 4} L ${-60 - i * 6} ${y + 4} Z M ${57 + i * 6} ${y - 6} L ${49 - i * 1.5} ${y - 6} L ${48 - i * 1.6} ${y + 4} L ${60 + i * 6} ${y + 4} Z`}
                fill="#2B5FA8"
              />
            ))}
            {[-38, -19, 0, 19, 38].map((x) => (
              <path
                key={x}
                d={`M ${x - 5} ${-80 + Math.abs(x) * 0.32} L ${x + 5} ${-80 + Math.abs(x) * 0.32} L ${x * 1.1 + 5} -46 L ${x * 1.1 - 5} -46 Z`}
                fill="#2B5FA8"
              />
            ))}
            <path d="M -54 -26 Q 0 -52 54 -26 L 54 -38 Q 0 -64 -54 -38 Z" fill="#FFE08A" />
            <path d="M -3 -50 Q -16 -74 0 -92 Q 18 -96 14 -80 Q 4 -72 9 -50 Z" fill="#E0A52E" />
            <circle cx={6} cy={-86} r={3} fill="#C0392B" />
            <path d="M -7 54 L 13 54 L 10 96 Q 3 102 -4 96 Z" fill="#2B5FA8" />
            <path d="M -6 64 H 12 M -5 76 H 11 M -4 88 H 10" stroke="#F4C64E" strokeWidth={4} />
          </g>
        );
      case "turban":
        return (
          <g>
            <path d="M -60 -22 Q -76 -74 -26 -94 Q 6 -110 36 -92 Q 78 -72 60 -22 Q 0 -46 -60 -22 Z" fill={hc} />
            <path
              d="M -58 -28 Q -10 -70 52 -82 M -64 -48 Q -20 -84 22 -98 M -30 -34 Q 20 -54 64 -54"
              stroke="#000"
              strokeOpacity={0.16}
              strokeWidth={6}
              fill="none"
              strokeLinecap="round"
            />
            <path d="M 26 -96 Q 78 -72 60 -22 Q 44 -30 28 -33 Q 50 -62 26 -96 Z" fill="#000" opacity={0.1} />
            {look.badge ? (
              <g>
                <path d="M 2 -78 Q -14 -132 8 -150 Q 24 -120 12 -78 Z" fill="#2F7A8C" />
                <circle cx={6} cy={-66} r={15} fill="#F4C64E" />
                <circle cx={6} cy={-66} r={8} fill="#C0392B" />
              </g>
            ) : null}
          </g>
        );
      case "pith":
        return (
          <g>
            <path d="M -48 -40 Q -50 -98 0 -102 Q 50 -98 48 -40 Z" fill={hc} />
            <path d="M 12 -101 Q 50 -96 48 -40 L 26 -44 Q 34 -76 12 -101 Z" fill="#000" opacity={0.12} />
            <path d="M -49 -54 Q 0 -70 49 -54 L 48 -40 Q 0 -56 -48 -40 Z" fill="#A8855A" />
            <path d="M -84 -28 Q 0 -66 84 -28 Q 40 -40 0 -40 Q -40 -40 -84 -28 Z" fill={hc} />
            <circle cx={0} cy={-103} r={7} fill="#D8C79E" />
          </g>
        );
      case "cloth":
        return (
          <g>
            <path d="M -54 -20 Q -58 -78 0 -82 Q 58 -78 54 -20 Q 0 -46 -54 -20 Z" fill={hc} />
            <path d="M -52 -26 L -70 40 Q -56 52 -44 40 L -46 -14 Z" fill={hc} />
            <path d="M 16 -80 Q 58 -72 54 -20 Q 40 -28 26 -31 Q 40 -56 16 -80 Z" fill="#000" opacity={0.12} />
            <path d="M -54 -20 Q 0 -46 54 -20 L 54 -32 Q 0 -58 -54 -32 Z" fill={look.trim ?? "#2F7A8C"} />
          </g>
        );
      case "laurel":
        return (
          <g>
            <path d="M -52 -30 Q 0 -56 52 -30" stroke="#C8922A" strokeWidth={9} fill="none" />
            {[-1, 1].map((k) =>
              [0, 1, 2, 3].map((i) => (
                <ellipse
                  key={`${k}${i}`}
                  cx={k * (52 - i * 13)}
                  cy={-36 - i * 7}
                  rx={16}
                  ry={7.5}
                  fill={i % 2 ? "#F4C64E" : "#D9A52E"}
                  transform={`rotate(${k * (58 - i * 14)} ${k * (52 - i * 13)} ${-36 - i * 7})`}
                />
              )),
            )}
          </g>
        );
      case "stepCrown":
        return (
          <g>
            <circle cx={0} cy={-128} r={30} fill="#C8344A" />
            <path d="M 8 -157 A 30 30 0 0 1 8 -99 Q 26 -128 8 -157 Z" fill="#93203A" />
            <path d="M -28 -136 Q 0 -122 28 -136" stroke="#F4C64E" strokeWidth={4} fill="none" />
            <path
              d="M -56 -24 V -72 H -46 V -86 H -32 V -72 H -22 V -84 H -12 V -98 H 12 V -84 H 22 V -72 H 32 V -86 H 46 V -72 H 56 V -24 Q 0 -46 -56 -24 Z"
              fill="#F4C64E"
            />
            <path d="M 32 -86 H 46 V -72 H 56 V -24 Q 46 -28 32 -31 Z" fill="#D69F2C" />
            <path d="M -56 -36 Q 0 -58 56 -36 V -24 Q 0 -46 -56 -24 Z" fill="#FBE08A" />
            <circle cx={0} cy={-66} r={8} fill="#2F8FB0" />
            <circle cx={-36} cy={-58} r={6} fill="#C8344A" />
            <circle cx={36} cy={-58} r={6} fill="#C8344A" />
          </g>
        );
      case "gladiator":
        return (
          <g>
            <path d="M -14 -84 Q -20 -150 40 -146 Q 96 -132 88 -58 Q 58 -100 10 -88 Z" fill={f(look.hatColor ?? "#C8344A")} />
            <path d="M -60 -8 Q -66 -92 0 -98 Q 66 -92 60 -8 Q 0 -40 -60 -8 Z" fill={f("#D9A441")} />
            <path d="M 16 -97 Q 66 -88 60 -8 Q 46 -16 30 -20 Q 44 -70 16 -97 Z" fill={f("#B07E2A")} />
            <path d="M -90 -2 Q 0 -54 90 -2 Q 0 -26 -90 -2 Z" fill={f("#F0C868")} />
            <path d="M -6 -100 H 6 V -32 H -6 Z" fill={f("#F0C868")} />
          </g>
        );
      case "lion":
        return (
          <g>
            <path d="M -70 46 Q -106 -40 -62 -92 Q 0 -138 62 -92 Q 106 -40 70 46 Q 66 -26 0 -34 Q -66 -26 -70 46 Z" fill={f("#A8642A")} />
            <circle cx={-46} cy={-100} r={16} fill={f("#D99A4A")} />
            <circle cx={46} cy={-100} r={16} fill={f("#D99A4A")} />
            <path d="M -50 -44 Q -56 -112 0 -114 Q 56 -112 50 -44 Q 0 -58 -50 -44 Z" fill={f("#E8B05C")} />
            <ellipse cx={0} cy={-62} rx={26} ry={16} fill={f("#F6D9A0")} />
            <path d="M -11 -74 H 11 L 0 -62 Z" fill={f("#4A2A1A")} />
            {[-24, 24].map((x) => (
              <path key={x} d={`M ${x - 9} -86 q 9 7 18 0`} stroke={f("#4A2A1A")} strokeWidth={4} fill="none" strokeLinecap="round" />
            ))}
            {[-34, -18, 18, 34].map((x) => (
              <path key={x} d={`M ${x - 6} -49 h 12 l -6 17 Z`} fill={f("#fff")} />
            ))}
          </g>
        );
      case "feather":
        return (
          <g>
            {[-64, -48, -32, -16, 0, 16, 32, 48, 64].map((a, i) => (
              <g key={a} transform={`rotate(${a} 0 -30)`}>
                <path d="M -13 -50 Q -20 -130 0 -168 Q 20 -130 13 -50 Z" fill={f(i % 2 ? (look.hatColor ?? "#2FA06A") : "#1F7A5A")} />
                <path d="M 0 -56 V -140" stroke={f("#fff")} strokeOpacity={0.35} strokeWidth={3} />
                <circle cx={0} cy={-150} r={7} fill={f("#F4C64E")} />
              </g>
            ))}
            <path d="M -60 -22 Q -64 -74 0 -78 Q 64 -74 60 -22 Q 0 -46 -60 -22 Z" fill={f("#E8D8A8")} />
            <path d="M -60 -22 Q 0 -46 60 -22 L 58 -38 Q 0 -60 -58 -38 Z" fill={f("#C8344A")} />
            <rect x={-20} y={-84} width={40} height={36} rx={9} fill={f("#3FBF9A")} />
            <path d="M -11 -70 h 7 M 4 -70 h 7 M -8 -58 h 16" stroke={f("#165A48")} strokeWidth={5} strokeLinecap="round" />
            {[-46, 46].map((x) => (
              <circle key={x} cx={x} cy={-50} r={9} fill={f("#3FBF9A")} />
            ))}
          </g>
        );
      case "snake":
        return (
          <g>
            <path d="M -66 24 Q -84 -60 -46 -92 Q 0 -120 46 -92 Q 84 -60 66 24 Q 58 -26 0 -32 Q -58 -26 -66 24 Z" fill={f("#3E8E4A")} />
            <path d="M -58 -40 Q -60 -118 0 -128 Q 60 -118 58 -40 Q 0 -66 -58 -40 Z" fill={f("#5EB45E")} />
            <path d="M -58 -40 Q 0 -66 58 -40 L 54 -52 Q 0 -78 -54 -52 Z" fill={f("#F2E3B0")} />
            {[-28, 28].map((x) => (
              <g key={x}>
                <circle cx={x} cy={-92} r={13} fill={f("#FFE27A")} />
                <path d={`M ${x} -102 v 20`} stroke={f("#1C2A1C")} strokeWidth={6} strokeLinecap="round" />
              </g>
            ))}
            {[-40, 40].map((x) => (
              <path key={x} d={`M ${x - 7} -50 h 14 l -7 24 Z`} fill={f("#fff")} />
            ))}
            {[-18, 0, 18].map((x) => (
              <path key={x} d={`M ${x} -122 l 8 9 l -8 9 l -8 -9 Z`} fill={f("#2C6A38")} />
            ))}
          </g>
        );
      case "cap":
        return (
          <g>
            <path d="M -56 -36 Q -66 -80 -6 -84 Q 62 -84 62 -44 Q 20 -54 -56 -36 Z" fill={hc} />
            <path d="M -52 -36 Q 0 -54 66 -40 Q 78 -34 60 -30 Q 0 -44 -52 -36 Z" fill="#000" opacity={0.45} />
          </g>
        );
      default: {
        const extra = extraHat(look);
        if (extra) return extra;
      }
    }
    if (look.hat === "police")
      return (
        <g>
          <path d="M -50 -44 Q -56 -84 0 -88 Q 56 -84 50 -44 Z" fill={hc} />
          <rect x={-56} y={-48} width={112} height={12} rx={6} fill="#0E1322" />
          <path d="M -40 -38 Q 0 -24 52 -38 L 48 -32 Q 0 -18 -40 -32 Z" fill="#0A0E18" />
          <path d="M -8 -78 L 8 -78 L 6 -62 L -6 -62 Z" fill="#F4C64E" />
        </g>
      );
    if (look.hat === "trooper")
      return (
        <g>
          <ellipse cx={0} cy={-44} rx={84} ry={14} fill={hc} />
          <path d="M -40 -46 Q -40 -96 -16 -96 L 0 -86 L 16 -96 Q 40 -96 40 -46 Z" fill={hc} />
          <rect x={-40} y={-56} width={80} height={8} fill="#3B2F1E" />
        </g>
      );
    return <path d="M -54 -26 Q -56 -84 0 -86 Q 56 -84 54 -26 Z" fill={look.hatColor ?? "#8C2F2B"} />;
  };

  const headTilt = p.headTilt ?? 0;
  const head = (
    <g transform={`translate(0 ${-330 * bs - 72 + bob * 0.4 + (p.nod ?? 0)}) rotate(${headTilt + breathe(frame + 30, 0.2, 1.2)})`}>
      {hairBack()}
      {species !== "human" ? <SpeciesBack sp={species} c={fill(look.skin)} d={fill(look.skinShade)} /> : null}
      {/* ears */}
      {human ? (
        <>
          <ellipse cx={-50} cy={2} rx={9} ry={13} fill={fill(look.skinShade)} />
          <ellipse cx={50} cy={2} rx={9} ry={13} fill={fill(look.skinShade)} />
        </>
      ) : null}
      {/* face */}
      {species === "robot" || species === "alien" || species === "skeleton" ? (
        sil ? (
          <ellipse rx={54} ry={58} fill={sil} />
        ) : (
          <SpeciesFace sp={species} c={look.skin} d={look.skinShade} x={fo} />
        )
      ) : (
        <FaceBase shape={look.face} skin={look.skin} skinShade={look.skinShade} flat={sil} />
      )}
      {!sil ? (
        <>
          {p.mask === "ski" ? (
            <g>
              <ellipse cx={0} cy={0} rx={52} ry={59} fill="#2A2A30" />
              <rect x={-36} y={-18} width={72} height={24} rx={12} fill={look.skin} />
            </g>
          ) : null}
          <SpeciesMuzzle sp={species} c={look.skin} d={look.skinShade} x={fo} />
          <FaceExtras under list={extras} x={fo} look={look} />
          {look.beard && look.beardStyle === "goatee" ? (
            <path
              d={`M ${fo - 17} 38 Q ${fo} 32 ${fo + 17} 38 Q ${fo + 14} 72 ${fo} 86 Q ${fo - 14} 72 ${fo - 17} 38 Z`}
              fill={look.beard}
            />
          ) : null}
          {look.beard && look.beardStyle === "long" ? (
            <path
              d="M -49.5 2 Q -62 84 -30 118 Q -14 146 0 158 Q 14 146 30 118 Q 62 84 49.5 2 Q 42 20 24 17 Q 5 9 -14 17 Q -38 20 -49.5 2 Z"
              fill={look.beard}
            />
          ) : null}
          {look.beard && look.beardStyle === "long" ? (
            <path
              d="M -22 60 Q -18 100 -6 126 M 22 60 Q 18 100 6 126"
              stroke="#000"
              strokeOpacity={0.1}
              strokeWidth={6}
              fill="none"
              strokeLinecap="round"
            />
          ) : null}
          {look.beard && look.beardStyle !== "goatee" && look.beardStyle !== "long" ? (
            <path d="M -49.5 2 Q -55 62 0 88 Q 55 62 49.5 2 Q 42 20 24 17 Q 5 9 -14 17 Q -38 20 -49.5 2 Z" fill={look.beard} />
          ) : null}
          {/* eyes */}
          {[-1, 1].map((s) => (
            <g
              key={s}
              transform={`translate(${s * (species === "frog" ? 22 : 19) + fo} ${-6 + eyeShift(species)}) scale(1 ${blink * eyeOpen})`}
            >
              <ellipse
                cx={0}
                cy={0}
                rx={species === "alien" ? 19 : 11.5}
                ry={species === "alien" ? 24 : 13.5}
                fill={species === "alien" ? "#1E1A2A" : species === "robot" ? "#A8F4FA" : "#FFFFFF"}
                transform={species === "alien" ? `rotate(${s * 18})` : undefined}
              />
              {species === "alien" ? null : <circle cx={px} cy={py} r={pupilR} fill="#1E1A1A" />}
              <circle cx={px + 2.4} cy={py - (species === "alien" ? 9 : 2.6)} r={species === "alien" ? 5 : 2} fill="#FFFFFF" />
              {look.lashes ? (
                <path
                  d={`M ${s * 9} -10 L ${s * 18} -17 M ${s * 11} -5 L ${s * 20} -9`}
                  stroke="#1E1A1A"
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              ) : null}
            </g>
          ))}
          {/* brows */}
          {[-1, 1].map((s) => (
            <path
              key={`b${s}`}
              d={`M ${s * 19 + fo - 12} ${-26 + eyeShift(species)} L ${s * 19 + fo + 12} ${-26 + eyeShift(species)}`}
              stroke={look.hairStyle === "bald" ? "#8A8078" : look.hairStyle === "wig" ? "#8B7B68" : look.hair}
              strokeWidth={look.lashes ? 3.6 : 5}
              opacity={species === "alien" ? 0 : 1}
              strokeLinecap="round"
              transform={`rotate(${s * -ba} ${s * 19 + fo} ${-26 + eyeShift(species)}) translate(0 ${expression === "shock" ? -6 : 0})`}
            />
          ))}
          {/* nose */}
          {human ? <Nose kind={look.nose} x={fo} c={look.skinShade} /> : null}
          {look.faceMask ? <path d="M -51 4 Q 5 -8 51 4 Q 50 50 0 60 Q -50 50 -51 4 Z" fill={look.faceMask} /> : null}
          {look.mustache && look.mustacheStyle === "handlebar" ? (
            <path
              d={`M ${fo} 17 Q ${fo + 14} 12 ${fo + 22} 20 Q ${fo + 32} 22 ${fo + 31} 9 Q ${fo + 41} 28 ${fo + 22} 29 Q ${fo + 8} 28 ${fo} 21 Q ${fo - 8} 28 ${fo - 22} 29 Q ${fo - 41} 28 ${fo - 31} 9 Q ${fo - 32} 22 ${fo - 22} 20 Q ${fo - 14} 12 ${fo} 17 Z`}
              fill={look.hair}
            />
          ) : null}
          {look.mustache && look.mustacheStyle === "walrus" ? (
            <path
              d={`M ${fo} 13 Q ${fo + 24} 12 ${fo + 28} 36 Q ${fo + 14} 27 ${fo} 27 Q ${fo - 14} 27 ${fo - 28} 36 Q ${fo - 24} 12 ${fo} 13 Z`}
              fill={look.hair}
            />
          ) : null}
          {look.mustache && !["handlebar", "walrus"].includes(look.mustacheStyle ?? "") ? (
            <path d={`M ${fo - 16} 20 Q ${fo} 12 ${fo + 16} 20 Q ${fo} 24 ${fo - 16} 20 Z`} fill={look.hair} />
          ) : null}
          {mouth()}
          {p.blush || expression === "smile" || expression === "grin" ? (
            <>
              <ellipse cx={fo - 30} cy={16} rx={9} ry={5} fill="#E86A6A" opacity={p.blush ? 0.55 : 0.22} />
              <ellipse cx={fo + 30} cy={16} rx={9} ry={5} fill="#E86A6A" opacity={p.blush ? 0.55 : 0.22} />
            </>
          ) : null}
          {look.glasses ? (
            <g stroke="#2A2A2A" strokeWidth={3} fill="none">
              {look.glassesStyle === "round" ? (
                <>
                  <circle cx={fo - 20} cy={-7} r={15} />
                  <circle cx={fo + 20} cy={-7} r={15} />
                </>
              ) : look.glassesStyle === "cat" ? (
                <>
                  <path
                    d={`M ${fo - 40} -24 L ${fo - 10} -18 Q ${fo - 7} 4 ${fo - 21} 5 Q ${fo - 34} 4 ${fo - 40} -24 Z M ${fo + 40} -24 L ${fo + 10} -18 Q ${fo + 7} 4 ${fo + 21} 5 Q ${fo + 34} 4 ${fo + 40} -24 Z`}
                  />
                </>
              ) : (
                <>
                  <rect x={fo - 33} y={-19} width={26} height={22} rx={6} />
                  <rect x={fo + 7} y={-19} width={26} height={22} rx={6} />
                </>
              )}
              <path d={`M ${fo - 7} -9 L ${fo + 7} -9`} />
            </g>
          ) : null}
          {p.shades !== undefined ? (
            <g transform={`translate(0 ${(1 - p.shades) * -260})`} opacity={Math.min(1, p.shades * 3)}>
              <path
                d={`M ${fo - 42} -20 L ${fo + 42} -20 L ${fo + 40} -6 Q ${fo + 34} 12 ${fo + 18} 10 Q ${fo + 4} 8 ${fo + 3} -8 L ${fo - 3} -8 Q ${fo - 4} 8 ${fo - 18} 10 Q ${fo - 34} 12 ${fo - 40} -6 Z`}
                fill="#15151B"
              />
              <path
                d={`M ${fo - 32} -14 L ${fo - 18} -14 L ${fo - 28} 2 Z M ${fo + 10} -14 L ${fo + 24} -14 L ${fo + 14} 2 Z`}
                fill="#fff"
                opacity={0.35}
              />
            </g>
          ) : null}
        </>
      ) : null}
      {hairFront()}
      {hat()}
      {!sil ? <FaceExtras list={extras} x={fo} look={look} /> : null}
      {p.sweat && !sil ? (
        <path
          d="M 0 0 Q 7 10 0 16 Q -7 10 0 0 Z"
          fill="#9FD8FF"
          transform={`translate(${44} ${-30 + ((frame % 40) / 40) * 36})`}
          opacity={1 - (frame % 40) / 40}
        />
      ) : null}
      {p.steam && !sil
        ? [0, 1].map((k) => {
            const ph = ((frame + k * 20) % 40) / 40;
            return (
              <circle
                key={k}
                cx={(k ? 1 : -1) * (58 + ph * 10)}
                cy={-10 - ph * 40}
                r={8 + ph * 12}
                fill="#FFFFFF"
                opacity={0.6 * (1 - ph)}
              />
            );
          })
        : null}
    </g>
  );

  const flip = facing;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${sx} ${scale * (p.squash ?? 1)}) rotate(${(p.tilt ?? 0) + lean})`} opacity={opacity}>
      {p.noShadow ? null : <ellipse cx={0} cy={2} rx={78 * bs * bw} ry={13} fill="#000" opacity={sil ? 0.12 : 0.28} />}
      <g transform={`translate(0 ${bob})`}>
        <g transform={`scale(${bs})`}>
          {!sil ? <BackExtras list={extras} sy={shoulderY} hy={hipY} frame={frame} /> : null}
          {look.cape && !["vestment", "coat", "poncho", "plate"].includes(look.outfit ?? "") ? (
            <path
              transform={`scale(${bw} 1)`}
              d={`M -60 ${shoulderY} L 60 ${shoulderY} L ${96 + (walking ? 8 : 3) * Math.sin(frame * 0.09)} -40 Q 0 -20 ${-96 + (walking ? 8 : 3) * Math.sin(frame * 0.09 + 1)} -40 Z`}
              fill={fill(look.cape)}
            />
          ) : null}
          {renderArm("l")}
          {renderLeg("l")}
          {renderLeg("r")}
          {look.bottomStyle === "skirt" ? (
            <path
              transform={`scale(${bw} 1)`}
              d={`M -54 ${hipY - 14} L 54 ${hipY - 14} L 70 ${hipY + 84} L -70 ${hipY + 84} Z`}
              fill={fill(look.bottom)}
            />
          ) : null}
          {torso}
          <rect x={-12} y={shoulderY - 22} width={24} height={26} fill={fill(look.skinShade)} />
          {extras.includes("scarf") && !sil ? <BodyExtras list={["scarf"]} sy={shoulderY} hy={hipY} look={look} /> : null}
        </g>
        {head}
        <g transform={`scale(${bs})`}>{renderArm("r")}</g>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------- held props */
function renderHeld(h: Hold, sil?: string, up = 0, frame = 0) {
  const f = (c: string) => sil ?? c;
  switch (h) {
    case "jug":
      return (
        <g transform={`rotate(${up})`}>
          <path d="M -16 -70 H 16 L 12 -52 Q 46 -34 40 8 Q 34 50 0 52 Q -34 50 -40 8 Q -46 -34 -12 -52 Z" fill={f("#C4703E")} />
          {!sil ? <path d="M 16 -70 L 12 -52 Q 46 -34 40 8 Q 34 50 0 52 Q 24 10 6 -50 Z" fill="#984E26" /> : null}
          {!sil ? <path d="M -39 -4 Q 0 12 40 -4 L 40 8 Q 0 24 -40 8 Z" fill="#F0D9A8" /> : null}
        </g>
      );
    case "mug":
      return (
        <g transform={`rotate(${up})`}>
          <path d="M 28 -34 Q 62 -34 58 0 Q 54 26 28 22" stroke={f("#A8653A")} strokeWidth={11} fill="none" />
          <path d="M -32 -48 H 34 L 28 42 H -26 Z" fill={f("#C4803E")} />
          {!sil ? <path d="M 10 -48 H 34 L 28 42 H 8 Z" fill="#9C5E2A" /> : null}
          {!sil ? (
            <path
              d="M -40 -46 Q -40 -70 -18 -66 Q -8 -84 12 -70 Q 36 -78 42 -50 Q 34 -36 22 -42 L 18 -20 Q 10 -12 6 -22 L 4 -42 Q -30 -34 -40 -46 Z"
              fill="#FFF6E0"
            />
          ) : null}
        </g>
      );
    case "beef":
      return (
        <g transform={`rotate(${up + 14})`}>
          <rect x={-9} y={-34} width={18} height={76} rx={9} fill={f("#F6EDD8")} />
          <circle cx={-8} cy={42} r={12} fill={f("#F6EDD8")} />
          <circle cx={8} cy={42} r={12} fill={f("#F6EDD8")} />
          <path d="M -26 -24 Q -66 -70 -40 -120 Q -10 -152 30 -128 Q 66 -92 30 -30 Q 4 -4 -26 -24 Z" fill={f("#A4502C")} />
          {!sil ? <path d="M 12 -138 Q 66 -120 30 -30 Q 16 -12 0 -14 Q 40 -70 12 -138 Z" fill="#7C3818" /> : null}
          {!sil ? <path d="M -34 -100 Q -26 -122 -6 -124" stroke="#E08A5A" strokeWidth={9} fill="none" strokeLinecap="round" /> : null}
        </g>
      );
    case "brush":
      return (
        <g transform={`rotate(${up + 20})`}>
          <rect x={-6} y={-60} width={12} height={90} rx={6} fill={f("#8A5F3A")} />
          <path d="M -13 -58 H 13 L 8 -104 Q 0 -118 -8 -104 Z" fill={f("#C0392B")} />
          <rect x={-13} y={-66} width={26} height={12} fill={f("#5A3A22")} />
        </g>
      );
    case "spear":
      return (
        <g transform={`rotate(${up})`}>
          <rect x={-5} y={-330} width={10} height={560} rx={4} fill={f("#7A5230")} />
          <path d="M 0 -396 L 17 -346 L 6 -322 L -6 -322 L -17 -346 Z" fill={f("#C3CBD4")} />
          <path d="M 0 -396 L 17 -346 L 6 -322 L 0 -322 Z" fill={f("#93A0AD")} />
        </g>
      );
    case "standard":
      return (
        <g transform={`rotate(${up})`}>
          <rect x={-5} y={-420} width={10} height={650} rx={4} fill={f("#7A5230")} />
          <rect x={-46} y={-400} width={92} height={96} fill={f("#B3282A")} />
          <rect x={-46} y={-312} width={92} height={10} fill={f("#E0B04A")} />
          <path d="M 0 -484 Q 14 -452 52 -462 Q 30 -424 0 -424 Q -30 -424 -52 -462 Q -14 -452 0 -484 Z" fill={f("#E0B04A")} />
          {!sil ? (
            <text x={0} y={-340} textAnchor="middle" fontSize={34} fontWeight={900} fontFamily="Georgia, serif" fill="#F4C64E">
              SPQR
            </text>
          ) : null}
        </g>
      );
    case "crosier":
      return (
        <g transform={`rotate(${up})`}>
          <rect x={-6} y={-250} width={12} height={480} rx={5} fill={f("#D9A93C")} />
          <path
            d="M 0 -246 Q -4 -330 40 -330 Q 78 -326 72 -290 Q 64 -262 38 -274 Q 26 -286 40 -298"
            stroke={f("#D9A93C")}
            strokeWidth={13}
            fill="none"
            strokeLinecap="round"
          />
          <circle cx={0} cy={-240} r={12} fill={f("#F4C64E")} />
        </g>
      );
    case "cross":
      return (
        <g transform={`rotate(${up})`}>
          <rect x={-6} y={-330} width={12} height={540} rx={4} fill={f("#7A5230")} />
          <path d="M -10 -440 H 10 V -396 H 48 V -376 H 10 V -320 H -10 V -376 H -48 V -396 H -10 Z" fill={f("#F4C64E")} />
        </g>
      );
    case "candle":
      return (
        <g transform={`rotate(${up})`}>
          <rect x={-8} y={-96} width={16} height={110} rx={4} fill={f("#F6EBD2")} />
          {!sil ? (
            <g transform={`translate(0 -98) scale(${1 + Math.sin(frame * 0.5) * 0.08} ${1 + Math.sin(frame * 0.37) * 0.14})`}>
              <circle r={44} cy={-16} fill="#FFC857" opacity={0.22} />
              <path d="M 0 -44 Q 16 -16 0 0 Q -16 -16 0 -44 Z" fill="#FFB23E" />
              <path d="M 0 -26 Q 8 -10 0 0 Q -8 -10 0 -26 Z" fill="#FFF1B8" />
            </g>
          ) : null}
        </g>
      );
    case "sword":
      return (
        <g transform="translate(0 0) rotate(-90)">
          <path d="M -8 20 L 8 20 L 7 210 L 0 232 L -7 210 Z" fill={f("#D5DCE4")} />
          <path d="M 0 20 L 8 20 L 7 210 L 0 232 Z" fill={f("#A4AFBB")} />
          <rect x={-32} y={10} width={64} height={12} rx={5} fill={f("#C79A3F")} />
          <rect x={-6} y={-22} width={12} height={34} rx={4} fill={f("#5A3A22")} />
          <circle cx={0} cy={-26} r={9} fill={f("#C79A3F")} />
        </g>
      );
    case "shield":
      return (
        <g transform={`rotate(${up}) translate(0 -30)`}>
          <path d="M -58 -74 Q 0 -112 58 -74 Q 62 40 0 170 Q -62 40 -58 -74 Z" fill={f("#F3E9D2")} />
          <path d="M -46 -66 Q 0 -96 46 -66 Q 50 34 0 142 Q -50 34 -46 -66 Z" fill={f("#B3282A")} />
          <path d="M -9 -88 L 9 -88 L 9 120 L 0 142 L -9 120 Z M -47 -30 L 47 -30 L 46 -12 L -46 -12 Z" fill={f("#F4C64E")} />
          {!sil ? <path d="M 12 -90 Q 40 -86 58 -74 Q 62 40 0 170 Q 40 40 12 -90 Z" fill="#000" opacity={0.16} /> : null}
        </g>
      );
    case "scutum":
      return (
        <g transform={`rotate(${up}) translate(0 -20)`}>
          <rect x={-62} y={-104} width={124} height={236} rx={20} fill={f("#E0B04A")} />
          <rect x={-53} y={-95} width={106} height={218} rx={14} fill={f("#B3282A")} />
          <path
            d="M 0 -80 L 8 -10 L 40 -34 L 16 14 L 40 62 L 8 38 L 0 108 L -8 38 L -40 62 L -16 14 L -40 -34 L -8 -10 Z"
            fill={f("#F4C64E")}
          />
          <circle cx={0} cy={14} r={19} fill={f("#D8DEE6")} />
          {!sil ? <rect x={18} y={-95} width={35} height={218} rx={14} fill="#000" opacity={0.16} /> : null}
        </g>
      );
    case "roundShield":
      return (
        <g transform={`rotate(${up})`}>
          <circle r={80} fill={f("#6B4426")} />
          <circle r={71} fill={f("#2F6F73")} />
          <path d="M 0 0 L 0 -71 A 71 71 0 0 1 71 0 Z M 0 0 L 0 71 A 71 71 0 0 1 -71 0 Z" fill={f("#F0E3C4")} />
          <circle r={20} fill={f("#C3CBD4")} />
          <circle r={20} cx={0} fill="none" stroke={f("#8792A0")} strokeWidth={5} />
        </g>
      );
    case "hammer":
      return (
        <g transform="rotate(-90)">
          <rect x={-6} y={-30} width={12} height={130} rx={4} fill={f("#7A5230")} />
          <rect x={-40} y={84} width={80} height={44} rx={7} fill={f("#5C6470")} />
          <rect x={-40} y={84} width={80} height={14} rx={7} fill={f("#8A93A0")} />
        </g>
      );
    case "pick":
      return (
        <g transform="rotate(-90)">
          <rect x={-7} y={-60} width={14} height={210} rx={5} fill={f("#7A5230")} />
          <path d="M -84 172 Q -40 118 0 128 Q 40 118 84 172 Q 40 150 0 156 Q -40 150 -84 172 Z" fill={f("#5C6470")} />
          <path d="M -84 172 Q -40 118 0 128 L 0 138 Q -40 132 -84 172 Z" fill={f("#8A93A0")} />
        </g>
      );
    case "trowel":
      return (
        <g transform="rotate(-90)">
          <rect x={-6} y={-14} width={12} height={40} rx={5} fill={f("#7A5230")} />
          <rect x={-3} y={24} width={6} height={22} fill={f("#8A93A0")} />
          <path d="M -26 44 L 26 44 L 0 116 Z" fill={f("#C3CBD4")} />
          <path d="M 0 44 L 26 44 L 0 116 Z" fill={f("#93A0AD")} />
        </g>
      );
    case "quill":
      return (
        <g transform={`rotate(${up + 24 + Math.sin(frame * 0.4) * 5})`}>
          <path d="M 0 16 L -3 -20 Q -30 -90 20 -150 Q 34 -80 5 -20 Z" fill={f("#F7F4EE")} />
          <path d="M 0 16 L 2 -20 L 20 -148" stroke={f("#C9C0AE")} strokeWidth={3} fill="none" />
        </g>
      );
    case "scroll":
      return (
        <g transform={`rotate(${up})`}>
          <rect x={-46} y={-56} width={92} height={112} fill={f("#F3E3BD")} />
          <rect x={-54} y={-66} width={108} height={18} rx={9} fill={f("#D9BE86")} />
          <rect x={-54} y={48} width={108} height={18} rx={9} fill={f("#D9BE86")} />
          {!sil ? (
            <path d="M -32 -30 H 32 M -32 -12 H 26 M -32 6 H 32 M -32 24 H 10" stroke="#8A6A42" strokeWidth={5} strokeLinecap="round" />
          ) : null}
        </g>
      );
    case "coinbag":
      return (
        <g transform={`rotate(${up}) translate(0 34)`}>
          <path d="M -16 -42 Q -70 0 -48 46 Q 0 70 48 46 Q 70 0 16 -42 Z" fill={f("#A8743C")} />
          <path d="M 6 -42 L 16 -42 Q 70 0 48 46 Q 32 56 14 58 Q 46 10 6 -42 Z" fill={f("#87592A")} />
          <path d="M -24 -58 Q 0 -46 24 -58 L 15 -38 L -15 -38 Z" fill={f("#A8743C")} />
          <rect x={-18} y={-44} width={36} height={9} rx={4} fill={f("#F4C64E")} />
          <circle cx={-4} cy={12} r={19} fill={f("#F4C64E")} />
          <circle cx={-4} cy={12} r={12} fill={f("#D69F2C")} />
        </g>
      );
    case "bundle":
      return (
        <g transform={`rotate(${up})`}>
          <rect x={-6} y={-150} width={12} height={210} rx={5} fill={f("#7A5230")} />
          <path d="M -14 -150 Q -74 -170 -66 -220 Q -30 -262 20 -250 Q 74 -236 58 -184 Q 40 -150 -14 -150 Z" fill={f("#B65A48")} />
          <path d="M -40 -232 Q 0 -200 50 -232 M -60 -196 Q 0 -168 56 -190" stroke={f("#8E3F33")} strokeWidth={5} fill="none" />
        </g>
      );
    case "books":
      return (
        <g transform={`rotate(${up}) translate(-40 -26)`}>
          <rect x={0} y={0} width={86} height={18} rx={3} fill={f("#8C2F2B")} />
          <rect x={6} y={-16} width={78} height={17} rx={3} fill={f("#2F4E7A")} />
          <rect x={-2} y={-32} width={84} height={17} rx={3} fill={f("#C9A36B")} />
          <rect x={4} y={-46} width={72} height={15} rx={3} fill={f("#3F6B4A")} />
        </g>
      );
    case "binder":
      return (
        <g transform={`rotate(${up - 6})`}>
          <rect x={-30} y={-46} width={60} height={74} rx={5} fill={f("#2F4E7A")} />
          <rect x={-30} y={-46} width={12} height={74} rx={4} fill={f("#223A5E")} />
          <rect x={-8} y={-32} width={28} height={14} rx={2} fill={f("#F4F0E6")} />
        </g>
      );
    case "briefcase":
      return (
        <g transform={`rotate(${up}) translate(-36 4)`}>
          <rect x={22} y={-8} width={28} height={10} rx={4} fill="none" stroke={f("#3A2418")} strokeWidth={5} />
          <rect x={0} y={0} width={72} height={52} rx={6} fill={f("#6B3F22")} />
          <rect x={0} y={0} width={72} height={14} rx={6} fill={f("#7E4C2A")} />
          <rect x={30} y={10} width={12} height={8} rx={2} fill={f("#D9B35A")} />
        </g>
      );
    case "crowbar":
      return (
        <g transform="translate(0 -14)">
          <path d="M -5 0 L 5 0 L 5 150 Q 5 172 -16 174 L -18 164 Q -6 162 -5 150 Z" fill={f("#5C6470")} />
          <path d="M -5 0 L 0 0 L 0 150 L -5 150 Z" fill={f("#8A93A0")} />
        </g>
      );
    case "glass":
      return (
        <g transform={`rotate(${up}) translate(0 -24)`}>
          <path d="M -16 -30 L 16 -30 Q 14 0 0 4 Q -14 0 -16 -30 Z" fill={f("#F7E6A8")} opacity={0.9} />
          <rect x={-2} y={4} width={4} height={26} fill={f("#E8F2F8")} />
          <ellipse cx={0} cy={30} rx={12} ry={4} fill={f("#E8F2F8")} />
          {!sil ? <circle cx={-4} cy={-18} r={2} fill="#FFF" /> : null}
        </g>
      );
    case "phone":
      return (
        <g transform="rotate(30) translate(-10 -30)">
          <rect x={0} y={0} width={20} height={70} rx={8} fill={f("#2A2A2E")} />
          <rect x={-6} y={-6} width={30} height={18} rx={8} fill={f("#2A2A2E")} />
          <rect x={-6} y={56} width={30} height={18} rx={8} fill={f("#2A2A2E")} />
        </g>
      );
    case "magnifier":
      return (
        <g transform="translate(0 -10) rotate(-30)">
          <rect x={-5} y={0} width={10} height={50} rx={4} fill={f("#5A3A22")} />
          <circle cx={0} cy={-26} r={28} fill={f("#BFE3FF")} opacity={0.45} />
          <circle cx={0} cy={-26} r={28} fill="none" stroke={f("#C9A36B")} strokeWidth={7} />
        </g>
      );
    case "flashlight":
      return (
        <g transform="rotate(-90)">
          <rect x={-8} y={-4} width={16} height={56} rx={4} fill={f("#2A2A2E")} />
          <rect x={-12} y={46} width={24} height={16} rx={4} fill={f("#C9C9C9")} />
        </g>
      );
    case "pen":
      return <rect x={-3} y={-30} width={6} height={44} rx={2} fill={f("#1F3B73")} transform="rotate(20)" />;
    case "paper":
      return (
        <rect
          x={-30}
          y={-40}
          width={60}
          height={78}
          rx={2}
          fill={f("#F7F1E3")}
          stroke={f("#D9CFB8")}
          strokeWidth={2}
          transform={`rotate(${up - 8})`}
        />
      );
    default:
      return extraHeld({ h, sil, up, frame });
  }
}

/** Gag: thought/idea lightbulb that pops above a head. */
export const Lightbulb: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <rect key={a} x={-3} y={-70} width={6} height={18} rx={3} fill="#FFD166" transform={`rotate(${a})`} />
    ))}
    <circle cx={0} cy={0} r={30} fill="#FFE58A" />
    <rect x={-14} y={24} width={28} height={18} rx={4} fill="#A8A8A8" />
  </g>
);
