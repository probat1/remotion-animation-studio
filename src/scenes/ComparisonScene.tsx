import React from "react";
import { useCurrentFrame } from "remotion";
import { VsBadge } from "../components/Icons";
import type { SceneOf } from "../storyboard/schema";
import { C, HEAVY_IMPACT, SPACE, sp } from "../theme";
import { Picture } from "./Picture";
import { Canvas, Card, HEADING_H, PopIn, SceneFrame, SceneHeading, Sound, Tag, Text, itemStarts, useBoard, useFormat } from "./parts";

/** Two cards next to each other with a VS badge slammed between them. */
export const ComparisonScene: React.FC<{ scene: SceneOf<"comparison">; duration: number }> = ({ scene, duration }) => {
  const frame = useCurrentFrame();
  const { palette } = useBoard();
  const { format, wide, safe, cx, cw, type } = useFormat();
  const [atLeft, atRight, atVs] = itemStarts(3, duration);

  const top = safe.top + HEADING_H[format] + SPACE.xl;
  const gap = wide ? SPACE.xl : SPACE.xl + SPACE.s;
  const w = wide ? (cw - gap) / 2 : cw;
  const h = wide ? safe.bottom - top : (safe.bottom - top - gap) / 2;
  const tagH = 80;
  // Vertical: left of the second label, so that it covers no text.
  const vs = wide ? { x: cx, y: top + h / 2 } : { x: safe.left + w * 0.07, y: top + h + gap / 2 };

  const cards = [
    { side: scene.left, at: atLeft, x: safe.left, y: top, color: palette.accent2 },
    { side: scene.right, at: atRight, x: wide ? safe.left + w + gap : safe.left, y: wide ? top : top + h + gap, color: palette.glow },
  ];

  return (
    <SceneFrame scene={scene} duration={duration}>
      <SceneHeading text={scene.heading} />
      {cards.map(({ side, at, x, y, color }) => {
        const n = side.points.length;
        const inner = { top: y + tagH / 2 + SPACE.s, bottom: y + h - SPACE.m };
        const room = inner.bottom - inner.top;
        // Wide: picture above the points. Vertical: picture left of the points.
        const pointsH = wide ? n * 66 : room;
        const pic = wide
          ? { x: x + w / 2, y: inner.top + (room - pointsH) / 2, w: w * 0.7, h: (room - pointsH) * 0.92 }
          : { x: n ? x + w * 0.25 : x + w / 2, y: inner.top + room / 2, w: w * 0.42, h: room * 0.86 };
        const list = wide
          ? { x: x + w / 2, w: w - SPACE.xl, y: inner.bottom - pointsH, h: pointsH / Math.max(1, n) }
          : { x: x + w * 0.73, w: w * 0.46, y: inner.top, h: room / Math.max(1, n) };
        const tag = side.verdict === "good" ? C.good : side.verdict === "bad" ? C.bad : color;
        return (
          <React.Fragment key={side.label}>
            <PopIn at={at} x={x + w / 2} y={y + h / 2}>
              <Card x={x} y={y} w={w} h={h} />
              <Canvas>
                <Picture name={side.visual} at={at + 4} {...pic} />
              </Canvas>
              {side.points.map((point, i) => (
                <Text
                  key={i}
                  text={point}
                  font="body"
                  color={C.ink}
                  align={wide ? "center" : "left"}
                  x={list.x}
                  y={list.y + i * list.h}
                  w={list.w}
                  h={list.h}
                  size={type("label")}
                />
              ))}
              <Tag
                text={side.label}
                x={x + w / 2}
                y={y}
                w={w * 0.72}
                h={tagH}
                color={tag}
                ink={side.verdict === "none" ? C.ink : C.white}
                size={type("item")}
              />
              {/* The tick or cross sits on the end of the label, away from the text. */}
              {side.verdict !== "none" ? (
                <Canvas>
                  <Picture
                    name={side.verdict === "good" ? "tick" : "cross"}
                    at={at + 14}
                    x={x + w * 0.86 + SPACE.s}
                    y={y}
                    w={tagH}
                    h={tagH}
                  />
                </Canvas>
              ) : null}
            </PopIn>
            <Sound cue="item" at={at} />
          </React.Fragment>
        );
      })}
      {frame >= atVs ? (
        <Canvas>
          <VsBadge c={C.bad} {...vs} s={(wide ? 0.8 : 0.6) * (2.2 - 1.2 * sp(frame, atVs, HEAVY_IMPACT))} />
        </Canvas>
      ) : null}
      <Sound cue="versus" at={atVs} />
    </SceneFrame>
  );
};
