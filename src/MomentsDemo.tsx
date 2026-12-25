import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Sfx } from "./components/EditorialWipe";
import { Beach, Classroom, Desert } from "./components/MoreSets";
import { BeforeAfter, BurstChart, Combo, ThroughDoor, burstFrame } from "./components/Moments";
import { FALLS, MarbleSpill, MoneyRain, Trapdoor } from "./components/Physics";
import { LOOKS, POSES, PuppetCharacter, cast } from "./components/PuppetCharacter";
import { Airliner, CruiseShip } from "./components/MoreVehicles";
import { Skyscraper } from "./components/Buildings";
import { Eyes } from "./components/Shapes";
import { Cut } from "./kit";
import { ACT_PALETTES, C } from "./theme";
import { WideRig, WideTitle, Wv } from "./wide";

/* Every piece in Physics.tsx and Moments.tsx, one after another. It has no voice, so the frames are typed in;
 * in a real video take them from spoken words with wf() and cutAt(). */
const PAL = ACT_PALETTES[1];
const [teacher] = cast("teacher", "moments-demo");
const Plain: React.FC<{ a: string; b: string }> = ({ a, b }) => <AbsoluteFill style={{ background: `linear-gradient(${a}, ${b})` }} />;

const Door: React.FC = () => (
  <ThroughDoor end={120} x={520} y={500}>
    <WideRig
      d={120}
      push={[1, 1.05]}
      focus={[520, 620]}
      far={<Plain a="#C8923E" b="#A87428" />}
      fore={
        <Wv>
          <rect x={-200} y={880} width={2320} height={400} fill="#6E4A2C" />
          <rect x={296} y={96} width={448} height={784} fill="#4E2E1C" />
          <rect x={320} y={120} width={400} height={760} fill="#FFE9B0" />
          <path d="M 720 120 L 850 180 V 960 L 720 880 Z" fill="#7A4A2E" />
          <circle cx={828} cy={560} r={16} fill="#F4C64E" />
        </Wv>
      }
    />
    <WideTitle at={8} text={"WALK INTO\nTHE NEXT PART"} x={1330} y={480} size={170} max={850} />
    <Sfx at={104} s="whoosh_soft" v={0.5} />
  </ThroughDoor>
);

const Marbles: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <WideRig
        d={160}
        push={[1, 1.06]}
        focus={[960, 700]}
        far={<Plain a="#8FC8C0" b="#6AA8A0" />}
        fore={
          <Wv>
            <rect x={-200} y={915} width={2320} height={400} fill="#5A9890" />
            <MarbleSpill x={960} y={915}>
              <Eyes y={-180} x={-20} gap={80} r={48} mood="shock" look={[Math.sin(f * 0.12), -0.5]} ink="#5A4828" />
            </MarbleSpill>
          </Wv>
        }
      />
      <WideTitle at={6} text="REAL PHYSICS" y={150} size={170} />
      <Sfx at={0} s="fall_marbles" v={0.6} />
    </>
  );
};

const COMBO: Array<[number, 2 | 3 | 4 | 5]> = [
  [8, 2],
  [50, 3],
  [92, 4],
  [134, 5],
];
const Spree: React.FC = () => {
  const f = useCurrentFrame();
  const n = COMBO.filter(([at]) => f >= at).length;
  return (
    <>
      <WideRig
        d={210}
        push={[1, 1.08]}
        focus={[960, 600]}
        shakes={COMBO.map(([at]) => [at, 10])}
        far={<Beach pal={PAL} layer="far" />}
        mid={<Beach pal={PAL} layer="mid" />}
        fore={
          <>
            <Beach pal={PAL} layer="ground" />
            <Wv>
              {n > 0 ? <CruiseShip x={420} y={760} s={0.7} /> : null}
              {n > 1 ? <Airliner x={1380} y={520} s={0.8} /> : null}
              {n > 2 ? <Skyscraper x={1560} y={960} s={0.9} /> : null}
              <PuppetCharacter
                id="buyer"
                look={LOOKS.king}
                x={960}
                y={1030}
                scale={1.2}
                expression="grin"
                pose={n > 3 ? POSES.cheer : POSES.present}
              />
            </Wv>
          </>
        }
      />
      <Combo hits={COMBO.map(([at, c]) => [at, c, 960, 250])} />
      {COMBO.map(([at]) => (
        <Sfx key={at} at={at} s="combo_hit" v={0.5} />
      ))}
    </>
  );
};

const Chart: React.FC = () => {
  const f = useCurrentFrame(),
    hit = burstFrame(12, 150);
  return (
    <>
      <WideRig
        d={190}
        push={[1, 1.06]}
        shakes={[[hit, 16]]}
        far={<Classroom pal={PAL} layer="far" />}
        fore={
          <Wv>
            <rect x={-200} y={960} width={2320} height={400} fill="#6E4A2C" />
            <BurstChart x={1290} y={560} at={12} dur={150} />
            <PuppetCharacter
              id="teacher"
              look={teacher}
              x={520}
              y={1040}
              scale={1.6}
              expression={f > hit ? "shock" : "focused"}
              pose={f > hit ? POSES.handsUp : POSES.point}
            />
          </Wv>
        }
      />
      <Sfx at={hit} s="stone_crack" v={0.5} />
    </>
  );
};

const Trap: React.FC = () => (
  <>
    <WideRig
      d={220}
      push={[1, 1.06]}
      shakes={[[FALLS.trapdoor.open, 18]]}
      far={<Plain a="#5A5A8E" b="#1C1A3A" />}
      fore={
        <Wv>
          <Trapdoor x={960} y={760} s={1.15} />
        </Wv>
      }
    />
    <WideTitle at={FALLS.trapdoor.open + 4} text="AND IT'S GONE" y={200} size={180} color={C.capRed} />
    <Sfx at={0} s="fall_trapdoor" v={0.6} />
    <Sfx at={FALLS.trapdoor.open} s="lever_clank" v={0.6} />
  </>
);

const Rain: React.FC = () => (
  <>
    <WideRig
      d={190}
      push={[1, 1.06]}
      far={<Plain a="#E8A83A" b="#8A3E1A" />}
      fore={
        <Wv>
          <PuppetCharacter id="rich" look={LOOKS.king} x={960} y={1100} scale={1.4} expression="shock" pose={POSES.handsUp} />
          <MoneyRain />
        </Wv>
      }
    />
    <WideTitle at={10} text="FAR TOO MUCH MONEY" y={180} size={170} color={C.capGold} />
    <Sfx at={0} s="fall_money" v={0.6} />
  </>
);

const Compare: React.FC = () => {
  const view = (Set: typeof Beach) => (
    <WideRig
      d={150}
      push={[1, 1.05]}
      far={<Set pal={PAL} layer="far" />}
      mid={<Set pal={PAL} layer="mid" />}
      fore={<Set pal={PAL} layer="ground" />}
    />
  );
  return (
    <>
      <BeforeAfter at={60} before={view(Beach)} after={view(Desert)} />
      <WideTitle at={6} text="BEFORE AND AFTER" y={160} size={150} />
      <Sfx at={60} s="whoosh" v={0.4} />
    </>
  );
};

const SHOTS: Array<[React.FC, number]> = [
  [Door, 120],
  [Marbles, 160],
  [Spree, 210],
  [Chart, 190],
  [Rain, 190],
  [Trap, 220],
  [Compare, 150],
];
export const MOMENTS_FRAMES = SHOTS.reduce((a, [, d]) => a + d, 0);
export const MomentsDemo: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {SHOTS.map(([Shot, d], i) => {
        const a = from;
        from += d;
        return (
          <Cut key={i} from={a} to={a + d}>
            <Shot />
          </Cut>
        );
      })}
    </AbsoluteFill>
  );
};
