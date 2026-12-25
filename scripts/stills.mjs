/**
 * Renders still frames so you can look for overlapping or cut-off text.
 *
 *   npm run stills                                  every example, both formats
 *   npm run stills -- examples/my-video.json        one storyboard, in its own format
 *   npm run stills -- Demo@40 DemoWide@330          exact frames of any composition
 *
 * Each storyboard scene gets two stills: one early, while things are still
 * arriving, and one late, when everything is on screen. They land in out/stills.
 *
 * The project is bundled once and one browser is shared, which is much faster
 * than running `remotion still` for every frame.
 */
import { bundle } from "@remotion/bundler";
import { getCompositions, openBrowser, renderStill } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const AT_ONCE = 3; // stills rendered side by side; more needs more memory
const args = process.argv.slice(2);
const outFlag = args.indexOf("--out");
const outDir = path.resolve(outFlag >= 0 ? args.splice(outFlag, 2)[1] : "out/stills");
fs.mkdirSync(outDir, { recursive: true });

const chromiumOptions = { gl: "angle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browser = await openBrowser("chrome", { chromiumOptions });
const shared = { serveUrl, chromiumOptions, puppeteerInstance: browser };

/** One entry per picture: which composition, which frame, which file name. */
const jobs = [];
const addScenes = (composition, inputProps, name) => {
  let start = 0;
  for (const scene of composition.props.scenes) {
    const frames = Math.round(scene.duration * composition.fps);
    jobs.push({ composition, inputProps, frame: start + Math.min(30, frames - 1), name: `${name}-${scene.id}-early` });
    jobs.push({ composition, inputProps, frame: start + frames - 30, name: `${name}-${scene.id}-late` });
    start += frames;
  }
};

const all = await getCompositions(serveUrl, { ...shared, inputProps: {} });
if (args.length === 0) {
  for (const c of all.filter((x) => x.id.startsWith("Example-"))) addScenes(c, {}, c.id);
}
for (const arg of args) {
  if (arg.endsWith(".json")) {
    const inputProps = JSON.parse(fs.readFileSync(arg, "utf8"));
    const list = await getCompositions(serveUrl, { ...shared, inputProps });
    addScenes(
      list.find((c) => c.id === "Storyboard"),
      inputProps,
      path.basename(arg, ".json"),
    );
  } else {
    const [id, frame = "0"] = arg.split("@");
    const composition = all.find((c) => c.id === id);
    if (!composition) throw new Error(`No composition called "${id}".`);
    jobs.push({ composition, inputProps: {}, frame: Number(frame), name: `${id}-${frame}` });
  }
}

const total = jobs.length;
const worker = async () => {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const { name, ...rest } = job;
    await renderStill({ ...shared, ...rest, output: path.join(outDir, `${name}.png`), overwrite: true });
  }
};
await Promise.all(Array.from({ length: AT_ONCE }, worker));
await browser.close({ silent: true });
console.log(`${total} stills in ${path.relative(process.cwd(), outDir) || outDir}`);
