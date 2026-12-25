import React from "react";
import { AbsoluteFill, Audio, Sequence, getStaticFiles, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Sfx } from "./components/EditorialWipe";
import { Beach, CityStreet, Classroom, Desert, Farm, LivingRoom, Museum, ScienceLab, ThroneRoom } from "./components/MoreSets";
import { LOOKS, POSES, PuppetCharacter, mixPose } from "./components/PuppetCharacter";
import { Bolt, Parchment } from "./components/Scenery";
import { Convertible } from "./components/Vehicles";
import { Cut, Flash } from "./kit";
import { cutAt, pf, useScene, wf } from "./scenes/helpers";
import { ACT_PALETTES, C, COMIC_SNAP, HEAVY_IMPACT, lerp, sp } from "./theme";
import { SCENES, TOTAL_FRAMES } from "./timing";
import { WideCaptions, WideChip, WideFx, WideGrade, WideRig, WideTitle, Wv } from "./wide";

/* The same script as Demo.tsx, staged for a 1920x1080 long-form video.
 * Each shot gives a set's far, mid and ground layers to the matching camera plane. */

type SetC = React.FC<{ pal: (typeof ACT_PALETTES)[1]; layer: "far" | "mid" | "ground" }>;
const PAL = ACT_PALETTES[1];
/** Camera planes for a set, with the cast standing on its ground layer. */
const planes = (Set: SetC, cast?: React.ReactNode) => ({
  far: <Set pal={PAL} layer="far" />,
  mid: <Set pal={PAL} layer="mid" />,
  fore: (
    <>
      <Set pal={PAL} layer="ground" />
      {cast ? <Wv>{cast}</Wv> : null}
    </>
  ),
});

const Hook: React.FC = () => {
  const { sc, dur } = useScene("s01_hook");
  const f = useCurrentFrame();
  const no = wf(sc, "not");
  const code = cutAt(sc, "Every part");
  return (
    <>
      <Cut from={0} to={code}>
        <WideRig
          d={code}
          push={[1, 1.06]}
          focus={[960, 640]}
          {...planes(
            Classroom,
            <PuppetCharacter
              id="hero"
              look={LOOKS.king}
              x={960}
              y={1010}
              scale={1.35}
              talking
              expression={f < no ? "smile" : "shock"}
              poseAt={(k) => mixPose(POSES.idle, POSES.shrug, sp(k, no, COMIC_SNAP))}
            />,
          )}
          fx={<WideFx kind="motes" count={20} />}
        />
        <WideChip at={0} text="REMOTION" y={110} />
        <WideTitle at={0} text="NOT A VIDEO CLIP" y={220} />
        <Sfx at={no} s="pop" v={0.5} />
      </Cut>
      <Cut from={code} to={dur} flash="#FFFFFF">
        <WideRig
          d={dur - code}
          push={[1.02, 1.1]}
          focus={[960, 560]}
          {...planes(
            ScienceLab,
            <>
              {Array.from({ length: 9 }).map((_, i) => (
                <rect
                  key={i}
                  x={760}
                  y={190 + i * 28}
                  width={(120 + ((i * 137) % 260)) * lerp(f - code, [i * 1.5, i * 1.5 + 14], [0, 1])}
                  height={14}
                  rx={7}
                  fill={["#7FB2FF", "#FFD166", "#6FD6A3", "#FF8A7A"][i % 4]}
                />
              ))}
              <PuppetCharacter id="hero2" look={LOOKS.king} x={960} y={1010} scale={1.35} talking expression="grin" pose={POSES.present} />
            </>,
          )}
        />
        <WideTitle at={wf(sc, "code.") - code} text="ALL CODE" y={220} size={170} color={C.capGold} />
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
        <WideRig
          d={storm}
          push={[1, 1.08]}
          focus={[960, 600]}
          shakes={[[castle, 12]]}
          {...planes(
            ThroneRoom,
            <PuppetCharacter
              id="walker"
              look={LOOKS.king}
              x={interpolate(f, [0, storm], [420, 760], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
              y={1000}
              scale={1.2}
              walking
              expression="smile"
            />,
          )}
        />
        <WideTitle at={castle} text="A CASTLE" y={200} size={150} />
        <Sfx at={castle} s="muffled_impact" v={0.5} />
      </Cut>
      <Cut from={storm} to={road} flash="#DDE8FF">
        <WideRig
          d={road - storm}
          push={[1.02, 1.08]}
          shakes={[[hit, 18]]}
          {...planes(
            (p) => <CityStreet {...p} night />,
            <>
              {f - storm >= hit && f - storm < hit + 16 ? (
                <Bolt x={1320} y={520} s={0.9} o={lerp(f - storm, [hit, hit + 16], [1, 0])} />
              ) : null}
              <PuppetCharacter
                id="wet"
                look={LOOKS.king}
                x={960}
                y={1010}
                scale={1.3}
                expression="shock"
                pose={POSES.handsUp}
                lean={-6}
                sweat
              />
            </>,
          )}
          fx={<WideFx kind="rain" count={120} wind={6} />}
        />
        <Flash at={hit} color="#E8F0FF" frames={8} peak={0.85} />
        <WideTitle at={hit} text="A STORM" y={200} size={160} />
        <Sfx at={0} s="rain" v={0.35} dur={road - storm} />
        <Sfx at={hit} s="thunder" v={0.6} dur={road - storm - hit} />
      </Cut>
      <Cut from={road} to={dur} flash="#FFFFFF">
        <WideRig
          d={dur - road}
          push={[1, 1.05]}
          {...planes(
            Desert,
            <Convertible
              x={interpolate(f - road, [0, dur - road], [300, 1500], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
              y={990}
              scale={0.9}
              wheelRps={3}
              bounce
            />,
          )}
          fx={<WideFx kind="dust" count={24} wind={-4} />}
        />
        <WideTitle at={wf(sc, "road.") - road} text="OPEN ROAD" y={200} size={150} color={C.capGold} />
        <Sfx at={0} s="doppler_pass" v={0.4} dur={dur - road} />
      </Cut>
    </>
  );
};

const Words: React.FC = () => {
  const { sc, dur } = useScene("s03_words");
  const f = useCurrentFrame();
  const props = wf(sc, "props,");
  const sound = pf(sc, "sound effects,");
  const cap = cutAt(sc, "and captions");
  return (
    <>
      <Cut from={0} to={cap}>
        <WideRig
          d={cap}
          push={[1, 1.07]}
          focus={[960, 640]}
          shakes={[
            [props, 8],
            [sound, 14],
          ]}
          {...planes(
            Museum,
            <PuppetCharacter
              id="sentry"
              look={LOOKS.knight}
              x={960}
              y={1010}
              scale={1.35}
              talking
              expression={f < sound ? "neutral" : "shout"}
              pose={POSES.staff}
              hold={f >= props ? "spear" : "none"}
              holdLeft={f >= props ? "shield" : "none"}
            />,
          )}
        />
        <WideTitle at={props} text="PROPS" y={200} size={160} out={sound - 6} />
        <WideTitle at={sound} text="SOUND" y={200} size={180} color={C.capGold} />
        <Sfx at={props} s="metal_clank" v={0.5} />
        <Sfx at={sound} s="war_horn" v={0.45} dur={cap - sound} />
      </Cut>
      <Cut from={cap} to={dur} flash="#FFFFFF">
        <WideRig
          d={dur - cap}
          push={[1.02, 1.08]}
          focus={[960, 640]}
          {...planes(
            Beach,
            <PuppetCharacter
              id="singer"
              look={LOOKS.townswoman}
              x={960}
              y={1010}
              scale={1.35}
              talking
              expression="sing"
              poseAt={(k) => mixPose(POSES.idle, POSES.cheer, sp(k, wf(sc, "every") - cap, HEAVY_IMPACT))}
            />,
          )}
        />
        <WideTitle at={wf(sc, "follow") - cap} text="EVERY WORD" y={200} size={150} />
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
        <WideRig
          d={re}
          push={[1, 1.06]}
          focus={[960, 560]}
          {...planes(
            LivingRoom,
            <Parchment x={960} y={560} w={560} h={600} k={lerp(f, [0, 16], [0.2, 1])}>
              {Array.from({ length: 6 }).map((_, i) => (
                <rect
                  key={i}
                  x={-210}
                  y={-210 + i * 74}
                  width={(i % 3 === 2 ? 260 : 420) * lerp(f, [change + i * 3, change + i * 3 + 12], [0, 1])}
                  height={20}
                  rx={10}
                  fill={i === 2 ? "#C8322E" : "#5A4230"}
                  opacity={0.8}
                />
              ))}
            </Parchment>,
          )}
        />
        <WideTitle at={change} text="NEW SCRIPT" y={160} size={130} />
        <Sfx at={0} s="paper_flip" v={0.5} />
        <Sfx at={change} s="chisel" v={0.2} />
      </Cut>
      <Cut from={re} to={dur} flash="#FFFFFF">
        <WideRig
          d={dur - re}
          push={[1, 1.06]}
          focus={[960, 640]}
          {...planes(
            Farm,
            <>
              <PuppetCharacter
                id="endL"
                look={LOOKS.knight}
                x={660}
                y={990}
                scale={1.1}
                expression="smile"
                poseAt={(k) => mixPose(POSES.idle, POSES.cheer, sp(k, itself - re + 5))}
              />
              <PuppetCharacter
                id="endR"
                look={LOOKS.townswoman}
                x={1260}
                y={990}
                scale={1.1}
                facing={-1}
                expression="grin"
                poseAt={(k) => mixPose(POSES.idle, POSES.cheer, sp(k, itself - re + 9))}
              />
              <PuppetCharacter
                id="end"
                look={LOOKS.king}
                x={960}
                y={1020}
                scale={1.3}
                talking={f < itself + 30}
                expression="grin"
                poseAt={(k) => mixPose(POSES.present, POSES.cheer, sp(k, itself - re))}
              />
            </>,
          )}
          fx={<WideFx kind="leaves" count={18} />}
        />
        <WideTitle at={wf(sc, "whole") - re} text="RETIMES ITSELF" y={200} size={140} color={C.capGold} />
        <Sfx at={itself - re} s="crowd_roar" v={0.35} />
        <Sfx at={itself - re} s="outro_sting" v={0.4} />
      </Cut>
    </>
  );
};

const Voice: React.FC = () =>
  getStaticFiles().some((s) => s.name === "voiceover.wav") ? <Audio src={staticFile("voiceover.wav")} /> : null;

export const DemoWide: React.FC = () => {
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
      <WideGrade />
      <WideCaptions />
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
