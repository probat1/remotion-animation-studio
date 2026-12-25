/**
 * Checks storyboards without rendering anything.
 *   npm run validate                          every file in examples/
 *   npm run validate -- my-storyboard.json    just this one
 */
import fs from "node:fs";
import { parseStoryboard, totalFrames } from "../src/storyboard/schema";
import { FPS } from "../src/theme/layout";

const files = process.argv.slice(2);
if (files.length === 0) files.push(...fs.readdirSync("examples").filter((f) => f.endsWith(".json")).map((f) => `examples/${f}`));

for (const file of files) {
  try {
    const board = parseStoryboard(JSON.parse(fs.readFileSync(file, "utf8")));
    console.log(`OK  ${file}: ${board.scenes.length} scenes, ${(totalFrames(board) / FPS).toFixed(1)} seconds, ${board.format}`);
  } catch (error) {
    console.error(`BAD ${file}\n${(error as Error).message}\n`);
    process.exitCode = 1;
  }
}
