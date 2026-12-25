import React from "react";
import { Composition, Folder } from "remotion";
import { CAMERA_FRAMES, CameraDemo } from "./CameraDemo";
import { Demo } from "./Demo";
import { DemoWide } from "./DemoWide";
import * as G from "./Gallery";
import { MOMENTS_FRAMES, MomentsDemo } from "./MomentsDemo";
import { StoryboardVideo, storyboardMetadata } from "./storyboard/Storyboard";
import { StoryboardInput, parseStoryboard, storyboardSchema } from "./storyboard/schema";
import { FPS, TOTAL_FRAMES } from "./timing";
import coffee from "../examples/coffee.json";
import ledResistor from "../examples/led-resistor.json";

/** Example storyboards, each shown in both formats. Studio's settings panel needs the defaults filled in. */
const examples: Array<[string, StoryboardInput]> = [
  ["led-resistor", parseStoryboard(ledResistor)],
  ["coffee", parseStoryboard(coffee)],
];
/** Length and size come from the storyboard; these numbers are only used until it has been read. */
const fromStoryboard = {
  component: StoryboardVideo,
  schema: storyboardSchema,
  calculateMetadata: storyboardMetadata,
  durationInFrames: 1,
  fps: FPS,
  width: 1920,
  height: 1080,
};

const sheets: Array<[string, React.FC, number]> = [
  ["StoryboardPictures", G.PicturesSheet, G.PICTURES_H],
  ["CharactersModern", G.ModernCast, G.MODERN_H],
  ["CharactersHistory", G.HistoryCast, G.HISTORY_H],
  ["CharactersFantasy", G.FantasyCast, G.FANTASY_H],
  ["CharactersVaried", G.VariedCast, G.VARY_H],
  ["Poses", G.Poses, G.POSE_H],
  ["Expressions", G.Expressions, G.FACE_H],
  ["HeldItems", G.HeldItems, G.HOLD_H],
  ["Props", G.PropsSheet, G.PROP_H],
  ["Animals", G.AnimalSheet, G.ANIMAL_H],
  ["Buildings", G.BuildingSheet, G.BUILDING_H],
  ["Vehicles", G.VehicleSheet, G.VEHICLE_H],
  ["Everyday", G.EverydaySheet, G.EVERYDAY_H],
  ["Treasure", G.HistorySheet, G.HISTORY_PROPS_H],
  ["Space", G.SpaceSheet, G.SPACE_H],
  ["Icons", G.IconSheet, G.ICON_H],
  ["Sets", G.SetsSheet, G.SET_H],
  ["SetsVertical", G.SetsVertical, G.SETV_H],
  ["Skies", G.Skies, G.SKY_H],
];

export const Root: React.FC = () => (
  <>
    {/* Renders any storyboard: npx remotion render Storyboard --props=my-storyboard.json */}
    <Composition id="Storyboard" {...fromStoryboard} defaultProps={examples[0][1]} />
    <Folder name="Examples">
      {examples.flatMap(([name, board]) =>
        (["wide", "vertical"] as const).map((format) => (
          <Composition key={name + format} id={`Example-${name}-${format}`} {...fromStoryboard} defaultProps={{ ...board, format }} />
        )),
      )}
    </Folder>
    <Composition id="Demo" component={Demo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DemoWide" component={DemoWide} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
    <Composition id="Moments" component={MomentsDemo} durationInFrames={MOMENTS_FRAMES} fps={FPS} width={1920} height={1080} />
    <Composition id="CameraAndActing" component={CameraDemo} durationInFrames={CAMERA_FRAMES} fps={FPS} width={1080} height={1920} />
    <Folder name="Gallery">
      {sheets.map(([id, component, height]) => (
        <Composition key={id} id={id} component={component} durationInFrames={600} fps={FPS} width={1920} height={height} />
      ))}
    </Folder>
  </>
);
