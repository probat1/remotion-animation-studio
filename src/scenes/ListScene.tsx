import React from "react";
import type { SceneOf } from "../storyboard/schema";
import { C, SPACE } from "../theme";
import { Picture } from "./Picture";
import { Canvas, Card, HEADING_H, PopIn, SceneFrame, SceneHeading, Sound, Text, itemStarts, useBoard, useFormat } from "./parts";

/** Two to five numbered cards that arrive one after another. */
export const ListScene: React.FC<{ scene: SceneOf<"list">; duration: number }> = ({ scene, duration }) => {
  const { palette } = useBoard();
  const { format, wide, safe, cx, cw, type } = useFormat();
  const n = scene.items.length;
  const starts = itemStarts(n, duration);

  // Share the height under the heading, but keep short lists from getting huge cards.
  const top = safe.top + HEADING_H[format] + SPACE.m;
  const space = safe.bottom - top;
  const gap = SPACE.m;
  const h = Math.min(wide ? 180 : 250, (space - gap * (n - 1)) / n);
  const first = top + (space - (h * n + gap * (n - 1))) / 2;
  const w = wide ? 1400 : cw;
  const left = cx - w / 2;
  const badge = Math.min(h * 0.62, 96);

  return (
    <SceneFrame scene={scene} duration={duration}>
      <SceneHeading text={scene.heading} />
      {scene.items.map((item, i) => {
        const y = first + i * (h + gap);
        const mid = y + h / 2;
        const textL = left + SPACE.m * 2 + badge;
        const textR = left + w - (item.visual ? h + SPACE.s : SPACE.m);
        return (
          <React.Fragment key={i}>
            <PopIn at={starts[i]} x={left} y={mid}>
              <Card x={left} y={y} w={w} h={h} />
              <Canvas>
                <circle cx={left + SPACE.m + badge / 2} cy={mid} r={badge / 2} fill={palette.accent} />
                {item.visual ? (
                  <Picture name={item.visual} x={left + w - h / 2 - SPACE.s} y={mid} w={h * 0.9} h={h * 0.82} at={starts[i] + 4} />
                ) : null}
              </Canvas>
              <Text
                text={String(i + 1)}
                x={left + SPACE.m + badge / 2}
                y={mid - badge / 2}
                w={badge}
                h={badge}
                size={badge * 0.62}
                color={palette.ink}
              />
              <Text
                text={item.text}
                font="body"
                color={C.ink}
                align="left"
                x={(textL + textR) / 2}
                y={y + SPACE.s}
                w={textR - textL}
                h={h - SPACE.s * 2}
                size={type("item")}
              />
            </PopIn>
            <Sound cue="item" at={starts[i]} />
          </React.Fragment>
        );
      })}
    </SceneFrame>
  );
};
