import React from "react";
import type { SceneOf } from "../storyboard/schema";
import { SPACE, TIMING } from "../theme";
import { Picture } from "./Picture";
import { PopIn, SceneFrame, Sound, Spot, Tag, Text, useBoard, useFormat } from "./parts";

/** Closes the video: the takeaway on top, a picture under it. */
export const OutroScene: React.FC<{ scene: SceneOf<"outro">; duration: number }> = ({ scene, duration }) => {
  const { palette } = useBoard();
  const { wide, safe, cx, cw, type } = useFormat();
  const has = Boolean(scene.visual);
  const h = wide ? 250 : 420;
  const y = has ? safe.top : (safe.top + safe.bottom - h) / 2 - SPACE.xl;
  const tagH = wide ? 90 : 130;
  const tagY = y + h + SPACE.m + tagH / 2;
  const r = Math.min(wide ? 230 : 330, (safe.bottom - (tagY + tagH / 2 + SPACE.s)) / 2);
  const picY = safe.bottom - r;
  return (
    <SceneFrame
      scene={scene}
      duration={duration}
      picture={
        scene.visual ? (
          <>
            <Spot x={cx} y={picY} r={r} at={TIMING.visual} />
            <Picture
              name={scene.visual}
              pose={scene.pose}
              expression={scene.expression}
              at={TIMING.visual}
              x={cx}
              y={picY}
              w={r * 1.45}
              h={r * 1.6}
            />
          </>
        ) : null
      }
    >
      <PopIn at={TIMING.heading} x={cx} y={y + h / 2}>
        <Text text={scene.heading} x={cx} y={y} w={cw} h={h} size={type("title")} />
      </PopIn>
      {scene.sub ? (
        <PopIn at={TIMING.sub} x={cx} y={tagY}>
          <Tag text={scene.sub} x={cx} y={tagY} w={wide ? 1100 : cw} h={tagH} color={palette.accent2} size={type("item")} />
        </PopIn>
      ) : null}
      <Sound cue="outro" at={TIMING.heading} />
    </SceneFrame>
  );
};
