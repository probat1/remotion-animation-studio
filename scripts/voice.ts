/**
 * Records the voiceover of a storyboard and measures when every word is said.
 *
 *   npm run voice -- examples/my-video.json                       record it
 *   npm run voice -- examples/my-video.json --from my-voice.wav   use your own recording
 *   npm run voice -- examples/my-video.json --again               record it once more
 *
 * The whole script is one recording. A name that ends in "Neural" is a Microsoft voice (needs
 * Python and `pip install -r requirements.txt`). Any other name is a Gemini voice (needs a key
 * in the GEMINI_API_KEY environment variable).
 */
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { STEP, SceneVoice, VoiceTrack, findSpeech, splitScenes, timeWords, voiceFolder, voiceOf } from "../src/storyboard/voice";
import { readStoryboard } from "./read_storyboard";

const RATE = 48000;
const PADDING = 0.05; // seconds kept on both sides of a scene, so no breath or last letter is cut
const MODEL = "gemini-3.8-flash-tts";
const OWN = "own recording";

const ffmpeg = (...args: string[]) =>
  execFileSync(process.execPath, ["node_modules/@remotion/cli/remotion-cli.js", "ffmpeg", "-v", "error", "-y", ...args], {
    stdio: ["ignore", "ignore", "inherit"],
  });

/** Reads the sound out of a 16 bit WAV file. */
const samplesOf = (wav: Buffer) => {
  let at = 12;
  while (wav.toString("latin1", at, at + 4) !== "data") {
    at += 8 + wav.readUInt32LE(at + 4);
    if (at + 8 > wav.length) throw new Error("The recording could not be read.");
  }
  const sound = wav.subarray(at + 8);
  return Int16Array.from({ length: Math.floor(sound.length / 2) }, (_, i) => sound.readInt16LE(i * 2));
};

/** Asks Gemini to read the script. Returns a WAV file. */
const askGemini = async (text: string, voice: string, style: string) => {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key)
    throw new Error(
      'No GEMINI_API_KEY is set. Get a free key at https://aistudio.google.com/apikey, or set "voice" to "en-US-AndrewMultilingualNeural", or record it yourself and add --from my-voice.wav',
    );
  for (let attempt = 1; ; attempt++) {
    const reply = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(300_000),
      body: JSON.stringify({
        model: MODEL,
        input: [
          {
            type: "user_input",
            content: [
              {
                type: "text",
                text,
                annotations: [{ type: "speech_metadata", style: `${style}. Leave a full second of silence between paragraphs` }],
              },
            ],
          },
        ],
        response_format: { type: "audio" },
        generation_config: { speech_config: [{ voice }] },
      }),
    });
    if (reply.ok) {
      const { steps = [] } = (await reply.json()) as { steps?: Array<{ type: string; content?: Array<{ type: string; data?: string }> }> };
      const audio = steps
        .filter((s) => s.type === "model_output")
        .flatMap((s) => s.content ?? [])
        .filter((c) => c.type === "audio")
        .pop();
      if (!audio?.data) throw new Error("Gemini answered without any audio. Try again.");
      return Buffer.from(audio.data, "base64");
    }
    const message = (await reply.text()).slice(0, 400);
    const worthRetrying = [429, 500, 503].includes(reply.status) && !message.includes("PerDay");
    if (!worthRetrying || attempt === 4) throw new Error(`Gemini said no (${reply.status}): ${message}`);
    await new Promise((done) => setTimeout(done, attempt * 12_000));
  }
};

/** Asks Microsoft to read the script. The service sometimes hangs up, so it gets three tries. */
const askMicrosoft = (text: string, voice: string, file: string) => {
  let problem = "";
  for (let attempt = 1; attempt <= 3; attempt++) {
    const run = spawnSync("python", ["-m", "edge_tts", `--voice=${voice}`, `--text=${text}`, "--write-media", file], { encoding: "utf8" });
    if (run.status === 0 && fs.statSync(file).size > 0) return;
    problem = run.error?.message ?? run.stderr.trim().split("\n").pop() ?? "";
    if (run.error || problem.includes("No module named"))
      throw new Error("This voice needs Python. Install it, then run: pip install -r requirements.txt");
  }
  throw new Error(`The Microsoft voice did not answer after 3 tries. Try again later. ${problem}`);
};

const main = async () => {
  const args = process.argv.slice(2);
  const fromFlag = args.indexOf("--from");
  const own = fromFlag >= 0 ? args.splice(fromFlag, 2)[1] : null;
  const again = args.includes("--again");
  const [file] = args.filter((a) => a !== "--again");
  if (!file || (fromFlag >= 0 && !own)) throw new Error("Usage: npm run voice -- examples/my-video.json [--from my-voice.wav] [--again]");
  if (own && !fs.existsSync(own)) throw new Error(`There is no file called ${own}`);

  const board = readStoryboard(file);
  const scenes = board.scenes.filter((s): s is typeof s & { say: string } => Boolean(s.say));
  if (scenes.length === 0) throw new Error('No scene has a "say" field, so there is nothing to record.');

  const folder = path.join("public", voiceFolder(board.title));
  const index = path.join(folder, "voice.json");
  const old: VoiceTrack | null = fs.existsSync(index) ? JSON.parse(fs.readFileSync(index, "utf8")) : null;
  if (!own && !again && (old?.voice === board.voice || old?.voice === OWN) && scenes.every((s) => voiceOf(s, old))) {
    console.log("The voice is up to date. Add --again to record it once more.");
    return;
  }

  // 1. One recording of the whole script.
  fs.mkdirSync("scripts/cache", { recursive: true });
  const base = path.join("scripts/cache", path.basename(folder));
  const script = scenes.map((s) => s.say).join("\n\n");
  const key = createHash("sha1").update([board.voice, board.voiceStyle, script].join("|")).digest("hex").slice(0, 10);
  const neural = board.voice.endsWith("Neural");
  const recording = own ?? `${base}-${key}.${neural ? "mp3" : "wav"}`;
  // A recording that was already made is used again, so nothing is paid for twice.
  if (!own && (again || !fs.existsSync(recording))) {
    console.log(`Recording ${scenes.length} scenes with ${board.voice}...`);
    // Saved under its final name only when it is complete, so a broken one is never used again.
    const unfinished = `${recording}.part`;
    if (neural) askMicrosoft(script, board.voice, unfinished);
    else fs.writeFileSync(unfinished, await askGemini(script, board.voice, board.voiceStyle));
    fs.renameSync(unfinished, recording);
  }

  // 2. Find the scenes and words in it.
  const wav = `${base}.tmp.wav`;
  ffmpeg("-i", recording, "-ac", "1", "-ar", String(RATE), "-c:a", "pcm_s16le", wav);
  const samples = samplesOf(fs.readFileSync(wav));
  const speech = findSpeech(samples, RATE);
  const parts = splitScenes(
    speech,
    scenes.map((s) => s.say),
  );

  // 3. Bring the voice to one level, without clipping, and save a file per scene.
  const loudEnough = 0.03 * 32768;
  let sum = 0,
    count = 0,
    peak = 1;
  for (const x of samples) {
    peak = Math.max(peak, Math.abs(x));
    if (Math.abs(x) > loudEnough) {
      sum += x * x;
      count++;
    }
  }
  const gain = Math.min((0.16 * 32768) / Math.sqrt(sum / Math.max(1, count)), (0.95 * 32768) / peak);

  fs.mkdirSync(folder, { recursive: true });
  const track: VoiceTrack = { voice: own ? OWN : board.voice, scenes: {} };
  scenes.forEach((scene, i) => {
    const from = Math.max(0, parts[i][0] - PADDING / STEP);
    const to = Math.min(speech.length, parts[i][1] + PADDING / STEP);
    const entry: SceneVoice = {
      say: scene.say,
      seconds: Math.round((to - from) * STEP * 100) / 100,
      words: timeWords(scene.say, speech.slice(from, to)),
    };
    ffmpeg(
      "-ss",
      String(from * STEP),
      "-t",
      String((to - from) * STEP),
      "-i",
      wav,
      "-af",
      `volume=${gain.toFixed(4)}`,
      "-c:a",
      "libmp3lame",
      "-q:a",
      "2",
      path.join(folder, `${scene.id}.mp3`),
    );
    track.scenes[scene.id] = entry;
    const pace = Math.round((entry.words.length / entry.seconds) * 60);
    console.log(`  ${scene.id}: ${entry.seconds.toFixed(1)} s, ${pace} words a minute`);
    // A wrong cut shows up as one scene that is far too fast or too slow.
    if (pace < 80 || pace > 260)
      console.warn(`  Listen to "${scene.id}": that is an odd speed, so the recording may be cut in the wrong place.`);
  });
  fs.writeFileSync(index, JSON.stringify(track, null, 1));
  fs.rmSync(wav);
  console.log(`Saved in ${folder}. Open npm run dev to hear it.`);
};

main().catch((error) => {
  console.error((error as Error).message);
  process.exitCode = 1;
});
