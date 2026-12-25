import assert from "node:assert/strict";
import { test } from "node:test";
import { STEP, findSpeech, secondsWithVoice, splitScenes, timeWords, toCues, voiceFolder, voiceOf } from "../src/storyboard/voice";

/** Builds a fake recording from [seconds, is someone speaking]. */
const recording = (...parts: Array<[number, boolean]>) =>
  parts.flatMap(([seconds, on]) => Array<boolean>(Math.round(seconds / STEP)).fill(on));
const near = (a: number, b: number, by = 2) => assert.ok(Math.abs(a - b) <= by, `${a} should be close to ${b}`);

test("speech is told apart from quiet noise", () => {
  const rate = 1000;
  const samples = Int16Array.from({ length: 3000 }, (_, i) => (i >= 1000 && i < 2000 ? 9000 : 40) * (i % 2 ? 1 : -1));
  const speech = findSpeech(samples, rate);
  assert.deepEqual([speech.indexOf(true), speech.lastIndexOf(true) + 1], [100, 200]);
});

test("scenes are cut at the right pauses, even when a scene has pauses of its own", () => {
  const speech = recording(
    [0.4, false],
    [2, true],
    [0.5, false],
    [2, true],
    [0.9, false],
    [1, true],
    [0.8, false],
    [3, true],
    [0.3, false],
  );
  const texts = ["a".repeat(20) + ". " + "b".repeat(20), "c".repeat(10), "d".repeat(30)];
  assert.deepEqual(splitScenes(speech, texts), [
    [40, 490],
    [580, 680],
    [760, 1060],
  ]);
});

test("a scene break wins over a longer pause in the wrong place", () => {
  const speech = recording([1, true], [1, false], [3, true], [0.5, false], [4, true]);
  const [first, second] = splitScenes(speech, ["x".repeat(40), "y".repeat(40)]);
  assert.deepEqual([first[1], second[0]], [500, 550]);
});

test("one scene keeps the whole recording, and too few pauses is an error", () => {
  assert.deepEqual(splitScenes(recording([0.2, false], [1, true], [0.2, false]), ["hello"]), [[20, 120]]);
  assert.throws(() => splitScenes(recording([2, true]), ["one", "two"]), /2 scenes need 1/);
  assert.throws(() => splitScenes(recording([2, false]), ["one"]), /silent/);
});

test("words stay in order and never start in a pause", () => {
  const speech = recording([1, true], [1, false], [1, true]);
  const words = timeWords("aaaa bbbb cccc dddd", speech);
  assert.equal(words.length, 4);
  words.forEach((w, i) => {
    assert.ok(w.e > w.s);
    if (i) assert.ok(w.s >= words[i - 1].s);
    assert.ok(speech[Math.round(w.s / STEP)], `"${w.w}" starts in silence`);
  });
  near(words[2].s * 100, 200);
});

test("captions are short, break at full stops and never overlap", () => {
  const words = "One two three. Four five six seven eight nine, extraordinarily long words follow."
    .split(" ")
    .map((w, i) => ({ w, s: i * 0.4, e: i * 0.4 + 0.35 }));
  const cues = toCues(words);
  assert.equal(cues[0].text, "One two three.");
  assert.equal(cues.flatMap((c) => c.words).length, words.length);
  cues.forEach((c, i) => {
    assert.ok(c.words.length <= 4);
    if (cues[i + 1]) assert.ok(c.endSec <= cues[i + 1].startSec);
  });
});

test("a scene grows to fit its voice, and an old recording is ignored", () => {
  const track = { voice: "Puck", scenes: { a: { say: "Hello there", seconds: 6, words: [] } } };
  assert.equal(secondsWithVoice({ id: "a", say: "Hello there", duration: 4 }, track), 6.9);
  assert.equal(secondsWithVoice({ id: "a", say: "Hello there", duration: 9 }, track), 9);
  assert.equal(secondsWithVoice({ id: "a", say: "New words", duration: 4 }, track), 4);
  assert.equal(voiceOf({ id: "b", say: "Hello there" }, track), null);
  assert.equal(voiceOf({ id: "constructor" }, track), null); // a name that every object has
});

test("every title gets a safe folder name", () => {
  assert.equal(voiceFolder("Why every LED needs a resistor!"), "voice/why-every-led-needs-a-resistor");
  assert.match(voiceFolder("コーヒー"), /^voice\/video-[a-z0-9]+$/);
});

test("words after a comma wait for the pause that belongs to it", () => {
  const speech = recording([1.3, true], [0.4, false], [0.7, true]);
  const words = timeWords("aaaaa bbbbb, ccccc ddddd", speech);
  assert.equal(words[2].s, 1.7);
  assert.ok(words[1].e <= 1.3);
});
