import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import * as AnimalsA from "./components/AnimalsA";
import * as Boats from "./components/Boats";
import * as Buildings from "./components/Buildings";
import * as Effects from "./components/Effects";
import * as Everyday from "./components/Everyday";
import * as HistoryProps from "./components/HistoryProps";
import * as Icons from "./components/Icons";
import * as Landmarks from "./components/Landmarks";
import * as MoreAnimals from "./components/MoreAnimals";
import * as MoreVehicles from "./components/MoreVehicles";
import * as Nature from "./components/Nature";
import * as Pyramids from "./components/Pyramids";
import * as Space from "./components/Space";
import * as P from "./components/Props";
import * as S from "./components/Scenery";
import * as Sets from "./components/Sets";
import * as MoreSets from "./components/MoreSets";
import * as Cars from "./components/Vehicles";
import { Expression, FANTASY, HISTORY, Hold, LOOKS, Look, MODERN, POSES, PuppetCharacter, vary } from "./components/PuppetCharacter";
import { Picture } from "./scenes/Picture";
import { PICTURES } from "./storyboard/pictures";
import { ACT_PALETTES, C, FONTS } from "./theme";

/* Contact sheets of every asset, labelled with the name you use in code. */

const Sheet: React.FC<{
  title: string;
  cols: number;
  cellW: number;
  cellH: number;
  bg?: string;
  items: Array<[string, React.ReactNode]>;
}> = ({ title, cols, cellW, cellH, bg = "#E9E2D0", items }) => (
  <AbsoluteFill style={{ background: "#141827", padding: 40, fontFamily: FONTS.body, color: "#fff" }}>
    <div style={{ fontFamily: FONTS.display, fontSize: 64, lineHeight: "80px", marginBottom: 20 }}>{title}</div>
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cellW}px)`, gap: 16 }}>
      {items.map(([name, node]) => (
        <div key={name} style={{ width: cellW, height: cellH, background: bg, borderRadius: 12, overflow: "hidden", position: "relative" }}>
          {node}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(20,24,39,0.86)",
              fontSize: name.length > 16 ? 16 : 19,
              fontWeight: 600,
              textAlign: "center",
              lineHeight: "32px",
            }}
          >
            {name}
          </div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
export const sheetHeight = (n: number, cols: number, cellH: number) => 180 + Math.ceil(n / cols) * (cellH + 16);

/** Fits art into a cell: `box` is the visible area as [x, y, w, h]. */
const Fit: React.FC<{ box: [number, number, number, number]; children: React.ReactNode }> = ({ box, children }) => (
  <svg viewBox={box.join(" ")} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);

/** Every picture name a storyboard can use, drawn the way the scenes draw it. */
const pictures = Object.keys(PICTURES);
export const PICTURES_H = sheetHeight(pictures.length, 11, 190);
export const PicturesSheet: React.FC = () => (
  <Sheet
    title={`STORYBOARD PICTURES  ·  ${pictures.length}`}
    cols={11}
    cellW={152}
    cellH={190}
    bg={C.cream}
    items={pictures.map((k) => [
      k,
      <Fit key={k} box={[0, 0, 152, 190]}>
        <Picture name={k} x={76} y={79} w={130} h={130} at={-60} />
      </Fit>,
    ])}
  />
);

const HUMAN: [number, number, number, number] = [-150, -600, 440, 700];
const castSheet = (title: string, group: Record<string, Look>): [React.FC, number] => {
  const names = Object.keys(group);
  return [
    () => (
      <Sheet
        title={`${title}  ·  ${names.length}`}
        cols={10}
        cellW={169}
        cellH={270}
        items={names.map((k) => [
          k,
          <Fit key={k} box={HUMAN}>
            <PuppetCharacter id={k} look={group[k]} x={0} y={0} />
          </Fit>,
        ])}
      />
    ),
    sheetHeight(names.length, 10, 270),
  ];
};
export const [ModernCast, MODERN_H] = castSheet("MODERN CHARACTERS", MODERN);
export const [HistoryCast, HISTORY_H] = castSheet("HISTORY AND ROYALTY", HISTORY);
export const [FantasyCast, FANTASY_H] = castSheet("FANTASY, ROBOTS AND ANIMALS", FANTASY);

const poses = Object.keys(POSES);
export const POSE_H = sheetHeight(poses.length, 9, 270);
export const Poses: React.FC = () => (
  <Sheet
    title="POSES"
    cols={9}
    cellW={190}
    cellH={270}
    items={poses.map((k) => [
      k,
      <Fit key={k} box={[-240, -560, 480, 640]}>
        <PuppetCharacter id={k} look={LOOKS.casual} x={0} y={0} pose={POSES[k]} />
      </Fit>,
    ])}
  />
);

const FACES: Expression[] = ["neutral", "smile", "smirk", "grin", "shock", "worried", "angry", "sad", "focused", "sing", "shout", "squint"];
export const FACE_H = sheetHeight(FACES.length, 6, 290);
export const Expressions: React.FC = () => (
  <Sheet
    title="EXPRESSIONS"
    cols={6}
    cellW={292}
    cellH={290}
    items={FACES.map((k) => [
      k,
      <Fit key={k} box={[-90, -470, 180, 190]}>
        <PuppetCharacter id={k} look={LOOKS.townsman} x={0} y={0} expression={k} />
      </Fit>,
    ])}
  />
);

const HOLDS: Hold[] = [
  "books",
  "briefcase",
  "crowbar",
  "glass",
  "phone",
  "magnifier",
  "binder",
  "flashlight",
  "pen",
  "paper",
  "spear",
  "sword",
  "shield",
  "roundShield",
  "scutum",
  "hammer",
  "scroll",
  "crosier",
  "quill",
  "pick",
  "trowel",
  "coinbag",
  "cross",
  "candle",
  "bundle",
  "standard",
  "jug",
  "mug",
  "beef",
  "brush",
  "umbrella",
  "parasol",
  "balloon",
  "guitar",
  "microphone",
  "smartphone",
  "laptop",
  "tablet",
  "camcorder",
  "coffee",
  "pizza",
  "iceCream",
  "burger",
  "soda",
  "wand",
  "orbStaff",
  "broom",
  "mop",
  "wrench",
  "screwdriver",
  "saw",
  "axe",
  "bow",
  "torch",
  "lantern",
  "key",
  "gavel",
  "flask",
  "testTube",
  "syringe",
  "clipboard",
  "newspaper",
  "letter",
  "flowers",
  "gift",
  "trophy",
  "flag",
  "sign",
  "ball",
  "basketball",
  "racket",
  "bat",
  "fishingRod",
  "shovel",
  "pitchfork",
  "tray",
  "pan",
  "ladle",
  "rollingPin",
  "palette",
  "megaphone",
  "binoculars",
  "spyglass",
  "skull",
  "crystalBall",
  "fan",
  "katana",
  "cash",
  "map",
  "compass",
  "teddy",
  "cane",
  "club",
  "lasso",
  "medkit",
  "blueprint",
  "diploma",
  "wateringCan",
  "gamepad",
  "boxingGlove",
  "drumstick",
  "popcorn",
  "donut",
  "hourglass",
  "bomb",
];
export const HOLD_H = sheetHeight(HOLDS.length, 10, 250);
export const HeldItems: React.FC = () => (
  <Sheet
    title={`HELD ITEMS  ·  ${HOLDS.length}`}
    cols={10}
    cellW={169}
    cellH={250}
    items={HOLDS.map((k) => [
      k,
      <Fit key={k} box={[-110, -640, 480, 710]}>
        <PuppetCharacter id={k} look={LOOKS.dad} x={0} y={0} hold={k} pose={POSES.staff} />
      </Fit>,
    ])}
  />
);

/** The same judge, a different person for each seed: vary(LOOKS.judge, "seed"). */
export const VARY_H = sheetHeight(20, 10, 270);
export const VariedCast: React.FC = () => (
  <Sheet
    title="VARY  ·  ONE LOOK, ENDLESS PEOPLE"
    cols={10}
    cellW={169}
    cellH={270}
    items={Array.from({ length: 20 }).map((_, i) => {
      const from = i < 10 ? "judge" : "casual";
      return [
        `${from} "case-${i + 1}"`,
        <Fit key={i} box={HUMAN}>
          <PuppetCharacter id={`v${i}`} look={vary(LOOKS[from], `case-${i + 1}`, from === "casual")} x={0} y={0} />
        </Fit>,
      ];
    })}
  />
);

const PROPS: Array<[string, React.ReactNode]> = [
  [
    "Portrait",
    <Fit box={[-130, -140, 260, 290]}>
      <P.Portrait x={0} y={0} />
    </Fit>,
  ],
  [
    "Corkboard + RedString",
    <Fit box={[-440, -280, 880, 640]}>
      <P.Corkboard x={0} y={0} w={760} h={440}>
        <P.RedString
          pts={[
            [-280, -120],
            [0, 90],
            [280, -120],
          ]}
          progress={1}
        />
        <P.Pin x={-280} y={-120} />
        <P.Pin x={0} y={90} />
        <P.Pin x={280} y={-120} />
      </P.Corkboard>
    </Fit>,
  ],
  [
    "WantedPoster",
    <Fit box={[-200, -240, 400, 510]}>
      <P.WantedPoster x={0} y={0} />
    </Fit>,
  ],
  [
    "Newspaper",
    <Fit box={[-460, -400, 920, 880]}>
      <P.Newspaper x={0} y={0} headline="BIG NEWS" sub="Read all about it" />
    </Fit>,
  ],
  [
    "CRT",
    <Fit box={[-370, -310, 740, 680]}>
      <P.CRT x={0} y={0} lines={["READY", "> RUN", "LOADING..."]} />
    </Fit>,
  ],
  [
    "RotaryPhone",
    <Fit box={[-200, -230, 400, 300]}>
      <P.RotaryPhone x={0} y={0} />
    </Fit>,
  ],
  [
    "Desk",
    <Fit box={[-400, -120, 800, 560]}>
      <P.Desk x={0} y={0} />
    </Fit>,
  ],
  [
    "Gavel",
    <Fit box={[-260, -200, 520, 400]}>
      <P.Gavel x={0} y={0} />
    </Fit>,
  ],
  [
    "DigitalClock",
    <Fit box={[-220, -140, 440, 320]}>
      <P.DigitalClock x={0} y={0} />
    </Fit>,
  ],
  [
    "Bed",
    <Fit box={[-420, -360, 840, 560]}>
      <P.Bed x={0} y={0} />
    </Fit>,
  ],
  [
    "BarCounter + Bottle",
    <Fit box={[560, 300, 800, 640]}>
      <P.BarCounter y={600} />
      <P.Bottle x={820} y={600} color="#3E6A4A" />
      <P.Bottle x={960} y={600} color="#9A4A2A" h={170} />
      <P.Bottle x={1090} y={600} color="#5A7AA8" />
    </Fit>,
  ],
  [
    "Nameplate",
    <Fit box={[-280, -160, 560, 400]}>
      <P.Nameplate x={0} y={0} text="YOUR NAME" sub="JOB TITLE" />
    </Fit>,
  ],
  [
    "MagazineCover",
    <Fit box={[-270, -340, 540, 740]}>
      <P.MagazineCover x={0} y={0} />
    </Fit>,
  ],
  [
    "TapeRecorder",
    <Fit box={[-260, -200, 520, 400]}>
      <P.TapeRecorder x={0} y={0} />
    </Fit>,
  ],
  [
    "GasPump",
    <Fit box={[-260, -480, 520, 600]}>
      <P.GasPump x={0} y={0} />
    </Fit>,
  ],
  [
    "Watchtower",
    <Fit box={[-340, -640, 680, 740]}>
      <P.Watchtower x={0} y={0} />
    </Fit>,
  ],
];
const SCENERY: Array<[string, React.ReactNode]> = [
  [
    "Castle",
    <Fit box={[-320, -520, 640, 640]}>
      <S.Castle />
    </Fit>,
  ],
  [
    "RoundArchChurch",
    <Fit box={[-420, -640, 840, 760]}>
      <S.RoundArchChurch />
    </Fit>,
  ],
  [
    "SpireCathedral",
    <Fit box={[-480, -1020, 960, 1140]}>
      <S.SpireCathedral />
    </Fit>,
  ],
  [
    "House",
    <Fit box={[-220, -330, 440, 410]}>
      <S.House />
    </Fit>,
  ],
  [
    "BigTree",
    <Fit box={[-420, -760, 840, 880]}>
      <S.BigTree />
    </Fit>,
  ],
  [
    "Mill",
    <Fit box={[-340, -900, 680, 1000]}>
      <S.Mill />
    </Fit>,
  ],
  [
    "Hill",
    <Fit box={[-640, -520, 1280, 820]}>
      <S.Hill />
    </Fit>,
  ],
  [
    "Longship",
    <Fit box={[-380, -520, 760, 700]}>
      <S.Longship />
    </Fit>,
  ],
  [
    "Ox",
    <Fit box={[-280, -330, 560, 430]}>
      <S.Ox />
    </Fit>,
  ],
  [
    "Cart",
    <Fit box={[-300, -340, 600, 440]}>
      <S.Cart />
    </Fit>,
  ],
  [
    "Sheep",
    <Fit box={[-180, -230, 360, 310]}>
      <S.Sheep />
    </Fit>,
  ],
  [
    "Penny",
    <Fit box={[-90, -90, 180, 190]}>
      <S.Penny gold />
    </Fit>,
  ],
  [
    "Rosette",
    <Fit box={[-140, -120, 280, 300]}>
      <S.Rosette />
    </Fit>,
  ],
  [
    "Apple",
    <Fit box={[-460, -480, 920, 960]}>
      <S.Apple />
    </Fit>,
  ],
  [
    "Scissors",
    <Fit box={[-300, -340, 600, 700]}>
      <S.Scissors />
    </Fit>,
  ],
  [
    "Parchment",
    <Fit box={[-430, -80, 860, 960]}>
      <S.Parchment />
    </Fit>,
  ],
  [
    "Heart, Note, Bolt",
    <Fit box={[-300, -200, 600, 460]}>
      <S.Heart x={-180} />
      <S.Note />
      <S.Bolt x={170} y={90} s={0.5} />
    </Fit>,
  ],
  [
    "Pennant",
    <Fit box={[-40, -100, 160, 130]}>
      <S.Pennant x={0} y={0} />
    </Fit>,
  ],
];
const CARS: Array<[string, React.ReactNode]> = (["CompactCar", "PoliceCar", "Convertible", "Van", "SemiTruck"] as const).map((k) => {
  const Car = Cars[k] as React.FC<Cars.CarProps>;
  return [
    k,
    <Fit key={k} box={k === "SemiTruck" ? [-900, -640, 1300, 760] : [-420, -430, 840, 560]}>
      <Car x={0} y={0} />
    </Fit>,
  ];
});
const ALL_PROPS = [...PROPS, ...SCENERY, ...CARS];
export const PROP_H = sheetHeight(ALL_PROPS.length, 6, 260);
export const PropsSheet: React.FC = () => (
  <Sheet title="PROPS, BUILDINGS AND VEHICLES" cols={6} cellW={292} cellH={260} bg="#BFD3D8" items={ALL_PROPS} />
);

type SetC = React.FC<{ pal: (typeof ACT_PALETTES)[1]; layer: "far" | "mid" | "ground" }>;
const SETS: Array<[string, SetC, 1 | 2 | 3 | 4]> = [
  ["NightLot", Sets.NightLot, 1],
  ["Campus", Sets.Campus, 1],
  ["LibraryInterior", Sets.LibraryInterior, 1],
  ["Precinct", Sets.Precinct, 2],
  ["NightAlley", Sets.NightAlley, 2],
  ["Highway", Sets.Highway, 3],
  ["DeepForest", Sets.DeepForest, 2],
  ["Office", Sets.Office, 1],
  ["Bedroom", Sets.Bedroom, 2],
  ["Bar", Sets.Bar, 1],
  ["LakePark", Sets.LakePark, 4],
  ["Courtroom", Sets.Courtroom, 4],
  ["JailCell", Sets.JailCell, 2],
  ["PrisonYard", Sets.PrisonYard, 3],
  ["Suburb", Sets.Suburb, 1],
  ["Interrogation", Sets.Interrogation, 2],
  ["Classroom", MoreSets.Classroom, 1],
  ["HospitalRoom", MoreSets.HospitalRoom, 1],
  ["Kitchen", MoreSets.Kitchen, 1],
  ["LivingRoom", MoreSets.LivingRoom, 1],
  ["ThroneRoom", MoreSets.ThroneRoom, 1],
  ["CityStreet", MoreSets.CityStreet, 1],
  ["Beach", MoreSets.Beach, 1],
  ["Farm", MoreSets.Farm, 1],
  ["ScienceLab", MoreSets.ScienceLab, 1],
  ["Museum", MoreSets.Museum, 1],
  ["SpaceshipBridge", MoreSets.SpaceshipBridge, 1],
  ["Desert", MoreSets.Desert, 1],
];
const SetLayers: React.FC<{ C: SetC; act: 1 | 2 | 3 | 4 }> = ({ C, act }) => (
  <>
    {(["far", "mid", "ground"] as const).map((layer) => (
      <AbsoluteFill key={layer}>
        <C pal={ACT_PALETTES[act]} layer={layer} />
      </AbsoluteFill>
    ))}
  </>
);
/** Every set as it looks in a vertical video (WideStage, centre of the set), with a person for scale. */
export const SETV_H = sheetHeight(SETS.length, 7, 384);
export const SetsVertical: React.FC = () => (
  <Sheet
    title="SETS IN VERTICAL VIDEO (CENTRE CROP, PERSON FOR SCALE)"
    cols={7}
    cellW={216}
    cellH={384}
    items={SETS.map(([name, C, act]) => [
      name,
      <div
        key={name}
        style={{
          position: "absolute",
          width: 1080,
          height: 1920,
          transform: "scale(0.2)",
          transformOrigin: "0 0",
          overflow: "hidden",
          background: "#000",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 540 - 960 * (1920 / 1080),
            top: 0,
            width: 1920,
            height: 1080,
            transform: `scale(${1920 / 1080})`,
            transformOrigin: "0 0",
          }}
        >
          <SetLayers C={C} act={act} />
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <PuppetCharacter id={`sv-${name}`} look={LOOKS.king} x={960} y={990} scale={1.15} />
          </svg>
        </div>
      </div>,
    ])}
  />
);
export const SET_H = sheetHeight(SETS.length, 3, 338);
export const SetsSheet: React.FC = () => (
  <Sheet
    title="SETS (1920x1080, THREE PARALLAX LAYERS EACH)"
    cols={3}
    cellW={600}
    cellH={338}
    items={SETS.map(([name, C, act]) => [
      name,
      <div
        key={name}
        style={{
          position: "absolute",
          width: 1920,
          height: 1080,
          transform: "scale(0.3125)",
          transformOrigin: "0 0",
          overflow: "hidden",
          background: "#000",
        }}
      >
        <SetLayers C={C} act={act} />
      </div>,
    ])}
  />
);

const SKY_NAMES = Object.keys(S.SKIES) as S.SkyName[];
export const SKY_H = sheetHeight(SKY_NAMES.length, 6, 480);
export const Skies: React.FC = () => (
  <Sheet
    title="SKIES (1080x1920)"
    cols={6}
    cellW={292}
    cellH={480}
    items={SKY_NAMES.map((k) => [
      k,
      <div key={k} style={{ position: "absolute", width: 1080, height: 1920, transform: "scale(0.27)", transformOrigin: "0 0" }}>
        <S.SkyV sky={k} clouds={4} sun={[780, 560, 80]} h={1500} />
      </div>,
    ])}
  />
);

/** Measures the art once and frames it, so new assets need no hand-written box. */
const AutoFit: React.FC<{ box?: string; children: React.ReactNode }> = ({ box, children }) => {
  const svg = useRef<SVGSVGElement>(null);
  const g = useRef<SVGGElement>(null);
  useLayoutEffect(() => {
    if (box || !svg.current || !g.current) return;
    const b = g.current.getBBox();
    const m = Math.max(b.width, b.height) * 0.05;
    svg.current.setAttribute("viewBox", `${b.x - m} ${b.y - m} ${b.width + m * 2} ${b.height * 1.16 + m * 2}`);
  }, [box]);
  return (
    <svg ref={svg} viewBox={box ?? "-200 -400 400 440"} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <g ref={g}>{children}</g>
    </svg>
  );
};

/** Every component a file exports becomes a cell. Full-frame pieces are left out; props that must be given go in `extra`. */
const FULL_FRAME = [
  "Rain",
  "Canopy",
  "Leaves",
  "Plaza",
  "ArenaInterior",
  "VaultedHall",
  "FarFields",
  "GrassField",
  "River",
  "FloodWave",
  "Rays",
  "Rewind",
  "StarField",
  "RailTrack",
  "Chain",
  "Measure",
];
const NEEDS: Record<string, object> = {
  Bush: { seed: "a" },
  BigX: { k: 1 },
  Label: { x: 0, y: 0, t: "LABEL" },
  CarvedStone: { label: "8" },
  Clapper: { snap: 0, label: "TAKE 1" },
  RampPyramid: { kind: "spiral", k: 1 },
  Rocket: { thrust: 1 },
  Fireplace: {},
  Owl: { spear: false },
  SpeechBubble: { text: "HELLO!" },
  WaterTower: { sign: "TOWN" },
  Dragon: { fire: true },
};
/** Art with hidden, clipped-off parts cannot be measured, so its box is given. */
const BOXES: Record<string, string> = {
  Earth: "-205 -205 410 460",
  DeskGlobe: "-110 -215 220 255",
  GasGiant: "-180 -180 360 405",
  RedPlanet: "-140 -140 280 315",
  RingedPlanet: "-250 -170 500 400",
  IcePlanet: "-120 -120 240 270",
};
const assetSheet = (title: string, bg: string, ...files: object[]): [React.FC, number] => {
  const items = files
    .flatMap((f) => Object.entries(f))
    .filter(([k, v]) => /^[A-Z][a-z0-9]/.test(k) && typeof v === "function" && !FULL_FRAME.includes(k)) as Array<[string, React.FC]>;
  return [
    () => (
      <Sheet
        title={`${title}  ·  ${items.length}`}
        cols={9}
        cellW={190}
        cellH={210}
        bg={bg}
        items={items.map(([k, Art]) => [
          k,
          <AutoFit key={k} box={BOXES[k]}>
            <Art {...NEEDS[k]} />
          </AutoFit>,
        ])}
      />
    ),
    sheetHeight(items.length, 9, 210),
  ];
};
const { FilmCamera, Clapper, ...Vessels } = Boats;
export const [AnimalSheet, ANIMAL_H] = assetSheet("ANIMALS AND CREATURES", "#CFE3D6", AnimalsA, MoreAnimals);
export const [BuildingSheet, BUILDING_H] = assetSheet("BUILDINGS, LANDMARKS AND NATURE", "#BFD9E6", Buildings, Landmarks, Pyramids, Nature);
export const [VehicleSheet, VEHICLE_H] = assetSheet("VEHICLES, BOATS AND AIRCRAFT", "#BFD9E6", MoreVehicles, Vessels);
export const [EverydaySheet, EVERYDAY_H] = assetSheet("EVERYDAY OBJECTS", "#D9D2E6", Everyday, { FilmCamera, Clapper });
export const [HistorySheet, HISTORY_PROPS_H] = assetSheet("TREASURE, TRADE AND CRAFT", "#D9CDB8", HistoryProps);
export const [SpaceSheet, SPACE_H] = assetSheet("SPACE", "#1B2140", Space);
export const [IconSheet, ICON_H] = assetSheet("ICONS AND COMIC MARKS", "#B9C6D6", Icons, { BigX: Effects.BigX, Label: Effects.Label });
