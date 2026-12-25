import fs from "node:fs";
import { Storyboard, parseStoryboard } from "../src/storyboard/schema";

/** JSON.parse with an error that says where to look. */
export const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text.replace(/^\uFEFF/, ""));
  } catch (error) {
    const message = (error as Error).message;
    const position = Number(message.match(/position (\d+)/)?.[1] ?? NaN);
    if (/end of JSON|Unterminated/i.test(message) || position >= text.trimEnd().length)
      throw new Error('This is not valid JSON: the file stops too early. Look for a missing ", ] or } near the end');
    const line = Number.isNaN(position) ? null : text.slice(0, position).split("\n").length;
    throw new Error(
      `This is not valid JSON${line ? `: check line ${line}, or the end of the line above it` : ""}. Often a comma is missing, or there is one too many`,
    );
  }
};

/** Reads and checks a storyboard file. Every error is a sentence that says what to fix. */
export const readStoryboard = (file: string): Storyboard => {
  if (!fs.existsSync(file)) throw new Error(`There is no file called ${file}`);
  return parseStoryboard(parseJson(fs.readFileSync(file, "utf8")));
};
