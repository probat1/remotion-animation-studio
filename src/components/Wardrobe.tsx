import React from "react";
import type { Look } from "./PuppetCharacter";

/* =============================================================================
 * Everything a character can wear: hair, hats, outfits, accessories, face
 * shapes, noses and non-human heads. PuppetCharacter draws these; you pick them
 * by name in a Look. Head art is centred on the face (100 wide, 114 tall).
 * Body art uses the shoulder line (sy) and hip line (hy).
 * ========================================================================== */

export type ExtraHair =
  | "afro"
  | "mohawk"
  | "ponytail"
  | "pigtails"
  | "braids"
  | "spiky"
  | "pixie"
  | "topknot"
  | "dreads"
  | "waves"
  | "beehive"
  | "sidePart"
  | "undercut"
  | "combover"
  | "receding"
  | "flattop"
  | "buzz"
  | "bangs"
  | "pompadour"
  | "twinBuns"
  | "bowl";
export type ExtraHat =
  | "chef"
  | "cowboy"
  | "hardhat"
  | "astronaut"
  | "wizard"
  | "witch"
  | "pirate"
  | "santa"
  | "graduate"
  | "hijab"
  | "beret"
  | "baseball"
  | "sombrero"
  | "straw"
  | "party"
  | "headphones"
  | "fireHelmet"
  | "surgical"
  | "jester"
  | "samurai"
  | "bandana"
  | "tiara"
  | "bowler"
  | "deerstalker"
  | "aviator"
  | "nurse"
  | "fez"
  | "ushanka"
  | "bikeHelmet"
  | "bunnyEars"
  | "halo"
  | "horns"
  | "armyHelmet"
  | "sweatband"
  | "plateHelm";
export type ExtraOutfit =
  | "dress"
  | "gown"
  | "hoodie"
  | "labcoat"
  | "scrubs"
  | "overalls"
  | "spacesuit"
  | "plate"
  | "kimono"
  | "hero"
  | "stripes"
  | "jersey"
  | "sari"
  | "vest"
  | "bomber"
  | "poncho"
  | "tuxedo"
  | "raincoat"
  | "turtleneck"
  | "judgeRobe"
  | "hiVis"
  | "chefJacket"
  | "bones"
  | "circuit";
export type Extra =
  | "scarf"
  | "stethoscope"
  | "necklace"
  | "pearls"
  | "medal"
  | "medals"
  | "sash"
  | "bowtie"
  | "satchel"
  | "lanyard"
  | "camera"
  | "whistle"
  | "bandolier"
  | "jabot"
  | "clerical"
  | "redCross"
  | "backpack"
  | "wings"
  | "quiver"
  | "jetpack"
  | "earrings"
  | "headset"
  | "eyepatch"
  | "monocle"
  | "scar"
  | "bandage"
  | "flower"
  | "pipe"
  | "freckles"
  | "wrinkles"
  | "stubble"
  | "mole"
  | "paint"
  | "fangs"
  | "bolts"
  | "stitches"
  | "clownNose"
  | "feather"
  | "bandit"
  | "parrot";
export type FaceShape = "oval" | "round" | "long" | "square" | "heart" | "jowly";
export type NoseShape = "small" | "button" | "big" | "pointed" | "wide" | "hooked";
export type Species =
  | "human"
  | "robot"
  | "alien"
  | "skeleton"
  | "cat"
  | "dog"
  | "bear"
  | "fox"
  | "rabbit"
  | "lion"
  | "pig"
  | "frog"
  | "mouse"
  | "panda"
  | "wolf"
  | "elf"
  | "goblin";

/** Darkens a #RRGGBB colour. k = 1 keeps it, 0 is black. */
export const shade = (hex: string, k = 0.8) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `#${((c(n >> 16) << 16) | (c((n >> 8) & 255) << 8) | c(n & 255)).toString(16).padStart(6, "0")}`;
};

/* -------------------------------------------------------------- the face */
const JAW: Record<FaceShape, string> = {
  oval: "C 50 32 28 57 0 57 C -28 57 -50 32 -50 0",
  round: "C 58 36 34 58 0 58 C -34 58 -58 36 -50 0",
  long: "C 50 40 32 74 0 74 C -32 74 -50 40 -50 0",
  square: "L 48 30 Q 44 62 20 63 L -20 63 Q -44 62 -48 30 L -50 0",
  heart: "C 49 28 18 60 0 67 C -18 60 -49 28 -50 0",
  jowly: "C 66 34 48 66 0 66 C -48 66 -66 34 -50 0",
};
export const FaceBase: React.FC<{ shape?: FaceShape; skin: string; skinShade: string; flat?: string }> = ({
  shape = "oval",
  skin,
  skinShade,
  flat,
}) => {
  const d = `M -50 0 A 50 57 0 0 1 50 0 ${JAW[shape]} Z`;
  return (
    <g>
      <path d={d} fill={flat ?? skin} />
      {flat ? null : (
        <path
          d={`M 24 -50 A 50 57 0 0 1 50 0 ${JAW[shape].split(/ C -| L -| Q -/)[0]} L 14 54 Q 52 20 24 -50 Z`}
          fill={skinShade}
          opacity={0.5}
        />
      )}
    </g>
  );
};
export const Nose: React.FC<{ kind?: NoseShape; x: number; c: string }> = ({ kind = "small", x, c }) => {
  const line = { stroke: c, strokeWidth: 4, fill: "none", strokeLinecap: "round" as const };
  switch (kind) {
    case "button":
      return <ellipse cx={x + 1} cy={10} rx={8} ry={6} fill={c} />;
    case "big":
      return (
        <g>
          <path d={`M ${x - 4} -6 Q ${x + 18} 10 ${x + 12} 17 Q ${x} 24 ${x - 9} 15 Z`} fill={c} />
          <path d={`M ${x - 8} 15 Q ${x + 1} 22 ${x + 12} 16`} {...line} stroke={shade(c, 0.8)} />
        </g>
      );
    case "pointed":
      return <path d={`M ${x} -8 L ${x + 16} 13 L ${x - 1} 15 Z`} fill={c} />;
    case "wide":
      return (
        <path
          d={`M ${x - 11} 12 Q ${x - 6} 5 ${x} 11 Q ${x + 6} 5 ${x + 12} 12 Q ${x + 6} 19 ${x} 15 Q ${x - 6} 19 ${x - 11} 12 Z`}
          fill={c}
        />
      );
    case "hooked":
      return <path d={`M ${x} -10 Q ${x + 20} 0 ${x + 12} 18 Q ${x + 6} 12 ${x - 2} 16`} {...line} fill={c} />;
    default:
      return <path d={`M ${x + 2} 2 Q ${x + 9} 13 ${x + 1} 15`} {...line} />;
  }
};

/* ------------------------------------------------------------------- hair */
const CAP = "M -53 -10 Q -58 -67 0 -67 Q 58 -67 53 -10 Q 45 -43 0 -46 Q -45 -43 -53 -10 Z";
export const extraHairBack = (style: string, c: string): React.ReactNode => {
  const d = shade(c, 0.78);
  switch (style) {
    case "afro":
      return (
        <g fill={c}>
          <circle cy={-34} r={82} />
          {[-78, -52, -20, 20, 52, 78].map((x, i) => (
            <circle key={x} cx={x} cy={-40 - Math.cos(x / 60) * 50} r={24 + (i % 2) * 5} />
          ))}
          <circle cx={-72} cy={-4} r={26} />
          <circle cx={72} cy={-4} r={26} />
        </g>
      );
    case "ponytail":
      return (
        <g>
          <path d="M -34 -52 Q -104 -60 -100 10 Q -98 62 -76 88 Q -72 30 -52 -6 Z" fill={c} />
          <path d="M -92 -14 Q -92 48 -76 88 Q -74 34 -60 4 Z" fill={d} />
          <circle cx={-50} cy={-42} r={11} fill="#E8553E" />
        </g>
      );
    case "pigtails":
      return (
        <g>
          {[-1, 1].map((k) => (
            <g key={k} transform={`scale(${k} 1)`}>
              <path d="M 50 -26 Q 104 -40 104 26 Q 102 66 82 84 Q 60 60 52 0 Z" fill={c} />
              <path d="M 86 -20 Q 104 10 98 54 L 82 84 Q 84 30 70 -20 Z" fill={d} />
              <circle cx={56} cy={-18} r={11} fill="#F2C14E" />
            </g>
          ))}
        </g>
      );
    case "braids":
      return (
        <g>
          {[-1, 1].map((k) => (
            <g key={k}>
              {[0, 1, 2, 3, 4].map((i) => (
                <ellipse key={i} cx={k * (56 + i * 2)} cy={8 + i * 23} rx={14 - i} ry={14} fill={i % 2 ? d : c} />
              ))}
              <rect x={k * 65 - 9} y={112} width={18} height={9} rx={4} fill="#E8553E" />
            </g>
          ))}
        </g>
      );
    case "dreads":
      return (
        <g>
          {[-56, -44, -30, -14, 14, 30, 44, 56].map((x, i) => (
            <rect key={x} x={x - 8} y={-30} width={16} height={112 + (i % 3) * 16} rx={8} fill={i % 2 ? d : c} />
          ))}
        </g>
      );
    case "waves":
      return (
        <path
          d="M -58 -24 Q -84 6 -62 36 Q -86 66 -62 96 Q -56 124 -28 112 Q -34 78 -22 62 L 22 62 Q 34 78 28 112 Q 56 124 62 96 Q 86 66 62 36 Q 84 6 58 -24 Q 0 -96 -58 -24 Z"
          fill={c}
        />
      );
    case "beehive":
      return (
        <g>
          <path d="M -56 -20 Q -62 26 -54 42 L 54 42 Q 62 26 56 -20 Z" fill={c} />
          <path d="M -50 -44 Q -58 -136 0 -140 Q 58 -136 50 -44 Z" fill={c} />
          <path d="M -46 -84 Q 0 -66 46 -84 M -40 -110 Q 0 -94 40 -110" stroke={d} strokeWidth={6} fill="none" />
        </g>
      );
    case "bangs":
      return <path d="M -60 -20 Q -68 50 -58 84 L 58 84 Q 68 50 60 -20 Q 0 -94 -60 -20 Z" fill={c} />;
    case "bowl":
      return <path d="M -59 -20 Q -64 12 -56 24 L 56 24 Q 64 12 59 -20 Z" fill={c} />;
    default:
      return null;
  }
};
export const extraHairFront = (style: string, c: string): React.ReactNode => {
  const d = shade(c, 0.78);
  switch (style) {
    case "afro":
      return <path d="M -53 -8 Q -58 -56 0 -58 Q 58 -56 53 -8 Q 44 -38 0 -40 Q -44 -38 -53 -8 Z" fill={c} />;
    case "mohawk":
      return (
        <g>
          <path d={CAP} fill={c} opacity={0.35} />
          <path d="M -30 -50 L -44 -96 L -20 -80 L -18 -126 L 4 -92 L 22 -128 L 24 -84 L 48 -98 L 32 -48 Q 0 -62 -30 -50 Z" fill={c} />
          <path d="M 4 -92 L 22 -128 L 24 -84 L 48 -98 L 32 -48 Q 18 -56 6 -56 Z" fill={d} />
        </g>
      );
    case "ponytail":
    case "pigtails":
    case "braids":
    case "waves":
      return (
        <g>
          <path d="M -55 -6 Q -60 -68 0 -68 Q 60 -68 55 -6 Q 46 -40 12 -52 Q -14 -34 -40 -34 Q -50 -24 -55 -6 Z" fill={c} />
          <path d="M 12 -52 Q 20 -60 20 -66 Q 58 -58 55 -6 Q 46 -40 12 -52 Z" fill={d} opacity={0.6} />
        </g>
      );
    case "dreads":
      return <path d={CAP} fill={c} />;
    case "curly":
      return (
        <g fill={c}>
          <path d={CAP} />
          {[-40, -20, 2, 24, 42].map((x, i) => (
            <circle key={x} cx={x} cy={-46 + Math.abs(x) * 0.22 - (i % 2) * 4} r={13} />
          ))}
        </g>
      );
    case "beehive":
      return <path d="M -54 -8 Q -58 -60 0 -62 Q 58 -60 54 -8 Q 34 -44 -20 -44 Q -46 -34 -54 -8 Z" fill={c} />;
    case "spiky":
      return (
        <g>
          <path
            d="M -54 -8 L -66 -52 L -44 -48 L -46 -88 L -20 -68 L -4 -104 L 14 -70 L 42 -92 L 42 -52 L 66 -54 L 54 -8 Q 44 -42 0 -44 Q -44 -42 -54 -8 Z"
            fill={c}
          />
          <path d="M 14 -70 L 42 -92 L 42 -52 L 66 -54 L 54 -8 Q 46 -36 24 -42 Z" fill={d} />
        </g>
      );
    case "pixie":
      return (
        <g>
          <path d="M -54 2 Q -64 -66 4 -70 Q 62 -66 54 -2 Q 48 -20 44 -34 Q 6 -28 -22 -44 Q -40 -30 -54 2 Z" fill={c} />
          <path d="M 20 -69 Q 62 -62 54 -2 Q 48 -20 44 -34 Q 40 -54 20 -69 Z" fill={d} opacity={0.7} />
        </g>
      );
    case "topknot":
      return (
        <g>
          <path d={CAP} fill={c} />
          <circle cy={-80} r={18} fill={c} />
          <path d="M -14 -68 H 14" stroke="#E8D3A0" strokeWidth={7} strokeLinecap="round" />
        </g>
      );
    case "sidePart":
      return (
        <g>
          <path d="M -53 -10 Q -60 -66 -16 -70 Q 58 -76 54 -10 Q 50 -30 38 -42 Q 0 -36 -26 -54 Q -44 -36 -53 -10 Z" fill={c} />
          <path d="M -26 -54 Q -22 -64 -16 -70" stroke={d} strokeWidth={4} fill="none" />
        </g>
      );
    case "undercut":
      return (
        <g>
          <path d={CAP} fill={c} opacity={0.4} />
          <path d="M -44 -42 Q -46 -88 14 -88 Q 60 -84 52 -40 Q 30 -54 -44 -42 Z" fill={c} />
          <path d="M 14 -88 Q 60 -84 52 -40 Q 44 -48 30 -49 Q 36 -72 14 -88 Z" fill={d} />
        </g>
      );
    case "combover":
      return (
        <g>
          <path d="M -52 -4 Q -56 -28 -44 -34 L -40 8 Z M 52 -4 Q 56 -28 44 -34 L 40 8 Z" fill={c} />
          <path
            d="M -46 -30 Q -10 -66 40 -44 M -48 -24 Q -8 -56 44 -36 M -42 -40 Q -6 -70 30 -54"
            stroke={c}
            strokeWidth={5}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      );
    case "receding":
      return (
        <path
          d="M -53 -4 Q -60 -48 -34 -58 Q 0 -74 34 -58 Q 60 -48 53 -4 Q 48 -28 34 -42 Q 22 -58 0 -46 Q -22 -58 -34 -42 Q -48 -28 -53 -4 Z"
          fill={c}
        />
      );
    case "flattop":
      return (
        <g>
          <path d="M -53 -10 L -56 -88 Q 0 -96 56 -88 L 53 -10 Q 45 -43 0 -46 Q -45 -43 -53 -10 Z" fill={c} />
          <path d="M 26 -93 Q 44 -92 56 -88 L 53 -10 Q 48 -32 30 -41 Z" fill={d} />
        </g>
      );
    case "buzz":
      return <path d="M -52 -12 Q -56 -60 0 -61 Q 56 -60 52 -12 Q 44 -38 0 -41 Q -44 -38 -52 -12 Z" fill={c} opacity={0.72} />;
    case "bangs":
      return <path d="M -57 6 Q -62 -70 0 -70 Q 62 -70 57 6 L 49 -22 Q 0 -34 -49 -22 Z" fill={c} />;
    case "pompadour":
      return (
        <g>
          <path d={CAP} fill={c} />
          <path d="M -50 -40 Q -60 -104 10 -106 Q 70 -100 48 -44 Q 40 -70 0 -58 Q -30 -48 -50 -40 Z" fill={c} />
          <path d="M -34 -62 Q -20 -92 22 -88" stroke={d} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      );
    case "twinBuns":
      return (
        <g>
          <circle cx={-42} cy={-68} r={22} fill={c} />
          <circle cx={42} cy={-68} r={22} fill={d} />
          <path d={CAP} fill={c} />
        </g>
      );
    case "bowl":
      return <path d="M -58 -2 Q -64 -72 0 -72 Q 64 -72 58 -2 Q 56 -20 50 -24 Q 0 -34 -50 -24 Q -56 -20 -58 -2 Z" fill={c} />;
    default:
      return null;
  }
};

/* ------------------------------------------------------------------- hats */
const HOLE = "M 5 -44 A 41 50 0 1 0 5.1 -44 Z";
export const extraHat = (look: Look): React.ReactNode => {
  const h = look.hatColor;
  const tr = look.trim ?? "#E0B04A";
  const dark = (d: string, o = 0.16) => <path d={d} fill="#000" opacity={o} />;
  switch (look.hat) {
    case "chef":
      return (
        <g>
          <path
            d="M -48 -34 L -50 -78 Q -88 -96 -66 -130 Q -44 -152 -20 -138 Q 6 -168 34 -140 Q 74 -148 76 -112 Q 76 -88 50 -78 L 48 -34 Q 0 -50 -48 -34 Z"
            fill="#fff"
          />
          {dark("M 34 -140 Q 74 -148 76 -112 Q 76 -88 50 -78 L 48 -34 Q 40 -38 26 -41 Q 34 -90 34 -140 Z", 0.1)}
          <path d="M -49 -50 Q 0 -66 49 -50 L 48 -34 Q 0 -50 -48 -34 Z" fill="#DCE3EA" />
        </g>
      );
    case "cowboy":
      return (
        <g>
          <path d="M -42 -42 Q -50 -108 -22 -112 Q 0 -96 22 -112 Q 50 -108 42 -42 Z" fill={h ?? "#8A5A32"} />
          {dark("M 22 -112 Q 50 -108 42 -42 H 22 Q 32 -80 22 -112 Z")}
          <path d="M -43 -58 Q 0 -46 43 -58 L 42 -44 Q 0 -32 -42 -44 Z" fill={shade(h ?? "#8A5A32", 0.55)} />
          <path d="M -98 -62 Q -84 -30 0 -30 Q 84 -30 98 -62 Q 78 -48 0 -46 Q -78 -48 -98 -62 Z" fill={h ?? "#8A5A32"} />
        </g>
      );
    case "hardhat":
      return (
        <g>
          <path d="M -56 -32 Q -58 -98 0 -100 Q 58 -98 56 -32 Z" fill={h ?? "#F4B72E"} />
          {dark("M 20 -98 Q 58 -88 56 -32 H 34 Q 40 -74 20 -98 Z")}
          <path d="M -9 -104 H 9 V -34 H -9 Z" fill={shade(h ?? "#F4B72E", 1.12)} />
          <path d="M -66 -38 Q 0 -54 70 -38 Q 72 -26 60 -26 Q 0 -40 -60 -28 Q -70 -28 -66 -38 Z" fill={shade(h ?? "#F4B72E", 0.86)} />
        </g>
      );
    case "astronaut":
      return (
        <g>
          <path
            fillRule="evenodd"
            d="M -92 0 A 92 92 0 1 1 92 0 Q 88 66 50 78 H -50 Q -88 66 -92 0 Z M -64 0 Q -64 56 0 60 Q 64 56 64 0 Q 62 -60 0 -62 Q -62 -60 -64 0 Z"
            fill="#F1F4F8"
          />
          <path
            fillRule="evenodd"
            d="M -74 0 Q -74 66 0 70 Q 74 66 74 0 Q 72 -70 0 -72 Q -72 -70 -74 0 Z M -64 0 Q -64 56 0 60 Q 64 56 64 0 Q 62 -60 0 -62 Q -62 -60 -64 0 Z"
            fill={h ?? "#E8842E"}
          />
          <path d="M -64 0 Q -62 -60 0 -62 Q 62 -60 64 0 Q 64 56 0 60 Q -64 56 -64 0 Z" fill="#8FD0F0" opacity={0.16} />
          <path d="M -46 -10 Q -42 -42 -14 -48" stroke="#fff" strokeOpacity={0.85} strokeWidth={9} fill="none" strokeLinecap="round" />
          <rect x={-104} y={-18} width={20} height={42} rx={8} fill="#C3CBD4" />
          <rect x={84} y={-18} width={20} height={42} rx={8} fill="#A3ADB8" />
        </g>
      );
    case "wizard":
      return (
        <g>
          <path d="M -46 -38 Q -30 -120 18 -178 Q 30 -164 22 -140 Q 40 -90 48 -38 Z" fill={h ?? "#4A3C9A"} />
          {dark("M 18 -178 Q 30 -164 22 -140 Q 40 -90 48 -38 H 24 Q 22 -110 18 -178 Z")}
          <path d="M -88 -34 Q 0 -66 88 -34 Q 0 -16 -88 -34 Z" fill={h ?? "#4A3C9A"} />
          <path d="M -46 -50 Q 0 -64 46 -50 L 48 -40 Q 0 -54 -47 -40 Z" fill={tr} />
          {[
            [-12, -78, 9],
            [14, -104, 7],
            [6, -136, 5],
          ].map(([x, y, r], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) scale(${r / 10})`}
              d="M 0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z"
              fill="#FFE27A"
            />
          ))}
        </g>
      );
    case "witch":
      return (
        <g>
          <path d="M -44 -38 Q -26 -110 -6 -146 Q 14 -160 44 -148 Q 26 -140 24 -120 Q 40 -80 46 -38 Z" fill={h ?? "#2B2438"} />
          <path d="M -92 -32 Q 0 -66 92 -32 Q 0 -14 -92 -32 Z" fill={h ?? "#2B2438"} />
          <path d="M -44 -54 Q 0 -68 44 -54 L 46 -40 Q 0 -54 -45 -40 Z" fill="#8E5AC8" />
          <rect x={-13} y={-66} width={26} height={24} rx={4} fill="none" stroke="#F4C64E" strokeWidth={6} />
        </g>
      );
    case "pirate":
      return (
        <g>
          <path d="M -88 -50 Q -60 -56 -46 -96 Q 0 -134 46 -96 Q 60 -56 88 -50 Q 40 -20 0 -34 Q -40 -20 -88 -50 Z" fill={h ?? "#24222E"} />
          <path
            d="M -88 -50 Q -60 -56 -46 -96 Q 0 -134 46 -96 Q 60 -56 88 -50"
            stroke={tr}
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
          />
          <circle cy={-76} r={14} fill="#fff" />
          <rect x={-8} y={-68} width={16} height={12} rx={4} fill="#fff" />
          <circle cx={-5} cy={-77} r={4} fill="#24222E" />
          <circle cx={6} cy={-77} r={4} fill="#24222E" />
          <path d="M -20 -54 L 20 -46 M 20 -54 L -20 -46" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    case "santa":
      return (
        <g>
          <path d="M -52 -40 Q -50 -120 20 -122 Q 78 -110 82 -46 Q 62 -84 46 -40 Z" fill="#D2322E" />
          {dark("M 20 -122 Q 78 -110 82 -46 Q 62 -84 46 -40 H 24 Q 48 -84 20 -122 Z")}
          <path d="M -58 -44 Q 0 -66 58 -44 Q 66 -24 54 -24 Q 0 -44 -54 -24 Q -66 -24 -58 -44 Z" fill="#fff" />
          <circle cx={82} cy={-36} r={17} fill="#fff" />
        </g>
      );
    case "graduate":
      return (
        <g>
          <path d="M -48 -30 Q -50 -72 0 -74 Q 50 -72 48 -30 Q 0 -48 -48 -30 Z" fill={h ?? "#23263A"} />
          <path d="M 0 -108 L 92 -76 L 0 -48 L -92 -76 Z" fill={shade(h ?? "#23263A", 1.35)} />
          <path d="M 0 -78 L 66 -66 V -18" stroke="#F4C64E" strokeWidth={5} fill="none" />
          <path d="M 58 -22 H 74 L 78 8 H 54 Z" fill="#F4C64E" />
        </g>
      );
    case "hijab":
      return (
        <g>
          <path
            fillRule="evenodd"
            d={`M -62 0 Q -70 62 -56 92 Q 0 112 56 92 Q 70 62 62 0 Q 56 -76 0 -76 Q -56 -76 -62 0 Z ${HOLE}`}
            fill={h ?? "#3E8E9A"}
          />
          <path d="M 20 -74 Q 58 -64 62 0 Q 70 62 56 92 L 30 98 Q 58 40 50 -4 Q 46 -56 20 -74 Z" fill="#000" opacity={0.14} />
          <path d="M -46 40 Q 0 84 52 34 Q 40 90 -10 96 Q -40 84 -46 40 Z" fill={shade(h ?? "#3E8E9A", 0.86)} />
        </g>
      );
    case "beret":
      return (
        <g>
          <path d="M -54 -36 Q -86 -66 -40 -92 Q 20 -112 62 -76 Q 78 -52 50 -38 Q 0 -54 -54 -36 Z" fill={h ?? "#B3282A"} />
          {dark("M 20 -100 Q 62 -90 66 -64 Q 68 -44 50 -38 Q 34 -44 18 -46 Q 44 -70 20 -100 Z")}
          <path d="M -2 -98 Q -4 -114 6 -116" stroke={h ?? "#B3282A"} strokeWidth={7} strokeLinecap="round" fill="none" />
        </g>
      );
    case "baseball":
      return (
        <g>
          <path d="M -54 -32 Q -56 -92 0 -92 Q 56 -92 54 -32 Q 0 -48 -54 -32 Z" fill={h ?? "#2F6FB0"} />
          {dark("M 18 -90 Q 56 -84 54 -32 Q 44 -36 30 -39 Q 36 -70 18 -90 Z")}
          <path d="M -8 -44 Q 40 -62 100 -36 Q 104 -24 90 -24 Q 40 -40 -6 -30 Z" fill={shade(h ?? "#2F6FB0", 0.78)} />
          <circle cx={2} cy={-66} r={13} fill="#fff" />
          <circle cy={-93} r={5} fill={shade(h ?? "#2F6FB0", 0.78)} />
        </g>
      );
    case "sombrero":
      return (
        <g>
          <path d="M -36 -44 Q -34 -112 0 -116 Q 34 -112 36 -44 Z" fill={h ?? "#E8C474"} />
          <path d="M -124 -64 Q -96 -20 0 -20 Q 96 -20 124 -64 Q 84 -44 0 -44 Q -84 -44 -124 -64 Z" fill={h ?? "#E8C474"} />
          <path d="M -110 -50 Q -80 -27 0 -27 Q 80 -27 110 -50" stroke="#C8344A" strokeWidth={7} strokeDasharray="14 9" fill="none" />
          <path d="M -37 -60 Q 0 -48 37 -60 L 36 -46 Q 0 -34 -36 -46 Z" fill="#2FA06A" />
        </g>
      );
    case "straw":
      return (
        <g>
          <path d="M -44 -40 Q -44 -92 0 -94 Q 44 -92 44 -40 Z" fill={h ?? "#E6C878"} />
          <path d="M -44 -56 Q 0 -70 44 -56 L 44 -40 Q 0 -54 -44 -40 Z" fill={look.trim ?? "#C8344A"} />
          <ellipse cy={-37} rx={92} ry={15} fill={h ?? "#E6C878"} />
          <path d="M -88 -36 Q 0 -18 88 -36 Q 80 -24 0 -22 Q -80 -24 -88 -36 Z" fill="#B8944A" />
        </g>
      );
    case "party":
      return (
        <g>
          <path d="M -36 -46 L 2 -142 L 38 -46 Q 0 -60 -36 -46 Z" fill={h ?? "#3FA7D6"} />
          <path d="M -28 -66 Q 0 -78 28 -70 M -18 -92 Q 0 -102 20 -94" stroke="#FFD166" strokeWidth={9} fill="none" />
          <circle cx={2} cy={-144} r={13} fill="#F25F8C" />
        </g>
      );
    case "headphones":
      return (
        <g>
          <path d="M -58 -4 Q -64 -86 0 -88 Q 64 -86 58 -4" stroke={h ?? "#2B2E3A"} strokeWidth={13} fill="none" />
          <rect x={-72} y={-20} width={26} height={48} rx={12} fill={tr} />
          <rect x={46} y={-20} width={26} height={48} rx={12} fill={shade(tr, 0.8)} />
        </g>
      );
    case "fireHelmet":
      return (
        <g>
          <path d="M -50 -38 Q -52 -100 0 -106 Q 52 -100 50 -38 Z" fill={h ?? "#C8281E"} />
          {dark("M 18 -104 Q 52 -94 50 -38 H 32 Q 38 -76 18 -104 Z")}
          <path d="M -9 -118 Q 0 -124 9 -118 L 10 -40 H -10 Z" fill={shade(h ?? "#C8281E", 0.75)} />
          <path d="M -76 -26 Q -60 -48 0 -48 Q 60 -48 88 -18 Q 40 -36 0 -34 Q -44 -36 -76 -26 Z" fill={shade(h ?? "#C8281E", 0.85)} />
          <path d="M -18 -88 H 18 L 14 -50 L 0 -42 L -14 -50 Z" fill="#F4C64E" />
        </g>
      );
    case "surgical":
      return (
        <g>
          <path d="M -55 -16 Q -60 -86 0 -88 Q 60 -86 55 -16 Q 0 -42 -55 -16 Z" fill={h ?? "#5FB6B0"} />
          {dark("M 18 -86 Q 60 -78 55 -16 Q 44 -24 30 -28 Q 40 -62 18 -86 Z", 0.12)}
          <path d="M -55 -16 Q 0 -42 55 -16 L 54 -26 Q 0 -52 -54 -26 Z" fill={shade(h ?? "#5FB6B0", 0.8)} />
        </g>
      );
    case "jester":
      return (
        <g>
          <path d="M -52 -32 Q -60 -96 -104 -70 Q -80 -122 -10 -96 Z" fill="#C8344A" />
          <path d="M 52 -32 Q 60 -96 104 -70 Q 80 -122 10 -96 Z" fill="#2F8FB0" />
          <path d="M -30 -40 Q -34 -130 4 -140 Q 34 -126 30 -40 Z" fill="#F4C64E" />
          <path d="M -54 -28 Q 0 -54 54 -28 L 53 -42 Q 0 -66 -53 -42 Z" fill="#fff" />
          {[
            [-104, -66],
            [104, -66],
            [4, -142],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={11} fill="#E8A62E" />
          ))}
        </g>
      );
    case "samurai":
      return (
        <g>
          <path d="M -58 -6 L -96 34 L -78 48 L -48 14 Z M 58 -6 L 96 34 L 78 48 L 48 14 Z" fill={h ?? "#8E1D2F"} />
          <path d="M -58 -20 Q -58 -92 0 -96 Q 58 -92 58 -20 Q 0 -40 -58 -20 Z" fill="#3A3E4C" />
          {dark("M 18 -94 Q 58 -84 58 -20 Q 46 -25 32 -28 Q 40 -68 18 -94 Z", 0.2)}
          <path d="M -66 -18 Q 0 -48 66 -18 L 62 -30 Q 0 -58 -62 -30 Z" fill={tr} />
          <path d="M -8 -52 Q -60 -80 -58 -136 Q -34 -88 0 -84 Q 34 -88 58 -136 Q 60 -80 8 -52 Z" fill={tr} />
          <circle cy={-62} r={11} fill={h ?? "#8E1D2F"} />
        </g>
      );
    case "bandana":
      return (
        <g>
          <path d="M -55 -18 Q -58 -82 0 -84 Q 58 -82 55 -18 Q 0 -46 -55 -18 Z" fill={h ?? "#C8344A"} />
          {[
            [-30, -56],
            [0, -66],
            [30, -54],
            [-12, -48],
            [18, -44],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={4.5} fill="#fff" />
          ))}
          <path d="M -52 -22 L -88 -10 L -72 6 L -50 -10 Z M -52 -22 L -80 -36 L -66 -44 Z" fill={shade(h ?? "#C8344A", 0.8)} />
        </g>
      );
    case "tiara":
      return (
        <g>
          <path d="M -44 -46 Q 0 -70 44 -46 L 34 -72 L 20 -62 L 0 -98 L -20 -62 L -34 -72 Z" fill="#E8EEF6" />
          <path d="M -44 -46 Q 0 -70 44 -46" stroke="#B8C6D8" strokeWidth={6} fill="none" />
          <circle cy={-72} r={8} fill={h ?? "#F25F8C"} />
          <circle cx={-26} cy={-60} r={5} fill={h ?? "#F25F8C"} />
          <circle cx={26} cy={-60} r={5} fill={h ?? "#F25F8C"} />
        </g>
      );
    case "bowler":
      return (
        <g>
          <path d="M -46 -40 Q -52 -104 0 -106 Q 52 -104 46 -40 Z" fill={h ?? "#2A2830"} />
          {dark("M 18 -104 Q 52 -96 46 -40 H 28 Q 36 -76 18 -104 Z", 0.25)}
          <path d="M -47 -56 H 47 V -42 H -47 Z" fill={shade(h ?? "#2A2830", 1.7)} />
          <path d="M -78 -46 Q -70 -28 0 -28 Q 70 -28 78 -46 Q 60 -40 0 -40 Q -60 -40 -78 -46 Z" fill={h ?? "#2A2830"} />
        </g>
      );
    case "deerstalker":
      return (
        <g>
          <path d="M -54 -30 Q -56 -92 0 -94 Q 56 -92 54 -30 Q 0 -50 -54 -30 Z" fill={h ?? "#9A7A50"} />
          <path
            d="M -46 -70 H 46 M -54 -48 H 54 M -26 -90 V -38 M 0 -94 V -42 M 26 -90 V -38"
            stroke={shade(h ?? "#9A7A50", 0.72)}
            strokeWidth={5}
          />
          <path
            d="M -56 -30 Q -84 -24 -88 -10 Q -60 -22 -40 -28 Z M 56 -30 Q 84 -24 92 -10 Q 60 -22 40 -28 Z"
            fill={shade(h ?? "#9A7A50", 0.8)}
          />
          <path d="M -14 -94 Q 0 -112 14 -94 Q 0 -86 -14 -94 Z" fill="#5A3A22" />
        </g>
      );
    case "aviator":
      return (
        <g>
          <path
            fillRule="evenodd"
            d={`M -60 0 Q -62 44 -46 56 L -36 40 Q 0 74 36 40 L 46 56 Q 62 44 60 0 Q 56 -76 0 -76 Q -56 -76 -60 0 Z ${HOLE}`}
            fill={h ?? "#7A4B28"}
          />
          <path d="M -58 -44 H 58" stroke={shade(h ?? "#7A4B28", 0.6)} strokeWidth={9} />
          {[-22, 26].map((x) => (
            <g key={x}>
              <circle cx={x} cy={-48} r={20} fill="#C99A4B" />
              <circle cx={x} cy={-48} r={14} fill="#9FD0E6" />
              <path d={`M ${x - 8} -52 l 8 -7`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
            </g>
          ))}
        </g>
      );
    case "nurse":
      return (
        <g>
          <path d="M -40 -46 Q -52 -88 -34 -92 Q 0 -102 34 -92 Q 52 -88 40 -46 Q 0 -62 -40 -46 Z" fill={h ?? "#fff"} />
          <path d="M -5 -86 H 5 V -77 H 14 V -67 H 5 V -58 H -5 V -67 H -14 V -77 H -5 Z" fill="#D8322E" />
        </g>
      );
    case "fez":
      return (
        <g>
          <path d="M -40 -38 L -30 -100 Q 0 -108 30 -100 L 40 -38 Q 0 -54 -40 -38 Z" fill={h ?? "#A8242E"} />
          {dark("M 14 -104 Q 24 -103 30 -100 L 40 -38 Q 32 -42 20 -45 Z")}
          <path d="M 0 -104 Q 40 -100 44 -64" stroke="#24222E" strokeWidth={4} fill="none" />
          <path d="M 38 -66 H 50 L 52 -44 H 36 Z" fill="#24222E" />
        </g>
      );
    case "ushanka":
      return (
        <g>
          <path d="M -52 -40 Q -54 -92 0 -94 Q 54 -92 52 -40 Z" fill={h ?? "#5E6A4A"} />
          <path d="M -62 -70 Q 0 -90 62 -70 L 60 -30 Q 0 -50 -60 -30 Z" fill="#8A6E52" />
          <path d="M -62 -44 Q -78 24 -58 46 Q -40 36 -44 -24 Z M 62 -44 Q 78 24 58 46 Q 40 36 44 -24 Z" fill="#7A5E44" />
        </g>
      );
    case "bikeHelmet":
      return (
        <g>
          <path d="M -58 -28 Q -64 -96 0 -98 Q 64 -96 58 -28 Q 0 -48 -58 -28 Z" fill={h ?? "#3FA7D6"} />
          {[-30, 0, 30].map((x) => (
            <path key={x} d={`M ${x - 8} -46 Q ${x * 0.8} -96 ${x + 8} -46 Z`} fill="#1E2A3A" opacity={0.6} />
          ))}
          <path d="M -52 -26 L -30 50 M 52 -26 L 32 50" stroke="#2B2E3A" strokeWidth={5} />
        </g>
      );
    case "bunnyEars":
      return (
        <g>
          {[-1, 1].map((k) => (
            <g key={k} transform={`translate(${k * 26} -60) rotate(${k * 12})`}>
              <path d="M -16 10 Q -24 -90 0 -104 Q 24 -90 16 10 Z" fill={h ?? "#F4F0F4"} />
              <path d="M -8 4 Q -12 -70 0 -84 Q 12 -70 8 4 Z" fill="#F4A8B8" />
            </g>
          ))}
          <path d="M -50 -30 Q -44 -68 0 -70 Q 44 -68 50 -30" stroke="#2B2430" strokeWidth={7} fill="none" />
        </g>
      );
    case "halo":
      return <ellipse cy={-108} rx={48} ry={13} fill="none" stroke="#FFD94A" strokeWidth={11} />;
    case "horns":
      return (
        <g>
          <path d="M -44 -42 Q -84 -60 -70 -112 Q -56 -84 -22 -62 Z M 44 -42 Q 84 -60 70 -112 Q 56 -84 22 -62 Z" fill={h ?? "#8E1D1F"} />
        </g>
      );
    case "armyHelmet":
      return (
        <g>
          <path d="M -62 -26 Q -64 -98 0 -100 Q 64 -98 62 -26 Q 0 -46 -62 -26 Z" fill={h ?? "#5E6A42"} />
          {[
            [-34, -62, 18],
            [8, -80, 16],
            [36, -52, 14],
            [-4, -52, 11],
          ].map(([x, y, r]) => (
            <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.6} fill={shade(h ?? "#5E6A42", 0.75)} />
          ))}
          <path d="M -56 -26 L -38 48 M 56 -26 L 40 48" stroke="#3A4228" strokeWidth={6} />
        </g>
      );
    case "sweatband":
      return <path d="M -52 -26 Q 0 -52 52 -26 L 53 -42 Q 0 -68 -53 -42 Z" fill={h ?? "#F25F4A"} />;
    case "plateHelm":
      return (
        <g>
          <path
            fillRule="evenodd"
            d={`M -58 -10 Q -62 56 -34 78 L 34 78 Q 62 56 58 -10 Q 52 -76 0 -80 Q -52 -76 -58 -10 Z M -38 -22 H 46 V 12 H -38 Z`}
            fill="#AEB8C4"
          />
          <path fillRule="evenodd" d="M 14 -79 Q 54 -70 58 -10 Q 62 56 34 78 L 14 78 L 14 12 H 46 V -22 H 14 Z" fill="#8792A0" />
          <path d="M -4 -80 V -26 M 0 18 V 74" stroke="#D9A441" strokeWidth={8} />
          {[-26, -14, 18, 30].map((x) => (
            <circle key={x} cx={x} cy={40} r={4} fill="#3A4250" />
          ))}
          <path d="M -4 -80 Q -60 -130 -92 -88 Q -50 -96 -4 -72 Z" fill={h ?? "#C8344A"} />
        </g>
      );
    default:
      return null;
  }
};

/* ---------------------------------------------------------------- outfits */
export const extraOutfit = (look: Look, sy: number, hy: number): React.ReactNode => {
  const t = look.top;
  const ts = look.topShade;
  const tr = look.trim ?? "#E0B04A";
  const b = look.bottom;
  const body = (c: string) => (
    <path
      d={`M -66 ${sy + 12} Q -66 ${sy} -50 ${sy - 4} L 50 ${sy - 4} Q 66 ${sy} 66 ${sy + 12} L 56 ${hy + 8} L -56 ${hy + 8} Z`}
      fill={c}
    />
  );
  const side = (o = 0.16) => (
    <path d={`M 20 ${sy - 4} L 50 ${sy - 4} Q 66 ${sy} 66 ${sy + 12} L 56 ${hy + 8} L 28 ${hy + 8} Z`} fill="#000" opacity={o} />
  );
  const vneck = (c: string, w = 20, dn = 34) => <path d={`M ${-w} ${sy - 6} L ${w} ${sy - 6} L 0 ${sy + dn} Z`} fill={c} />;
  switch (look.outfit) {
    case "dress":
      return (
        <g>
          <path d={`M -54 ${hy - 14} L 54 ${hy - 14} L 88 -84 Q 0 -66 -88 -84 Z`} fill={t} />
          <path d={`M 22 ${hy - 14} L 54 ${hy - 14} L 88 -84 Q 66 -78 44 -76 Z`} fill={ts} />
          <path d={`M -34 ${hy} L -46 -76 M 4 ${hy} L 6 -72`} stroke={ts} strokeWidth={5} />
          <path d={`M -57 ${hy - 14} L 57 ${hy - 14} L 57 ${hy} L -57 ${hy} Z`} fill={tr} />
          {vneck(look.skinShade, 24, 26)}
          <path d="M -88 -84 Q 0 -66 88 -84 L 86 -94 Q 0 -76 -86 -94 Z" fill={tr} />
        </g>
      );
    case "gown":
      return (
        <g>
          <path d={`M -56 ${hy - 20} L 56 ${hy - 20} L 112 -12 Q 0 10 -112 -12 Z`} fill={t} />
          <path d={`M 24 ${hy - 20} L 56 ${hy - 20} L 112 -12 Q 80 -4 48 -2 Z`} fill={ts} />
          <path d={`M -14 ${hy - 18} L 14 ${hy - 18} L 40 0 Q 0 5 -40 0 Z`} fill={tr} opacity={0.9} />
          <path d={`M -34 ${sy - 6} Q 0 ${sy + 40} 34 ${sy - 6} Z`} fill={look.skin} />
          <path d={`M -40 ${sy - 6} Q 0 ${sy + 50} 40 ${sy - 6}`} stroke={tr} strokeWidth={7} fill="none" />
          <path d={`M -58 ${hy - 22} L 58 ${hy - 22} L 58 ${hy - 8} L -58 ${hy - 8} Z`} fill={tr} />
        </g>
      );
    case "hoodie":
      return (
        <g>
          <path d={`M -58 ${hy - 8} H 58 V ${hy + 12} H -58 Z`} fill={ts} />
          <path d={`M -52 ${sy + 4} Q -40 ${sy + 44} 0 ${sy + 46} Q 40 ${sy + 44} 52 ${sy + 4} Q 0 ${sy - 30} -52 ${sy + 4} Z`} fill={ts} />
          <path d={`M -30 ${sy} Q 0 ${sy + 34} 30 ${sy} Q 0 ${sy - 16} -30 ${sy} Z`} fill={shade(t, 0.5)} />
          <path d={`M -14 ${sy + 34} V ${sy + 72} M 14 ${sy + 34} V ${sy + 66}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
          <path d={`M -34 ${hy - 8} L -24 ${hy - 46} H 24 L 34 ${hy - 8} Z`} fill={ts} />
        </g>
      );
    case "labcoat": {
      const c = look.jacket?.color ?? "#F4F6F8";
      const cs = look.jacket?.shade ?? "#CBD3DB";
      return (
        <g>
          {[-1, 1].map((k) => (
            <path
              key={k}
              d={`M ${k * 66} ${sy + 8} Q ${k * 60} ${sy - 4} ${k * 46} ${sy - 4} L ${k * 16} ${sy - 4} L ${k * 14} ${hy} L ${k * 20} -86 Q ${k * 52} -80 ${k * 76} -90 L ${k * 57} ${hy} Z`}
              fill={k < 0 ? c : cs}
            />
          ))}
          <path
            d={`M -16 ${sy - 4} L -14 ${sy + 60} L -36 ${sy + 30} Z M 16 ${sy - 4} L 14 ${sy + 60} L 36 ${sy + 30} Z`}
            fill={cs}
            stroke="#9AA6B2"
            strokeWidth={2}
          />
          <rect x={-50} y={sy + 62} width={24} height={26} rx={3} fill={cs} />
          <path d={`M -44 ${sy + 54} V ${sy + 70} M -36 ${sy + 56} V ${sy + 70}`} stroke={tr} strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    }
    case "scrubs":
      return (
        <g>
          {vneck(look.skin, 20, 34)}
          <path d={`M -22 ${sy - 6} L 0 ${sy + 36} L 22 ${sy - 6}`} stroke={ts} strokeWidth={8} fill="none" />
          <path d={`M -57 ${hy + 4} L 57 ${hy + 4} L 62 ${hy + 36} H -62 Z`} fill={t} />
          <rect x={-46} y={sy + 50} width={30} height={30} rx={4} fill={ts} />
        </g>
      );
    case "overalls":
      return (
        <g>
          <path d={`M -36 ${sy + 46} H 36 L 44 ${hy - 14} H 57 V ${hy + 16} H -57 V ${hy - 14} H -44 Z`} fill={b} />
          <path d={`M 16 ${sy + 46} H 36 L 44 ${hy - 14} H 57 V ${hy + 16} H 24 Z`} fill="#000" opacity={0.15} />
          <path d={`M -32 ${sy + 50} L -40 ${sy - 4} M 32 ${sy + 50} L 40 ${sy - 4}`} stroke={b} strokeWidth={13} />
          <circle cx={-31} cy={sy + 52} r={6} fill={tr} />
          <circle cx={31} cy={sy + 52} r={6} fill={tr} />
          <rect x={-20} y={sy + 66} width={40} height={30} rx={5} fill="#000" opacity={0.18} />
        </g>
      );
    case "spacesuit":
      return (
        <g>
          <path d={`M -58 ${sy} Q 0 ${sy + 26} 58 ${sy} L 54 ${sy + 16} Q 0 ${sy + 40} -54 ${sy + 16} Z`} fill={tr} />
          <rect x={-36} y={sy + 46} width={72} height={48} rx={8} fill="#C9D2DC" />
          <circle cx={-20} cy={sy + 62} r={7} fill="#E8322A" />
          <circle cx={0} cy={sy + 62} r={7} fill="#F4C64E" />
          <circle cx={20} cy={sy + 62} r={7} fill="#4FB06A" />
          <rect x={-26} y={sy + 76} width={52} height={10} rx={4} fill="#2B3A52" />
          <path d={`M -57 ${hy - 6} H 57 V ${hy + 8} H -57 Z`} fill={tr} />
          <path d={`M 36 ${sy + 70} Q 74 ${sy + 74} 62 ${hy}`} stroke="#8E9AA8" strokeWidth={8} fill="none" />
        </g>
      );
    case "plate":
      return (
        <g>
          <path d={`M -57 ${hy - 6} L 57 ${hy - 6} L 74 -108 L 26 -120 L 0 -104 L -26 -120 L -74 -108 Z`} fill="#8E99A6" />
          <path d={`M 0 ${hy} V -104 M -56 ${hy + 34} H 56`} stroke="#6B7684" strokeWidth={5} />
          {body("#B9C3CE")}
          {side(0.18)}
          <path
            d={`M 0 ${sy + 6} V ${hy - 10} M -48 ${sy + 70} Q 0 ${sy + 100} 48 ${sy + 70}`}
            stroke="#8E99A6"
            strokeWidth={6}
            fill="none"
          />
          <ellipse cx={-64} cy={sy + 14} rx={26} ry={24} fill="#C9D2DC" />
          <ellipse cx={64} cy={sy + 14} rx={26} ry={24} fill="#96A2B0" />
          <path d={`M -58 ${hy - 12} H 58 V ${hy + 2} H -58 Z`} fill={tr} />
          <path d={`M -14 ${sy + 24} H 14 L 10 ${sy + 54} L 0 ${sy + 62} L -10 ${sy + 54} Z`} fill={look.cape ?? tr} />
        </g>
      );
    case "kimono":
      return (
        <g>
          <path d={`M -30 ${sy - 6} L 4 ${sy + 70} L 12 -12 L 40 -12 L 30 ${sy - 6} Z`} fill={ts} opacity={0.5} />
          <path d={`M -30 ${sy - 8} L 14 ${hy - 40} M 30 ${sy - 8} L -8 ${sy + 60}`} stroke="#F6F0E2" strokeWidth={13} fill="none" />
          <path d={`M -40 ${sy - 6} L 6 ${hy - 40} M 40 ${sy - 6} L -4 ${sy + 70}`} stroke={tr} strokeWidth={7} fill="none" />
          <path d={`M -62 ${hy - 44} L 62 ${hy - 44} L 66 ${hy + 4} L -66 ${hy + 4} Z`} fill={tr} />
          <path d={`M -63 ${hy - 24} L 64 ${hy - 24}`} stroke="#F6F0E2" strokeWidth={7} />
          {look.bottomStyle !== "robe"
            ? null
            : [
                [-52, -120],
                [44, -90],
                [-30, -60],
                [66, -50],
              ].map(([x, y]) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <circle key={i} cx={Math.cos(i * 1.257) * 8} cy={Math.sin(i * 1.257) * 8} r={6} fill="#F6F0E2" opacity={0.85} />
                  ))}
                  <circle r={4} fill={tr} />
                </g>
              ))}
        </g>
      );
    case "hero":
      return (
        <g>
          <path d={`M -56 ${hy - 8} H 56 L 50 ${hy + 22} L 0 ${hy + 48} L -50 ${hy + 22} Z`} fill={tr} />
          <path d={`M -57 ${hy - 14} H 57 V ${hy + 2} H -57 Z`} fill="#F4C64E" />
          <path d={`M -34 ${sy + 24} L 34 ${sy + 24} L 40 ${sy + 48} L 0 ${sy + 92} L -40 ${sy + 48} Z`} fill="#F4C64E" />
          <path d={`M 8 ${sy + 30} L -14 ${sy + 60} H 0 L -8 ${sy + 82} L 18 ${sy + 50} H 4 Z`} fill={tr} />
        </g>
      );
    case "stripes":
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${-64 + i * 2} ${sy + 14 + i * 26} L ${64 - i * 2} ${sy + 14 + i * 26}`} stroke={tr} strokeWidth={12} />
          ))}
          {side(0.1)}
          <path d={`M -57 ${hy - 6} H 57 V ${hy + 8} H -57 Z`} fill="#4A3020" />
        </g>
      );
    case "jersey":
      return (
        <g>
          <path d={`M -24 ${sy - 6} Q 0 ${sy + 24} 24 ${sy - 6}`} stroke={tr} strokeWidth={9} fill="none" />
          <path d={`M -57 ${hy + 2} L 57 ${hy + 2} L 60 ${hy + 24} H -60 Z`} fill={t} />
          <text x={0} y={hy - 24} textAnchor="middle" fontFamily="Impact, sans-serif" fontWeight={900} fontSize={72} fill={tr}>
            7
          </text>
          <path d={`M -64 ${sy + 20} L -54 ${hy + 4} M 64 ${sy + 20} L 54 ${hy + 4}`} stroke={tr} strokeWidth={8} />
        </g>
      );
    case "sari":
      return (
        <g>
          <path d={`M 24 ${sy} L 70 ${sy} L 92 -14 L 34 -14 Z`} fill={ts} opacity={0.6} />
          <path d={`M 66 ${sy + 2} L 24 ${sy - 6} L -62 ${hy - 6} L -84 -60 L -20 -40 L 30 ${hy} L 70 ${sy + 40} Z`} fill={tr} />
          <path d={`M 24 ${sy - 6} L -62 ${hy - 6} L -84 -60`} stroke="#F4C64E" strokeWidth={8} fill="none" />
          <path d="M -92 -14 L 92 -14 L 90 -32 L -90 -32 Z" fill="#F4C64E" />
        </g>
      );
    case "vest":
      return (
        <g>
          <path
            d={`M -50 ${sy - 4} L -14 ${sy - 4} L 0 ${sy + 56} L 14 ${sy - 4} L 50 ${sy - 4} L 57 ${hy + 6} L 18 ${hy + 22} L 0 ${hy + 6} L -18 ${hy + 22} L -57 ${hy + 6} Z`}
            fill={tr}
          />
          <path
            d={`M 14 ${sy - 4} L 50 ${sy - 4} L 57 ${hy + 6} L 18 ${hy + 22} L 0 ${hy + 6} V ${sy + 56} Z`}
            fill="#000"
            opacity={0.15}
          />
          {[0, 1, 2].map((i) => (
            <circle key={i} cy={sy + 74 + i * 22} r={4.5} fill="#F4C64E" />
          ))}
        </g>
      );
    case "bomber":
      return (
        <g>
          <path d={`M -18 ${sy - 4} H 18 L 12 ${hy + 6} H -12 Z`} fill={look.jacket ? t : "#F2F2F2"} />
          <path d={`M -58 ${hy - 8} H 58 V ${hy + 12} H -58 Z`} fill={tr} />
          <path
            d={`M -40 ${sy - 6} L -14 ${sy + 30} L -12 ${hy + 4} M 40 ${sy - 6} L 14 ${sy + 30} L 12 ${hy + 4}`}
            stroke={tr}
            strokeWidth={8}
            fill="none"
          />
        </g>
      );
    case "poncho":
      return (
        <g>
          <path d={`M -40 ${sy - 8} L 40 ${sy - 8} L 104 ${hy + 24} L 0 ${hy + 78} L -104 ${hy + 24} Z`} fill={look.cape ?? t} />
          <path d={`M 20 ${sy - 8} L 40 ${sy - 8} L 104 ${hy + 24} L 40 ${hy + 58} Z`} fill="#000" opacity={0.15} />
          <path d={`M -80 ${hy - 24} L 0 ${hy + 24} L 80 ${hy - 24}`} stroke={tr} strokeWidth={13} fill="none" />
          <path d={`M -92 ${hy} L 0 ${hy + 50} L 92 ${hy}`} stroke="#F6F0E2" strokeWidth={7} strokeDasharray="12 9" fill="none" />
        </g>
      );
    case "tuxedo":
      return (
        <g>
          <path d={`M -26 ${sy - 4} H 26 L 10 ${hy - 6} H -10 Z`} fill="#fff" />
          <path
            d={`M -26 ${sy - 6} Q -44 ${sy + 40} -8 ${hy - 10} Z M 26 ${sy - 6} Q 44 ${sy + 40} 8 ${hy - 10} Z`}
            fill={shade(look.jacket?.color ?? t, 0.6)}
          />
          {[0, 1, 2].map((i) => (
            <circle key={i} cy={sy + 44 + i * 22} r={4} fill="#24222E" />
          ))}
          <path d={`M 0 ${sy + 10} L -20 ${sy} V ${sy + 20} Z M 0 ${sy + 10} L 20 ${sy} V ${sy + 20} Z`} fill={tr} />
        </g>
      );
    case "raincoat":
      return (
        <g>
          <path d={`M -57 ${hy - 6} H 57 L 82 -92 Q 0 -78 -82 -92 Z`} fill={t} />
          <path d={`M 20 ${hy - 6} H 57 L 82 -92 Q 60 -86 34 -84 Z`} fill={ts} />
          <path d={`M 0 ${sy} V -82`} stroke={ts} strokeWidth={7} />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={-11} cy={sy + 36 + i * 38} r={5.5} fill={tr} />
          ))}
          <path d={`M -44 ${sy - 4} Q 0 ${sy + 34} 44 ${sy - 4} Q 0 ${sy - 24} -44 ${sy - 4} Z`} fill={ts} />
        </g>
      );
    case "turtleneck":
      return (
        <g>
          <rect x={-24} y={sy - 24} width={48} height={32} rx={10} fill={ts} />
          <path d={`M -22 ${sy - 12} H 22`} stroke={t} strokeWidth={5} />
          {[-40, -20, 0, 20, 40].map((x) => (
            <path key={x} d={`M ${x} ${sy + 16} V ${hy + 4}`} stroke={ts} strokeWidth={4} opacity={0.6} />
          ))}
        </g>
      );
    case "judgeRobe":
      return (
        <g>
          <path d={`M 24 ${sy} L 70 ${sy} L 92 -14 L 34 -14 Z`} fill={ts} />
          <path d={`M -58 ${sy - 2} L -16 ${sy - 6} L -10 -14 L -30 -14 Z M 58 ${sy - 2} L 16 ${sy - 6} L 10 -14 L 30 -14 Z`} fill={tr} />
          <path d={`M -16 ${sy - 6} H 16 L 0 ${sy + 34} Z`} fill="#fff" />
        </g>
      );
    case "hiVis":
      return (
        <g>
          {body(tr)}
          {side(0.12)}
          <path d={`M -18 ${sy - 6} H 18 L 8 ${hy + 8} H -8 Z`} fill={t} />
          <path d={`M -40 ${sy - 4} L -38 ${hy + 8} M 40 ${sy - 4} L 38 ${hy + 8}`} stroke="#E8EEF2" strokeWidth={12} />
          <path d={`M -60 ${hy - 40} H -10 M 10 ${hy - 40} H 60`} stroke="#E8EEF2" strokeWidth={12} />
        </g>
      );
    case "chefJacket":
      return (
        <g>
          <path d={`M -57 ${hy} H 57 L 66 -120 Q 0 -108 -66 -120 Z`} fill={t} />
          <path
            d={`M -24 ${sy - 6} L 20 ${sy + 30} L 16 ${hy + 60} M 24 ${sy - 6} L 4 ${sy + 16}`}
            stroke={ts}
            strokeWidth={6}
            fill="none"
          />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <circle cx={-22} cy={sy + 40 + i * 26} r={5} fill={tr} />
              <circle cx={2} cy={sy + 40 + i * 26} r={5} fill={tr} />
            </g>
          ))}
          <path d={`M -26 ${sy - 10} Q 0 ${sy + 22} 26 ${sy - 10} L 12 ${sy + 28} L -10 ${sy + 24} Z`} fill={tr} />
        </g>
      );
    case "bones":
      return (
        <g>
          <path d={`M 0 ${sy + 6} V ${hy - 4}`} stroke="#F2EEE2" strokeWidth={12} strokeDasharray="14 5" />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M ${-44 + i * 4} ${sy + 30 + i * 20} Q ${-40 + i * 4} ${sy + 12 + i * 20} 0 ${sy + 18 + i * 20} Q ${40 - i * 4} ${sy + 12 + i * 20} ${44 - i * 4} ${sy + 30 + i * 20}`}
              stroke="#F2EEE2"
              strokeWidth={9}
              fill="none"
              strokeLinecap="round"
            />
          ))}
          <path
            d={`M -40 ${hy - 12} Q -44 ${hy + 16} -16 ${hy + 12} Q 0 ${hy + 2} 16 ${hy + 12} Q 44 ${hy + 16} 40 ${hy - 12} Q 0 ${hy + 2} -40 ${hy - 12} Z`}
            fill="#F2EEE2"
          />
        </g>
      );
    case "circuit":
      return (
        <g>
          <rect x={-40} y={sy + 22} width={80} height={62} rx={12} fill={shade(t, 0.6)} />
          <circle cx={-18} cy={sy + 44} r={9} fill="#6FE0E8" />
          <circle cx={8} cy={sy + 44} r={6} fill="#F4C64E" />
          <circle cx={26} cy={sy + 44} r={6} fill="#E8553E" />
          <path
            d={`M -28 ${sy + 66} h 14 l 6 -10 l 8 18 l 8 -12 h 18`}
            stroke="#8AF0C8"
            strokeWidth={4}
            fill="none"
            strokeLinejoin="round"
          />
          {[-46, 46].map((x) => [sy + 12, hy - 8].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill={ts} />))}
          <path d={`M -57 ${hy - 2} H 57`} stroke={ts} strokeWidth={10} />
        </g>
      );
    default:
      return null;
  }
};

/* ------------------------------------------------------------ accessories */
export const BackExtras: React.FC<{ list: Extra[]; sy: number; hy: number; frame: number }> = ({ list, sy, hy, frame }) => (
  <g>
    {list.map((e) => {
      switch (e) {
        case "backpack":
          return (
            <g key={e}>
              <rect x={-82} y={sy + 6} width={164} height={150} rx={40} fill="#3F6B8E" />
              <rect x={-82} y={sy + 90} width={164} height={66} rx={24} fill="#2F5270" />
            </g>
          );
        case "wings":
          return (
            <g key={e}>
              {[-1, 1].map((k) => (
                <g key={k} transform={`translate(${k * 40} ${sy + 30}) scale(${k} 1) rotate(${Math.sin(frame * 0.08) * 6})`}>
                  <path d="M 0 0 Q 60 -96 170 -110 Q 160 -66 140 -48 Q 152 -30 122 -6 Q 126 18 92 30 Q 80 62 0 50 Z" fill="#fff" />
                  <path d="M 0 30 Q 70 20 122 -6 Q 126 18 92 30 Q 80 62 0 50 Z" fill="#D9E2F0" />
                </g>
              ))}
            </g>
          );
        case "quiver":
          return (
            <g key={e} transform={`translate(-34 ${sy + 20}) rotate(-24)`}>
              <rect x={-18} y={-20} width={36} height={130} rx={12} fill="#7A4B28" />
              {[-9, 2, 11].map((x, i) => (
                <g key={x}>
                  <rect x={x - 2} y={-70 - i * 6} width={4} height={60} fill="#D9C49A" />
                  <path d={`M ${x} ${-86 - i * 6} l 8 18 h -16 Z`} fill={["#C8344A", "#2FA06A", "#F4C64E"][i]} />
                </g>
              ))}
            </g>
          );
        case "jetpack":
          return (
            <g key={e}>
              {[-1, 1].map((k) => (
                <g key={k} transform={`translate(${k * 58} ${sy + 20})`}>
                  <rect x={-24} y={0} width={48} height={120} rx={22} fill="#C3CBD4" />
                  <path d="M -24 24 A 24 24 0 0 1 24 24 Z" fill="#E8553E" />
                  <path d={`M -14 120 L 0 ${172 + Math.sin(frame * 0.7 + k) * 14} L 14 120 Z`} fill="#FF9F2E" />
                </g>
              ))}
              <rect x={-50} y={hy - 60} width={100} height={20} fill="#8792A0" />
            </g>
          );
        default:
          return null;
      }
    })}
  </g>
);
export const BodyExtras: React.FC<{ list: Extra[]; sy: number; hy: number; look: Look }> = ({ list, sy, hy, look }) => {
  const tr = look.accent ?? "#C8344A";
  return (
    <g>
      {list.map((e) => {
        switch (e) {
          case "scarf":
            return (
              <g key={e}>
                <path d={`M -40 ${sy - 14} Q 0 ${sy + 16} 40 ${sy - 14} L 44 ${sy + 12} Q 0 ${sy + 40} -44 ${sy + 12} Z`} fill={tr} />
                <path d={`M 12 ${sy + 16} L 40 ${sy + 12} L 46 ${sy + 92} L 18 ${sy + 94} Z`} fill={shade(tr, 0.82)} />
                <path d={`M 17 ${sy + 70} L 45 ${sy + 68}`} stroke="#fff" strokeOpacity={0.7} strokeWidth={6} />
              </g>
            );
          case "stethoscope":
            return (
              <g key={e}>
                <path
                  d={`M -28 ${sy - 10} Q -34 ${sy + 50} 0 ${sy + 58} Q 34 ${sy + 50} 28 ${sy - 10}`}
                  stroke="#2B3A52"
                  strokeWidth={7}
                  fill="none"
                />
                <path d={`M 0 ${sy + 58} V ${sy + 78}`} stroke="#2B3A52" strokeWidth={7} />
                <circle cy={sy + 88} r={12} fill="#C9D2DC" />
                <circle cy={sy + 88} r={6} fill="#8792A0" />
              </g>
            );
          case "necklace":
            return (
              <g key={e}>
                <path d={`M -26 ${sy - 6} Q 0 ${sy + 40} 26 ${sy - 6}`} stroke="#F4C64E" strokeWidth={5} fill="none" />
                <path d={`M 0 ${sy + 16} l 10 12 l -10 14 l -10 -14 Z`} fill={tr} />
              </g>
            );
          case "pearls":
            return (
              <g key={e}>
                {[-26, -19, -10, 0, 10, 19, 26].map((x) => (
                  <circle key={x} cx={x} cy={sy + 16 - (x * x) / 42} r={6} fill="#FBF6EC" stroke="#D9CDB8" strokeWidth={1.5} />
                ))}
              </g>
            );
          case "medal":
            return (
              <g key={e}>
                <path d={`M -26 ${sy - 6} L 0 ${sy + 60} L 26 ${sy - 6}`} stroke={tr} strokeWidth={9} fill="none" />
                <circle cy={sy + 72} r={17} fill="#F4C64E" />
                <circle cy={sy + 72} r={10} fill="#D69F2C" />
              </g>
            );
          case "medals":
            return (
              <g key={e}>
                {[0, 1, 2].map((i) => (
                  <g key={i} transform={`translate(${-44 + i * 15} ${sy + 40})`}>
                    <rect x={-6} y={-8} width={12} height={14} fill={["#C8344A", "#2F6FB0", "#4FA05A"][i]} />
                    <circle cy={13} r={7} fill="#F4C64E" />
                  </g>
                ))}
              </g>
            );
          case "sash":
            return <path key={e} d={`M -58 ${sy + 2} L -32 ${sy - 6} L 58 ${hy - 12} L 54 ${hy + 12} Z`} fill={tr} />;
          case "bowtie":
            return (
              <g key={e}>
                <path d={`M 0 ${sy + 8} L -24 ${sy - 4} V ${sy + 20} Z M 0 ${sy + 8} L 24 ${sy - 4} V ${sy + 20} Z`} fill={tr} />
                <circle cy={sy + 8} r={6} fill={shade(tr, 0.7)} />
              </g>
            );
          case "satchel":
            return (
              <g key={e}>
                <path d={`M -44 ${sy - 4} L 60 ${hy + 4}`} stroke="#5E3A22" strokeWidth={9} />
                <rect x={36} y={hy - 6} width={56} height={52} rx={9} fill="#8A5A32" />
                <path d={`M 36 ${hy + 2} Q 64 ${hy + 34} 92 ${hy + 2} L 92 ${hy - 6} H 36 Z`} fill="#6E4524" />
              </g>
            );
          case "lanyard":
            return (
              <g key={e}>
                <path d={`M -22 ${sy - 6} L -4 ${sy + 64} L 22 ${sy - 6}`} stroke={tr} strokeWidth={5} fill="none" />
                <rect x={-22} y={sy + 62} width={36} height={46} rx={5} fill="#fff" />
                <circle cx={-4} cy={sy + 78} r={8} fill="#8792A0" />
                <rect x={-15} y={sy + 92} width={22} height={6} rx={2} fill="#8792A0" />
              </g>
            );
          case "camera":
            return (
              <g key={e}>
                <path d={`M -26 ${sy - 6} L -30 ${sy + 60} M 26 ${sy - 6} L 30 ${sy + 60}`} stroke="#2B2430" strokeWidth={6} />
                <rect x={-38} y={sy + 56} width={76} height={48} rx={9} fill="#33323E" />
                <circle cy={sy + 80} r={19} fill="#8792A0" />
                <circle cy={sy + 80} r={12} fill="#2B4A6A" />
                <rect x={18} y={sy + 48} width={16} height={10} fill="#C8344A" />
              </g>
            );
          case "whistle":
            return (
              <g key={e}>
                <path d={`M -20 ${sy - 6} L 0 ${sy + 48} L 20 ${sy - 6}`} stroke={tr} strokeWidth={4} fill="none" />
                <circle cy={sy + 56} r={10} fill="#C9D2DC" />
                <rect x={0} y={sy + 46} width={20} height={9} rx={3} fill="#C9D2DC" />
              </g>
            );
          case "bandolier":
            return (
              <g key={e}>
                <path d={`M -56 ${sy} L 56 ${hy}`} stroke="#5E3A22" strokeWidth={20} />
                {[0.15, 0.32, 0.49, 0.66, 0.83].map((k) => (
                  <rect
                    key={k}
                    x={-56 + 112 * k - 5}
                    y={sy + (hy - sy) * k - 13}
                    width={10}
                    height={24}
                    rx={4}
                    fill="#D9A441"
                    transform={`rotate(-40 ${-56 + 112 * k} ${sy + (hy - sy) * k})`}
                  />
                ))}
              </g>
            );
          case "jabot":
            return (
              <g key={e}>
                <path
                  d={`M -16 ${sy - 10} H 16 L 26 ${sy + 60} Q 13 ${sy + 48} 0 ${sy + 62} Q -13 ${sy + 48} -26 ${sy + 60} Z`}
                  fill="#fff"
                />
                <path
                  d={`M -10 ${sy + 12} Q 0 ${sy + 20} 10 ${sy + 12} M -15 ${sy + 32} Q 0 ${sy + 42} 15 ${sy + 32}`}
                  stroke="#D5D0C6"
                  strokeWidth={4}
                  fill="none"
                />
              </g>
            );
          case "clerical":
            return (
              <g key={e}>
                <rect x={-24} y={sy - 16} width={48} height={16} rx={5} fill="#1C1C24" />
                <rect x={-9} y={sy - 16} width={18} height={16} fill="#fff" />
              </g>
            );
          case "redCross":
            return <path key={e} d={`M -44 ${sy + 34} h 9 v 9 h 9 v 9 h -9 v 9 h -9 v -9 h -9 v -9 h 9 Z`} fill="#D8322E" />;
          case "parrot":
            return (
              <g key={e} transform={`translate(-74 ${sy - 2})`}>
                <path d="M -12 -6 L -30 44 L -8 34 Z" fill="#2F6FB0" />
                <path d="M -22 -40 Q -26 6 0 6 Q 22 2 18 -40 Q 16 -72 -4 -72 Q -22 -70 -22 -40 Z" fill="#D8322E" />
                <path d="M -22 -40 Q -30 0 -8 8 Q -2 -22 -22 -40 Z" fill="#F4C64E" />
                <path d="M 14 -62 Q 32 -58 22 -40 L 10 -48 Z" fill="#33353F" />
                <circle cx={4} cy={-56} r={7} fill="#fff" />
                <circle cx={6} cy={-56} r={4} fill="#1E1A1A" />
              </g>
            );
          case "backpack":
            return (
              <path
                key={e}
                d={`M -46 ${sy - 4} L -48 ${hy - 20} M 46 ${sy - 4} L 48 ${hy - 20}`}
                stroke="#2F5270"
                strokeWidth={13}
                strokeLinecap="round"
              />
            );
          default:
            return null;
        }
      })}
    </g>
  );
};
/** x is the face centre (faces look slightly to the right). */
export const FaceExtras: React.FC<{ list: Extra[]; x: number; look: Look; under?: boolean }> = ({ list, x, look, under }) => (
  <g>
    {list.map((e) => {
      const ink = look.skinShade;
      if (under) {
        if (e === "freckles")
          return (
            <g key={e} fill={shade(ink, 0.85)}>
              {[
                [-34, 12],
                [-26, 17],
                [-20, 10],
                [26, 12],
                [33, 17],
                [38, 10],
              ].map(([a, b]) => (
                <circle key={a} cx={x + a} cy={b} r={2.6} />
              ))}
            </g>
          );
        if (e === "bandit")
          return (
            <path
              key={e}
              d={`M -50 -26 Q ${x} -32 51 -26 L 51 6 Q ${x + 22} 18 ${x} 2 Q ${x - 22} 18 -50 6 Z`}
              fill={look.accent ?? "#24262E"}
            />
          );
        if (e === "wrinkles")
          return (
            <path
              key={e}
              d={`M ${x - 24} -40 Q ${x} -45 ${x + 24} -40 M ${x - 37} 8 q 6 7 14 5 M ${x + 24} 13 q 8 1 13 -5 M ${x - 24} 20 q -6 8 -3 16 M ${x + 24} 20 q 6 8 3 16`}
              stroke={ink}
              strokeWidth={3}
              fill="none"
              strokeLinecap="round"
            />
          );
        if (e === "stubble")
          return (
            <path
              key={e}
              d="M -46 12 Q -42 58 0 58 Q 42 58 46 12 Q 34 14 24 18 Q 5 10 -14 18 Q -30 16 -46 12 Z"
              fill={look.hair}
              opacity={0.28}
            />
          );
        if (e === "paint")
          return (
            <path
              key={e}
              d={`M ${x - 40} 8 L ${x - 14} 12 M ${x - 40} 17 L ${x - 16} 20 M ${x + 14} 12 L ${x + 40} 8 M ${x + 16} 20 L ${x + 40} 17`}
              stroke={look.accent ?? "#C8344A"}
              strokeWidth={6}
              strokeLinecap="round"
            />
          );
        if (e === "stitches")
          return (
            <path
              key={e}
              d="M -40 -40 L -14 -28 M -36 -46 l -2 13 M -28 -42 l -2 13 M -20 -39 l -2 13"
              stroke="#2B2430"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
          );
        return null;
      }
      switch (e) {
        case "earrings":
          return (
            <g key={e}>
              <circle cx={-52} cy={20} r={6.5} fill="#F4C64E" />
              <circle cx={52} cy={20} r={6.5} fill="#F4C64E" />
            </g>
          );
        case "headset":
          return (
            <g key={e}>
              <path d="M -53 -2 Q -58 -78 0 -80 Q 58 -78 53 -2" stroke="#2B2E3A" strokeWidth={8} fill="none" />
              <rect x={-64} y={-14} width={20} height={36} rx={9} fill="#2B2E3A" />
              <path d={`M -54 20 Q -46 44 ${x - 14} 40`} stroke="#2B2E3A" strokeWidth={5} fill="none" />
              <circle cx={x - 13} cy={40} r={6} fill="#2B2E3A" />
            </g>
          );
        case "eyepatch":
          return (
            <g key={e}>
              <path d="M -50 -26 L 50 -14" stroke="#1C1A22" strokeWidth={6} />
              <path d={`M ${x + 3} -22 H ${x + 36} Q ${x + 36} 10 ${x + 19} 12 Q ${x + 2} 10 ${x + 3} -22 Z`} fill="#1C1A22" />
            </g>
          );
        case "monocle":
          return (
            <g key={e}>
              <circle cx={x + 19} cy={-6} r={18} fill="#BFE3FF" fillOpacity={0.25} stroke="#D9A441" strokeWidth={5} />
              <path d={`M ${x + 34} 6 Q 52 30 46 60`} stroke="#D9A441" strokeWidth={3} fill="none" />
            </g>
          );
        case "scar":
          return (
            <path
              key={e}
              d={`M ${x + 30} -38 L ${x + 27} -23 M ${x + 24} 11 L ${x + 20} 28 M ${x + 16} 18 l 12 3`}
              stroke={shade(ink, 0.75)}
              strokeWidth={4}
              strokeLinecap="round"
            />
          );
        case "bandage":
          return (
            <g key={e} transform={`translate(${x - 28} 16) rotate(-18)`}>
              <rect x={-15} y={-7} width={30} height={14} rx={6} fill="#F6E0C0" />
              <rect x={-5} y={-5} width={10} height={10} rx={2} fill="#E3C49A" />
            </g>
          );
        case "flower":
          return (
            <g key={e} transform="translate(-42 -48)">
              {[0, 1, 2, 3, 4].map((i) => (
                <circle key={i} cx={Math.cos(i * 1.257) * 12} cy={Math.sin(i * 1.257) * 12} r={9} fill={look.accent ?? "#F25F8C"} />
              ))}
              <circle r={7} fill="#FFD166" />
            </g>
          );
        case "pipe":
          return (
            <g key={e}>
              <path d={`M ${x + 8} 32 L ${x + 38} 40`} stroke="#4A2C18" strokeWidth={6} strokeLinecap="round" />
              <path d={`M ${x + 32} 24 H ${x + 54} V 42 Q ${x + 43} 54 ${x + 32} 42 Z`} fill="#6E3E22" />
            </g>
          );
        case "clownNose":
          return (
            <g key={e}>
              <circle cx={x} cy={8} r={13} fill="#E8322E" />
              <circle cx={x - 4} cy={4} r={4} fill="#fff" opacity={0.7} />
            </g>
          );
        case "feather":
          return <path key={e} d="M 30 -44 Q 34 -110 58 -132 Q 72 -96 42 -44 Z" fill={look.accent ?? "#F4F0E8"} />;
        case "mole":
          return <circle key={e} cx={x + 24} cy={30} r={3.5} fill="#4A2A20" />;
        case "fangs":
          return <path key={e} d={`M ${x - 11} 28 l 4 13 l 4 -12 Z M ${x + 3} 29 l 4 12 l 4 -13 Z`} fill="#fff" />;
        case "bolts":
          return (
            <g key={e}>
              {[-1, 1].map((k) => (
                <g key={k}>
                  <rect x={k * 58 - 12} y={26} width={24} height={9} fill="#8792A0" />
                  <rect x={k * 68 - 5} y={20} width={10} height={21} rx={3} fill="#AEB8C4" />
                </g>
              ))}
            </g>
          );
        default:
          return null;
      }
    })}
  </g>
);

/* --------------------------------------------------------- non-human heads */
/** Ears, horns and antennae that sit behind the face. */
export const SpeciesBack: React.FC<{ sp: Species; c: string; d: string }> = ({ sp, c, d }) => {
  const tri = (w: number, h: number, inner = "#F0A8B0") => (
    <g>
      {[-1, 1].map((k) => (
        <g key={k} transform={`scale(${k} 1)`}>
          <path d={`M 12 -48 L ${30 + w} ${-60 - h} L 54 -12 Z`} fill={c} />
          <path d={`M 24 -46 L ${28 + w} ${-48 - h * 0.8} L 46 -24 Z`} fill={inner} />
        </g>
      ))}
    </g>
  );
  const round = (r: number, inner: string, x = 42, y = -46) => (
    <g>
      {[-1, 1].map((k) => (
        <g key={k}>
          <circle cx={k * x} cy={y} r={r} fill={c} />
          <circle cx={k * x} cy={y + 2} r={r * 0.58} fill={inner} />
        </g>
      ))}
    </g>
  );
  switch (sp) {
    case "cat":
      return tri(16, 34);
    case "fox":
      return tri(20, 48, "#2B2430");
    case "wolf":
      return tri(14, 50, "#4A4A56");
    case "bear":
      return round(24, d);
    case "panda":
      return (
        <g>
          {[-1, 1].map((k) => (
            <circle key={k} cx={k * 44} cy={-46} r={24} fill="#2B2A32" />
          ))}
        </g>
      );
    case "lion":
      return (
        <g>
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2;
            return <ellipse key={i} cx={Math.cos(a) * 60} cy={Math.sin(a) * 62} rx={30} ry={26} fill={i % 2 ? "#A8642A" : "#8E4E1E"} />;
          })}
          {round(18, "#F0C080", 44, -52)}
        </g>
      );
    case "mouse":
      return round(34, "#F4B0BC", 52, -46);
    case "rabbit":
      return (
        <g>
          {[-1, 1].map((k) => (
            <g key={k} transform={`translate(${k * 24} -44) rotate(${k * 9})`}>
              <path d="M -17 6 Q -24 -92 0 -108 Q 24 -92 17 6 Z" fill={c} />
              <path d="M -8 0 Q -12 -72 0 -86 Q 12 -72 8 0 Z" fill="#F4A8B8" />
            </g>
          ))}
        </g>
      );
    case "pig":
      return (
        <g>
          {[-1, 1].map((k) => (
            <path key={k} d={`M ${k * 14} -50 L ${k * 58} -78 L ${k * 52} -18 Z`} fill={d} />
          ))}
        </g>
      );
    case "dog":
      return null;
    case "frog":
      return (
        <g>
          {[-1, 1].map((k) => (
            <circle key={k} cx={k * 26 + 4} cy={-48} r={26} fill={c} />
          ))}
        </g>
      );
    case "elf":
    case "goblin":
      return (
        <g>
          {[-1, 1].map((k) => (
            <path
              key={k}
              d={sp === "elf" ? `M ${k * 46} -10 L ${k * 92} -34 L ${k * 50} 16 Z` : `M ${k * 44} -14 L ${k * 112} -22 L ${k * 48} 22 Z`}
              fill={d}
            />
          ))}
        </g>
      );
    case "robot":
      return (
        <g>
          <path d="M 0 -56 V -92" stroke="#8792A0" strokeWidth={7} />
          <circle cy={-98} r={12} fill="#E8553E" />
          <rect x={-68} y={-18} width={20} height={38} rx={7} fill="#8792A0" />
          <rect x={48} y={-18} width={20} height={38} rx={7} fill="#6B7684" />
        </g>
      );
    default:
      return null;
  }
};
/** Replaces the plain face shape for some species. */
export const SpeciesFace: React.FC<{ sp: Species; c: string; d: string; x: number }> = ({ sp, c, d, x }) => {
  switch (sp) {
    case "robot":
      return (
        <g>
          <rect x={-56} y={-58} width={112} height={116} rx={24} fill={c} />
          <path d="M 30 -58 H 32 A 24 24 0 0 1 56 -34 V 34 A 24 24 0 0 1 32 58 H 26 Q 46 0 30 -58 Z" fill={d} opacity={0.6} />
          <rect x={-42} y={-34} width={90} height={50} rx={16} fill="#24344A" />
        </g>
      );
    case "alien":
      return (
        <g>
          <path d="M -66 -26 Q -64 -96 0 -98 Q 64 -96 66 -26 Q 58 30 14 60 Q 0 68 -14 60 Q -58 30 -66 -26 Z" fill={c} />
          <path d="M 26 -94 Q 64 -80 66 -26 Q 58 30 14 60 Q 60 -10 26 -94 Z" fill={d} opacity={0.6} />
        </g>
      );
    case "skeleton":
      return (
        <g>
          <path d="M -54 -8 Q -58 -66 0 -68 Q 58 -66 54 -8 Q 54 20 36 28 L 34 54 Q 0 66 -34 54 L -36 28 Q -54 20 -54 -8 Z" fill={c} />
          <path d="M 24 -64 Q 58 -54 54 -8 Q 54 20 36 28 L 34 54 Q 24 58 16 59 Q 50 0 24 -64 Z" fill={d} opacity={0.5} />
          {[-19, 19].map((k) => (
            <circle key={k} cx={k + x} cy={-6} r={18} fill="#2B2430" />
          ))}
          <path d={`M ${x} 8 l 7 13 h -14 Z`} fill="#2B2430" />
        </g>
      );
    default:
      return null;
  }
};
/** Muzzles, noses, whiskers and markings that sit under the eyes and mouth. */
export const SpeciesMuzzle: React.FC<{ sp: Species; c: string; d: string; x: number }> = ({ sp, c, d, x }) => {
  const nose = (col = "#2B2430", y = 9) => (
    <path
      d={`M ${x - 9} ${y - 5} Q ${x} ${y - 9} ${x + 9} ${y - 5} Q ${x + 6} ${y + 6} ${x} ${y + 7} Q ${x - 6} ${y + 6} ${x - 9} ${y - 5} Z`}
      fill={col}
    />
  );
  const muz = (col: string, rx = 32, ry = 25) => <ellipse cx={x} cy={26} rx={rx} ry={ry} fill={col} />;
  const whisk = (
    <path
      d={`M ${x - 22} 20 L ${x - 58} 12 M ${x - 22} 26 L ${x - 58} 28 M ${x + 22} 20 L ${x + 54} 12 M ${x + 22} 26 L ${x + 54} 28`}
      stroke="#fff"
      strokeOpacity={0.8}
      strokeWidth={3}
      strokeLinecap="round"
    />
  );
  switch (sp) {
    case "cat":
      return (
        <g>
          {muz("#FFF4E6", 26, 19)}
          {nose("#E8788C", 10)}
          {whisk}
        </g>
      );
    case "dog":
      return (
        <g>
          {[-1, 1].map((k) => (
            <path
              key={k}
              d={`M ${k * 34} -48 Q ${k * 80} -54 ${k * 74} 26 Q ${k * 62} 46 ${k * 48} 20 Q ${k * 46} -20 ${k * 34} -48 Z`}
              fill={d}
            />
          ))}
          <ellipse cx={x + 19} cy={-8} rx={21} ry={24} fill={d} opacity={0.65} />
          {muz("#FFF4E6", 32, 25)}
          {nose("#2B2430", 9)}
        </g>
      );
    case "bear":
      return (
        <g>
          {muz(shade(c, 1.35), 32, 25)}
          {nose()}
        </g>
      );
    case "panda":
      return (
        <g>
          {[-1, 1].map((k) => (
            <ellipse key={k} cx={k * 20 + x} cy={-4} rx={19} ry={23} fill="#2B2A32" transform={`rotate(${k * -18} ${k * 20 + x} -4)`} />
          ))}
          {nose()}
        </g>
      );
    case "fox":
    case "wolf":
      return (
        <g>
          <path d={`M -50 2 Q -30 6 ${x} 2 Q 34 6 50 2 Q 44 50 0 58 Q -44 50 -50 2 Z`} fill="#FFF4E6" />
          {nose()}
        </g>
      );
    case "lion":
      return (
        <g>
          {muz("#FBE2B4", 32, 25)}
          {nose("#7A3A2A")}
        </g>
      );
    case "rabbit":
      return (
        <g>
          {muz("#fff", 26, 19)}
          {nose("#F08CA0", 10)}
          <rect x={x - 8} y={34} width={8} height={14} rx={2} fill="#fff" stroke="#D8D0D8" strokeWidth={1.5} />
          <rect x={x} y={34} width={8} height={14} rx={2} fill="#fff" stroke="#D8D0D8" strokeWidth={1.5} />
        </g>
      );
    case "mouse":
      return (
        <g>
          {muz("#FBE8EC", 25, 18)}
          {nose("#F07A92", 10)}
          {whisk}
        </g>
      );
    case "pig":
      return (
        <g>
          <ellipse cx={x} cy={10} rx={21} ry={14} fill={d} />
          <ellipse cx={x - 7} cy={10} rx={4} ry={6} fill="#7A2A3A" />
          <ellipse cx={x + 7} cy={10} rx={4} ry={6} fill="#7A2A3A" />
        </g>
      );
    case "frog":
      return <path d={`M -48 14 Q 0 44 52 14 Q 44 58 0 58 Q -44 58 -48 14 Z`} fill="#E6F2B8" />;
    default:
      return null;
  }
};
/** Moves the eyes for species whose eyes are not in the human place. */
export const eyeShift = (sp: Species) => (sp === "frog" ? -36 : sp === "alien" ? -6 : 0);
