# Instructions for AI agents

This repo turns a storyboard into an animated video in one fixed style. Your job is to turn what the user gives you into a storyboard file, check it, look at it and render it.

## The steps

1. **Set up.** You need Node.js 18 or newer. Run `npm ci`.
2. **Read** [STYLE.md](STYLE.md) and [docs/STORYBOARD.md](docs/STORYBOARD.md). Look at `examples/led-resistor.json`.
3. **Read the user's storyboard.** It may be JSON, a table, or loose notes. Ask only if you cannot tell what the video is about. For anything else, pick a sensible default and say what you picked.
4. **Check the facts.** Look up names, dates, numbers and formulas in real sources. Tell the user if something in the storyboard is wrong.
5. **Write** `examples/<short-name>.json`:
   - Choose a scene type for each idea: steps or a flow is a `diagram`, two sides is a `comparison`, several points is a `list`, one idea is a `text-visual`.
   - Start with a `title` scene and end with an `outro`.
   - Use only picture names from docs/STORYBOARD.md.
   - Keep the text short. Do not repeat the same transition or camera move in every scene.
   - Write a `say` line for every scene, unless the user wants a silent video. Explain the idea in spoken language; do not read the screen aloud.
6. **Validate** with `npm run validate -- examples/<short-name>.json`. Fix every problem it lists and run it again until it says OK.
7. **Record the voice** with `npm run voice -- examples/<short-name>.json`. If there is no `GEMINI_API_KEY`, ask the user which of the three ways in the README they want. Never ask them to paste a key into the chat. If a scene is reported at an odd speed, listen to it.
8. **Look at it** with `npm run stills -- examples/<short-name>.json`. Open every picture in `out/stills` and check for text that overlaps, is cut off or is hard to read, and for pictures that do not match the words. Fix the storyboard and repeat.
9. **Ask the user** to look in `npm run dev` (the `Storyboard` composition) or show them the stills. Wait for their OK before the full render, unless they already told you to render.
10. **Render** with `npm run render -- out/<short-name>.mp4 --props=examples/<short-name>.json`.
11. **Report** where the file is, how long it is, and anything you changed or could not check.

If you only need to test movement, render a short part: add `--frames=0-180` (60 frames are one second).

## Rules

- The style is fixed. Do not change `src/theme` or `STYLE.md` unless the user asks for a different style.
- Do not write colours, fonts or timings inside a scene. They come from `src/theme`.
- All motion comes from `useCurrentFrame()`. No CSS transitions, CSS animations, timers or `Math.random()`; use Remotion's `random("seed")`.
- Clamp every `interpolate()` unless it is meant to loop.
- Both formats must work: 1920x1080 and 1080x1920. Text stays inside `SAFE`. In a scene, take the box from `useFormat()`, which leaves room for captions.
- Use only original or openly licensed pictures, fonts and sounds, and add outside work to [CREDITS.md](CREDITS.md). No characters, clips or logos that belong to someone else.
- Never commit API keys, voice audio, `node_modules` or rendered videos.
- Run `npm run check` and `npm test` before you say you are done.

## If a storyboard needs something new

Try an existing scene first. If a picture is missing, follow the last part of docs/STORYBOARD.md. If a scene type is missing:

1. Add its fields to `src/storyboard/schema.ts`, and its text to `words()`.
2. Add `src/scenes/<Name>Scene.tsx`. Build it from the pieces in `src/scenes/parts.tsx`.
3. Add it to `SceneView` in `src/storyboard/Storyboard.tsx`. TypeScript complains until you do.
4. Describe it in docs/STORYBOARD.md and look at stills in both formats.

## Where things are

| Path | What it is |
| --- | --- |
| `examples/` | Storyboards |
| `src/storyboard/` | The format, its checks and the main composition |
| `src/scenes/` | One file per scene type, plus shared pieces |
| `src/storyboard/voice.ts` | Finds scenes and words in a recording |
| `src/theme/` | Colours, fonts, sizes, timings, sounds |
| `src/components/` | Drawings: characters, sets, props, effects |
| `PROGRESS.md` | What is done and what is next |

## Videos made by hand, with a voiceover

The repo also holds a toolkit for videos that follow a spoken script word by word (`Demo`, `DemoWide`, `Moments`, `CameraAndActing`). Read [docs/GUIDE.md](docs/GUIDE.md) for those. Extra rules there:

- Build the audio first. Tie cuts to spoken words with `src/scenes/helpers.tsx`. Do not type frame numbers for speech.
- Do not edit `src/timing.ts` or `src/captions.ts`; `npm run audio` writes them. Run `npm run check:voice` afterwards.
- Give each video its own cast with `cast("judge", "my-video-name")`.
- Plan the camera shot by shot with `cam`, and use `Actor` for characters that react. The rules are under Camera and Acting in STYLE.md.
- Falling objects use the baked physics in `src/components/Physics.tsx`.
- Avoid animated `drop-shadow` and full-screen blur. They make rendering very slow.
