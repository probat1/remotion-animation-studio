import React from "react";
import { AbsoluteFill, Audio, Sequence, getStaticFiles, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Sfx } from "./components/EditorialWipe";
import { LOOKS, POSES, PuppetCharacter, mixPose } from "./components/PuppetCharacter";
import { Bolt, Castle, Downs, Meadow, Parchment, SkyV, SpireCathedral } from "./components/Scenery";
import { Highway } from "./components/Sets";
import { Convertible } from "./components/Vehicles";
import { Captions, Chip, Cut, Flash, Fx, Grade, Pop, Rig, V, VTitle, WideStage } from "./kit";
import { cutAt, pf, useScene, wf } from "./scenes/helpers";
import { C, COMIC_SNAP, HEAVY_IMPACT, lerp, sp } from "./theme";
import { SCENES, TOTAL_FRAMES } from "./timing";

/* A short example of the workflow: every cut and pop is tied to a spoken word. */

const Hook: React.FC = () => {
  const { sc, dur } = useScene("s01_hook");
  const f = useCurrentFrame();
  const no = wf(sc, "not");
  const code = cutAt(sc, "Every part");
  return (
    <>
      <Cut from={0} to={code}>
        <Rig
          d={code}
          push={[1, 1.07]}
          far={<SkyV sky="golden" sun={[800, 620, 90]} clouds={4} />}
          mid={
            <V>
              <Downs y={1180} c="#8E9A5B" seed="a" />
            </V>
          }
          fore={
            <V>
              <Meadow y={1330} c="#6E9450" c2="#557A40" tuft="#84AC5F" flowers />
              <PuppetCharacter
                id="hero"
                look={LOOKS.king}
                x={540}
                y={1900}
                scale={3.1}
                talking
                expression={f < no ? "smile" : "shock"}
                poseAt={(k) => mixPose(POSES.idle, POSES.shrug, sp(k, no, COMIC_SNAP))}
              />
            </V>
          }
          fx={<Fx kind="motes" count={26} />}
        />
        <Chip at={0} text="REMOTION" y={210} />
        <VTitle at={0} text="NOT A VIDEO CLIP" y={320} />
        <Sfx at={no} s="pop" v={0.5} />
      </Cut>
      <Cut from={code} to={dur} flash="#FFFFFF">
        <Rig
          d={dur - code}
          push={[1.03, 1.12]}
          focus={[540, 780]}
          bg="#0E1424"
          fore={
            <V>
              <rect x={-200} y={-200} width={1480} height={2400} fill="#0E1424" />
              {Array.from({ length: 18 }).map((_, i) => (
                <rect
                  key={i}
                  x={90 + ((i * 3) % 5) * 46}
                  y={470 + i * 58}
                  width={(180 + ((i * 137) % 420)) * lerp(f - code, [i * 1.5, i * 1.5 + 14], [0, 1])}
                  height={20}
                  rx={10}
                  fill={["#7FB2FF", "#FFD166", "#6FD6A3", "#FF8A7A"][i % 4]}
                  opacity={0.4}
                />
              ))}
              <PuppetCharacter id="hero2" look={LOOKS.king} x={560} y={1900} scale={3.1} talking expression="grin" pose={POSES.present} />
            </V>
          }
        />
        <VTitle at={wf(sc, "code.") - code} text="ALL CODE" y={300} size={190} color={C.capGold} />
        <Sfx at={0} s="whoosh" v={0.4} />
        <Sfx at={wf(sc, "code.") - code} s="stamp_thud" v={0.5} />
      </Cut>
    </>
  );
};

const Places: React.FC = () => {
  const { sc, dur } = useScene("s02_sets");
  const f = useCurrentFrame();
  const castle = Math.max(0, wf(sc, "castle,") - 4);
  const storm = cutAt(sc, "into a storm");
  const road = cutAt(sc, "or down an open road");
  const hit = wf(sc, "storm,") - storm;
  return (
    <>
      <Cut from={0} to={storm}>
        <Rig
          d={storm}
          push={[1, 1.1]}
          far={<SkyV sky="day" sun={[220, 430, 80]} clouds={5} />}
          mid={
            <V>
              <Downs y={1120} c="#9DBB7A" seed="b" />
            </V>
          }
          fore={
            <V>
              <Pop at={castle} x={600} y={1240} heavy>
                <Castle s={1.9} />
              </Pop>
              <Meadow y={1210} c="#7FAE58" c2="#5E8C46" tuft="#98C46B" flowers />
              <PuppetCharacter
                id="walker"
                look={LOOKS.king}
                x={interpolate(f, [0, storm], [130, 400], { extrapolateRight: "clamp" })}
                y={1650}
                scale={1.6}
                walking
                expression="smile"
              />
            </V>
          }
          shakes={[[castle, 16]]}
        />
        <VTitle at={castle} text="A CASTLE" y={300} size={170} />
        <Sfx at={castle} s="muffled_impact" v={0.5} />
        <Sfx at={0} s="birds" v={0.2} dur={storm} />
      </Cut>
      <Cut from={storm} to={road} flash="#DDE8FF">
        <Rig
          d={road - storm}
          push={[1.02, 1.09]}
          far={<SkyV sky="storm" clouds={7} cloudC="#2B3350" cloudO={0.9} wind={2} />}
          mid={
            <V>
              <Pop at={-20} x={250} y={1200}>
                <SpireCathedral s={0.95} />
              </Pop>
              {f - storm >= hit && f - storm < hit + 16 ? (
                <Bolt x={760} y={640} s={3.4} o={lerp(f - storm, [hit, hit + 16], [1, 0])} />
              ) : null}
            </V>
          }
          fore={
            <V>
              <Meadow y={1290} c="#3D5648" c2="#2C4037" tuft="#55705C" wind={3} />
              <PuppetCharacter
                id="wet"
                look={LOOKS.king}
                x={620}
                y={1880}
                scale={2.5}
                expression="shock"
                pose={POSES.handsUp}
                lean={-6}
                sweat
              />
            </V>
          }
          fx={<Fx kind="rain" count={110} wind={6} />}
          shakes={[[hit, 22]]}
        />
        <Flash at={hit} color="#E8F0FF" frames={8} peak={0.85} />
        <VTitle at={hit} text="A STORM" y={300} size={180} />
        <Sfx at={0} s="rain" v={0.35} dur={road - storm} />
        <Sfx at={hit} s="thunder" v={0.6} dur={road - storm - hit} />
      </Cut>
      <Cut from={road} to={dur} flash="#FFFFFF">
        <OpenRoad d={dur - road} title={wf(sc, "road.") - road} />
      </Cut>
    </>
  );
};

const OpenRoad: React.FC<{ d: number; title: number }> = ({ d, title }) => {
  const { pal } = useScene("s01_hook");
  return (
    <>
      <Rig
        d={d}
        push={[1, 1.06]}
        far={
          <WideStage focusX={1180}>
            <Highway pal={pal} layer="far" night={false} />
          </WideStage>
        }
        mid={
          <WideStage focusX={1180}>
            <Highway pal={pal} layer="mid" night={false} />
          </WideStage>
        }
        fore={
          <>
            <WideStage focusX={1180}>
              <Highway pal={pal} layer="ground" night={false} speed={26} />
            </WideStage>
            <V>
              <Convertible x={540} y={1600} scale={1.3} wheelRps={3} bounce />
            </V>
          </>
        }
        fx={<Fx kind="dust" count={24} wind={-4} />}
      />
      <VTitle at={title} text="OPEN ROAD" y={300} size={170} color={C.capGold} />
      <Sfx at={0} s="doppler_pass" v={0.4} dur={d} />
    </>
  );
};

const Words: React.FC = () => {
  const { sc, dur } = useScene("s03_words");
  const f = useCurrentFrame();
  const props = wf(sc, "props,");
  const sound = pf(sc, "sound effects,");
  const cap = cutAt(sc, "and captions");
  const ring = f >= sound && f < sound + 40 ? Math.sin(f * 1.6) * 5 * lerp(f, [sound, sound + 40], [1, 0]) : 0;
  return (
    <>
      <Cut from={0} to={cap}>
        <Rig
          d={cap}
          push={[1, 1.07]}
          far={<SkyV sky="feud" stars={24} moon={[830, 420]} />}
          mid={
            <V>
              <Downs y={1190} c="#3E1D2E" seed="n" />
            </V>
          }
          fore={
            <V>
              <Meadow y={1330} c="#4B2A35" c2="#361C27" tuft="#64394A" />
              <g transform={`rotate(${ring} 540 1500)`}>
                <PuppetCharacter
                  id="sentry"
                  look={LOOKS.knight}
                  x={540}
                  y={1900}
                  scale={2.9}
                  talking
                  expression={f < sound ? "neutral" : "shout"}
                  pose={POSES.staff}
                  hold={f >= props ? "spear" : "none"}
                  holdLeft={f >= props ? "shield" : "none"}
                />
              </g>
            </V>
          }
          fx={<Fx kind="embers" count={36} />}
          shakes={[
            [props, 10],
            [sound, 18],
          ]}
        />
        <VTitle at={props} text="PROPS" y={300} size={180} out={sound - 6} />
        <VTitle at={sound} text="SOUND" y={300} size={200} color={C.capGold} />
        <Sfx at={props} s="metal_clank" v={0.5} />
        <Sfx at={sound} s="war_horn" v={0.45} dur={cap - sound} />
      </Cut>
      <Cut from={cap} to={dur} flash="#FFFFFF">
        <Rig
          d={dur - cap}
          push={[1.02, 1.1]}
          far={<SkyV sky="dusk" sun={[540, 760, 120]} clouds={3} cloudC="#7C3A55" />}
          mid={
            <V>
              <Downs y={1200} c="#5E2F48" seed="q" />
            </V>
          }
          fore={
            <V>
              <Meadow y={1340} c="#4F3550" c2="#3B273E" tuft="#6E4C6E" />
              <PuppetCharacter
                id="singer"
                look={LOOKS.townswoman}
                x={540}
                y={1900}
                scale={2.9}
                talking
                expression="sing"
                poseAt={(k) => mixPose(POSES.idle, POSES.cheer, sp(k, wf(sc, "every") - cap, HEAVY_IMPACT))}
              />
            </V>
          }
          fx={<Fx kind="fireflies" count={30} />}
        />
        <VTitle at={wf(sc, "follow") - cap} text="EVERY WORD" y={300} size={170} />
        <Sfx at={wf(sc, "every") - cap} s="chime" v={0.35} />
      </Cut>
    </>
  );
};

const End: React.FC = () => {
  const { sc, dur } = useScene("s04_end");
  const f = useCurrentFrame();
  const change = wf(sc, "change");
  const re = cutAt(sc, "and the whole video");
  const itself = wf(sc, "itself.");
  return (
    <>
      <Cut from={0} to={re}>
        <Rig
          d={re}
          push={[1, 1.08]}
          focus={[540, 760]}
          bg="#24324F"
          far={<SkyV sky="dawn" clouds={3} />}
          fore={
            <V>
              <Parchment x={540} y={900} w={760} h={860} k={lerp(f, [0, 16], [0.2, 1])}>
                {Array.from({ length: 7 }).map((_, i) => (
                  <rect
                    key={i}
                    x={-280}
                    y={-280 + i * 84}
                    width={(i % 3 === 2 ? 340 : 540) * lerp(f, [change + i * 3, change + i * 3 + 12], [0, 1])}
                    height={22}
                    rx={11}
                    fill={i === 2 ? "#C8322E" : "#5A4230"}
                    opacity={0.8}
                  />
                ))}
              </Parchment>
            </V>
          }
        />
        <VTitle at={change} text="NEW SCRIPT" y={300} size={170} />
        <Sfx at={0} s="paper_flip" v={0.5} />
        <Sfx at={change} s="chisel" v={0.2} />
      </Cut>
      <Cut from={re} to={dur} flash="#FFFFFF">
        <Rig
          d={dur - re}
          push={[1, 1.08]}
          far={<SkyV sky="spring" sun={[240, 420, 80]} clouds={5} />}
          mid={
            <V>
              <Downs y={1190} c="#A9C98A" seed="z" />
            </V>
          }
          fore={
            <V>
              <Meadow y={1330} c="#7FAE58" c2="#5E8C46" tuft="#98C46B" flowers />
              <PuppetCharacter
                id="endL"
                look={LOOKS.knight}
                x={230}
                y={1840}
                scale={2.1}
                expression="smile"
                poseAt={(k) => mixPose(POSES.idle, POSES.cheer, sp(k, itself - re + 5))}
              />
              <PuppetCharacter
                id="endR"
                look={LOOKS.townswoman}
                x={850}
                y={1840}
                scale={2.1}
                facing={-1}
                expression="grin"
                poseAt={(k) => mixPose(POSES.idle, POSES.cheer, sp(k, itself - re + 9))}
              />
              <PuppetCharacter
                id="end"
                look={LOOKS.king}
                x={540}
                y={1900}
                scale={2.7}
                talking={f < itself + 30}
                expression="grin"
                poseAt={(k) => mixPose(POSES.present, POSES.cheer, sp(k, itself - re))}
              />
            </V>
          }
          fx={<Fx kind="leaves" count={18} />}
        />
        <VTitle at={wf(sc, "whole") - re} text={"RETIMES\nITSELF"} y={310} size={150} color={C.capGold} />
        <Sfx at={itself - re} s="crowd_roar" v={0.35} />
        <Sfx at={itself - re} s="outro_sting" v={0.4} />
      </Cut>
    </>
  );
};

/** The voiceover is generated by `npm run audio`; the demo still plays without it. */
const Voice: React.FC = () =>
  getStaticFiles().some((s) => s.name === "voiceover.wav") ? <Audio src={staticFile("voiceover.wav")} /> : null;

export const Demo: React.FC = () => {
  const scenes: Record<string, React.FC> = { s01_hook: Hook, s02_sets: Places, s03_words: Words, s04_end: End };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {SCENES.map((s) => {
        const Scene = scenes[s.id];
        return Scene ? (
          <Sequence key={s.id} name={s.title} from={s.startFrame} durationInFrames={s.durationFrames}>
            <Scene />
          </Sequence>
        ) : null;
      })}
      <Grade />
      <Captions />
      <Voice />
      <Audio
        src={staticFile("music.mp3")}
        volume={(f) =>
          0.2 * interpolate(f, [TOTAL_FRAMES - 60, TOTAL_FRAMES], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        }
      />
    </AbsoluteFill>
  );
};
