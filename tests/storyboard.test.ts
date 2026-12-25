import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { parseJson, readStoryboard } from "../scripts/read_storyboard";
import { fitText } from "../src/scenes/parts";
import { parseStoryboard, totalFrames } from "../src/storyboard/schema";
import { SOUNDS, TYPE } from "../src/theme";

const title = { id: "start", type: "title", duration: 4, heading: "Hello" };
const board = (...scenes: object[]) => ({ title: "Test", scenes });
const fails = (data: unknown, ...messages: RegExp[]) => messages.forEach((m) => assert.throws(() => parseStoryboard(data), m));

test("the examples are valid", () => {
  for (const file of fs.readdirSync("examples")) assert.ok(readStoryboard(`examples/${file}`).scenes.length > 0);
});

test("defaults are filled in and the length is the sum of the scenes", () => {
  const b = parseStoryboard(board(title, { ...title, id: "end", type: "outro", duration: 2.5 }));
  assert.deepEqual([b.format, b.palette, b.captions, b.scenes[0].motion], ["wide", "indigo", true, "push-in"]);
  assert.equal(totalFrames(b), 390);
});

test("mistakes come back as sentences that say what to fix", () => {
  fails(board({ ...title, visual: "resister" }), /scene 1 \("start"\) > visual.*Did you mean "resistor"/);
  fails(board({ ...title, type: "titel" }), /type: use one of these: title, text-visual, list/);
  fails(board({ ...title, colour: "red" }), /unknown field "colour"/);
  fails(board(title, title), /"start" is used twice/);
  fails(board({ ...title, duration: 2, heading: "A heading that takes a while to read, really" }), /too short to read/);
  fails(board({ id: "a", type: "title", duration: 4 }), /heading: is missing/);
  fails({ scenes: [{ ...title, duration: 1 }] }, /2 problems/, /title: is missing/, /at least 2 seconds/);
});

test("broken JSON gets a useful message", () => {
  assert.throws(() => parseJson('{ "a": 1,'), /stops too early/);
  assert.throws(() => parseJson('{\n  "a": 1\n  "b": 2\n}'), /line 3/);
  assert.throws(() => readStoryboard("examples/nope.json"), /no file called/);
});

test("text shrinks to fit its box but stays readable", () => {
  const long = fitText("a sentence that is far too long for such a small box", "body", 46, 500, 120);
  assert.ok(long.fs < 46 && long.fs >= TYPE.min);
  assert.equal(fitText("Short", "display", 100, 900, 200).fs, 100);
});

test("every sound that the style uses exists", () => {
  for (const { s } of Object.values(SOUNDS)) assert.ok(fs.existsSync(`public/sfx/${s}.mp3`), s);
});
