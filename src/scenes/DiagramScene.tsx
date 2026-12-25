import React from "react";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { useCurrentFrame } from "remotion";
import type { SceneOf } from "../storyboard/schema";
import { C, EASE_IN_OUT, SPACE, TIMING, lerp, loop } from "../theme";
import { Picture } from "./Picture";
import { Canvas, Card, HEADING_H, PopIn, SceneFrame, SceneHeading, Sound, Tag, Text, itemStarts, useBoard, useFormat } from "./parts";

/** A line that draws itself, gets an arrow head, and then carries moving dots. */
const FlowArrow: React.FC<{ d: string; at: number; angle: number; end: [number, number] }> = ({ d, at, angle, end }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const k = lerp(frame, [at, at + TIMING.draw], [0, 1], EASE_IN_OUT);
  const length = getLength(d);
  const dots = Math.round(length / 160); // none on very short arrows
  return (
    <g>
      <path d={d} fill="none" stroke={C.white} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" {...evolvePath(k, d)} />
      {k === 1 ? (
        <>
          <path
            d="M -26 -24 L 6 0 L -26 24"
            fill="none"
            stroke={C.white}
            strokeWidth={12}
            strokeLinecap="round"
            strokeLinejoin="round"
            transform={`translate(${end[0]} ${end[1]}) rotate(${angle})`}
          />
          {Array.from({ length: dots }, (_, i) => {
            const p = getPointAtLength(d, ((loop(frame - at, 90) + i / dots) % 1) * length);
            return p && <circle key={i} cx={p.x} cy={p.y} r={11} fill={C.capGold} stroke={C.ink} strokeWidth={4} />;
          })}
        </>
      ) : null}
    </g>
  );
};

/** Boxes joined by arrows, in the order of the storyboard. Good for steps, flows and circuits. */
export const DiagramScene: React.FC<{ scene: SceneOf<"diagram">; duration: number }> = ({ scene, duration }) => {
  const { palette } = useBoard();
  const { format, wide, safe, cx, cw, type } = useFormat();
  const n = scene.nodes.length;
  // One extra step at the end for the arrow that closes the loop.
  const starts = itemStarts(n + (scene.loop ? 1 : 0), duration);

  const top = safe.top + HEADING_H[format] + SPACE.l;
  const captionH = scene.caption ? (wide ? 90 : 130) : 0;
  const bottom = safe.bottom - (captionH ? captionH + SPACE.m : 0);
  const arrow = wide ? 120 : 76;
  // The loop arrow needs a lane: under the boxes when wide, right of them when vertical.
  const lane = scene.loop ? (wide ? 100 : 110) : 0;

  const w = wide ? Math.min(330, (cw - arrow * (n - 1)) / n) : cw - lane;
  const h = wide ? Math.min(400, bottom - top - lane) : Math.min(230, (bottom - top - arrow * (n - 1)) / n);
  const total = wide ? w * n + arrow * (n - 1) : h * n + arrow * (n - 1);
  const x0 = wide ? cx - total / 2 : safe.left;
  const y0 = wide ? top + (bottom - top - lane - h) / 2 : top + (bottom - top - total) / 2;
  const boxes = scene.nodes.map((node, i) => ({ node, x: wide ? x0 + i * (w + arrow) : x0, y: wide ? y0 : y0 + i * (h + arrow) }));

  const pad = SPACE.s; // space between a box and its arrow
  const last = boxes[n - 1];
  const loopPath = wide
    ? `M ${last.x + w / 2} ${last.y + h + pad} V ${y0 + h + lane - pad} H ${x0 + w / 2} V ${y0 + h + pad + 6}`
    : `M ${x0 + w + pad} ${last.y + h / 2} H ${x0 + w + lane - pad} V ${y0 + h / 2} H ${x0 + w + pad + 6}`;

  return (
    <SceneFrame scene={scene} duration={duration}>
      <SceneHeading text={scene.heading} />
      {boxes.map(({ node, x, y }, i) => {
        const pic = wide
          ? { x: x + w / 2, y: y + (h - 90) / 2 + SPACE.s / 2, w: w * 0.8, h: (h - 90) * 0.84 }
          : { x: x + w * 0.24, y: y + h / 2, w: w * 0.4, h: h * 0.84 };
        const label = wide ? { x: x + w / 2, y: y + h - 94, w: w - SPACE.m, h: 80 } : { x: x + w * 0.71, y, w: w * 0.5, h };
        return (
          <React.Fragment key={i}>
            <PopIn at={starts[i]} x={x + w / 2} y={y + h / 2}>
              <Card x={x} y={y} w={w} h={h} />
              <Canvas>
                <Picture name={node.visual} at={starts[i] + 4} {...pic} />
              </Canvas>
              <Text text={node.label} color={C.ink} size={type("item")} {...label} />
            </PopIn>
            <Sound cue="item" at={starts[i]} />
          </React.Fragment>
        );
      })}
      <Canvas>
        {boxes.slice(0, -1).map(({ x, y }, i) => {
          // Each arrow finishes drawing just as the next box lands.
          const at = starts[i + 1] - TIMING.draw;
          const [ax, ay, bx, by] = wide
            ? [x + w + pad, y + h / 2, x + w + arrow - pad, y + h / 2]
            : [x + w / 2, y + h + pad, x + w / 2, y + h + arrow - pad];
          return <FlowArrow key={i} at={at} d={`M ${ax} ${ay} L ${bx} ${by}`} end={[bx, by]} angle={wide ? 0 : 90} />;
        })}
        {scene.loop ? (
          <FlowArrow
            at={starts[n]}
            d={loopPath}
            end={wide ? [x0 + w / 2, y0 + h + pad + 6] : [x0 + w + pad + 6, y0 + h / 2]}
            angle={wide ? -90 : 180}
          />
        ) : null}
      </Canvas>
      {scene.loop ? <Sound cue="arrow" at={starts[n]} /> : null}
      {scene.caption ? (
        <PopIn at={TIMING.sub} x={cx} y={safe.bottom - captionH / 2}>
          <Tag
            text={scene.caption}
            x={cx}
            y={safe.bottom - captionH / 2}
            w={wide ? 1300 : cw}
            h={captionH}
            color={palette.paper}
            size={type("label")}
          />
        </PopIn>
      ) : null}
    </SceneFrame>
  );
};
