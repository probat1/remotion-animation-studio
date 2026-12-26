# Remotion Animation Studio

[![check](https://github.com/jawakar01/remotion-animation-studio/actions/workflows/check.yml/badge.svg)](https://github.com/jawakar01/remotion-animation-studio/actions/workflows/check.yml)

Paste a storyboard, get an animated explainer video in one fixed cartoon style, made with code.

![Demo: an LED explainer made from a storyboard](docs/images/demo.gif)

This video comes from one file, [examples/led-resistor.json](examples/led-resistor.json). There is no video editor involved: a storyboard goes in, and [Remotion](https://www.remotion.dev) (React and TypeScript) draws every frame.

- Six scene types: title, text with visual, list, comparison, diagram and outro
- Wide (1920x1080) and vertical (1080x1920) from the same storyboard
- A voiceover with word-by-word captions: write what each scene says, and the scenes stretch to fit
- 121 ready pictures, 290 characters and 24 sets to name in a storyboard, plus music and sound effects
- Clear error messages when a storyboard has a mistake
- Written so that an AI agent can follow it from start to finish

## Quick start

You need [Node.js](https://nodejs.org) 18 or newer.

```
git clone --depth 1 https://github.com/jawakar01/remotion-animation-studio.git
cd remotion-animation-studio
npm ci
npm run dev
```

The Studio opens in your browser. Start it this way and not with `npx remotion studio`: the Studio can edit project files, and this command keeps it private to your computer. Pick **Storyboard** or anything in the **Examples** folder.

To render a video:

```
npm run render -- out/led-resistor.mp4 --props=examples/led-resistor.json
```

## Add a voiceover

Give any scene a `say` field with the words to speak, then record the whole script in one go:

```
npm run voice -- examples/led-resistor.json
```

| Voice | How | What you need |
| --- | --- | --- |
| Gemini, the default | `"voice": "Puck"`, or any other Gemini voice | A key from [Google AI Studio](https://aistudio.google.com/apikey) in the `GEMINI_API_KEY` environment variable |
| Microsoft | `"voice": "en-US-AndrewMultilingualNeural"` | Python and `pip install -r requirements.txt`. No key |
| Your own | Add `--from my-voice.wav` to the command | One recording of the whole script, with about a second of silence between scenes |

The script finds each scene and word in the recording by its pauses, so any voice works. Captions follow the words closely, but word times are estimates: in tests they were usually within 0.15 seconds, and sometimes half a second or more off. Without a recording, the video still works and stays silent.

## Use it with an AI agent

Give the agent this message with your storyboard under it. Rough notes are fine.

```
Use this repo: https://github.com/jawakar01/remotion-animation-studio
Clone it, read AGENTS.md and follow its steps exactly.
Turn the storyboard below into a video in the repo's fixed style.
Format: wide (or vertical).
Show me the still frames before you render the full video.

STORYBOARD:
<paste your storyboard here>
```

[AGENTS.md](AGENTS.md) has the steps, [STYLE.md](STYLE.md) has the look and [docs/STORYBOARD.md](docs/STORYBOARD.md) has the format.

## Storyboard format

```json
{
  "title": "Why every LED needs a resistor",
  "format": "wide",
  "palette": "indigo",
  "scenes": [
    {
      "id": "circuit",
      "type": "diagram",
      "duration": 8,
      "heading": "The whole *circuit*",
      "nodes": [
        { "label": "9V battery", "visual": "battery" },
        { "label": "Resistor", "visual": "resistor" },
        { "label": "LED", "visual": "led" }
      ],
      "loop": true,
      "motion": "hold",
      "transition": "iris"
    }
  ]
}
```

Each scene has an id, a duration in seconds, its text and pictures, a camera motion and a transition. The video's length is worked out for you. Every field and picture name is in [docs/STORYBOARD.md](docs/STORYBOARD.md).

Check a storyboard without rendering it:

```
npm run validate -- examples/led-resistor.json
```

Mistakes come back as sentences:

```
The storyboard has 2 problems:
  1. scene 1 ("intro") > visual: there is no picture called "resister". Did you mean "resistor"? All names are in docs/STORYBOARD.md
  2. scene 2 ("steps") > duration: 2 seconds is too short to read the text. Use at least 3.4, or cut words
```

## Example output

| [led-resistor.json](examples/led-resistor.json), wide | [coffee.json](examples/coffee.json), vertical |
| --- | --- |
| ![Scenes from the LED video](docs/images/example-led-resistor.jpg) | ![Scenes from the coffee video](docs/images/example-coffee.jpg) |

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Opens the preview |
| `npm run voice -- file.json` | Records the voiceover of a storyboard |
| `npm run validate` | Checks the storyboards |
| `npm run stills` | Saves two pictures of every scene to `out/stills` |
| `npm run render -- out/name.mp4 --props=file.json` | Renders a video |
| `npm run check` | Checks types, style rules and storyboards |
| `npm test` | Tests the storyboard rules and the voice timing |
| `npm run format` | Tidies the code |

## Folder structure

```
examples/          storyboards
src/
  storyboard/      the format, its checks and the main composition
  scenes/          one file per scene type, plus shared pieces
  theme/           colours, fonts, sizes, timings and sounds
  components/      drawings: characters, sets, props, effects
  Root.tsx         the list of compositions
public/            music and sound effects
scripts/           checks, stills, and the audio tools
tests/             tests for the storyboard rules and the voice timing
docs/              the storyboard format, the voiceover guide, pictures
STYLE.md           the fixed style, in words
AGENTS.md          steps for AI agents
PROGRESS.md        what is done and what is next
```

## The full toolkit

Storyboards use part of a larger set of drawings. You can also build videos by hand around a spoken script, with word-by-word captions: see [docs/GUIDE.md](docs/GUIDE.md), and the **Demo**, **DemoWide**, **Moments** and **CameraAndActing** compositions. That needs Python 3.10 or newer, `pip install -r requirements.txt` and `npm run audio`.

| Asset | Where |
| --- | --- |
| 290 characters, sorted by role, plus endless variations of each | `src/components/Characters.ts` |
| 26 poses, 12 expressions, 105 held items | `src/components/PuppetCharacter.tsx`, `HeldItems.tsx` |
| Hair, hats, outfits, glasses and masks to mix and match | `src/components/Wardrobe.tsx` |
| 56 animals and creatures | `src/components/AnimalsA.tsx`, `MoreAnimals.tsx` |
| 53 buildings and landmarks | `src/components/Buildings.tsx`, `Landmarks.tsx`, `Pyramids.tsx` |
| Trees, fire, water, hills and caves | `src/components/Nature.tsx` |
| 28 sets: classroom, hospital, kitchen, living room, throne room, lab, museum, spaceship, city street, beach, farm, desert, office, courtroom, forest and more | `src/components/Sets.tsx`, `MoreSets.tsx` |
| Skies, landscapes, castles, churches, animals, historical props | `src/components/Scenery.tsx` |
| Over 140 everyday objects: furniture, food, tech, school, medicine, money, sport | `src/components/Everyday.tsx`, `Props.tsx` |
| 26 historical props: thrones, treasure, stalls, building materials | `src/components/HistoryProps.tsx` |
| 18 planets, rockets and other space art | `src/components/Space.tsx` |
| 43 icons and comic marks | `src/components/Icons.tsx` |
| 47 vehicles, boats and aircraft | `src/components/MoreVehicles.tsx`, `Boats.tsx`, `Vehicles.tsx` |
| Cards, stamps, speech bubbles, counters | `src/components/KineticCard.tsx` |
| Falling marbles, raining money and a trapdoor, with real physics | `src/components/Physics.tsx` |
| Combo counter, a chart that bursts its frame, before-and-after wipe, walk through a doorway | `src/components/Moments.tsx` |
| Rain, snow, embers, leaves, fireflies | `src/components/ParticleFX.tsx` |
| Characters that look, turn and react: eyes first, then head, then body | `src/components/Actor.tsx` |
| Camera, titles and captions for vertical videos (Shorts) and wide ones (long-form) | `src/kit.tsx`, `src/wide.tsx` |
| Over 100 sound effects | `public/sfx` |
| Voiceover, music and subtitle scripts | `scripts` |

<details>
<summary>All the drawings: people, history, fantasy, animals, buildings, vehicles, objects, icons and sets</summary>

![Modern characters](docs/images/characters.jpg)

![Historical characters](docs/images/characters-history.jpg)

![Fantasy characters, robots and animal people](docs/images/characters-fantasy.jpg)

![Animals](docs/images/animals.jpg)

![Buildings, landmarks and nature](docs/images/buildings.jpg)

![Vehicles](docs/images/vehicles.jpg)

![Everyday objects](docs/images/everyday.jpg)

![Icons and comic marks](docs/images/icons.jpg)

![Detailed props](docs/images/props.jpg)

![Sets](docs/images/sets.jpg)

</details>

The Microsoft voices, which hand-made videos use by default, come from `edge-tts`, an unofficial client for Microsoft's online voices. Check that you have the rights to use it before you publish, or swap in another voice. For hand-made videos, that is `synth()` in `scripts/build_audio.py`.

## Author

[jawakar01](https://github.com/jawakar01)

## Licence

The code and drawings in this repo use the [MIT licence](LICENSE). Fonts and the few pieces of outside work are listed with their licences in [CREDITS.md](CREDITS.md).

**Remotion has its own licence.** It is free for individuals and small teams, and some companies need a paid licence. Read the [Remotion licence terms](https://www.remotion.dev/license) before you use this at work.
