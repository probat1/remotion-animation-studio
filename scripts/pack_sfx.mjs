/**
 * Turns every WAV in public/sfx into a small MP3 and removes the WAV.
 * The sound scripts write WAV files; run `npm run sfx:pack` after them.
 */
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

const AT_ONCE = 4;
const dir = "public/sfx";
const cli = path.resolve("node_modules/@remotion/cli/remotion-cli.js"); // brings its own ffmpeg
const run = promisify(execFile);

const files = fs.readdirSync(dir).filter((f) => f.endsWith(".wav"));
const total = files.length;
const worker = async () => {
  for (let file = files.pop(); file; file = files.pop()) {
    const wav = path.join(dir, file);
    await run(process.execPath, [
      cli,
      "ffmpeg",
      "-v",
      "error",
      "-y",
      "-i",
      wav,
      "-c:a",
      "libmp3lame",
      "-q:a",
      "2",
      wav.replace(/\.wav$/, ".mp3"),
    ]);
    fs.rmSync(wav);
  }
};
await Promise.all(Array.from({ length: AT_ONCE }, worker));
console.log(`${total} sounds packed`);
