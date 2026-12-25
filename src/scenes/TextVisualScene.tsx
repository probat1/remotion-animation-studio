import React from "react";
import type { SceneOf } from "../storyboard/schema";
import { C, SPACE, TIMING } from "../theme";
import { Picture } from "./Picture";
import { Card, HEADING_H, PopIn, SceneFrame, SceneHeading, Sound, Spot, Text, useFormat } from "./parts";

/** One idea: a heading, a sentence on a card and a big picture beside it. */
export const TextVisualScene: React.FC<{ scene: SceneOf<"text-visual">; duration: number }> = ({ scene, duration }) => {
  const { format, wide, safe, cx, cw, type } = useFormat();
  const top = safe.top + HEADING_H[format] + SPACE.l;

  // Wide: side by side, `side` says where the picture goes. Vertical: picture above the card.
  const cardH = 400;
  const r = wide ? Math.min(300, (safe.bottom - top) / 2) : Math.min(310, (safe.bottom - top - SPACE.l - cardH) / 2);
  const left = scene.side === "left";
  const pic = wide ? { x: left ? safe.left + r : safe.right - r, y: (top + safe.bottom) / 2 } : { x: cx, y: top + r };
  const card = wide
    ? { w: 900, h: cardH, x: left ? safe.right - 900 : safe.left, y: (top + safe.bottom) / 2 - cardH / 2 }
    : { w: cw, h: cardH, x: safe.left, y: top + r * 2 + SPACE.l };

  return (
    <SceneFrame
      scene={scene}
      duration={duration}
      picture={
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
      }
    >
      <SceneHeading text={scene.heading} />
      <PopIn at={TIMING.firstItem} x={card.x + card.w / 2} y={card.y + card.h / 2} from={0.8}>
        <Card {...card} />
        <Text
          text={scene.body}
          font="body"
          color={C.ink}
          align="left"
          x={card.x + card.w / 2}
          y={card.y + SPACE.m}
          w={card.w - SPACE.l * 2}
          h={card.h - SPACE.m * 2}
          size={type("item")}
        />
      </PopIn>
      <Sound cue="visual" at={TIMING.visual} />
      <Sound cue="item" at={TIMING.firstItem} />
    </SceneFrame>
  );
};
