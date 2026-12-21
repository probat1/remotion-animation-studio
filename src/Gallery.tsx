import React from "react";
import { AbsoluteFill } from "remotion";
import * as P from "./components/Props";
import * as S from "./components/Scenery";
import * as Sets from "./components/Sets";
import * as Cars from "./components/Vehicles";
import { Expression, Hold, LOOKS, POSES, PuppetCharacter } from "./components/PuppetCharacter";
import { ACT_PALETTES, FONTS } from "./theme";

/* Contact sheets of every asset, labelled with the name you use in code. */

const Sheet: React.FC<{ title: string; cols: number; cellW: number; cellH: number; bg?: string; items: Array<[string, React.ReactNode]> }> = ({ title, cols, cellW, cellH, bg = "#E9E2D0", items }) => (
  <AbsoluteFill style={{ background: "#141827", padding: 40, fontFamily: FONTS.body, color: "#fff" }}>
    <div style={{ fontFamily: FONTS.display, fontSize: 64, lineHeight: "80px", marginBottom: 20 }}>{title}</div>
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cellW}px)`, gap: 16 }}>
      {items.map(([name, node]) => (
        <div key={name} style={{ width: cellW, height: cellH, background: bg, borderRadius: 12, overflow: "hidden", position: "relative" }}>
          {node}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "rgba(20,24,39,0.86)", fontSize: 19, fontWeight: 600, textAlign: "center", lineHeight: "32px" }}>{name}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
export const sheetHeight = (n: number, cols: number, cellH: number) => 180 + Math.ceil(n / cols) * (cellH + 16);

/** Fits art into a cell: `box` is the visible area as [x, y, w, h]. */
const Fit: React.FC<{ box: [number, number, number, number]; children: React.ReactNode }> = ({ box, children }) => (
  <svg viewBox={box.join(" ")} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>{children}</svg>
);

const HUMAN: [number, number, number, number] = [-190, -520, 380, 590];
const who = Object.keys(LOOKS);
export const CHAR_H = sheetHeight(who.length, 9, 300);
export const Characters: React.FC = () => (
  <Sheet title="CHARACTERS  ·  LOOKS" cols={9} cellW={190} cellH={300} items={who.map((k) => [k, <Fit key={k} box={HUMAN}><PuppetCharacter id={k} look={LOOKS[k]} x={0} y={0} /></Fit>])} />
);

const poses = Object.keys(POSES);
export const POSE_H = sheetHeight(poses.length, 9, 270);
export const Poses: React.FC = () => (
  <Sheet title="POSES" cols={9} cellW={190} cellH={270} items={poses.map((k) => [k, <Fit key={k} box={[-240, -560, 480, 640]}><PuppetCharacter id={k} look={LOOKS.casual} x={0} y={0} pose={POSES[k]} /></Fit>])} />
);

const FACES: Expression[] = ["neutral", "smile", "smirk", "grin", "shock", "worried", "angry", "sad", "focused", "sing", "shout", "squint"];
export const FACE_H = sheetHeight(FACES.length, 6, 290);
export const Expressions: React.FC = () => (
  <Sheet title="EXPRESSIONS" cols={6} cellW={292} cellH={290} items={FACES.map((k) => [k, <Fit key={k} box={[-90, -470, 180, 190]}><PuppetCharacter id={k} look={LOOKS.townsman} x={0} y={0} expression={k} /></Fit>])} />
);

const HOLDS: Hold[] = ["books", "briefcase", "crowbar", "glass", "phone", "magnifier", "binder", "flashlight", "pen", "paper", "crutch", "spear", "sword", "shield", "roundShield", "scutum", "hammer", "scroll", "crosier", "quill", "pick", "trowel", "coinbag", "cross", "candle", "bundle", "standard"];
export const HOLD_H = sheetHeight(HOLDS.length, 9, 290);
export const HeldItems: React.FC = () => (
  <Sheet title="HELD ITEMS" cols={9} cellW={190} cellH={290} items={HOLDS.map((k) => [k, <Fit key={k} box={[-230, -620, 500, 700]}><PuppetCharacter id={k} look={LOOKS.villager} x={0} y={0} hold={k} pose={POSES.staff} /></Fit>])} />
);

const PROPS: Array<[string, React.ReactNode]> = [
  ["Portrait", <Fit box={[-130, -140, 260, 290]}><P.Portrait x={0} y={0} /></Fit>],
  ["Corkboard + RedString", <Fit box={[-440, -280, 880, 640]}><P.Corkboard x={0} y={0} w={760} h={440}><P.RedString pts={[[-280, -120], [0, 90], [280, -120]]} progress={1} /><P.Pin x={-280} y={-120} /><P.Pin x={0} y={90} /><P.Pin x={280} y={-120} /></P.Corkboard></Fit>],
  ["WantedPoster", <Fit box={[-200, -240, 400, 510]}><P.WantedPoster x={0} y={0} /></Fit>],
  ["Newspaper", <Fit box={[-460, -400, 920, 880]}><P.Newspaper x={0} y={0} headline="BIG NEWS" sub="Read all about it" /></Fit>],
  ["CRT", <Fit box={[-370, -310, 740, 680]}><P.CRT x={0} y={0} lines={["READY", "> RUN", "LOADING..."]} /></Fit>],
  ["RotaryPhone", <Fit box={[-200, -230, 400, 300]}><P.RotaryPhone x={0} y={0} /></Fit>],
  ["Desk", <Fit box={[-400, -120, 800, 560]}><P.Desk x={0} y={0} /></Fit>],
  ["Gavel", <Fit box={[-260, -200, 520, 400]}><P.Gavel x={0} y={0} /></Fit>],
  ["DigitalClock", <Fit box={[-220, -140, 440, 320]}><P.DigitalClock x={0} y={0} /></Fit>],
  ["Bed", <Fit box={[-420, -360, 840, 560]}><P.Bed x={0} y={0} /></Fit>],
  ["BarCounter + Bottle", <Fit box={[560, 300, 800, 640]}><P.BarCounter y={600} /><P.Bottle x={820} y={600} color="#3E6A4A" /><P.Bottle x={960} y={600} color="#9A4A2A" h={170} /><P.Bottle x={1090} y={600} color="#5A7AA8" /></Fit>],
  ["Nameplate", <Fit box={[-280, -160, 560, 400]}><P.Nameplate x={0} y={0} text="YOUR NAME" sub="JOB TITLE" /></Fit>],
  ["MagazineCover", <Fit box={[-270, -340, 540, 740]}><P.MagazineCover x={0} y={0} /></Fit>],
  ["TapeRecorder", <Fit box={[-260, -200, 520, 400]}><P.TapeRecorder x={0} y={0} /></Fit>],
  ["GasPump", <Fit box={[-260, -480, 520, 600]}><P.GasPump x={0} y={0} /></Fit>],
  ["Watchtower", <Fit box={[-340, -640, 680, 740]}><P.Watchtower x={0} y={0} /></Fit>],
];
const SCENERY: Array<[string, React.ReactNode]> = [
  ["Castle", <Fit box={[-320, -520, 640, 640]}><S.Castle /></Fit>],
  ["RoundArchChurch", <Fit box={[-420, -640, 840, 760]}><S.RoundArchChurch /></Fit>],
  ["SpireCathedral", <Fit box={[-480, -1020, 960, 1140]}><S.SpireCathedral /></Fit>],
  ["House", <Fit box={[-220, -330, 440, 410]}><S.House /></Fit>],
  ["BigTree", <Fit box={[-420, -760, 840, 880]}><S.BigTree /></Fit>],
  ["Mill", <Fit box={[-340, -900, 680, 1000]}><S.Mill /></Fit>],
  ["Hill", <Fit box={[-640, -520, 1280, 820]}><S.Hill /></Fit>],
  ["Longship", <Fit box={[-380, -520, 760, 700]}><S.Longship /></Fit>],
  ["Ox", <Fit box={[-280, -330, 560, 430]}><S.Ox /></Fit>],
  ["Cart", <Fit box={[-300, -340, 600, 440]}><S.Cart /></Fit>],
  ["Sheep", <Fit box={[-180, -230, 360, 310]}><S.Sheep /></Fit>],
  ["Penny", <Fit box={[-90, -90, 180, 190]}><S.Penny gold /></Fit>],
  ["Rosette", <Fit box={[-140, -120, 280, 300]}><S.Rosette /></Fit>],
  ["Apple", <Fit box={[-460, -480, 920, 960]}><S.Apple /></Fit>],
  ["Scissors", <Fit box={[-300, -340, 600, 700]}><S.Scissors /></Fit>],
  ["Parchment", <Fit box={[-430, -80, 860, 960]}><S.Parchment /></Fit>],
  ["Heart, Note, Bolt", <Fit box={[-300, -200, 600, 460]}><S.Heart x={-180} /><S.Note /><S.Bolt x={170} y={90} s={0.5} /></Fit>],
  ["Pennant", <Fit box={[-40, -100, 160, 130]}><S.Pennant x={0} y={0} /></Fit>],
];
const CARS: Array<[string, React.ReactNode]> = (["CompactCar", "PoliceCar", "Convertible", "Van", "SemiTruck"] as const).map((k) => {
  const Car = Cars[k] as React.FC<Cars.CarProps>;
  return [k, <Fit key={k} box={k === "SemiTruck" ? [-900, -640, 1300, 760] : [-420, -430, 840, 560]}><Car x={0} y={0} /></Fit>];
});
const ALL_PROPS = [...PROPS, ...SCENERY, ...CARS];
export const PROP_H = sheetHeight(ALL_PROPS.length, 6, 260);
export const PropsSheet: React.FC = () => <Sheet title="PROPS, BUILDINGS AND VEHICLES" cols={6} cellW={292} cellH={260} bg="#BFD3D8" items={ALL_PROPS} />;

type SetC = React.FC<{ pal: (typeof ACT_PALETTES)[1]; layer: "far" | "mid" | "ground" }>;
const SETS: Array<[string, SetC, 1 | 2 | 3 | 4]> = [
  ["NightLot", Sets.NightLot, 1], ["Campus", Sets.Campus, 1], ["LibraryInterior", Sets.LibraryInterior, 1], ["Precinct", Sets.Precinct, 2],
  ["NightAlley", Sets.NightAlley, 2], ["Highway", Sets.Highway, 3], ["DeepForest", Sets.DeepForest, 2], ["Office", Sets.Office, 1],
  ["Bedroom", Sets.Bedroom, 2], ["Bar", Sets.Bar, 1], ["LakePark", Sets.LakePark, 4], ["Courtroom", Sets.Courtroom, 4],
  ["JailCell", Sets.JailCell, 2], ["PrisonYard", Sets.PrisonYard, 3], ["Suburb", Sets.Suburb, 1], ["Interrogation", Sets.Interrogation, 2],
];
export const SET_H = sheetHeight(SETS.length, 3, 338);
export const SetsSheet: React.FC = () => (
  <Sheet title="SETS (1920x1080, THREE PARALLAX LAYERS EACH)" cols={3} cellW={600} cellH={338} items={SETS.map(([name, C, act]) => [name, (
    <div key={name} style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(0.3125)", transformOrigin: "0 0", overflow: "hidden", background: "#000" }}>
      {(["far", "mid", "ground"] as const).map((layer) => <AbsoluteFill key={layer}><C pal={ACT_PALETTES[act]} layer={layer} /></AbsoluteFill>)}
    </div>
  )])} />
);

const SKY_NAMES = Object.keys(S.SKIES) as S.SkyName[];
export const SKY_H = sheetHeight(SKY_NAMES.length, 6, 480);
export const Skies: React.FC = () => (
  <Sheet title="SKIES (1080x1920)" cols={6} cellW={292} cellH={480} items={SKY_NAMES.map((k) => [k, (
    <div key={k} style={{ position: "absolute", width: 1080, height: 1920, transform: "scale(0.27)", transformOrigin: "0 0" }}><S.SkyV sky={k} clouds={4} sun={[780, 560, 80]} h={1500} /></div>
  )])} />
);
