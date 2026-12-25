/**
 * Guards the fixed style. Run it with `npm run check`.
 *  1. Scenes and shared kits may not contain colours; those live in src/theme.
 *  2. Nothing may use CSS animation, timers or Math.random.
 *  3. STYLE.md must show the same colours and timings as src/theme.
 *  4. docs/STORYBOARD.md must list every picture and set.
 */
import fs from "node:fs";
import path from "node:path";
import { BACKGROUNDS } from "../src/storyboard/pictures";
import { VISUAL_NAMES } from "../src/storyboard/schema";
import { ACT_PALETTES, C, PALETTES } from "../src/theme/colors";
import { TIMING } from "../src/theme/motion";

const problems: string[] = [];
const filesIn = (dir: string): string[] =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? filesIn(path.join(dir, e.name)) : [path.join(dir, e.name)]));
/** Calls `report` for every line of a file that matches the pattern. */
const scan = (file: string, pattern: RegExp, why: string) =>
  fs
    .readFileSync(file, "utf8")
    .split(/\r?\n/)
    .forEach((line, i) => {
      const hit = line.match(pattern);
      if (hit) problems.push(`${file}:${i + 1} ${why}: ${hit[0]}`);
    });

// 1. No colours outside the theme. Drawings in src/components are the exception.
for (const file of [...filesIn("src/scenes"), ...filesIn("src/storyboard"), "src/kit.tsx", "src/wide.tsx"])
  scan(file, /#[0-9a-fA-F]{3,8}\b|\b(rgb|hsl)a?\(/, "colour outside src/theme");

// 2. Every frame must depend only on useCurrentFrame().
for (const file of filesIn("src").filter((f) => /\.tsx?$/.test(f)))
  scan(
    file,
    /\b(transition|animation)(Name|Duration|Property)?:\s*["'`]|@keyframes|Math\.random|requestAnimationFrame|setTimeout|setInterval/,
    "motion that is not driven by the frame",
  );

// 3. STYLE.md and the theme agree.
const guide = fs.readFileSync("STYLE.md", "utf8");
for (const [name, p] of Object.entries(PALETTES)) {
  const row = guide.split(/\r?\n/).find((l) => l.startsWith(`| \`${name}\``)) ?? "";
  for (const colour of [...p.sky, p.accent, p.accent2, p.paper, p.ink])
    if (!row.includes(colour)) problems.push(`STYLE.md: palette "${name}" is missing ${colour}`);
}
const known = new Set([
  ...Object.values(C),
  ...Object.values(ACT_PALETTES).flatMap((p) => [...p.sky, ...Object.values(p).filter((v) => typeof v === "string")]),
]);
for (const colour of guide.match(/#[0-9a-fA-F]{6}\b/g) ?? [])
  if (!known.has(colour)) problems.push(`STYLE.md: ${colour} is not in src/theme/colors.ts`);
for (const [name, frames] of Object.entries(TIMING))
  if (Number.isInteger(frames) && !guide.includes(`| \`${name}\` | ${frames} |`))
    problems.push(`STYLE.md: timing "${name}" should be ${frames}`);

// 4. Agents pick names from this page, so none may be missing.
const names = fs.readFileSync("docs/STORYBOARD.md", "utf8");
for (const name of [...VISUAL_NAMES, ...BACKGROUNDS])
  if (!names.includes(`\`${name}\``)) problems.push(`docs/STORYBOARD.md: "${name}" is missing`);

if (problems.length) {
  console.error(`STYLE PROBLEMS (${problems.length}):\n  - ${problems.join("\n  - ")}`);
  process.exit(1);
}
console.log("STYLE OK");
