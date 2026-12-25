import React from "react";
import {
  AbsoluteFill,
  Audio,
  CalculateMetadataFunction,
  Sequence,
  getStaticFiles,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SceneEntry } from "../components/EditorialWipe";
import { Captions, Flash } from "../kit";
import { ComparisonScene } from "../scenes/ComparisonScene";
import { DiagramScene } from "../scenes/DiagramScene";
import { ListScene } from "../scenes/ListScene";
import { OutroScene } from "../scenes/OutroScene";
import { TextVisualScene } from "../scenes/TextVisualScene";
import { TitleScene } from "../scenes/TitleScene";
import { BoardContext, Sound, useBoard, useFormat } from "../scenes/parts";
import { C, CAPTION_STRIP, FORMATS, FPS, MUSIC, PALETTES, SPACE, TIMING, lerp } from "../theme";
import { Scene, Storyboard, StoryboardInput, parseStoryboard, sceneFrames, totalFrames } from "./schema";
import { SceneVoice, VOICE_LEAD, VoiceTrack, secondsWithVoice, toCues, voiceFolder, voiceOf } from "./voice";

/* =============================================================================
 * The main composition: storyboard in, video out.
 * ========================================================================== */

/** The voiceover made by `npm run voice`, or null when there is none yet. */
const loadVoice = async (board: Storyboard): Promise<VoiceTrack | null> => {
  const file = `${voiceFolder(board.title)}/voice.json`;
  if (!board.scenes.some((s) => s.say) || !getStaticFiles().some((f) => f.name === file)) return null;
  return (await fetch(staticFile(file))).json();
};

/** Runs before rendering: checks the storyboard, then works out length and size from it. */
export const storyboardMetadata: CalculateMetadataFunction<StoryboardInput> = async ({ props }) => {
  const checked = parseStoryboard(props);
  const track = await loadVoice(checked);
  const silent = checked.scenes.filter((s) => s.say && !voiceOf(s, track)).map((s) => s.id);
  if (silent.length) console.warn(`No voice recorded for: ${silent.join(", ")}. Run npm run voice.`);
  const board: Storyboard = { ...checked, track, scenes: checked.scenes.map((s) => ({ ...s, duration: secondsWithVoice(s, track) })) };
  return { props: board, durationInFrames: totalFrames(board), fps: FPS, ...FORMATS[board.format] };
};

/** Picks the component that belongs to a scene's type. */
const SceneView: React.FC<{ scene: Scene; duration: number }> = ({ scene, duration }) => {
  switch (scene.type) {
    case "title":
      return <TitleScene scene={scene} duration={duration} />;
    case "text-visual":
      return <TextVisualScene scene={scene} duration={duration} />;
    case "list":
      return <ListScene scene={scene} duration={duration} />;
    case "comparison":
      return <ComparisonScene scene={scene} duration={duration} />;
    case "diagram":
      return <DiagramScene scene={scene} duration={duration} />;
    case "outro":
      return <OutroScene scene={scene} duration={duration} />;
  }
};

/** Covers the cut at the start of a scene. */
const TransitionIn: React.FC<{ kind: Scene["transition"] }> = ({ kind }) => {
  const { palette } = useBoard();
  switch (kind) {
    case "cut":
      return null;
    case "flash":
      return (
        <>
          <Flash />
          <Sound cue="flash" />
        </>
      );
    case "fade":
      return <SceneEntry kind="fade" frames={TIMING.transition} color={C.stage} />;
    case "wipe":
      return (
        <>
          <SceneEntry kind="diag" frames={TIMING.transition} color={palette.accent} />
          <Sound cue="wipe" />
        </>
      );
    case "iris":
      return (
        <>
          <SceneEntry kind="iris" frames={TIMING.transition} color={C.stage} />
          <Sound cue="iris" />
        </>
      );
  }
};

/** The recording of one scene, with its words at the bottom. */
const Voice: React.FC<{ file: string; voice: SceneVoice }> = ({ file, voice }) => {
  const { captions } = useBoard();
  const { format, safe, cx, cw } = useFormat();
  const { height, size } = CAPTION_STRIP[format];
  return (
    <Sequence name="voice" from={Math.round(VOICE_LEAD * FPS)} layout="none">
      <Audio src={staticFile(file)} />
      {captions ? <Captions cues={toCues(voice.words)} x={cx} y={safe.bottom + (height + SPACE.s) / 2} width={cw} size={size} /> : null}
    </Sequence>
  );
};

/** Fades the last moments of the video to black. */
const FadeOut: React.FC<{ total: number }> = ({ total }) => (
  <AbsoluteFill style={{ background: C.stage, opacity: lerp(useCurrentFrame(), [total - TIMING.transition, total - 1], [0, 1]) }} />
);

export const StoryboardVideo: React.FC<StoryboardInput> = (props) => {
  const board = props as Storyboard; // storyboardMetadata has already filled in the defaults
  const total = totalFrames(board);
  const spoken = board.scenes.some((s) => s.say);
  const music = spoken && board.track ? MUSIC.underVoice : MUSIC.volume;
  let start = 0;
  return (
    <BoardContext.Provider value={{ palette: PALETTES[board.palette], sounds: board.sounds, captions: spoken && board.captions }}>
      <AbsoluteFill style={{ background: C.stage }}>
        {board.scenes.map((scene) => {
          const from = start;
          const duration = sceneFrames(scene);
          start += duration;
          const voice = voiceOf(scene, board.track);
          return (
            <Sequence key={scene.id} name={scene.id} from={from} durationInFrames={duration}>
              <SceneView scene={scene} duration={duration} />
              <TransitionIn kind={scene.transition} />
              {voice ? <Voice file={`${voiceFolder(board.title)}/${scene.id}.mp3`} voice={voice} /> : null}
            </Sequence>
          );
        })}
        <FadeOut total={total} />
        {board.music ? (
          <Audio
            loop
            loopVolumeCurveBehavior="extend"
            src={staticFile(MUSIC.file)}
            volume={(f) =>
              music *
              interpolate(f, [0, TIMING.musicFade, total - TIMING.musicFade, total], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        ) : null}
      </AbsoluteFill>
    </BoardContext.Provider>
  );
};
