import { z } from "zod";
import { LOOKS } from "../components/Characters";
import { CAMERA, PALETTES } from "../theme";
import { FPS, FORMATS } from "../theme/layout";
import { BACKGROUNDS, PICTURES } from "./pictures";
import type { VoiceTrack } from "./voice";

/* =============================================================================
 * The storyboard format. A storyboard is one JSON file: a few settings and a
 * list of scenes. zod checks it and this file turns problems into sentences
 * that say which scene is wrong and how to fix it.
 * ========================================================================== */

/* -------------------------------------------------------------- small pieces */
const keysOf = <T extends object>(o: T) => Object.keys(o) as [keyof T & string, ...Array<keyof T & string>];
/** On-screen text with a length limit, so that it always fits its box. */
const text = (max: number) => z.string().trim().min(1, "is empty").max(max, `is too long: use at most ${max} characters`);

export const POSE_NAMES = ["idle", "wave", "point", "shrug", "think", "hips", "present", "cheer", "handsUp", "accuse"] as const;
export const EXPRESSIONS = ["neutral", "smile", "smirk", "grin", "shock", "worried", "angry", "sad", "focused", "squint"] as const;
export const TRANSITIONS = ["flash", "cut", "fade", "wipe", "iris"] as const;

/** Every name that works as a picture: drawings first, then all characters. */
export const isCharacter = (name: string) => !(name in PICTURES) && name in LOOKS;
export const VISUAL_NAMES = [...Object.keys(PICTURES), ...Object.keys(LOOKS)];

/** A picture name. An unknown name gets the closest real one as a hint. */
const visual = z.string().superRefine((name, ctx) => {
  if (VISUAL_NAMES.includes(name)) return;
  const near = closest(name, VISUAL_NAMES);
  ctx.addIssue({
    code: "custom",
    message: `there is no picture called "${name}".${near ? ` Did you mean "${near}"?` : ""} All names are in docs/STORYBOARD.md`,
  });
});

/* -------------------------------------------------------------------- scenes */
/** Fields that every scene has. */
const base = {
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase letters, numbers and dashes, for example "how-it-works"'),
  /** Seconds. */
  duration: z.number().min(2, "must be at least 2 seconds").max(20, "must be at most 20 seconds. Split long scenes"),
  motion: z.enum(keysOf(CAMERA)).default("push-in"),
  transition: z.enum(TRANSITIONS).default("flash"),
  background: z.enum(BACKGROUNDS).default("rays"),
  /** What the voiceover says. `npm run voice` records it. */
  say: text(400).optional(),
};
/** For scenes with one big picture. Pose and expression only matter for characters. */
const actor = { visual, pose: z.enum(POSE_NAMES).optional(), expression: z.enum(EXPRESSIONS).default("smile") };

const titleScene = z.strictObject({
  type: z.literal("title"),
  ...base,
  heading: text(44),
  sub: text(70).optional(),
  ...actor,
  visual: visual.optional(),
});
const textVisualScene = z.strictObject({
  type: z.literal("text-visual"),
  ...base,
  heading: text(36),
  body: text(150),
  ...actor,
  side: z.enum(["left", "right"]).default("right"),
});
const listScene = z.strictObject({
  type: z.literal("list"),
  ...base,
  heading: text(40),
  items: z
    .array(z.strictObject({ text: text(50), visual: visual.optional() }))
    .min(2, "needs at least 2 items")
    .max(5, "has room for 5 items. Split the list into two scenes"),
});
const side = z.strictObject({
  label: text(22),
  visual,
  points: z.array(text(28)).max(3, "has room for 3 points").default([]),
  verdict: z.enum(["good", "bad", "none"]).default("none"),
});
const comparisonScene = z.strictObject({ type: z.literal("comparison"), ...base, heading: text(40), left: side, right: side });
const diagramScene = z.strictObject({
  type: z.literal("diagram"),
  ...base,
  heading: text(40),
  nodes: z
    .array(z.strictObject({ label: text(18), visual }))
    .min(2, "needs at least 2 boxes")
    .max(5, "has room for 5 boxes"),
  /** Draws an arrow from the last box back to the first. */
  loop: z.boolean().default(false),
  caption: text(80).optional(),
});
const outroScene = z.strictObject({
  type: z.literal("outro"),
  ...base,
  heading: text(44),
  sub: text(70).optional(),
  ...actor,
  visual: visual.optional(),
});

export const sceneSchema = z.discriminatedUnion("type", [
  titleScene,
  textVisualScene,
  listScene,
  comparisonScene,
  diagramScene,
  outroScene,
]);

/** Every piece of text the viewer has to read in a scene. */
const words = (s: z.output<typeof sceneSchema>): string[] => {
  switch (s.type) {
    case "text-visual":
      return [s.heading, s.body];
    case "list":
      return [s.heading, ...s.items.map((i) => i.text)];
    case "comparison":
      return [s.heading, s.left.label, ...s.left.points, s.right.label, ...s.right.points];
    case "diagram":
      return [s.heading, ...s.nodes.map((n) => n.label), s.caption ?? ""];
    default:
      return [s.heading, s.sub ?? ""];
  }
};
/** Half a second, plus one second for every 25 letters. */
export const readingTime = (s: z.output<typeof sceneSchema>) => Math.ceil((0.5 + words(s).join("").length / 25) * 10) / 10;

/* ---------------------------------------------------------------- storyboard */
export const storyboardSchema = z
  .strictObject({
    title: text(80),
    format: z.enum(keysOf(FORMATS)).default("wide"),
    palette: z.enum(keysOf(PALETTES)).default("indigo"),
    music: z.boolean().default(true),
    sounds: z.boolean().default(true),
    /** A Gemini voice, or a Microsoft voice whose name ends in "Neural". */
    voice: z
      .string()
      .regex(/^[A-Za-z0-9-]+$/, 'use a voice name such as "Puck" or "en-US-AndrewMultilingualNeural"')
      .default("Puck"),
    /** How a Gemini voice should read. */
    voiceStyle: text(300).default("Warm and lively, like telling a friend something interesting, at a slightly brisk pace"),
    /** Shows the spoken words at the bottom. Only used when a scene has `say`. */
    captions: z.boolean().default(true),
    scenes: z.array(sceneSchema).min(1, "needs at least 1 scene"),
  })
  .superRefine((board, ctx) => {
    const seen = new Set<string>();
    board.scenes.forEach((s, i) => {
      if (seen.has(s.id))
        ctx.addIssue({ code: "custom", path: ["scenes", i, "id"], message: `"${s.id}" is used twice. Every scene needs its own id` });
      seen.add(s.id);
      const need = readingTime(s);
      if (s.duration < need)
        ctx.addIssue({
          code: "custom",
          path: ["scenes", i, "duration"],
          message: `${s.duration} seconds is too short to read the text. Use at least ${need}, or cut words`,
        });
    });
  });

/** What you write in the JSON file: fields with a default may be left out. */
export type StoryboardInput = z.input<typeof storyboardSchema>;
/** The same storyboard after checking, with every default filled in. */
export type Storyboard = z.output<typeof storyboardSchema> & { track?: VoiceTrack | null };
export type Scene = Storyboard["scenes"][number];
export type SceneOf<T extends Scene["type"]> = Extract<Scene, { type: T }>;

/* -------------------------------------------------------------------- errors */
/** How many letters must change to turn one word into the other. */
const distance = (a: string, b: string): number => {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
};
/** The most similar name, or nothing when none is close. */
function closest(name: string, list: readonly string[]): string | undefined {
  const [best] = list.map((n) => ({ n, d: distance(name.toLowerCase(), n.toLowerCase()) })).sort((x, y) => x.d - y.d);
  return best && best.d <= Math.max(2, Math.floor(name.length / 3)) ? best.n : undefined;
}

/** Turns ["scenes", 1, "items", 0, "text"] into: scene 2 ("parts") > items 1 > text */
const where = (path: PropertyKey[], data: unknown) => {
  const parts: string[] = [];
  let at: unknown = data;
  path.forEach((key, i) => {
    at = at && typeof at === "object" ? (at as Record<PropertyKey, unknown>)[key] : undefined;
    if (typeof key !== "number") return void (typeof path[i + 1] === "number" ? null : parts.push(String(key)));
    const id = (at as { id?: unknown } | undefined)?.id;
    parts.push(
      path[i - 1] === "scenes" ? `scene ${key + 1}${typeof id === "string" ? ` ("${id}")` : ""}` : `${String(path[i - 1])} ${key + 1}`,
    );
  });
  return parts.join(" > ") || "storyboard";
};

/** zod's own wording is a bit technical, so the common cases get plainer words. */
const explain = (issue: z.core.$ZodIssue) => {
  if (issue.code === "invalid_type" && issue.message.endsWith("undefined")) return "is missing";
  if (issue.code === "invalid_union" && issue.path.at(-1) === "type")
    return `use one of these: ${sceneSchema.options.map((o) => o.shape.type.value).join(", ")}`;
  if (issue.code === "unrecognized_keys") return `unknown field ${issue.keys.map((k) => `"${k}"`).join(", ")}. Check the spelling`;
  return issue.message;
};

/** Checks a storyboard. Returns it with defaults filled in, or throws one readable list of problems. */
export const parseStoryboard = (data: unknown): Storyboard => {
  const result = storyboardSchema.safeParse(data);
  if (result.success) return result.data;
  const lines = result.error.issues.map((issue, i) => `  ${i + 1}. ${where(issue.path, data)}: ${explain(issue)}`);
  throw new Error(`The storyboard has ${lines.length} problem${lines.length > 1 ? "s" : ""}:\n${lines.join("\n")}`);
};

/* -------------------------------------------------------------------- timing */
export const sceneFrames = (s: { duration: number }) => Math.round(s.duration * FPS);
/** Transitions sit on top of the cut, so the total is simply the sum of the scenes. */
export const totalFrames = (board: Storyboard) => board.scenes.reduce((sum, s) => sum + sceneFrames(s), 0);
