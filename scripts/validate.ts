/**
 * Checks storyboards without rendering anything.
 *   npm run validate                          every file in examples/
 *   npm run validate -- my-storyboard.json    just this one
 */
import fs from "node:fs";
import path from "node:path";
import { totalFrames } from "../src/storyboard/schema";
import { VoiceTrack, secondsWithVoice, voiceFolder, voiceOf } from "../src/storyboard/voice";
import { FPS } from "../src/theme/layout";
import { readStoryboard } from "./read_storyboard";

const files = process.argv.slice(2);
if (files.length === 0)
  files.push(
    ...fs
      .readdirSync("examples")
      .filter((f) => f.endsWith(".json"))
      .map((f) => `examples/${f}`),
  );

for (const file of files) {
  try {
    const board = readStoryboard(file);
    const index = path.join("public", voiceFolder(board.title), "voice.json");
    const track: VoiceTrack | null = fs.existsSync(index) ? JSON.parse(fs.readFileSync(index, "utf8")) : null;
    const scenes = board.scenes.map((s) => ({ ...s, duration: secondsWithVoice(s, track) }));
    console.log(`OK  ${file}: ${scenes.length} scenes, ${(totalFrames({ ...board, scenes }) / FPS).toFixed(1)} seconds, ${board.format}`);
    const spoken = board.scenes.filter((s) => s.say);
    const ready = spoken.filter((s) => voiceOf(s, track)).length;
    if (ready < spoken.length) console.log(`    voice: ${ready} of ${spoken.length} scenes recorded. Run: npm run voice -- ${file}`);
  } catch (error) {
    console.error(`BAD ${file}\n${(error as Error).message}\n`);
    process.exitCode = 1;
  }
}
