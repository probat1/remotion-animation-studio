import React from "react";
import { random, useCurrentFrame } from "remotion";
import { FONTS, Palette } from "../theme";
import { Ground, Road, Room, Sky, StreetLamp, Svg, WindowFrame } from "./Backdrops";
import { Apartment, Barn, Cafe, Shop, Silo, TownHouse, Windmill } from "./Buildings";
import { Camel } from "./AnimalsA";
import { Chicken, Cow, Dinosaur } from "./MoreAnimals";
import {
  Armchair,
  BookStack,
  DeskGlobe,
  FireHydrant,
  Fireplace,
  Flask,
  FloorLamp,
  Fridge,
  FruitBowl,
  HeartMonitor,
  HospitalBed,
  Microscope,
  PottedPlant,
  RugOval,
  ServerRack,
  SkeletonModel,
  Sofa,
  Stove,
  TestTubes,
  TrashCan,
  Wheelchair,
} from "./Everyday";
import { BigCrown, CarvedStone, Throne } from "./HistoryProps";
import { Palm } from "./Nature";
import { SailBoat } from "./MoreVehicles";
import { Earth, MoonBall, StarField } from "./Space";
import { range } from "./Shapes";

/* =============================================================================
 * Twelve more 1920x1080 sets, in the same three layers as Sets.tsx:
 * far (walls, sky), mid (furniture, buildings) and ground (the floor).
 * Characters go on top, standing on about y 900 to 1000.
 * The middle of each set (x 660 to 1260) is kept clear and interesting, so
 * the sets also work when WideStage crops them for vertical video.
 * ========================================================================== */
type L = "far" | "mid" | "ground";
type SetP = { pal: Palette; layer: L };

const DAY: Palette = {
  name: "day",
  sky: ["#4F9AD8", "#8EC6EC", "#DDEFF6"],
  ground: "#7FA850",
  mid: "#4E7A3A",
  far: "#8AA6B8",
  accent: "#FF3B30",
  accent2: "#F4B942",
  glow: "#FFF2C8",
  paper: "#F3E6C8",
  ink: "#1A1A1A",
  shadow: "rgba(0,0,0,0.3)",
};
const HOT: Palette = { ...DAY, name: "hot", sky: ["#3C8AD0", "#8CC4E8", "#F6DCA8"] };
const NIGHT: Palette = { ...DAY, name: "night", sky: ["#0C1430", "#1E2A55", "#3E4A7E"], glow: "#FFD98A" };

/** Floor boards or tiles from the floor line down. */
const Floor: React.FC<{ y: number; c: string; tiles?: string; boards?: boolean }> = ({ y, c, tiles, boards }) => (
  <Svg>
    <rect x={-800} y={y} width={3520} height={500} fill={c} />
    {tiles
      ? range(6).map((r) => {
          const h = 34 + r * 12;
          const top = y + range(r).reduce((a, k) => a + 34 + k * 12, 0);
          const w = 70 + r * 14;
          return range(Math.ceil(3520 / w)).map((i) =>
            (i + r) % 2 ? (
              <rect key={`${i}-${r}`} x={960 - w / 2 + (i - Math.ceil(1760 / w)) * w} y={top} width={w} height={h} fill={tiles} />
            ) : null,
          );
        })
      : null}
    {boards ? range(9).map((r) => <rect key={r} x={-800} y={y + 14 + r * 30} width={3520} height={2} fill="#000" opacity={0.12} />) : null}
    <rect x={-800} y={y} width={3520} height={12} fill="#000" opacity={0.2} />
  </Svg>
);
const Frame: React.FC<{ x: number; y: number; w: number; h: number; c?: string; children?: React.ReactNode }> = ({
  x,
  y,
  w,
  h,
  c = "#A87A3A",
  children,
}) => (
  <g>
    <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={4} fill={c} />
    <rect x={x} y={y} width={w} height={h} fill="#F4EEDF" />
    <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {children}
    </svg>
  </g>
);
const Landscape: React.FC<{ w: number; h: number; seed: string }> = ({ w, h, seed }) => (
  <g>
    <rect width={w} height={h} fill="#9ACDE8" />
    <circle cx={w * (0.2 + random(seed) * 0.6)} cy={h * 0.3} r={h * 0.1} fill="#FFE27A" />
    <path d={`M 0 ${h * 0.7} Q ${w * 0.3} ${h * 0.45} ${w * 0.6} ${h * 0.65} T ${w} ${h * 0.6} V ${h} H 0 Z`} fill="#6EA85A" />
    <path d={`M 0 ${h * 0.85} Q ${w * 0.5} ${h * 0.7} ${w} ${h * 0.85} V ${h} H 0 Z`} fill="#4F8A44" />
  </g>
);
const Curtain: React.FC<{ x: number; y: number; w: number; h: number; c: string }> = ({ x, y, w, h, c }) => (
  <g>
    {range(Math.max(2, Math.round(w / 28))).map((i, _, a) => (
      <path
        key={i}
        d={`M ${x + (i * w) / a.length} ${y} h ${w / a.length} l ${i % 2 ? 4 : -4} ${h} h ${-w / a.length} Z`}
        fill={i % 2 ? c : shadeHex(c)}
      />
    ))}
    <rect x={x - 10} y={y - 14} width={w + 20} height={16} rx={6} fill="#6E4A30" />
  </g>
);
const shadeHex = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const k = (v: number) => Math.round(v * 0.82);
  return `#${((k(n >> 16) << 16) | (k((n >> 8) & 255) << 8) | k(n & 255)).toString(16).padStart(6, "0")}`;
};

/* ------------------------------------------------------------------ indoors */
export const Classroom: React.FC<SetP & { board?: React.ReactNode }> = ({ layer, board }) => {
  if (layer === "far")
    return (
      <>
        <Room wall="#EADDBA" wall2="#F4EAD0" floor="#B88A5A" floorY={820} wainscot="#7FA88A" />
        <WindowFrame x={1560} y={190} w={300} h={360} outside="#8EC6EC" frame="#F6F0E2" />
        <WindowFrame x={-380} y={190} w={300} h={360} outside="#8EC6EC" frame="#F6F0E2" />
        <Svg>
          <rect x={530} y={150} width={860} height={400} rx={10} fill="#9A683E" />
          <rect x={548} y={168} width={824} height={364} fill="#2E5A4A" />
          <g transform="translate(960 350)">
            {board ?? (
              <g fill="none" stroke="#EAF4EC" strokeWidth={7} strokeLinecap="round">
                <path d="M -330 -110 h 70 M -295 -145 v 70" />
                <circle cx={-200} cy={-110} r={34} />
                <path d="M -120 -122 h 50 M -120 -96 h 50" />
                <path d="M 0 -80 l 40 -70 l 40 70 Z M 160 -150 v 70 h 90" />
                <path d="M -330 40 q 40 -60 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0" />
                <path d="M -320 110 h 260 M -20 110 h 180" strokeOpacity={0.6} />
              </g>
            )}
          </g>
          <rect x={570} y={540} width={780} height={14} fill="#7A4E2C" />
          <rect x={720} y={528} width={40} height={12} rx={4} fill="#fff" />
          <rect x={1180} y={526} width={56} height={16} rx={3} fill="#C8443E" />
          <Frame x={150} y={210} w={260} h={170} c="#5A7A9A">
            <rect width={260} height={170} fill="#8EC6EC" />
            <path
              d="M 20 60 q 30 -30 60 -10 q 10 30 -10 50 q -30 20 -40 50 q -20 -40 -10 -90 Z M 110 40 q 60 -20 120 10 q 10 40 -30 50 q -20 40 -50 30 q -40 -40 -40 -90 Z"
              fill="#6EB85A"
            />
          </Frame>
          <g transform="translate(1720 110)">
            <circle r={44} fill="#33476A" />
            <circle r={35} fill="#fff" />
            <path d="M 0 0 V -24 M 0 0 L 16 8" stroke="#33476A" strokeWidth={6} strokeLinecap="round" />
          </g>
          {range(6).map((i) => (
            <rect
              key={i}
              x={140 + i * 46}
              y={430}
              width={38}
              height={52}
              rx={4}
              fill={["#E8553E", "#F4B72E", "#4F9A54", "#4A8AD8", "#9A6AD0", "#F28AB0"][i]}
              transform={`rotate(${(i % 2 ? 1 : -1) * 4} ${160 + i * 46} 456)`}
            />
          ))}
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        <g transform="translate(1520 830)">
          <rect x={-190} y={-150} width={380} height={24} rx={5} fill="#8E5E3A" />
          <rect x={-176} y={-128} width={352} height={128} fill="#7A4E30" />
          <rect x={-150} y={-110} width={130} height={40} rx={4} fill="#8E5E3A" />
        </g>
        <DeskGlobe x={1430} y={680} s={0.8} />
        <BookStack x={1600} y={680} s={0.6} n={3} />
        {[180, 420].map((x) => (
          <g key={x} transform={`translate(${x} 860)`}>
            <rect x={-100} y={-120} width={200} height={18} rx={4} fill="#C8945A" />
            <path d="M -86 -102 V 0 M 86 -102 V 0" stroke="#8792A0" strokeWidth={9} />
            <rect x={-60} y={-170} width={120} height={14} rx={4} fill="#4A8AD8" />
            <path d="M -50 -156 V -102 M 50 -156 V -102" stroke="#8792A0" strokeWidth={8} />
          </g>
        ))}
      </Svg>
    );
  return <Floor y={820} c="#B88A5A" boards />;
};

export const HospitalRoom: React.FC<SetP> = ({ layer }) => {
  if (layer === "far")
    return (
      <>
        <Room wall="#DDEFF0" wall2="#EEF7F7" floor="#B8C8D0" floorY={830} wainscot="#A8D0D4" />
        <WindowFrame x={1460} y={170} w={340} h={380} outside="#9ACDE8" frame="#F4F8FA" blinds={0.35} />
        <Svg>
          <path d="M -200 90 H 760" stroke="#A3AEBC" strokeWidth={8} />
          <Curtain x={-160} y={96} w={560} h={640} c="#7FC0C8" />
          <rect x={880} y={170} width={160} height={110} rx={10} fill="#fff" />
          <path d="M 945 190 h 30 v 30 h 30 v 30 h -30 v 30 h -30 v -30 h -30 v -30 h 30 Z" fill="#E2362E" />
          <rect x={1080} y={360} width={110} height={70} rx={8} fill="#F4F8FA" stroke="#A3AEBC" strokeWidth={4} />
          <circle cx={1110} cy={395} r={10} fill="#3FAE62" />
          <circle cx={1150} cy={395} r={10} fill="#4A8AD8" />
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        <HospitalBed x={1320} y={880} s={1.05} />
        <HeartMonitor x={1720} y={880} s={0.95} />
        <PottedPlant x={560} y={860} s={0.9} />
      </Svg>
    );
  return (
    <>
      <Floor y={830} c="#B8C8D0" tiles="#ACBDC6" />
      <Svg>
        <Wheelchair x={200} y={1000} s={1.05} />
      </Svg>
    </>
  );
};

export const Kitchen: React.FC<SetP> = ({ layer }) => {
  if (layer === "far")
    return (
      <>
        <Room wall="#F4E4C4" wall2="#FAF0DC" floor="#D8C8A8" floorY={830} />
        <WindowFrame x={820} y={150} w={280} h={260} outside="#9ACDE8" frame="#FBF6EA" />
        <Svg>
          {range(14).map((i) =>
            i === 7 || i === 8 ? null : <rect key={i} x={-560 + i * 200} y={120} width={186} height={200} rx={8} fill="#5E9A8E" />,
          )}
          {range(14).map((i) =>
            i === 7 || i === 8 ? null : <rect key={i} x={-480 + i * 200} y={290} width={26} height={9} rx={4} fill="#F4C64E" />,
          )}
          <rect x={-800} y={420} width={3520} height={160} fill="#FBFBF6" />
          {range(60).map((i) =>
            range(4).map((r) => (
              <rect key={`${i}${r}`} x={-800 + i * 60 + (r % 2) * 30} y={420 + r * 40} width={56} height={36} fill="#E6EEF0" />
            )),
          )}
          <rect x={-800} y={574} width={3520} height={26} fill="#8A6A4A" />
          <rect x={-800} y={600} width={3520} height={230} fill="#6E9A90" />
          {range(18).map((i) => (
            <g key={i}>
              <rect x={-780 + i * 200} y={618} width={180} height={194} rx={6} fill="#5E8A80" />
              <rect x={-700 + i * 200} y={630} width={24} height={9} rx={4} fill="#F4C64E" />
            </g>
          ))}
          <rect x={870} y={576} width={180} height={12} rx={6} fill="#A3AEBC" />
          <path d="M 960 576 V 520 Q 960 500 984 500 H 1000" stroke="#A3AEBC" strokeWidth={10} fill="none" />
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        <Stove x={360} y={830} s={1.36} on />
        <Fridge x={1640} y={830} s={1.35} />
        <FruitBowl x={1250} y={576} s={0.8} />
        <g transform="translate(560 576)">
          <rect x={-40} y={-66} width={80} height={66} rx={8} fill="#E8553E" />
          <rect x={-34} y={-90} width={68} height={26} rx={6} fill="#C8443E" />
          <text y={-24} textAnchor="middle" fontFamily={FONTS.display} fontSize={22} fill="#fff">
            FLOUR
          </text>
        </g>
        {[-60, -30, 0].map((x, i) => (
          <rect
            key={x}
            x={660 + x * 1.6}
            y={520 + i * 4}
            width={14}
            height={56 - i * 4}
            rx={4}
            fill={["#8A6A4A", "#A3AEBC", "#5E6874"][i]}
          />
        ))}
      </Svg>
    );
  return <Floor y={830} c="#E8DCC0" tiles="#C8B48E" />;
};

export const LivingRoom: React.FC<SetP & { tv?: React.ReactNode }> = ({ layer }) => {
  if (layer === "far")
    return (
      <>
        <Room wall="#E6C8A8" wall2="#EFD8BE" floor="#9A6A44" floorY={840} stripes />
        <WindowFrame x={1380} y={170} w={320} h={400} outside="#8EC6EC" frame="#FBF6EA" />
        <Svg>
          <Curtain x={1330} y={150} w={80} h={520} c="#B8503E" />
          <Curtain x={1670} y={150} w={80} h={520} c="#B8503E" />
          <Frame x={690} y={200} w={250} h={170}>
            <Landscape w={250} h={170} seed="lr1" />
          </Frame>
          <Frame x={990} y={230} w={140} h={140} c="#5A3A28">
            <rect width={140} height={140} fill="#F2C8A0" />
            <circle cx={70} cy={58} r={30} fill="#8A5A3A" />
            <path d="M 20 140 Q 70 80 120 140 Z" fill="#4A7AB0" />
          </Frame>
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        <Fireplace x={300} y={850} s={1.15} />
        <Sofa x={960} y={850} s={1.15} c="#4A7A8A" />
        <FloorLamp x={1330} y={850} s={1.05} />
        <Armchair x={1640} y={860} s={1.1} c="#C8704A" />
        <PottedPlant x={1880} y={860} s={1} />
      </Svg>
    );
  return (
    <>
      <Floor y={840} c="#9A6A44" boards />
      <Svg>
        <RugOval x={960} y={980} s={1.9} c="#A83A44" />
      </Svg>
    </>
  );
};

export const ThroneRoom: React.FC<SetP> = ({ layer }) => {
  const f = useCurrentFrame();
  if (layer === "far")
    return (
      <>
        <Room wall="#7A2E3A" wall2="#4A1A26" floor="#C8A878" floorY={840} />
        <Svg>
          <path d="M 800 620 V 240 Q 960 60 1120 240 V 620 Z" fill="#FFE9B0" />
          <path
            d="M 800 620 V 240 Q 960 60 1120 240 V 620 Z M 960 100 V 620 M 800 380 H 1120"
            stroke="#C8922A"
            strokeWidth={10}
            fill="none"
          />
          <path d="M 820 620 L 560 840 H 1360 L 1100 620 Z" fill="#FFE9B0" opacity={0.18} />
          {[-260, 160, 560, 1360, 1760, 2160].map((x) => (
            <g key={x}>
              <rect x={x - 46} y={60} width={92} height={780} fill="#D8C8A8" />
              <rect x={x + 10} y={60} width={36} height={780} fill="#000" opacity={0.12} />
              <rect x={x - 60} y={40} width={120} height={34} fill="#C8922A" />
              <rect x={x - 60} y={810} width={120} height={30} fill="#C8922A" />
            </g>
          ))}
          {[360, 1560].map((x) => (
            <g key={x} transform={`translate(${x} 90) rotate(${Math.sin(f * 0.04 + x) * 1.5})`}>
              <path d="M -90 0 H 90 V 380 L 0 330 L -90 380 Z" fill="#B8282E" />
              <path d="M -90 0 H 90 V 24 H -90 Z" fill="#C8922A" />
              <g transform="translate(0 170) scale(0.42)">
                <BigCrown />
              </g>
            </g>
          ))}
          <rect x={-800} y={0} width={3520} height={40} fill="#4A1A26" />
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={680 - i * 60} y={700 + i * 46} width={560 + i * 120} height={48} fill={["#E6D4B0", "#D8C29A", "#C8B088"][i]} />
        ))}
        <Throne x={960} y={700} s={0.72} />
        {[640, 1280].map((x) => (
          <g key={x}>
            <rect x={x - 10} y={520} width={20} height={180} fill="#5A3A28" />
            <path
              d={`M ${x} ${440 - Math.abs(Math.sin(f * 0.3 + x)) * 10} Q ${x + 26} 486 ${x} 516 Q ${x - 26} 486 ${x} ${440 - Math.abs(Math.sin(f * 0.3 + x)) * 10} Z`}
              fill="#FF9F2E"
            />
            <rect x={x - 24} y={510} width={48} height={14} fill="#C8922A" />
          </g>
        ))}
      </Svg>
    );
  return (
    <>
      <Floor y={840} c="#C8A878" tiles="#B8986A" />
      <Svg>
        <path d="M 880 838 L 700 1100 H 1220 L 1040 838 Z" fill="#B8282E" />
        <path d="M 880 838 L 700 1100 M 1040 838 L 1220 1100" stroke="#F4C64E" strokeWidth={10} />
      </Svg>
    </>
  );
};

export const ScienceLab: React.FC<SetP> = ({ layer }) => {
  const f = useCurrentFrame();
  if (layer === "far")
    return (
      <>
        <Room wall="#DCE6EE" wall2="#EAF0F5" floor="#8A96A6" floorY={830} wainscot="#B8C8D6" />
        <Svg>
          <rect x={720} y={150} width={480} height={290} rx={8} fill="#24344A" />
          {range(7).map((r) =>
            range(12).map((k) => (
              <rect
                key={`${r}${k}`}
                x={740 + k * 38}
                y={168 + r * 38}
                width={32}
                height={32}
                rx={4}
                fill={["#E8553E", "#F4B72E", "#4FA86A", "#4A8AD8", "#9A6AD0", "#F28AB0", "#5EC8C8"][(r * 3 + k) % 7]}
                opacity={(r === 0 && k > 0 && k < 11) || (r < 3 && k > 1 && k < 10) ? 0 : 0.9}
              />
            )),
          )}
          {[180, 330].map((y) => (
            <rect key={y} x={-200} y={y} width={720} height={14} fill="#8E5E3A" />
          ))}
          {range(10).map((i) => (
            <g key={i} transform={`translate(${-150 + i * 66} ${i % 2 ? 180 : 330}) scale(0.38)`}>
              <Flask c={["#5EC88A", "#E8553E", "#4FA0D8", "#F4B72E", "#C04AD0"][i % 5]} />
            </g>
          ))}
          <rect x={1340} y={140} width={300} height={200} rx={10} fill="#12243A" />
          <polyline
            points={range(30)
              .map((i) => `${1360 + i * 9},${240 - Math.sin(f * 0.1 + i * 0.5) * 50 * Math.sin(i * 0.2)}`)
              .join(" ")}
            fill="none"
            stroke="#5EF08A"
            strokeWidth={5}
          />
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        <rect x={-300} y={600} width={1000} height={26} fill="#33404E" />
        <rect x={-280} y={626} width={960} height={204} fill="#EEF2F6" />
        {range(5).map((i) => (
          <rect key={i} x={-260 + i * 190} y={646} width={170} height={170} rx={6} fill="#DCE4EA" />
        ))}
        <Microscope x={80} y={600} s={0.85} />
        <TestTubes x={320} y={600} s={0.85} />
        <Flask x={560} y={600} s={0.9} c="#C04AD0" />
        <SkeletonModel x={1420} y={840} s={0.95} />
        <ServerRack x={1760} y={840} s={1.05} />
      </Svg>
    );
  return <Floor y={830} c="#8A96A6" tiles="#7E8A9A" />;
};

export const Museum: React.FC<SetP> = ({ layer }) => {
  if (layer === "far")
    return (
      <>
        <Room wall="#EDE4D2" wall2="#F6F0E4" floor="#C8B48C" floorY={840} wainscot="#B89A72" />
        <Svg>
          <path d="M 560 -10 L 460 840 H 1460 L 1360 -10 Z" fill="#FFF6DC" opacity={0.28} />
          <Frame x={130} y={190} w={330} h={240} c="#C8922A">
            <Landscape w={330} h={240} seed="mu1" />
          </Frame>
          <Frame x={1460} y={170} w={240} h={300} c="#C8922A">
            <rect width={240} height={300} fill="#3A4A6A" />
            <circle cx={120} cy={120} r={56} fill="#E8B48F" />
            <path d="M 76 106 Q 120 40 164 106 Q 150 60 120 60 Q 86 60 76 106 Z" fill="#5A3A28" />
            <path d="M 30 300 Q 120 170 210 300 Z" fill="#8E2F4A" />
          </Frame>
          <rect x={540} y={150} width={840} height={70} fill="#5A3A28" />
          <text
            x={960}
            y={200}
            textAnchor="middle"
            fontFamily={FONTS.serif}
            fontWeight={900}
            fontSize={40}
            letterSpacing={10}
            fill="#F4D88A"
          >
            THE GREAT HALL
          </text>
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        {[
          [640, 0],
          [1280, 1],
        ].map(([x, k]) => (
          <g key={x}>
            <rect x={x - 90} y={660} width={180} height={190} fill="#F4F0E6" />
            <rect x={x - 106} y={640} width={212} height={26} fill="#E4DCCB" />
            <rect x={x - 100} y={420} width={200} height={222} fill="#DDF0F6" opacity={0.45} />
            <path d={`M ${x - 100} 420 h 200 v 222 h -200 Z`} fill="none" stroke="#C8D8E0" strokeWidth={5} />
            {k ? <CarvedStone x={x} y={640} s={0.62} label="IV" /> : <BigCrown x={x} y={520} s={0.62} />}
          </g>
        ))}
        <g transform="translate(1740 850)">
          <rect x={-180} y={-60} width={360} height={60} fill="#D8CCB4" />
          <Dinosaur x={0} y={-60} s={0.78} c="#C8B89A" />
        </g>
        <g transform="translate(220 850)">
          <rect x={-90} y={-170} width={180} height={170} fill="#E4DCCB" />
          <path d="M -50 -170 Q -70 -250 -30 -300 Q 0 -330 30 -300 Q 70 -250 50 -170 Z" fill="#C8704A" />
          <path d="M -46 -240 H 46" stroke="#33292A" strokeWidth={9} />
        </g>
      </Svg>
    );
  return (
    <>
      <Floor y={840} c="#C8B48C" tiles="#BCA67C" />
      <Svg>
        {[380, 520, 1400, 1540].map((x, i) => (
          <g key={x}>
            <rect x={x - 6} y={880} width={12} height={120} fill="#C8922A" />
            <circle cx={x} cy={880} r={12} fill="#F4C64E" />
            {i % 2 ? null : <path d={`M ${x} 896 Q ${x + 70} 940 ${x + 140} 896`} stroke="#B8282E" strokeWidth={10} fill="none" />}
          </g>
        ))}
      </Svg>
    </>
  );
};

export const SpaceshipBridge: React.FC<SetP & { planet?: boolean }> = ({ layer, planet = true }) => {
  const f = useCurrentFrame();
  if (layer === "far")
    return (
      <Svg>
        <rect x={-800} y={-300} width={3520} height={1500} fill="#1E2A3A" />
        <rect x={300} y={90} width={1320} height={500} rx={60} fill="#05081A" />
        <svg x={300} y={90} width={1320} height={500} viewBox="0 0 1320 500">
          <g transform={`translate(${-(f * 0.4) % 200} 0)`}>
            <StarField w={1600} h={500} n={120} seed="bridge" />
          </g>
          {planet ? <Earth x={1020 - f * 0.08} y={420} s={1.2} spin={0.3} /> : null}
          <MoonBall x={300} y={130} s={0.4} />
        </svg>
        <path
          d="M 300 150 Q 300 90 360 90 H 1560 Q 1620 90 1620 150 V 530 Q 1620 590 1560 590 H 360 Q 300 590 300 530 Z"
          fill="none"
          stroke="#4A5E78"
          strokeWidth={26}
        />
        <path d="M 740 90 V 590 M 1180 90 V 590" stroke="#4A5E78" strokeWidth={18} />
        {[-500, -140, 1760, 2120].map((x) => (
          <g key={x}>
            <rect x={x} y={60} width={300} height={600} rx={20} fill="#26344A" />
            <path d={`M ${x + 30} 120 h 240 M ${x + 30} 600 h 240`} stroke="#33465E" strokeWidth={10} />
          </g>
        ))}
        {range(8).map((i) => (
          <circle key={i} cx={360 + i * 170} cy={52} r={9} fill={(Math.floor(f / 12) + i) % 4 ? "#5EC8E8" : "#FF5A4E"} />
        ))}
      </Svg>
    );
  if (layer === "mid")
    return (
      <Svg>
        <path d="M 160 830 L 240 640 H 1680 L 1760 830 Z" fill="#33465E" />
        <path d="M 240 640 H 1680 L 1700 680 H 220 Z" fill="#5E7A9A" />
        {[
          [360, "#5EF08A"],
          [1560, "#5EC8E8"],
        ].map(([x, c]) => (
          <g key={x as number}>
            <rect x={(x as number) - 110} y={700} width={220} height={100} rx={8} fill="#0C1626" />
            {range(5).map((i) => (
              <rect
                key={i}
                x={(x as number) - 96}
                y={714 + i * 16}
                width={60 + ((i * 53 + f) % 120)}
                height={8}
                rx={4}
                fill={c as string}
                opacity={0.8}
              />
            ))}
          </g>
        ))}
        {range(16).map((i) => (
          <circle
            key={i}
            cx={560 + (i % 8) * 110}
            cy={720 + Math.floor(i / 8) * 46}
            r={12}
            fill={(Math.floor(f / 9) + i * 3) % 5 ? ["#F4B72E", "#5EC8E8", "#5EF08A"][i % 3] : "#1E2A3A"}
          />
        ))}
      </Svg>
    );
  return (
    <Svg>
      <rect x={-800} y={830} width={3520} height={400} fill="#26344A" />
      {range(40).map((i) => (
        <path key={i} d={`M ${-800 + i * 90} 830 L ${-1100 + i * 105} 1100`} stroke="#33465E" strokeWidth={5} />
      ))}
      <rect x={-800} y={830} width={3520} height={10} fill="#5EC8E8" opacity={0.5} />
    </Svg>
  );
};

/* ----------------------------------------------------------------- outdoors */
export const CityStreet: React.FC<SetP & { night?: boolean }> = ({ layer, night }) => {
  const pal = night ? NIGHT : DAY;
  if (layer === "far")
    return (
      <>
        <Sky pal={pal} stars={night ? 80 : 0} moon={night ? [1540, 150] : null} sun={night ? null : [1560, 140]} horizon={760} />
        <Svg>
          {range(14).map((i) => {
            const h = 260 + random(`cs${i}`) * 300;
            return <rect key={i} x={-700 + i * 260} y={560 - h} width={220} height={h + 200} fill={night ? "#2A3458" : "#A8BCD0"} />;
          })}
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        <TownHouse x={-260} y={800} s={1.05} lit={night} c="#C87A5A" />
        <Shop x={260} y={800} s={1.05} lit sign="BOOKS" c="#E8C88A" awning="#3A7AB0" />
        <Cafe x={960} y={800} s={0.98} lit={night} />
        <Apartment x={1560} y={800} s={1} lit={night} seed="st" c="#9A7AB0" />
        <Shop x={2140} y={800} s={1.05} lit sign="TOYS" c="#8FC0B0" awning="#E8553E" />
        <rect x={-800} y={800} width={3520} height={70} fill="#B8B0A4" />
        <rect x={-800} y={860} width={3520} height={14} fill="#8E867A" />
        {range(40).map((i) => (
          <path key={i} d={`M ${-800 + i * 90} 800 V 860`} stroke="#A49C90" strokeWidth={3} />
        ))}
        <FireHydrant x={640} y={850} s={0.8} />
        <TrashCan x={1290} y={852} s={0.85} />
      </Svg>
    );
  return (
    <>
      <Road y={874} h={240} color="#3A3A44" />
      <StreetLamp x={-160} y={860} h={560} glow={pal.glow} on={night ? 1 : 0} cone={!!night} />
      <StreetLamp x={2080} y={860} h={560} glow={pal.glow} on={night ? 1 : 0} cone={!!night} />
    </>
  );
};

export const Beach: React.FC<SetP> = ({ layer }) => {
  const f = useCurrentFrame();
  if (layer === "far")
    return (
      <>
        <Sky pal={HOT} stars={0} sun={[1500, 170]} horizon={520} />
        <Svg>
          <rect x={-800} y={500} width={3520} height={260} fill="#2F86C0" />
          <rect x={-800} y={500} width={3520} height={60} fill="#5EA8D8" />
          {range(30).map((i) => (
            <path
              key={i}
              d={`M ${-760 + i * 130 + ((f * 0.6) % 130)} ${560 + (i % 4) * 40} q 20 -8 40 0`}
              stroke="#BFE4F6"
              strokeWidth={4}
              fill="none"
            />
          ))}
          <SailBoat x={1320} y={560} s={0.32} />
          <SailBoat x={420} y={540} s={0.2} c="#F4B72E" />
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        <path
          d={`M -800 ${700 + Math.sin(f * 0.05) * 8} Q 400 ${670 + Math.sin(f * 0.05) * 8} 960 ${690 + Math.sin(f * 0.05) * 8} T 2720 ${680 + Math.sin(f * 0.05) * 8} V 1200 H -800 Z`}
          fill="#FFFFFF"
          opacity={0.85}
        />
        <path d="M -800 712 Q 400 690 960 706 T 2720 700 V 1200 H -800 Z" fill="#D9B880" />
        <path d="M -800 740 Q 400 716 960 732 T 2720 726 V 1200 H -800 Z" fill="#F0D8A0" />
        <Palm x={140} y={860} s={1.4} seed="b1" />
        <Palm x={1820} y={850} s={1.25} seed="b2" />
        <g transform="translate(1440 840)">
          <path d="M -4 0 L 20 -300" stroke="#F4F0E6" strokeWidth={9} />
          <path d="M -180 -260 Q 20 -400 220 -260 Z" fill="#E8553E" />
          <path d="M -110 -260 Q 20 -380 40 -320 L 20 -260 Z M 110 -260 Q 40 -380 40 -320 Z" fill="#F4F0E6" />
          <rect x={-150} y={-12} width={240} height={30} rx={6} fill="#4A8AD8" transform="rotate(-4)" />
        </g>
      </Svg>
    );
  return (
    <Svg>
      <g transform="translate(560 1010)">
        <path d="M -90 0 V -70 H -60 V -90 H -40 V -70 H 40 V -90 H 60 V -70 H 90 V 0 Z" fill="#E0BC7A" />
        <path d="M -30 -70 V -130 H -14 V -150 H 14 V -130 H 30 V -70 Z" fill="#D8B070" />
        <path d="M -10 -40 h 20 v 40 h -20 Z" fill="#B8904E" />
        <path d="M 0 -150 V -190 L 30 -180 L 0 -170" stroke="#5A3A28" strokeWidth={4} fill="#E8553E" />
      </g>
      {[
        [300, 1040],
        [1300, 1060],
        [1600, 990],
      ].map(([x, y], i) => (
        <path key={i} d={`M ${x - 20} ${y} Q ${x} ${y - 30} ${x + 20} ${y} Z`} fill={["#F2A0A8", "#FBF6EA", "#E8B060"][i]} />
      ))}
    </Svg>
  );
};

export const Farm: React.FC<SetP> = ({ layer }) => {
  if (layer === "far")
    return (
      <>
        <Sky pal={DAY} stars={0} sun={[300, 150]} horizon={620} />
        <Svg>
          <path d="M -800 560 Q -300 420 200 540 T 1200 500 T 2720 530 V 900 H -800 Z" fill="#9AC07A" />
          <path d="M -800 640 Q 0 540 700 620 T 2720 600 V 900 H -800 Z" fill="#7FAE58" />
          {range(12).map((i) => (
            <path key={i} d={`M ${-600 + i * 300} ${600 - (i % 3) * 10} q 60 -30 120 0`} stroke="#6E9A4A" strokeWidth={6} fill="none" />
          ))}
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <>
        <Ground color="#7FAE58" y={760} />
        <Svg>
          <Windmill x={220} y={780} s={0.82} />
          <Barn x={1440} y={790} s={0.95} />
          <Silo x={1760} y={790} s={0.95} />
          {range(36).map((i) => (
            <rect key={i} x={-760 + i * 100} y={700} width={12} height={110} fill="#C8945A" />
          ))}
          <rect x={-800} y={720} width={3520} height={12} fill="#B07E48" />
          <rect x={-800} y={764} width={3520} height={12} fill="#B07E48" />
          <Cow x={560} y={900} s={0.62} />
          <Chicken x={1280} y={960} s={0.5} seed={1} />
          <Chicken x={1380} y={990} s={0.45} seed={2} flip />
        </Svg>
      </>
    );
  return (
    <Svg>
      <path d="M 860 1100 Q 930 900 980 800 H 1040 Q 1060 900 1200 1100 Z" fill="#C8A06A" />
      {range(40).map((i) => (
        <path key={i} d={`M ${-760 + i * 92} ${960 + (i % 3) * 40} l 8 -22 l 8 22`} fill="#5E8A3A" />
      ))}
    </Svg>
  );
};

const Cactus: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -22 0 V -260 Q -22 -290 0 -290 Q 22 -290 22 -260 V 0 Z" fill="#5E9A4A" />
    <path
      d="M -22 -120 H -60 Q -76 -120 -76 -140 V -200 Q -76 -214 -64 -214 Q -52 -214 -52 -200 V -146 H -22 Z M 22 -160 H 58 V -230 Q 58 -244 70 -244 Q 82 -244 82 -230 V -150 Q 82 -136 66 -136 H 22 Z"
      fill="#5E9A4A"
    />
    <path d="M 6 -280 V -10 M -64 -200 V -150 M 70 -232 V -150" stroke="#4A7E3A" strokeWidth={6} />
  </g>
);
export const Desert: React.FC<SetP> = ({ layer }) => {
  if (layer === "far")
    return (
      <>
        <Sky pal={HOT} stars={0} sun={[1500, 200]} horizon={640} />
        <Svg>
          <path
            d="M -600 620 V 470 L -560 440 H -300 L -260 470 V 620 Z M 1640 620 V 380 L 1690 350 H 1880 L 1920 380 V 620 Z M 2100 620 V 500 H 2300 V 620 Z"
            fill="#C8784A"
          />
          <path d="M -300 440 L -260 470 V 620 H -320 Z M 1880 350 L 1920 380 V 620 H 1860 Z" fill="#A85E38" />
          <path d="M -800 620 Q 0 560 700 610 T 2720 600 V 800 H -800 Z" fill="#E8B878" />
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        <path d="M -800 760 Q -200 640 400 720 T 1500 700 T 2720 720 V 1100 H -800 Z" fill="#F0C888" />
        <path d="M -800 760 Q -200 640 400 720 Q 200 700 -800 790 Z" fill="#D8A868" />
        <Cactus x={330} y={840} s={1.1} />
        <Cactus x={1820} y={820} s={0.8} />
        <Camel x={1480} y={830} s={0.62} walking={false} />
        <path d="M 600 820 q 40 -70 110 -40 q 40 -20 60 40 Z" fill="#B88A5A" />
      </Svg>
    );
  return (
    <Svg>
      <rect x={-800} y={860} width={3520} height={400} fill="#F4D49A" />
      <path d="M -800 860 Q 960 820 2720 860 V 900 Q 960 860 -800 900 Z" fill="#E8C084" />
      {range(26).map((i) => (
        <path key={i} d={`M ${-700 + i * 140} ${930 + (i % 3) * 50} q 40 -14 80 0`} stroke="#D8AE70" strokeWidth={5} fill="none" />
      ))}
    </Svg>
  );
};
