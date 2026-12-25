import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SceneEntry } from "../components/EditorialWipe";
import { Flash } from "../kit";
import { ComparisonScene } from "../scenes/ComparisonScene";
import { DiagramScene } from "../scenes/DiagramScene";
import { ListScene } from "../scenes/ListScene";
import { OutroScene } from "../scenes/OutroScene";
import { TextVisualScene } from "../scenes/TextVisualScene";
import { TitleScene } from "../scenes/TitleScene";
import { BoardContext, Sound, useBoard } from "../scenes/parts";
import { C, FORMATS, FPS, MUSIC, PALETTES, TIMING, lerp } from "../theme";
import { Scene, Storyboard, StoryboardInput, parseStoryboard, sceneFrames, totalFrames } from "./schema";

/* =============================================================================
 * The main composition: storyboard in, video out.
 * ========================================================================== */

/** Runs before rendering: checks the storyboard, then works out length and size from it. */
export const storyboardMetadata: CalculateMetadataFunction<StoryboardInput> = ({ props }) => {
  const board = parseStoryboard(props);
  return { props: board, durationInFrames: totalFrames(board), fps: FPS, ...FORMATS[board.format] };
};

/** Picks the component that belongs to a scene's type. */
const SceneView: React.FC<{ scene: Scene; duration: number }> = ({ scene, duration }) => {
  switch (scene.type) {
    case "title": return <TitleScene scene={scene} duration={duration} />;
    case "text-visual": return <TextVisualScene scene={scene} duration={duration} />;
    case "list": return <ListScene scene={scene} duration={duration} />;
    case "comparison": return <ComparisonScene scene={scene} duration={duration} />;
    case "diagram": return <DiagramScene scene={scene} duration={duration} />;
    case "outro": return <OutroScene scene={scene} duration={duration} />;
  }
};

/** Covers the cut at the start of a scene. */
const TransitionIn: React.FC<{ kind: Scene["transition"] }> = ({ kind }) => {
  const { palette } = useBoard();
  switch (kind) {
    case "cut": return null;
    case "flash": return <><Flash /><Sound cue="flash" /></>;
    case "fade": return <SceneEntry kind="fade" frames={TIMING.transition} color={C.stage} />;
    case "wipe": return <><SceneEntry kind="diag" frames={TIMING.transition} color={palette.accent} /><Sound cue="wipe" /></>;
    case "iris": return <><SceneEntry kind="iris" frames={TIMING.transition} color={C.stage} /><Sound cue="iris" /></>;
  }
};

/** Fades the last moments of the video to black. */
const FadeOut: React.FC<{ total: number }> = ({ total }) => (
  <AbsoluteFill style={{ background: C.stage, opacity: lerp(useCurrentFrame(), [total - TIMING.transition, total - 1], [0, 1]) }} />
);

export const StoryboardVideo: React.FC<StoryboardInput> = (props) => {
  const board = props as Storyboard; // storyboardMetadata has already filled in the defaults
  const total = totalFrames(board);
  let start = 0;
  return (
    <BoardContext.Provider value={{ palette: PALETTES[board.palette], sounds: board.sounds }}>
      <AbsoluteFill style={{ background: C.stage }}>
        {board.scenes.map((scene) => {
          const from = start;
          const duration = sceneFrames(scene);
          start += duration;
          return (
            <Sequence key={scene.id} name={scene.id} from={from} durationInFrames={duration}>
              <SceneView scene={scene} duration={duration} />
              <TransitionIn kind={scene.transition} />
            </Sequence>
          );
        })}
        <FadeOut total={total} />
        {board.music ? (
          <Audio
            loop
            loopVolumeCurveBehavior="extend"
            src={staticFile(MUSIC.file)}
            volume={(f) => MUSIC.volume * interpolate(f, [0, TIMING.musicFade, total - TIMING.musicFade, total], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        ) : null}
      </AbsoluteFill>
    </BoardContext.Provider>
  );
};
