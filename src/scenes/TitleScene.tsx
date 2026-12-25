import React from "react";
import type { SceneOf } from "../storyboard/schema";
import { SPACE, TIMING, TYPE } from "../theme";
import { Picture } from "./Picture";
import { PopIn, SceneFrame, Sound, Spot, Tag, Text, useBoard, useFormat } from "./parts";

/** Opens the video: a huge title, a tag line under it and one big picture. */
export const TitleScene: React.FC<{ scene: SceneOf<"title">; duration: number }> = ({ scene, duration }) => {
  const { palette } = useBoard();
  const { wide, safe, cx, cw, type } = useFormat();
  const has = Boolean(scene.visual);

  // Wide: title left, picture right. Vertical: title on top, picture below.
  const box = wide
    ? { x: has ? safe.left + 460 : cx, w: has ? 920 : cw, y: 200, h: 500 }
    : { x: cx, w: cw, y: has ? safe.top : 520, h: 500 };
  const tagY = box.y + box.h + SPACE.xl;
  const tagH = wide ? 96 : 130;
  const r = wide ? 300 : Math.min(340, (safe.bottom - SPACE.l - (tagY + tagH / 2 + SPACE.m)) / 2);
  const pic = wide ? { x: safe.right - r, y: (safe.top + safe.bottom) / 2 } : { x: cx, y: safe.bottom - r - SPACE.l };

  return (
    <SceneFrame
      scene={scene}
      duration={duration}
      picture={
        scene.visual ? (
          <>
            <Spot x={pic.x} y={pic.y} r={r} at={TIMING.visual} />
            <Picture
              name={scene.visual}
              pose={scene.pose}
              expression={scene.expression}
              at={TIMING.visual}
              x={pic.x}
              y={pic.y}
              w={r * 1.45}
              h={r * 1.6}
            />
          </>
        ) : null
      }
    >
      <PopIn at={TIMING.heading} x={box.x} y={box.y + box.h / 2}>
        <Text {...box} text={scene.heading} size={type("title")} />
      </PopIn>
      {scene.sub ? (
        <PopIn at={TIMING.sub} x={box.x} y={tagY}>
          <Tag text={scene.sub} x={box.x} y={tagY} w={box.w} h={tagH} color={palette.accent2} size={TYPE.item.wide} />
        </PopIn>
      ) : null}
      <Sound cue="title" at={TIMING.heading} />
      {has ? <Sound cue="visual" at={TIMING.visual} /> : null}
    </SceneFrame>
  );
};
