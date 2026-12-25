import React from "react";
import { random, useCurrentFrame } from "remotion";
import {
  Bookshelf,
  BrickWall,
  Facade,
  Fence,
  Ground,
  Lake,
  LightCone,
  Mountains,
  Pines,
  Road,
  Room,
  Sky,
  Skyline,
  StreetLamp,
  Svg,
  WindowFrame,
} from "./Backdrops";
import { BarCounter, Bottle, Corkboard, Desk, Pin, Portrait, RedString, Searchlight, Watchtower } from "./Props";
import { FONTS, FPS, Palette } from "../theme";

/* =============================================================================
 * Reusable painterly sets, split into parallax layers: far / mid / ground.
 * Scenes compose them inside <CameraRig> and add characters & props on top.
 * ========================================================================== */

type L = "far" | "mid" | "ground";

export const NightLot: React.FC<{ pal: Palette; layer: L }> = ({ pal, layer }) => {
  if (layer === "far")
    return (
      <>
        <Sky pal={pal} moon={[1480, 190]} horizon={700} />
        <Skyline color={pal.far} y={700} seed="lot" lit={0.18} windowColor={pal.glow} />
      </>
    );
  if (layer === "mid")
    return (
      <>
        <Ground color={pal.ground} y={690} />
        <Facade
          x={-300}
          y={330}
          w={760}
          h={370}
          color="#3A2A34"
          shade="#2A1D26"
          rows={3}
          cols={6}
          lit={0.3}
          litSeed="lotb"
          door={false}
          brick
        />
        <Facade x={1560} y={380} w={700} h={320} color="#33263A" shade="#241A2A" rows={2} cols={5} lit={0.25} litSeed="lotc" door={false} />
      </>
    );
  return (
    <>
      <Svg>
        <rect x={-800} y={760} width={3520} height={500} fill="#211A22" />
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d={`M ${-500 + i * 240} 1080 L ${-380 + i * 240} 790`} stroke="#E9D9A6" strokeOpacity={0.4} strokeWidth={6} />
        ))}
        <ellipse cx={500} cy={1000} rx={260} ry={26} fill="#5A6A8A" opacity={0.18} />
        <ellipse cx={1500} cy={940} rx={200} ry={20} fill="#5A6A8A" opacity={0.15} />
      </Svg>
      <StreetLamp x={-160} y={800} glow={pal.glow} />
      <StreetLamp x={640} y={800} glow={pal.glow} />
      <StreetLamp x={1440} y={800} glow={pal.glow} flicker />
      <StreetLamp x={2240} y={800} glow={pal.glow} />
    </>
  );
};

export const Campus: React.FC<{ pal: Palette; layer: L; sign?: string; day?: boolean }> = ({
  pal,
  layer,
  sign = "LIBRARY",
  day = true,
}) => {
  const sky: Palette = day ? { ...pal, sky: ["#6FA8DC", "#A9CBE8", "#F5D9A8"] } : pal;
  if (layer === "far")
    return (
      <>
        <Sky pal={sky} stars={day ? 0 : 60} sun={day ? [1600, 180] : null} moon={day ? null : [1500, 170]} horizon={720} />
        <Pines color={day ? "#4E6B4A" : pal.far} y={700} seed="campus-far" size={0.8} density={1.4} />
      </>
    );
  if (layer === "mid")
    return (
      <>
        <Ground color={day ? "#6E8E4E" : pal.ground} y={690} />
        <BrickWall x={260} y={250} w={1400} h={450} color={day ? "#A0583E" : "#5A3330"} seed="lib" />
        <Facade
          x={260}
          y={250}
          w={1400}
          h={450}
          color="rgba(0,0,0,0)"
          shade={day ? "#6E3A28" : "#2A1418"}
          rows={2}
          cols={7}
          lit={day ? 0 : 0.6}
          windowDark={day ? "#5D7FA6" : "#1D2236"}
          windowLit={pal.glow}
          columns
          sign={sign}
          litSeed="libw"
        />
        <Svg>
          <path d="M 220 250 L 960 120 L 1700 250 Z" fill={day ? "#7A4030" : "#3A1E1E"} />
          <rect x={840} y={176} width={240} height={50} fill={day ? "#EADFC8" : "#9A8A70"} />
          <text x={960} y={212} textAnchor="middle" fontFamily={FONTS.serif} fontWeight={900} fontSize={30} fill="#3A2418">
            MCMXXVI
          </text>
        </Svg>
      </>
    );
  return (
    <Svg>
      <rect x={-800} y={760} width={3520} height={400} fill={day ? "#B8AA92" : "#2A2228"} />
      {Array.from({ length: 26 }).map((_, i) => (
        <rect key={i} x={-800 + i * 140} y={760} width={4} height={400} fill="#000" opacity={0.08} />
      ))}
      <rect x={-800} y={756} width={3520} height={8} fill="#000" opacity={0.2} />
    </Svg>
  );
};

export const LibraryInterior: React.FC<{ pal: Palette; layer: L }> = ({ pal, layer }) => {
  if (layer === "far") return <Room wall="#5A3A2A" wall2="#3A2418" floor="#6B4A30" floorY={860} />;
  if (layer === "mid")
    return (
      <>
        {[-700, -200, 300, 800, 1300, 1800].map((x, i) => (
          <Bookshelf key={i} x={x} y={150} w={440} h={600} seed={`ls${i}`} />
        ))}
        <LightCone x={500} y={-20} w={700} h={900} color={pal.glow} opacity={0.18} />
        <LightCone x={1500} y={-20} w={700} h={900} color={pal.glow} opacity={0.18} />
      </>
    );
  return (
    <Svg>
      <rect x={-800} y={860} width={3520} height={300} fill="#5A3A26" />
      {Array.from({ length: 30 }).map((_, i) => (
        <rect key={i} x={-800 + i * 120} y={860} width={3} height={300} fill="#000" opacity={0.12} />
      ))}
    </Svg>
  );
};

export const Precinct: React.FC<{ pal: Palette; layer: L; board?: boolean; boardProgress?: number; photos?: number }> = ({
  pal,
  layer,
  board = true,
  boardProgress = 0,
  photos = 6,
}) => {
  if (layer === "far")
    return (
      <>
        <Room wall="#4A5068" wall2="#2E3348" floor="#3A3A44" floorY={840} wainscot="#3A3F55" />
        <WindowFrame x={1380} y={180} w={360} h={300} outside="#16203A" blinds={0.62} frame="#C9C2B0" />
        <WindowFrame x={-420} y={180} w={360} h={300} outside="#16203A" blinds={0.4} frame="#C9C2B0" />
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        {board ? (
          <Corkboard x={760} y={380} w={820} h={440}>
            {Array.from({ length: photos }).map((_, i) => {
              const col = i % 3;
              const row = Math.floor(i / 3);
              return (
                <Portrait
                  key={i}
                  x={-280 + col * 280}
                  y={-110 + row * 210}
                  w={120}
                  h={140}
                  hair={i % 3 === 1 ? "bob" : "long"}
                  rot={(random(`bp-${i}`) - 0.5) * 10}
                />
              );
            })}
            {Array.from({ length: photos }).map((_, i) => {
              const col = i % 3;
              const row = Math.floor(i / 3);
              return <Pin key={`p${i}`} x={-280 + col * 280} y={-190 + row * 210} />;
            })}
            <RedString
              pts={[
                [-280, -190],
                [0, -190],
                [280, -190],
                [280, 20],
                [0, 20],
                [-280, 20],
              ]}
              progress={boardProgress}
            />
          </Corkboard>
        ) : null}
        <rect x={-800} y={600} width={3520} height={8} fill="#000" opacity={0.15} />
        {/* filing cabinet */}
        <g transform="translate(1320 560)">
          <rect x={0} y={0} width={180} height={280} fill="#6A7184" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={10} y={10 + i * 90} width={160} height={80} fill="#7D8499" />
              <rect x={70} y={40 + i * 90} width={40} height={10} rx={5} fill="#C9CED6" />
            </g>
          ))}
        </g>
        <g transform="translate(160 560)">
          <rect x={0} y={0} width={60} height={280} fill="#2A2E3C" />
          <circle cx={30} cy={-30} r={50} fill="#3F6B4A" />
          <circle cx={10} cy={-60} r={40} fill="#4E7A56" />
        </g>
      </Svg>
    );
  return (
    <Svg>
      <Desk x={420} y={790} w={640} />
      <Desk x={1560} y={810} w={560} color="#4A3022" top="#6B4430" />
      <g transform="translate(300 760)">
        <rect x={0} y={0} width={90} height={30} fill="#E9E2D0" />
        <rect x={10} y={-10} width={90} height={30} fill="#F7F1E3" />
      </g>
      <g transform="translate(1620 780)">
        <rect x={-40} y={-30} width={80} height={36} rx={6} fill="#2A2A2E" />
        <rect x={-60} y={-44} width={120} height={16} rx={8} fill="#2A2A2E" />
      </g>
      <g transform="translate(520 752)">
        <rect x={0} y={0} width={36} height={40} rx={4} fill="#D9D2C2" />
        <rect x={6} y={-6} width={24} height={8} fill="#5A3A28" />
      </g>
    </Svg>
  );
};

export const NightAlley: React.FC<{ pal: Palette; layer: L }> = ({ pal, layer }) => {
  if (layer === "far")
    return (
      <>
        <Sky pal={pal} moon={[300, 170]} horizon={660} stars={80} />
        <Pines color={pal.far} y={640} seed="alley-far" size={0.9} />
      </>
    );
  if (layer === "mid")
    return (
      <>
        <Ground color={pal.ground} y={700} />
        <Facade
          x={-560}
          y={300}
          w={620}
          h={420}
          color="#5A4048"
          shade="#3A2830"
          rows={3}
          cols={4}
          lit={0.5}
          litSeed="sor1"
          gable
          roof="#2A1A22"
          columns
          windowLit={pal.glow}
        />
        <Facade
          x={160}
          y={340}
          w={560}
          h={380}
          color="#4A3A50"
          shade="#30243A"
          rows={3}
          cols={4}
          lit={0.55}
          litSeed="sor2"
          gable
          roof="#241828"
          windowLit={pal.glow}
        />
        <Facade
          x={820}
          y={320}
          w={600}
          h={400}
          color="#56404A"
          shade="#3A2832"
          rows={3}
          cols={4}
          lit={0.45}
          litSeed="sor3"
          gable
          roof="#2A1A22"
          columns
          windowLit={pal.glow}
        />
        <Facade
          x={1520}
          y={350}
          w={560}
          h={370}
          color="#463A4E"
          shade="#2E2438"
          rows={3}
          cols={4}
          lit={0.5}
          litSeed="sor4"
          gable
          roof="#221628"
          windowLit={pal.glow}
        />
        <Facade
          x={2180}
          y={330}
          w={600}
          h={390}
          color="#52404C"
          shade="#382832"
          rows={3}
          cols={4}
          lit={0.4}
          litSeed="sor5"
          gable
          roof="#2A1A22"
          windowLit={pal.glow}
        />
      </>
    );
  return (
    <>
      <Svg>
        <rect x={-800} y={740} width={3520} height={400} fill="#262027" />
        <rect x={-800} y={736} width={3520} height={8} fill="#000" opacity={0.3} />
      </Svg>
      <StreetLamp x={-300} y={780} glow={pal.glow} />
      <StreetLamp x={560} y={780} glow={pal.glow} />
      <StreetLamp x={1400} y={780} glow={pal.glow} flicker />
      <StreetLamp x={2200} y={780} glow={pal.glow} />
    </>
  );
};

export const Highway: React.FC<{ pal: Palette; layer: L; speed?: number; night?: boolean; mountains?: boolean }> = ({
  pal,
  layer,
  speed = 0,
  night = true,
  mountains = true,
}) => {
  const frame = useCurrentFrame();
  const off = (s: number) => (((frame * speed * s) % 2400) + 2400) % 2400;
  if (layer === "far")
    return (
      <>
        <Sky pal={pal} moon={night ? [1500, 160] : null} stars={night ? 60 : 0} horizon={640} />
        {mountains ? <Mountains color={pal.far} y={640} snow={night ? "#8A8AA8" : "#F4F0E8"} seed="hw-mt" height={340} /> : null}
      </>
    );
  if (layer === "mid")
    return (
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-off(0.35)}px)` }}>
        <Pines color={pal.mid} shade={pal.far} y={700} seed="hw-mid" size={0.9} span={[-700, 5200]} />
      </div>
    );
  return (
    <>
      <Ground color={pal.ground} y={700} />
      <Road y={760} h={240} speed={speed} />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-off(1)}px)` }}>
        <Svg>
          {Array.from({ length: 30 }).map((_, i) => (
            <g key={i} transform={`translate(${-600 + i * 200} 1040)`}>
              <rect x={-4} y={-60} width={8} height={60} fill="#C9C2B0" />
              <rect x={-10} y={-66} width={20} height={8} fill="#E04A3A" />
            </g>
          ))}
        </Svg>
      </div>
    </>
  );
};

export const DeepForest: React.FC<{ pal: Palette; layer: L; fog?: boolean }> = ({ pal, layer, fog = true }) => {
  if (layer === "far")
    return (
      <>
        <Sky pal={{ ...pal, sky: [pal.sky[0], pal.sky[1], pal.mid] }} stars={20} horizon={700} />
        <Pines color={pal.far} y={620} seed="df-far" size={1.1} density={1.6} />
        {fog ? (
          <Svg>
            <rect x={-800} y={480} width={3520} height={260} fill="#C9C2D8" opacity={0.12} />
          </Svg>
        ) : null}
      </>
    );
  if (layer === "mid")
    return (
      <>
        <Ground color={pal.ground} y={720} />
        <Pines color={pal.mid} shade={pal.far} y={760} seed="df-mid" size={1.4} density={0.9} />
      </>
    );
  return (
    <Svg>
      <rect x={-800} y={820} width={3520} height={400} fill="#1A1418" />
      {Array.from({ length: 60 }).map((_, i) => (
        <path key={i} d={`M ${-700 + i * 60} 830 q 10 -40 20 0 q 10 -30 20 0`} fill="#2A2228" />
      ))}
    </Svg>
  );
};

export const Office: React.FC<{ pal: Palette; layer: L; flag?: boolean }> = ({ layer, flag = true }) => {
  if (layer === "far")
    return (
      <>
        <Room wall="#C9B48E" wall2="#B39C74" floor="#6B4A30" floorY={840} wainscot="#7A5A3A" />
        <WindowFrame x={1300} y={150} w={420} h={380} outside="#8FB8DE" frame="#F2EDE2" blinds={0.25} />
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        {flag ? (
          <g transform="translate(260 260)">
            <rect x={0} y={0} width={10} height={560} fill="#C9962E" />
            <path d="M 10 10 Q 90 30 170 10 L 170 140 Q 90 160 10 140 Z" fill="#2F4E7A" />
            {Array.from({ length: 5 }).map((_, i) => (
              <rect key={i} x={10} y={22 + i * 26} width={160} height={10} fill="#E9E4D8" opacity={0.5} />
            ))}
          </g>
        ) : null}
        <g transform="translate(560 160)">
          <rect x={0} y={0} width={360} height={260} fill="#7A5A3A" />
          <rect x={14} y={14} width={332} height={232} fill="#EADFC8" />
          <text x={180} y={110} textAnchor="middle" fontFamily={FONTS.display} fontSize={58} fill="#9C2A2A">
            VOTE
          </text>
          <text x={180} y={170} textAnchor="middle" fontFamily={FONTS.display} fontSize={40} fill="#2F4E7A">
            TODAY
          </text>
        </g>
      </Svg>
    );
  return (
    <Svg>
      <Desk x={960} y={780} w={900} color="#4A2E1E" top="#6B4430" />
    </Svg>
  );
};

export const Bedroom: React.FC<{ pal: Palette; layer: L }> = ({ pal, layer }) => {
  if (layer === "far")
    return (
      <>
        <Room wall="#2A2A48" wall2="#1A1A30" floor="#2A1E22" floorY={860} stripes />
        <WindowFrame x={1220} y={200} w={380} h={420} outside="#0C1024" moon frame="#9A9AB0" />
        <LightCone x={1410} y={200} w={600} h={800} color="#9FB4FF" opacity={0.16} angle={-18} />
      </>
    );
  if (layer === "mid") return null;
  return null;
};

export const Bar: React.FC<{ pal: Palette; layer: L }> = ({ pal, layer }) => {
  const frame = useCurrentFrame();
  if (layer === "far")
    return (
      <>
        <Room wall="#5A2A1E" wall2="#3A1810" floor="#2A140E" floorY={900} />
        <Svg>
          {Array.from({ length: 9 }).map((_, i) => {
            const fl = 0.85 + 0.15 * Math.sin((frame / FPS) * 3 + i);
            return (
              <g key={i}>
                <circle cx={-200 + i * 300} cy={120} r={120} fill={pal.glow} opacity={0.12 * fl} />
                <rect x={-200 + i * 300 - 2} y={0} width={4} height={90} fill="#1A0A08" />
                <path
                  d={`M ${-200 + i * 300 - 40} 120 L ${-200 + i * 300 + 40} 120 L ${-200 + i * 300 + 20} 86 L ${-200 + i * 300 - 20} 86 Z`}
                  fill="#C9962E"
                />
              </g>
            );
          })}
          <rect x={-800} y={300} width={3520} height={14} fill="#3A1A10" />
          <rect x={-800} y={460} width={3520} height={14} fill="#3A1A10" />
          {Array.from({ length: 34 }).map((_, i) => (
            <Bottle
              key={i}
              x={-700 + i * 100}
              y={300}
              color={["#3F6B4A", "#8C2F2B", "#C9962E", "#2F4E7A", "#6B4A7A"][i % 5]}
              h={100 + (i % 3) * 20}
            />
          ))}
          {Array.from({ length: 34 }).map((_, i) => (
            <Bottle
              key={`b${i}`}
              x={-650 + i * 100}
              y={460}
              color={["#C9962E", "#3F6B4A", "#6B4A7A", "#8C2F2B"][i % 4]}
              h={90 + (i % 4) * 15}
            />
          ))}
        </Svg>
      </>
    );
  if (layer === "mid") return null;
  return (
    <Svg>
      <BarCounter y={760} />
    </Svg>
  );
};

export const LakePark: React.FC<{ pal: Palette; layer: L }> = ({ layer }) => {
  const sunny: Palette = {
    name: "summer",
    sky: ["#4F9AD8", "#8EC6EC", "#F7E2B0"],
    ground: "#7FA850",
    mid: "#4E7A3A",
    far: "#6C8E7A",
    accent: "#FF3B30",
    accent2: "#F4B942",
    glow: "#FFF2C8",
    paper: "#F3E6C8",
    ink: "#1A1A1A",
    shadow: "rgba(0,0,0,0.3)",
  };
  if (layer === "far")
    return (
      <>
        <Sky pal={sunny} stars={0} sun={[1560, 170]} horizon={560} />
        <Mountains color="#7E9AA8" y={560} seed="lk-mt" height={200} snow="#F2F2F2" />
        <Pines color="#5E7E6A" y={560} seed="lk-far" size={0.45} density={2.2} />
      </>
    );
  if (layer === "mid")
    return (
      <>
        <Lake y={560} color="#2F6E9E" color2="#6FB0D8" />
        <Svg>
          <path d="M -800 760 Q 400 700 960 720 Q 1600 740 2720 700 L 2720 1200 L -800 1200 Z" fill="#E9D3A0" />
          <path
            d="M -800 760 Q 400 700 960 720 Q 1600 740 2720 700 L 2720 720 Q 1600 760 960 740 Q 400 720 -800 780 Z"
            fill="#FFFFFF"
            opacity={0.35}
          />
        </Svg>
      </>
    );
  return (
    <Svg>
      <path d="M -800 900 Q 960 860 2720 900 L 2720 1200 L -800 1200 Z" fill="#7FA850" />
      {Array.from({ length: 80 }).map((_, i) => (
        <path key={i} d={`M ${-760 + i * 46} 900 l 6 -22 l 6 22`} fill="#5E8A3A" />
      ))}
    </Svg>
  );
};

export const Courtroom: React.FC<{ pal: Palette; layer: L }> = ({ layer }) => {
  if (layer === "far")
    return (
      <>
        <Room wall="#6B4A30" wall2="#4A301E" floor="#3A2418" floorY={880} wainscot="#4A2E1E" />
        <Svg>
          {[-300, 300, 1500, 2100].map((x, i) => (
            <rect key={i} x={x} y={-100} width={70} height={980} fill="#5A3A26" />
          ))}
          <circle cx={960} cy={180} r={110} fill="#C9962E" />
          <circle cx={960} cy={180} r={92} fill="#8A6420" />
          <path
            d="M 960 110 L 980 160 L 1030 160 L 990 190 L 1006 240 L 960 210 L 914 240 L 930 190 L 890 160 L 940 160 Z"
            fill="#E8C46A"
          />
        </Svg>
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        <rect x={560} y={460} width={800} height={420} fill="#4A2E1E" />
        <rect x={540} y={440} width={840} height={30} fill="#6B4430" />
        <rect x={600} y={520} width={720} height={300} fill="#3A2418" />
      </Svg>
    );
  return (
    <Svg>
      <rect x={-800} y={820} width={3520} height={30} fill="#6B4430" />
      <rect x={-800} y={850} width={3520} height={300} fill="#4A2E1E" />
      {Array.from({ length: 40 }).map((_, i) => (
        <rect key={i} x={-800 + i * 90} y={850} width={14} height={300} fill="#3A2418" />
      ))}
    </Svg>
  );
};

export const JailCell: React.FC<{ pal: Palette; layer: L; bars?: boolean }> = ({ layer, bars = true }) => {
  if (layer === "far")
    return (
      <>
        <Room wall="#5A6068" wall2="#3A4048" floor="#2A2E34" floorY={860} />
        <BrickWall x={-800} y={-300} w={3520} h={1160} color="#4E545C" mortar="#00000040" seed="cell" />
        <WindowFrame x={1180} y={140} w={160} h={120} outside="#0C1024" frame="#3A3E44" />
      </>
    );
  if (layer === "mid")
    return (
      <Svg>
        <rect x={-800} y={860} width={3520} height={300} fill="#2A2E34" />
        {/* ceiling panel */}
        <rect x={-800} y={-60} width={3520} height={110} fill="#6A7078" />
        {Array.from({ length: 30 }).map((_, i) => (
          <rect key={i} x={-800 + i * 120} y={-60} width={4} height={110} fill="#3A3E44" />
        ))}
      </Svg>
    );
  return bars ? (
    <Svg>
      {Array.from({ length: 30 }).map((_, i) => (
        <rect key={i} x={-760 + i * 120} y={-100} width={18} height={1300} fill="#1A1C20" />
      ))}
      <rect x={-800} y={140} width={3520} height={18} fill="#1A1C20" />
    </Svg>
  ) : null;
};

export const PrisonYard: React.FC<{ pal: Palette; layer: L; beam?: number }> = ({ pal, layer, beam = 0 }) => {
  if (layer === "far")
    return (
      <>
        <Sky pal={pal} stars={90} moon={[1600, 160]} horizon={700} />
        <Mountains color={pal.far} y={680} snow="#B8B8D0" seed="pr-mt" height={300} />
      </>
    );
  if (layer === "mid")
    return (
      <>
        <Ground color={pal.ground} y={720} />
        <Svg>
          <rect x={-800} y={520} width={3520} height={220} fill="#2A2430" />
          {Array.from({ length: 50 }).map((_, i) => (
            <rect key={i} x={-800 + i * 80} y={420} width={6} height={120} fill="#3A3440" />
          ))}
          <path d="M -800 430 L 2720 430" stroke="#4A4450" strokeWidth={4} strokeDasharray="12 8" />
          <Watchtower x={300} y={740} s={1} />
          <Searchlight x={360} y={270} angle={beam} />
        </Svg>
      </>
    );
  return (
    <Svg>
      <rect x={-800} y={800} width={3520} height={400} fill="#1E1A22" />
    </Svg>
  );
};

export const Suburb: React.FC<{ pal: Palette; layer: L }> = ({ pal, layer }) => {
  if (layer === "far")
    return (
      <>
        <Sky pal={pal} stars={90} moon={[1550, 150]} horizon={620} />
        <Mountains color={pal.far} y={620} snow="#9AA0C0" seed="sub-mt" height={320} />
      </>
    );
  if (layer === "mid")
    return (
      <>
        <Ground color={pal.ground} y={700} />
        {[-500, 120, 760, 1400, 2040].map((x, i) => (
          <Facade
            key={i}
            x={x}
            y={470}
            w={440}
            h={250}
            color={["#3A4060", "#454A6A", "#3C4262", "#4A4E6E", "#3A3E5E"][i]}
            shade="#262A44"
            rows={1}
            cols={3}
            lit={0.15}
            litSeed={`sub${i}`}
            gable
            roof="#1E2238"
            windowLit={pal.glow}
          />
        ))}
        <Fence y={720} color="#2A2E48" />
      </>
    );
  return <Road y={760} h={220} color="#1E1E28" />;
};

export const Interrogation: React.FC<{ pal: Palette; layer: L; sway?: number }> = ({ layer, sway = 0 }) => {
  if (layer === "far") return <Room wall="#3A4048" wall2="#22262C" floor="#1A1C20" floorY={860} />;
  if (layer === "mid")
    return (
      <Svg>
        <g transform={`rotate(${sway} 960 -100)`}>
          <line x1={960} y1={-100} x2={960} y2={200} stroke="#1A1A1A" strokeWidth={6} />
          <path d="M 880 200 L 1040 200 L 1000 250 L 920 250 Z" fill="#2A2A2E" />
          <ellipse cx={960} cy={252} rx={40} ry={10} fill="#FFF4C8" />
          <path d="M 920 250 L 1000 250 L 1400 900 L 520 900 Z" fill="#FFF4C8" opacity={0.12} />
        </g>
      </Svg>
    );
  return (
    <Svg>
      <rect x={560} y={760} width={800} height={30} fill="#5A5A62" />
      <rect x={600} y={790} width={20} height={200} fill="#3A3A42" />
      <rect x={1300} y={790} width={20} height={200} fill="#3A3A42" />
    </Svg>
  );
};
