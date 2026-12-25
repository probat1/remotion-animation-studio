import React from "react";
import { shade } from "./Wardrobe";

/* =============================================================================
 * Things a character can hold. Origin = the palm. Items stay upright because
 * they are turned back by `up`, the angle of the forearm.
 * ========================================================================== */
export type ExtraHold =
  | "umbrella"
  | "parasol"
  | "balloon"
  | "guitar"
  | "microphone"
  | "smartphone"
  | "laptop"
  | "tablet"
  | "camcorder"
  | "coffee"
  | "pizza"
  | "iceCream"
  | "burger"
  | "soda"
  | "wand"
  | "orbStaff"
  | "broom"
  | "mop"
  | "wrench"
  | "screwdriver"
  | "saw"
  | "axe"
  | "bow"
  | "torch"
  | "lantern"
  | "key"
  | "gavel"
  | "flask"
  | "testTube"
  | "syringe"
  | "clipboard"
  | "newspaper"
  | "letter"
  | "flowers"
  | "gift"
  | "trophy"
  | "flag"
  | "sign"
  | "ball"
  | "basketball"
  | "racket"
  | "bat"
  | "fishingRod"
  | "shovel"
  | "pitchfork"
  | "tray"
  | "pan"
  | "ladle"
  | "rollingPin"
  | "palette"
  | "megaphone"
  | "binoculars"
  | "spyglass"
  | "skull"
  | "crystalBall"
  | "fan"
  | "katana"
  | "cash"
  | "map"
  | "compass"
  | "teddy"
  | "cane"
  | "club"
  | "lasso"
  | "medkit"
  | "blueprint"
  | "diploma"
  | "wateringCan"
  | "gamepad"
  | "boxingGlove"
  | "drumstick"
  | "popcorn"
  | "donut"
  | "hourglass"
  | "bomb";

const Up: React.FC<{ up: number; r?: number; x?: number; y?: number; children: React.ReactNode }> = ({
  up,
  r = 0,
  x = 0,
  y = 0,
  children,
}) => <g transform={`rotate(${up + r}) translate(${x} ${y})`}>{children}</g>;
type P = { h: string; sil?: string; up: number; frame: number };

export const extraHeld = ({ h, sil, up, frame }: P): React.ReactNode => {
  const f = (c: string) => sil ?? c;
  const wood = f("#8A5A34");
  const steel = f("#C3CBD4");
  const steelD = f("#93A0AD");
  const gold = f("#F4C64E");
  const dim = (d: string, o = 0.16) => (sil ? null : <path d={d} fill="#000" opacity={o} />);
  switch (h) {
    case "umbrella":
    case "parasol": {
      const a = f(h === "umbrella" ? "#D8344A" : "#F4E8F0");
      const b = f(h === "umbrella" ? "#F4F0E6" : "#C08AC8");
      return (
        <Up up={up}>
          <rect x={-4} y={-300} width={8} height={310} fill={f("#5A4636")} />
          <path d="M 0 6 Q 0 34 18 30 Q 28 26 24 14" stroke={f("#5A4636")} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path
            d="M -150 -240 Q -130 -370 0 -374 Q 130 -370 150 -240 Q 124 -262 98 -240 Q 74 -262 50 -240 Q 24 -262 0 -240 Q -24 -262 -50 -240 Q -74 -262 -98 -240 Q -124 -262 -150 -240 Z"
            fill={a}
          />
          <path
            d="M -98 -240 Q -92 -340 0 -374 Q -56 -330 -50 -240 Q -74 -262 -98 -240 Z M 98 -240 Q 92 -340 0 -374 Q 56 -330 50 -240 Q 74 -262 98 -240 Z"
            fill={b}
          />
          {dim("M 0 -374 Q 130 -370 150 -240 Q 124 -262 98 -240 Q 92 -340 0 -374 Z", 0.12)}
          <rect x={-4} y={-394} width={8} height={22} rx={3} fill={gold} />
        </Up>
      );
    }
    case "balloon": {
      const s = Math.sin(frame * 0.05) * 8;
      return (
        <Up up={up}>
          <path d={`M 0 0 Q ${s} -90 ${s} -190`} stroke={f("#8A8A94")} strokeWidth={3} fill="none" />
          <g transform={`translate(${s} 0)`}>
            <path d="M 0 -192 L -9 -178 H 9 Z" fill={f("#A8242E")} />
            <ellipse cy={-246} rx={48} ry={58} fill={f("#E8485E")} />
            {sil ? null : (
              <>
                <path d="M 12 -302 Q 48 -290 48 -246 Q 46 -200 6 -188 Q 40 -240 12 -302 Z" fill="#A8242E" opacity={0.6} />
                <ellipse cx={-18} cy={-268} rx={9} ry={15} fill="#fff" opacity={0.6} transform="rotate(24 -18 -268)" />
              </>
            )}
          </g>
        </Up>
      );
    }
    case "guitar":
      return (
        <Up up={up} r={38} y={-10}>
          <rect x={-8} y={-190} width={16} height={150} fill={f("#5A3420")} />
          <rect x={-14} y={-226} width={28} height={42} rx={6} fill={f("#3A2216")} />
          <path
            d="M 0 -58 Q -40 -58 -38 -22 Q -36 0 -54 18 Q -66 74 0 76 Q 66 74 54 18 Q 36 0 38 -22 Q 40 -58 0 -58 Z"
            fill={f("#D88A3A")}
          />
          {dim("M 6 -58 Q 40 -56 38 -22 Q 36 0 54 18 Q 66 74 0 76 Q 40 40 20 0 Q 10 -30 6 -58 Z", 0.2)}
          <circle cy={2} r={16} fill={f("#3A2216")} />
          <rect x={-20} y={40} width={40} height={9} rx={3} fill={f("#3A2216")} />
          {sil ? null : <path d="M -4 -200 V 44 M 0 -200 V 44 M 4 -200 V 44" stroke="#F4EBD8" strokeWidth={1.6} />}
        </Up>
      );
    case "microphone":
      return (
        <Up up={up} r={14}>
          <path d="M -8 -40 H 8 L 6 34 H -6 Z" fill={f("#33353F")} />
          <circle cy={-56} r={21} fill={f("#8792A0")} />
          {sil ? null : (
            <path d="M -18 -64 H 18 M -20 -54 H 20 M -15 -44 H 15 M -8 -74 V -38 M 6 -74 V -38" stroke="#5E6874" strokeWidth={3} />
          )}
          <rect x={-12} y={-40} width={24} height={9} rx={3} fill={gold} />
        </Up>
      );
    case "smartphone":
      return (
        <Up up={up} r={8} y={-26}>
          <rect x={-21} y={-40} width={42} height={78} rx={8} fill={f("#24262E")} />
          <rect x={-17} y={-34} width={34} height={64} rx={4} fill={f("#7FC8F0")} />
          {sil ? null : (
            <>
              <rect x={-12} y={-26} width={24} height={18} rx={3} fill="#fff" opacity={0.85} />
              <circle cx={-6} cy={6} r={5} fill="#F25F8C" />
              <circle cx={7} cy={6} r={5} fill="#F4C64E" />
            </>
          )}
        </Up>
      );
    case "laptop":
      return (
        <Up up={up} y={-14}>
          <path d="M -66 -84 H 62 L 58 -8 H -62 Z" fill={f("#5E6874")} />
          <path d="M -58 -77 H 54 L 51 -14 H -55 Z" fill={f("#24344A")} />
          {sil ? null : (
            <path d="M -46 -62 H -8 M -46 -50 H 14 M -36 -38 H 4 M -46 -26 H -14" stroke="#6FE0B8" strokeWidth={5} strokeLinecap="round" />
          )}
          <path d="M -74 -8 H 70 L 78 8 H -82 Z" fill={f("#AEB8C4")} />
        </Up>
      );
    case "tablet":
      return (
        <Up up={up} r={-6} y={-18}>
          <rect x={-40} y={-52} width={80} height={104} rx={9} fill={f("#33353F")} />
          <rect x={-33} y={-44} width={66} height={88} rx={4} fill={f("#EAF2F8")} />
          {sil ? null : (
            <>
              <rect x={-24} y={6} width={10} height={26} fill="#4A8AC8" />
              <rect x={-8} y={-8} width={10} height={40} fill="#F2A03C" />
              <rect x={8} y={-24} width={10} height={56} fill="#4FA86A" />
            </>
          )}
        </Up>
      );
    case "camcorder":
      return (
        <Up up={up} y={-30}>
          <rect x={-50} y={-30} width={84} height={56} rx={9} fill={f("#33353F")} />
          <path d="M 34 -18 L 62 -28 V 26 L 34 14 Z" fill={f("#5E6874")} />
          <circle cx={-24} cy={-44} r={19} fill={f("#4A4E5A")} />
          <circle cx={14} cy={-44} r={19} fill={f("#4A4E5A")} />
          <circle cx={-36} cy={-16} r={6} fill={f("#E8322A")} />
        </Up>
      );
    case "coffee":
      return (
        <Up up={up} y={-12}>
          <path d="M -20 -44 H 20 L 14 26 H -14 Z" fill={f("#F4F0E8")} />
          <path d="M -18 -22 H 18 L 15 8 H -15 Z" fill={f("#8A5A34")} />
          <path d="M -24 -54 H 24 L 21 -42 H -21 Z" fill={f("#4A3428")} />
          {sil ? null : (
            <path
              d={`M -6 -64 q ${Math.sin(frame * 0.1) * 6} -12 0 -24 M 8 -64 q ${-Math.sin(frame * 0.1) * 6} -12 0 -24`}
              stroke="#fff"
              strokeOpacity={0.8}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
            />
          )}
        </Up>
      );
    case "pizza":
      return (
        <Up up={up} r={6} y={-24}>
          <path d="M -48 -46 Q 0 -72 48 -46 L 4 56 Z" fill={f("#F4C04E")} />
          <path d="M -54 -46 Q 0 -78 54 -46 L 48 -32 Q 0 -60 -48 -32 Z" fill={f("#C88438")} />
          {sil ? null : (
            <>
              {[
                [-16, -26, 10],
                [14, -20, 11],
                [0, 10, 9],
              ].map(([x, y, r]) => (
                <circle key={x} cx={x} cy={y} r={r} fill="#C8382E" />
              ))}
              <path d="M 2 -40 l 8 6 M -8 -4 l -6 8" stroke="#4F8A3A" strokeWidth={6} strokeLinecap="round" />
            </>
          )}
        </Up>
      );
    case "iceCream":
      return (
        <Up up={up} y={-6}>
          <path d="M -22 -38 H 22 L 0 34 Z" fill={f("#E0A050")} />
          {sil ? null : <path d="M -14 -38 L 8 10 M 0 -38 L 12 -6 M 14 -38 L -8 10 M 0 -38 L -12 -6" stroke="#B87830" strokeWidth={3} />}
          <circle cx={-13} cy={-50} r={19} fill={f("#F2A0B8")} />
          <circle cx={13} cy={-50} r={19} fill={f("#A8DCC0")} />
          <circle cy={-72} r={20} fill={f("#FBF0D8")} />
          <circle cx={4} cy={-94} r={8} fill={f("#D8344A")} />
        </Up>
      );
    case "burger":
      return (
        <Up up={up} y={-30}>
          <path d="M -44 -8 Q -44 -48 0 -50 Q 44 -48 44 -8 Z" fill={f("#D8903E")} />
          <path d="M -48 -8 H 48 Q 40 6 28 -2 Q 14 8 0 -2 Q -14 8 -28 -2 Q -40 6 -48 -8 Z" fill={f("#6EB04A")} />
          <rect x={-44} y={0} width={88} height={14} rx={7} fill={f("#6E3A22")} />
          <path d="M -42 14 H 42 Q 42 34 28 34 H -28 Q -42 34 -42 14 Z" fill={f("#C87E32")} />
          {sil
            ? null
            : [
                [-20, -32],
                [0, -40],
                [20, -30],
                [-4, -24],
              ].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={4} ry={2.6} fill="#FBECC8" />)}
        </Up>
      );
    case "soda":
      return (
        <Up up={up} y={-16}>
          <path d="M -20 -38 H 20 L 15 34 H -15 Z" fill={f("#D8344A")} />
          <path d="M -18 -14 H 18 L 16 8 H -16 Z" fill={f("#fff")} />
          <rect x={-24} y={-46} width={48} height={10} rx={4} fill={f("#F4F4F6")} />
          <path d="M 4 -46 L 12 -84 H 26" stroke={f("#4FB0D6")} strokeWidth={6} fill="none" strokeLinecap="round" />
        </Up>
      );
    case "wand":
      return (
        <Up up={up} r={24}>
          <rect x={-5} y={-110} width={10} height={124} rx={4} fill={f("#33241C")} />
          <rect x={-5} y={-110} width={10} height={16} rx={4} fill={f("#fff")} />
          {sil
            ? null
            : [0, 1, 2, 3].map((i) => {
                const t = ((frame + i * 11) % 44) / 44;
                return (
                  <path
                    key={i}
                    transform={`translate(${Math.sin(i * 2.2) * (10 + t * 44)} ${-116 - t * 40}) scale(${1.1 * (1 - t)})`}
                    d="M 0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z"
                    fill={["#FFE27A", "#8AE0F0", "#F2A0D0", "#FFE27A"][i]}
                  />
                );
              })}
        </Up>
      );
    case "orbStaff":
      return (
        <Up up={up}>
          <rect x={-6} y={-290} width={12} height={500} rx={5} fill={wood} />
          <path d="M -4 -280 Q -46 -310 -28 -356 Q -22 -320 0 -306 Q 22 -320 28 -356 Q 46 -310 4 -280 Z" fill={f("#6E4524")} />
          {sil ? null : <circle cy={-344} r={46} fill="#7FE0F0" opacity={0.25 + Math.sin(frame * 0.12) * 0.08} />}
          <circle cy={-344} r={25} fill={f("#4FC0E0")} />
          <circle cx={-8} cy={-352} r={8} fill={f("#E8FAFF")} />
        </Up>
      );
    case "broom":
      return (
        <Up up={up} r={10}>
          <rect x={-5} y={-240} width={10} height={300} rx={4} fill={wood} />
          <path d="M -12 -236 H 12 L 36 -348 Q 0 -330 -36 -348 Z" fill={f("#D8A84A")} />
          <path d="M -16 -240 H 16 L 18 -258 H -18 Z" fill={f("#8E3A2E")} />
          {sil ? null : <path d="M -10 -262 L -20 -334 M 0 -262 V -330 M 10 -262 L 20 -334" stroke="#A87C2E" strokeWidth={4} />}
        </Up>
      );
    case "mop":
      return (
        <Up up={up}>
          <rect x={-5} y={-190} width={10} height={390} rx={4} fill={f("#4FA0D8")} />
          <path d="M -14 194 H 14 L 44 236 Q 32 246 22 234 Q 10 248 0 236 Q -10 248 -22 234 Q -32 246 -44 236 Z" fill={f("#F4F0E8")} />
        </Up>
      );
    case "wrench":
      return (
        <Up up={up} r={18}>
          <rect x={-8} y={-70} width={16} height={104} rx={7} fill={steel} />
          <path d="M -26 -112 Q -32 -72 0 -66 Q 32 -72 26 -112 L 12 -104 V -88 H -12 V -104 Z" fill={steelD} />
        </Up>
      );
    case "screwdriver":
      return (
        <Up up={up} r={18}>
          <rect x={-11} y={-30} width={22} height={56} rx={9} fill={f("#E8842E")} />
          <path d="M -4 -30 H 4 V -96 L 7 -110 H -7 L -4 -96 Z" fill={steel} />
        </Up>
      );
    case "saw":
      return (
        <Up up={up} r={78}>
          <path d="M -16 -20 H 18 V -168 L -4 -168 Z" fill={steel} />
          <path
            d={`M 18 -20 ${Array.from({ length: 12 })
              .map((_, i) => `L ${28} ${-26 - i * 12} L 18 ${-32 - i * 12}`)
              .join(" ")} Z`}
            fill={steelD}
          />
          <path d="M -26 -26 H 28 V 26 Q 0 44 -26 26 Z" fill={wood} />
          <ellipse cy={4} rx={13} ry={11} fill={f("#5A3820")} />
        </Up>
      );
    case "axe":
      return (
        <Up up={up} r={12}>
          <rect x={-7} y={-150} width={14} height={210} rx={5} fill={wood} />
          <path d="M -10 -148 L 10 -148 Q 30 -160 58 -176 Q 78 -124 58 -76 Q 30 -92 10 -104 L -10 -104 Z" fill={steelD} />
          <path d="M 58 -176 Q 78 -124 58 -76 L 48 -82 Q 62 -124 48 -170 Z" fill={f("#E8EEF4")} />
        </Up>
      );
    case "bow":
      return (
        <Up up={up}>
          <path
            d="M 0 -150 Q 74 -80 34 0 Q 74 80 0 150"
            stroke={wood}
            strokeWidth={13}
            fill="none"
            strokeLinecap="round"
            transform="translate(-34 0)"
          />
          <path d="M -34 -148 V 148" stroke={f("#EDE4D0")} strokeWidth={3} />
          <rect x={-10} y={-20} width={18} height={40} rx={6} fill={f("#5E3A22")} />
          <path d="M -60 0 H 96" stroke={f("#D9C49A")} strokeWidth={5} />
          <path d="M 90 -9 L 116 0 L 90 9 Z" fill={steelD} />
        </Up>
      );
    case "torch":
      return (
        <Up up={up} r={6}>
          <path d="M -9 -70 H 9 L 6 60 H -6 Z" fill={wood} />
          <path d="M -15 -96 H 15 L 11 -62 H -11 Z" fill={f("#5E3A22")} />
          {sil ? null : (
            <g transform={`translate(0 -92) scale(${1 + Math.sin(frame * 0.5) * 0.06} ${1 + Math.sin(frame * 0.37) * 0.12})`}>
              <circle cy={-28} r={64} fill="#FFB23E" opacity={0.2} />
              <path d="M 0 -88 Q 36 -34 20 0 Q 0 12 -20 0 Q -34 -26 -12 -46 Q -8 -66 0 -88 Z" fill="#F2702E" />
              <path d="M 2 -56 Q 18 -20 8 0 Q 0 6 -9 0 Q -16 -22 2 -56 Z" fill="#FFE27A" />
            </g>
          )}
        </Up>
      );
    case "lantern":
      return (
        <Up up={up}>
          <path d="M -18 6 Q 0 -22 18 6" stroke={steelD} strokeWidth={6} fill="none" />
          <rect x={-26} y={4} width={52} height={11} rx={4} fill={f("#5E4A3A")} />
          {sil ? null : <circle cy={46} r={70} fill="#FFC857" opacity={0.22 + Math.sin(frame * 0.2) * 0.04} />}
          <rect x={-21} y={15} width={42} height={56} fill={f("#FFE6A0")} />
          <path d="M 0 28 Q 13 46 0 62 Q -13 46 0 28 Z" fill={f("#F28A2E")} />
          <path d="M -21 15 V 71 M 21 15 V 71" stroke={f("#5E4A3A")} strokeWidth={6} />
          <rect x={-28} y={70} width={56} height={12} rx={4} fill={f("#5E4A3A")} />
        </Up>
      );
    case "key":
      return (
        <Up up={up} r={20}>
          <circle cy={-52} r={24} fill="none" stroke={gold} strokeWidth={12} />
          <path d="M -6 -28 H 6 V 58 H -6 Z M 6 28 H 26 V 40 H 6 Z M 6 46 H 20 V 58 H 6 Z" fill={gold} />
        </Up>
      );
    case "gavel":
      return (
        <Up up={up} r={-30}>
          <rect x={-6} y={-96} width={12} height={130} rx={5} fill={wood} />
          <rect x={-46} y={-138} width={92} height={46} rx={9} fill={f("#7A4426")} />
          <rect x={-46} y={-138} width={14} height={46} fill={gold} />
          <rect x={32} y={-138} width={14} height={46} fill={gold} />
          {dim("M -46 -108 H 46 V -92 H -46 Z", 0.2)}
        </Up>
      );
    case "flask":
      return (
        <Up up={up} y={-12}>
          <path d="M -11 -74 H 11 V -36 L 40 26 Q 42 36 32 36 H -32 Q -42 36 -40 26 L -11 -36 Z" fill={f("#DCEEF4")} opacity={0.8} />
          <path d="M -24 -8 H 24 L 38 24 Q 40 34 30 34 H -30 Q -40 34 -38 24 Z" fill={f("#6ECB5A")} />
          <rect x={-15} y={-80} width={30} height={9} rx={4} fill={f("#AEC4CE")} />
          {sil
            ? null
            : [0, 1, 2].map((i) => {
                const t = ((frame + i * 17) % 50) / 50;
                return <circle key={i} cx={-12 + i * 12} cy={22 - t * 90} r={4 + i} fill="#B8F0A0" opacity={1 - t} />;
              })}
        </Up>
      );
    case "testTube":
      return (
        <Up up={up} r={10} y={-10}>
          <path d="M -11 -70 H 11 V 14 A 11 11 0 0 1 -11 14 Z" fill={f("#DCEEF4")} opacity={0.85} />
          <path d="M -11 -26 H 11 V 14 A 11 11 0 0 1 -11 14 Z" fill={f("#D85AB0")} />
          <rect x={-15} y={-76} width={30} height={9} rx={4} fill={f("#AEC4CE")} />
        </Up>
      );
    case "syringe":
      return (
        <Up up={up} r={-24}>
          <rect x={-12} y={-70} width={24} height={72} rx={4} fill={f("#E8F2F8")} />
          <rect x={-12} y={-34} width={24} height={36} fill={f("#6EC0E8")} />
          <path d="M -3 -72 H 3 L 1 -112 H -1 Z" fill={steelD} />
          <path d="M -4 2 H 4 V 26 H -4 Z M -16 24 H 16 V 32 H -16 Z M -20 0 H 20 V 7 H -20 Z" fill={steelD} />
        </Up>
      );
    case "clipboard":
      return (
        <Up up={up} r={-8} y={-12}>
          <rect x={-42} y={-56} width={84} height={112} rx={7} fill={wood} />
          <rect x={-34} y={-44} width={68} height={92} fill={f("#FBF8F0")} />
          <rect x={-16} y={-64} width={32} height={18} rx={5} fill={steelD} />
          {sil ? null : (
            <path d="M -24 -26 H 22 M -24 -10 H 24 M -24 6 H 14 M -24 22 H 20" stroke="#8792A0" strokeWidth={5} strokeLinecap="round" />
          )}
        </Up>
      );
    case "newspaper":
      return (
        <Up up={up} r={-6} y={-16}>
          <path d="M -58 -50 L 0 -42 L 58 -50 V 50 L 0 58 L -58 50 Z" fill={f("#EFE9DA")} />
          <path d="M 0 -42 L 58 -50 V 50 L 0 58 Z" fill={f("#D9D0BA")} />
          {sil ? null : (
            <path
              d="M -48 -34 L -10 -29 M 10 -29 L 48 -34 M -48 -16 L -10 -11 M -48 -2 L -10 3 M -48 12 L -10 17 M 12 -6 L 46 -10 M 12 8 L 46 4 M 12 22 L 46 18 M -48 28 L -10 33"
              stroke="#5A544A"
              strokeWidth={5}
            />
          )}
        </Up>
      );
    case "letter":
      return (
        <Up up={up} r={-8} y={-18}>
          <rect x={-48} y={-32} width={96} height={64} rx={4} fill={f("#FBF6EA")} />
          <path d="M -48 -30 L 0 8 L 48 -30" stroke={f("#CDBF9F")} strokeWidth={5} fill="none" />
          <circle cy={6} r={11} fill={f("#C8344A")} />
        </Up>
      );
    case "flowers":
      return (
        <Up up={up} y={-6}>
          <path d="M -26 -40 L 0 40 L 26 -40 Z" fill={f("#F4F0F4")} />
          <path d="M -6 40 L 0 -30 M 6 40 L 0 -30" stroke={f("#4F9A54")} strokeWidth={6} />
          {[
            [-28, -58, "#F28AA0"],
            [28, -58, "#F4C64E"],
            [0, -74, "#E8485E"],
            [-14, -46, "#fff"],
            [16, -44, "#B890E0"],
          ].map(([x, y, c]) => (
            <g key={`${x}`} transform={`translate(${x} ${y})`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <circle key={i} cx={Math.cos(i * 1.257) * 11} cy={Math.sin(i * 1.257) * 11} r={9} fill={f(c as string)} />
              ))}
              <circle r={6} fill={f("#F2A03C")} />
            </g>
          ))}
        </Up>
      );
    case "gift":
      return (
        <Up up={up} y={-40}>
          <rect x={-44} y={-26} width={88} height={72} rx={5} fill={f("#2F9A5A")} />
          {dim("M 14 -26 H 44 V 46 H 14 Z")}
          <rect x={-50} y={-40} width={100} height={20} rx={5} fill={f("#3FB06E")} />
          <rect x={-9} y={-40} width={18} height={86} fill={f("#F4C64E")} />
          <path d="M 0 -40 Q -44 -84 -40 -46 Z M 0 -40 Q 44 -84 40 -46 Z" fill={f("#F4C64E")} />
        </Up>
      );
    case "trophy":
      return (
        <Up up={up} y={-26}>
          <path d="M -34 -66 H 34 Q 34 -4 8 4 V 22 H -8 V 4 Q -34 -4 -34 -66 Z" fill={gold} />
          <path d="M 10 -66 H 34 Q 34 -4 8 4 Q 22 -30 10 -66 Z" fill={f("#D69F2C")} />
          <path
            d="M -34 -56 Q -62 -54 -52 -30 Q -44 -16 -26 -16 M 34 -56 Q 62 -54 52 -30 Q 44 -16 26 -16"
            stroke={gold}
            strokeWidth={8}
            fill="none"
          />
          <rect x={-26} y={20} width={52} height={18} rx={4} fill={f("#5A3A22")} />
        </Up>
      );
    case "flag": {
      const w = (k: number) => Math.sin(frame * 0.14 + k) * 7;
      return (
        <Up up={up}>
          <rect x={-5} y={-250} width={10} height={290} rx={4} fill={wood} />
          <path
            d={`M 5 -246 Q 46 ${-262 + w(0)} 78 ${-246 + w(1)} T 146 ${-250 + w(2)} V ${-164 + w(2)} Q 112 ${-176 + w(1)} 78 ${-160 + w(1)} T 5 -162 Z`}
            fill={f("#E8485E")}
          />
          <path
            d={`M 5 -218 Q 46 ${-234 + w(0)} 78 ${-218 + w(1)} T 146 ${-222 + w(2)} V ${-192 + w(2)} Q 112 ${-204 + w(1)} 78 ${-188 + w(1)} T 5 -190 Z`}
            fill={f("#fff")}
          />
        </Up>
      );
    }
    case "sign":
      return (
        <Up up={up}>
          <rect x={-6} y={-240} width={12} height={290} rx={4} fill={wood} />
          <rect x={-86} y={-346} width={172} height={116} rx={8} fill={f("#FBF6EA")} />
          <rect x={-78} y={-338} width={156} height={100} rx={5} fill="none" stroke={f("#C8344A")} strokeWidth={6} />
          {sil ? null : <path d="M -56 -308 H 56 M -56 -286 H 56 M -36 -264 H 36" stroke="#33353F" strokeWidth={9} strokeLinecap="round" />}
        </Up>
      );
    case "ball":
      return (
        <Up up={up} y={-34}>
          <circle r={38} fill={f("#F6F6F4")} />
          {sil ? null : (
            <>
              <path d="M 0 -15 L 14 -4 L 9 12 H -9 L -14 -4 Z" fill="#24262E" />
              <path
                d="M 0 -15 V -36 M 14 -4 L 35 -10 M 9 12 L 22 30 M -9 12 L -22 30 M -14 -4 L -35 -10"
                stroke="#24262E"
                strokeWidth={4}
              />
              {dim("M 12 -36 A 38 38 0 0 1 12 36 A 46 46 0 0 0 12 -36 Z", 0.14)}
            </>
          )}
        </Up>
      );
    case "basketball":
      return (
        <Up up={up} y={-36}>
          <circle r={40} fill={f("#E8782E")} />
          {sil ? null : (
            <>
              <path
                d="M -40 0 H 40 M 0 -40 V 40 M -28 -28 Q -4 0 -28 28 M 28 -28 Q 4 0 28 28"
                stroke="#5A2A14"
                strokeWidth={4}
                fill="none"
              />
              {dim("M 12 -38 A 40 40 0 0 1 12 38 A 50 50 0 0 0 12 -38 Z", 0.16)}
            </>
          )}
        </Up>
      );
    case "racket":
      return (
        <Up up={up} r={14}>
          <rect x={-7} y={-40} width={14} height={78} rx={6} fill={f("#33353F")} />
          <path d="M -5 -38 L -18 -66 M 5 -38 L 18 -66" stroke={f("#D8344A")} strokeWidth={7} />
          <ellipse cy={-110} rx={38} ry={50} fill={f("#F4F4F0")} fillOpacity={sil ? 1 : 0.4} stroke={f("#D8344A")} strokeWidth={9} />
          {sil ? null : (
            <path
              d="M -22 -146 V -74 M -8 -156 V -64 M 8 -156 V -64 M 22 -146 V -74 M -34 -128 H 34 M -36 -110 H 36 M -34 -92 H 34"
              stroke="#C8C4B8"
              strokeWidth={2}
            />
          )}
        </Up>
      );
    case "bat":
      return (
        <Up up={up} r={12}>
          <path d="M -6 40 H 6 L 9 -60 Q 20 -110 17 -164 Q 0 -182 -17 -164 Q -20 -110 -9 -60 Z" fill={f("#D9A05E")} />
          {dim("M 6 40 L 9 -60 Q 20 -110 17 -164 Q 12 -172 4 -175 Q 8 -100 0 40 Z")}
          <rect x={-8} y={4} width={16} height={34} rx={5} fill={f("#33353F")} />
        </Up>
      );
    case "fishingRod":
      return (
        <Up up={up} r={26}>
          <rect x={-6} y={-24} width={12} height={70} rx={5} fill={f("#5A3A22")} />
          <path d="M 0 -20 Q 6 -200 40 -320" stroke={f("#8A5A34")} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M 40 -320 Q 100 -200 104 -90" stroke={f("#C8D4DC")} strokeWidth={2} fill="none" />
          <circle cx={104} cy={-84} r={9} fill={f("#D8344A")} />
          <circle cx={12} cy={6} r={12} fill={steelD} />
        </Up>
      );
    case "shovel":
      return (
        <Up up={up}>
          <rect x={-6} y={-150} width={12} height={300} rx={5} fill={wood} />
          <path d="M -24 -166 H 24 V -150 H -24 Z" fill={f("#5A3A22")} />
          <path d="M -30 140 H 30 V 190 Q 26 218 0 232 Q -26 218 -30 190 Z" fill={steelD} />
        </Up>
      );
    case "pitchfork":
      return (
        <Up up={up}>
          <rect x={-5} y={-250} width={10} height={440} rx={4} fill={wood} />
          <path
            d="M 0 -240 V -350 M -34 -340 V -286 Q -34 -254 0 -254 Q 34 -254 34 -286 V -340"
            stroke={steelD}
            strokeWidth={10}
            fill="none"
            strokeLinecap="round"
          />
        </Up>
      );
    case "tray":
      return (
        <Up up={up} y={-14}>
          <ellipse rx={84} ry={13} fill={steel} />
          <ellipse cy={-4} rx={74} ry={9} fill={f("#E8EEF4")} />
          <path d="M -46 -8 Q -46 -62 0 -64 Q 46 -62 46 -8 Z" fill={steel} />
          {dim("M 10 -63 Q 46 -58 46 -8 H 26 Q 30 -40 10 -63 Z", 0.18)}
          <circle cy={-70} r={8} fill={gold} />
        </Up>
      );
    case "pan":
      return (
        <Up up={up} r={74}>
          <rect x={-7} y={-62} width={14} height={90} rx={6} fill={f("#33353F")} />
          <circle cy={-108} r={50} fill={f("#4A4E5A")} />
          <circle cy={-108} r={39} fill={f("#2B2E38")} />
          {sil ? null : (
            <>
              <path d="M -24 -116 Q -10 -140 12 -130 Q 32 -120 22 -98 Q 4 -80 -16 -92 Q -30 -100 -24 -116 Z" fill="#fff" />
              <circle cy={-110} r={10} fill="#F4B72E" />
            </>
          )}
        </Up>
      );
    case "ladle":
      return (
        <Up up={up} r={12}>
          <rect x={-4} y={-120} width={8} height={150} rx={4} fill={steel} />
          <path d="M -30 -138 H 30 Q 28 -106 0 -106 Q -28 -106 -30 -138 Z" fill={steelD} />
        </Up>
      );
    case "rollingPin":
      return (
        <Up up={up} r={70}>
          <rect x={-15} y={-90} width={30} height={130} rx={10} fill={f("#D9A868")} />
          <rect x={-6} y={-116} width={12} height={30} rx={5} fill={f("#A8743C")} />
          <rect x={-6} y={38} width={12} height={28} rx={5} fill={f("#A8743C")} />
        </Up>
      );
    case "palette":
      return (
        <Up up={up} y={-14}>
          <path d="M -64 0 Q -66 -44 0 -46 Q 68 -44 66 -2 Q 62 26 34 16 Q 14 8 8 24 Q 2 40 -22 36 Q -62 30 -64 0 Z" fill={f("#D9A868")} />
          {[
            [-42, -14, "#E8485E"],
            [-20, -30, "#F4C64E"],
            [8, -32, "#4FA86A"],
            [34, -22, "#4A8AD8"],
            [48, -2, "#8E5AC8"],
          ].map(([x, y, c]) => (
            <circle key={`${x}`} cx={x as number} cy={y as number} r={10} fill={f(c as string)} />
          ))}
          <ellipse cx={-26} cy={12} rx={12} ry={9} fill={f("#8A5F3A")} />
          <g transform="translate(20 -30) rotate(24)">
            <rect x={-3} y={-70} width={6} height={90} fill={wood} />
            <path d="M -6 -70 H 6 L 0 -98 Z" fill={f("#4A8AD8")} />
          </g>
        </Up>
      );
    case "megaphone":
      return (
        <Up up={up} r={-8} y={-20}>
          <path d="M -26 -18 H 8 L 74 -56 V 48 L 8 14 H -26 Z" fill={f("#F4F4F6")} />
          <path d="M 66 -58 H 82 V 50 H 66 Z" fill={f("#D8344A")} />
          <rect x={-40} y={-20} width={18} height={36} rx={6} fill={f("#D8344A")} />
          <path d="M -12 14 L -6 48 H 12 L 6 14 Z" fill={f("#33353F")} />
        </Up>
      );
    case "binoculars":
      return (
        <Up up={up} y={-22}>
          <rect x={-38} y={-34} width={32} height={62} rx={9} fill={f("#33353F")} />
          <rect x={6} y={-34} width={32} height={62} rx={9} fill={f("#33353F")} />
          <rect x={-9} y={-18} width={18} height={22} fill={f("#5E6874")} />
          <ellipse cx={-22} cy={-34} rx={17} ry={7} fill={f("#7FB8D8")} />
          <ellipse cx={22} cy={-34} rx={17} ry={7} fill={f("#7FB8D8")} />
        </Up>
      );
    case "spyglass":
      return (
        <Up up={up} r={72}>
          <rect x={-10} y={-50} width={20} height={66} rx={4} fill={f("#C8922A")} />
          <rect x={-14} y={-104} width={28} height={58} rx={4} fill={f("#8A5A34")} />
          <rect x={-19} y={-150} width={38} height={50} rx={4} fill={f("#C8922A")} />
          <rect x={-21} y={-156} width={42} height={12} rx={4} fill={gold} />
        </Up>
      );
    case "skull":
      return (
        <Up up={up} y={-34}>
          <path d="M -36 -10 Q -38 -48 0 -50 Q 38 -48 36 -10 Q 36 8 22 14 V 30 H -22 V 14 Q -36 8 -36 -10 Z" fill={f("#F2EEE2")} />
          {sil ? null : (
            <>
              <circle cx={-14} cy={-8} r={10} fill="#2B2430" />
              <circle cx={14} cy={-8} r={10} fill="#2B2430" />
              <path d="M 0 2 l 5 9 h -10 Z" fill="#2B2430" />
              <path d="M -10 20 V 30 M 0 20 V 30 M 10 20 V 30" stroke="#2B2430" strokeWidth={3} />
            </>
          )}
        </Up>
      );
    case "crystalBall":
      return (
        <Up up={up} y={-46}>
          <path d="M -26 34 H 26 L 34 50 H -34 Z" fill={f("#C8922A")} />
          <circle r={42} fill={f("#8E7AE0")} />
          {sil ? null : (
            <>
              <circle r={42} fill="#E0D0FF" opacity={0.25 + Math.sin(frame * 0.1) * 0.15} />
              <path
                d="M -22 8 Q 0 -20 24 4 M -16 22 Q 4 4 20 18"
                stroke="#fff"
                strokeOpacity={0.6}
                strokeWidth={6}
                fill="none"
                strokeLinecap="round"
              />
              <ellipse cx={-16} cy={-20} rx={9} ry={6} fill="#fff" opacity={0.8} />
            </>
          )}
        </Up>
      );
    case "fan":
      return (
        <Up up={up} r={-4} y={-4}>
          <path d="M 0 0 L -74 -56 Q 0 -124 74 -56 Z" fill={f("#F28AA0")} />
          {sil ? null : (
            <>
              <path d="M 0 0 L -48 -80 M 0 0 L -18 -90 M 0 0 L 18 -90 M 0 0 L 48 -80" stroke="#C85A78" strokeWidth={4} />
              <path d="M -74 -56 Q 0 -124 74 -56 L 62 -46 Q 0 -104 -62 -46 Z" fill="#fff" opacity={0.7} />
            </>
          )}
          <circle r={7} fill={f("#5A3A22")} />
        </Up>
      );
    case "katana":
      return (
        <Up up={up} r={18}>
          <path d="M -5 -26 Q -2 -140 16 -226 L 22 -218 Q 10 -120 7 -26 Z" fill={f("#D9E0E8")} />
          <path d="M 3 -26 Q 6 -130 22 -218 Q 10 -120 7 -26 Z" fill={steelD} />
          <ellipse cy={-24} rx={18} ry={6} fill={gold} />
          <rect x={-6} y={-20} width={12} height={70} rx={4} fill={f("#33241C")} />
          {sil ? null : (
            <path
              d="M -6 -8 L 6 4 L -6 16 L 6 28 L -6 40 M 6 -8 L -6 4 L 6 16 L -6 28 L 6 40"
              stroke="#D9C49A"
              strokeWidth={2.5}
              fill="none"
            />
          )}
        </Up>
      );
    case "cash":
      return (
        <Up up={up} r={-8} y={-24}>
          {[2, 1, 0].map((i) => (
            <g key={i} transform={`translate(${i * 6} ${-i * 9}) rotate(${i * 7})`}>
              <rect x={-50} y={-26} width={100} height={52} rx={4} fill={f(i % 2 ? "#7FBF7A" : "#96D08E")} />
              <rect x={-43} y={-19} width={86} height={38} rx={3} fill="none" stroke={f("#4A8A4E")} strokeWidth={3} />
              <circle r={13} fill={f("#4A8A4E")} />
            </g>
          ))}
        </Up>
      );
    case "map":
      return (
        <Up up={up} r={-4} y={-14}>
          <path d="M -66 -44 L -22 -54 L 22 -44 L 66 -54 V 40 L 22 50 L -22 40 L -66 50 Z" fill={f("#EAD9A8")} />
          {sil ? null : (
            <>
              <path d="M -22 -54 L 22 -44 V 50 L -22 40 Z" fill="#000" opacity={0.08} />
              <path d="M -50 -20 Q -30 10 -6 -10 T 40 14" stroke="#C8344A" strokeWidth={5} strokeDasharray="9 7" fill="none" />
              <path d="M 34 4 l 16 18 m 0 -18 l -16 18" stroke="#C8344A" strokeWidth={6} strokeLinecap="round" />
              <path d="M -50 24 q 12 -16 24 0 M 0 -30 q 10 -14 22 0" stroke="#5E8A4E" strokeWidth={5} fill="none" />
            </>
          )}
        </Up>
      );
    case "compass":
      return (
        <Up up={up} y={-32}>
          <circle r={37} fill={f("#C8922A")} />
          <circle r={29} fill={f("#FBF6EA")} />
          {sil ? null : (
            <g transform={`rotate(${28 + Math.sin(frame * 0.09) * 14})`}>
              <path d="M -7 0 L 0 -24 L 7 0 Z" fill="#D8344A" />
              <path d="M -7 0 L 0 24 L 7 0 Z" fill="#4A5A6E" />
            </g>
          )}
          <circle r={4} fill={gold} />
        </Up>
      );
    case "teddy":
      return (
        <Up up={up} y={-30}>
          <circle cx={-18} cy={-48} r={10} fill={f("#A8743C")} />
          <circle cx={18} cy={-48} r={10} fill={f("#A8743C")} />
          <ellipse cy={14} rx={27} ry={30} fill={f("#B8824A")} />
          <circle cy={-30} r={26} fill={f("#C8935A")} />
          <ellipse cx={-28} cy={6} rx={11} ry={17} fill={f("#A8743C")} transform="rotate(28 -28 6)" />
          <ellipse cx={28} cy={6} rx={11} ry={17} fill={f("#A8743C")} transform="rotate(-28 28 6)" />
          <ellipse cx={-16} cy={42} rx={14} ry={11} fill={f("#A8743C")} />
          <ellipse cx={16} cy={42} rx={14} ry={11} fill={f("#A8743C")} />
          {sil ? null : (
            <>
              <ellipse cy={-22} rx={12} ry={9} fill="#F0DAB4" />
              <circle cx={-9} cy={-34} r={3.5} fill="#2B2430" />
              <circle cx={9} cy={-34} r={3.5} fill="#2B2430" />
              <ellipse cy={-25} rx={5} ry={3.5} fill="#2B2430" />
            </>
          )}
        </Up>
      );
    case "cane":
      return (
        <Up up={up}>
          <path d="M 0 214 V -22 Q 0 -50 24 -50 Q 44 -48 42 -26" stroke={wood} strokeWidth={11} fill="none" strokeLinecap="round" />
        </Up>
      );
    case "club":
      return (
        <Up up={up} r={14}>
          <path d="M -8 40 H 8 L 22 -120 Q 18 -156 0 -158 Q -20 -156 -24 -120 Z" fill={wood} />
          {dim("M 8 40 L 22 -120 Q 18 -156 0 -158 Q 12 -90 0 40 Z")}
          {sil
            ? null
            : [
                [-8, -120],
                [8, -98],
                [-6, -74],
              ].map(([x, y]) => <circle key={y} cx={x} cy={y} r={5} fill="#5A3820" />)}
        </Up>
      );
    case "lasso":
      return (
        <Up up={up}>
          <path d="M 0 0 Q 10 -60 0 -120" stroke={f("#D9B87A")} strokeWidth={7} fill="none" />
          <ellipse
            cx={Math.sin(frame * 0.2) * 14}
            cy={-150}
            rx={84}
            ry={27}
            fill="none"
            stroke={f("#D9B87A")}
            strokeWidth={7}
            transform={`rotate(${Math.sin(frame * 0.2) * 8} 0 -150)`}
          />
        </Up>
      );
    case "medkit":
      return (
        <Up up={up} y={36}>
          <path d="M -18 -28 V -40 H 18 V -28" stroke={f("#8E1D22")} strokeWidth={8} fill="none" />
          <rect x={-46} y={-28} width={92} height={66} rx={9} fill={f("#D8322E")} />
          <path d="M -8 -18 H 8 V -3 H 23 V 13 H 8 V 28 H -8 V 13 H -23 V -3 H -8 Z" fill={f("#fff")} />
        </Up>
      );
    case "blueprint":
      return (
        <Up up={up} r={-6} y={-16}>
          <rect x={-60} y={-46} width={120} height={92} fill={f("#2F6AA8")} />
          {sil ? null : (
            <path
              d="M -44 28 V -8 L -14 -32 L 16 -8 V 28 Z M -24 28 V 6 H -6 V 28 M 28 -28 H 50 M 28 -14 H 50 M 28 0 H 44"
              stroke="#E8F4FF"
              strokeWidth={4}
              fill="none"
            />
          )}
          <rect x={-68} y={-52} width={14} height={104} rx={7} fill={f("#24527F")} />
        </Up>
      );
    case "diploma":
      return (
        <Up up={up} r={-34}>
          <rect x={-15} y={-64} width={30} height={118} rx={13} fill={f("#FBF4E0")} />
          <rect x={-17} y={-12} width={34} height={13} fill={f("#C8344A")} />
          <path d="M -4 0 L -16 30 L -4 24 L 2 36 L 8 0 Z" fill={f("#A8242E")} />
        </Up>
      );
    case "wateringCan":
      return (
        <Up up={up} y={26}>
          <path d="M -24 -30 Q 0 -66 30 -28" stroke={f("#3A8E6E")} strokeWidth={9} fill="none" />
          <path d="M -34 -32 H 34 L 38 38 H -38 Z" fill={f("#4FB08C")} />
          {dim("M 12 -32 H 34 L 38 38 H 16 Z")}
          <path d="M 34 12 L 78 -40 L 88 -32 L 38 34 Z" fill={f("#4FB08C")} />
          <path d="M 68 -50 L 98 -26 L 90 -20 L 64 -42 Z" fill={f("#3A8E6E")} />
        </Up>
      );
    case "gamepad":
      return (
        <Up up={up} y={-12}>
          <path
            d="M -44 -22 H 44 Q 66 -18 62 22 Q 54 42 38 20 Q 30 10 18 10 H -18 Q -30 10 -38 20 Q -54 42 -62 22 Q -66 -18 -44 -22 Z"
            fill={f("#F0F2F6")}
          />
          {sil ? null : (
            <>
              <path d="M -40 -12 h 8 v 8 h 8 v 8 h -8 v 8 h -8 v -8 h -8 v -8 h 8 Z" fill="#33353F" />
              <circle cx={30} cy={-10} r={5} fill="#E8485E" />
              <circle cx={42} cy={0} r={5} fill="#4FA86A" />
            </>
          )}
        </Up>
      );
    case "boxingGlove":
      return (
        <Up up={up} y={-12}>
          <path d="M -26 24 Q -34 -30 0 -36 Q 40 -34 34 6 Q 30 28 16 30 H -20 Z" fill={f("#D8322E")} />
          <path d="M -22 4 Q -46 -4 -36 -22 Q -20 -30 -12 -8 Z" fill={f("#B8242A")} />
          <rect x={-22} y={24} width={40} height={18} rx={5} fill={f("#F4F0E8")} />
        </Up>
      );
    case "drumstick":
      return (
        <Up up={up} r={16}>
          <rect x={-6} y={-4} width={12} height={44} rx={6} fill={f("#F6EDD8")} />
          <circle cx={-6} cy={42} r={8} fill={f("#F6EDD8")} />
          <circle cx={6} cy={42} r={8} fill={f("#F6EDD8")} />
          <path d="M -10 0 Q -44 -40 -22 -78 Q 4 -100 28 -72 Q 42 -36 10 0 Z" fill={f("#C87832")} />
          {dim("M 10 -90 Q 42 -70 34 -44 Q 28 -16 10 0 H 0 Q 26 -40 10 -90 Z")}
        </Up>
      );
    case "popcorn":
      return (
        <Up up={up} y={-20}>
          <path d="M -30 -30 H 30 L 22 44 H -22 Z" fill={f("#F6F2EA")} />
          <path d="M -18 -30 H -6 L -5 44 H -14 Z M 6 -30 H 18 L 14 44 H 5 Z" fill={f("#D8322E")} />
          {[
            [-22, -36],
            [-6, -44],
            [12, -42],
            [24, -34],
            [2, -32],
            [-14, -52],
            [8, -58],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={11} fill={f(x % 4 ? "#FBEFC0" : "#F6DE94")} />
          ))}
        </Up>
      );
    case "donut":
      return (
        <Up up={up} y={-32}>
          <path
            fillRule="evenodd"
            d="M -40 0 A 40 40 0 1 1 40 0 A 40 40 0 1 1 -40 0 Z M -13 0 A 13 13 0 1 0 13 0 A 13 13 0 1 0 -13 0 Z"
            fill={f("#D9A05E")}
          />
          <path
            fillRule="evenodd"
            d="M -34 -2 A 34 32 0 1 1 34 -2 Q 32 20 20 18 Q 10 30 0 24 Q -12 32 -20 20 Q -32 20 -34 -2 Z M -14 0 A 14 14 0 1 0 14 0 A 14 14 0 1 0 -14 0 Z"
            fill={f("#F28AB0")}
          />
          {sil
            ? null
            : [
                [-22, -14, 30],
                [0, -26, 80],
                [22, -12, 10],
                [-20, 8, 100],
                [18, 10, 50],
              ].map(([x, y, r], i) => (
                <rect
                  key={x}
                  x={x - 5}
                  y={y - 2}
                  width={10}
                  height={4}
                  rx={2}
                  fill={["#fff", "#4FB0D6", "#F4C64E", "#F4C64E", "#fff"][i]}
                  transform={`rotate(${r} ${x} ${y})`}
                />
              ))}
        </Up>
      );
    case "hourglass":
      return (
        <Up up={up} y={-34}>
          <path d="M -26 -44 H 26 Q 26 -14 6 0 Q 26 14 26 44 H -26 Q -26 14 -6 0 Q -26 -14 -26 -44 Z" fill={f("#DCEEF4")} opacity={0.85} />
          <path d="M -18 -24 H 18 Q 12 -10 0 -2 Q -12 -10 -18 -24 Z M -22 42 Q 0 6 22 42 Z" fill={f("#E8B04A")} />
          <rect x={-34} y={-54} width={68} height={12} rx={4} fill={wood} />
          <rect x={-34} y={42} width={68} height={12} rx={4} fill={wood} />
        </Up>
      );
    case "bomb":
      return (
        <Up up={up} y={-36}>
          <circle r={38} fill={f("#2B2E3A")} />
          <ellipse cx={-13} cy={-14} rx={10} ry={7} fill={f("#6A7080")} />
          <rect x={-10} y={-50} width={20} height={16} rx={3} fill={f("#4A4E5A")} />
          <path d="M 0 -50 Q 4 -76 26 -76" stroke={f("#D9C49A")} strokeWidth={6} fill="none" />
          {sil ? null : (
            <g transform={`translate(28 -76) scale(${1 + Math.sin(frame * 0.8) * 0.2}) rotate(${frame * 9})`}>
              <path d="M 0 -20 L 5 -5 L 20 0 L 5 5 L 0 20 L -5 5 L -20 0 L -5 -5 Z" fill="#FFB23E" />
              <circle r={6} fill="#FFF1B8" />
            </g>
          )}
        </Up>
      );
    default:
      return null;
  }
};
/** Same colour, darker. Handy when you add your own item. */
export const darker = (c: string) => shade(c, 0.78);
