import React from "react";
import { Composition, Folder } from "remotion";
import { Demo } from "./Demo";
import * as G from "./Gallery";
import { FPS, TOTAL_FRAMES } from "./timing";

const sheets: Array<[string, React.FC, number]> = [
  ["Characters", G.Characters, G.CHAR_H],
  ["Poses", G.Poses, G.POSE_H],
  ["Expressions", G.Expressions, G.FACE_H],
  ["HeldItems", G.HeldItems, G.HOLD_H],
  ["Props", G.PropsSheet, G.PROP_H],
  ["Sets", G.SetsSheet, G.SET_H],
  ["Skies", G.Skies, G.SKY_H],
];

export const Root: React.FC = () => (
  <>
    <Composition id="Demo" component={Demo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
    <Folder name="Gallery">
      {sheets.map(([id, component, height]) => (
        <Composition key={id} id={id} component={component} durationInFrames={600} fps={FPS} width={1920} height={height} />
      ))}
    </Folder>
  </>
);
