# Style

This is the fixed look of every video made with this repo: flat cartoon drawings, thick condensed titles, warm paper cards, a camera that is planned shot by shot, and things that snap in with weight.

The code version of this page is [src/theme](src/theme). If you change one, change the other. `npm run check` fails when the colours or timings here and there disagree.

## Colours

### Palettes

A storyboard picks one with `"palette"`. Each palette gives the sky, the accent and the paper.

| Name | Mood | Sky, top to bottom | Accent | Second accent | Paper | Ink |
| --- | --- | --- | --- | --- | --- | --- |
| `gold` | Warm, friendly | `#1b1430` `#4a2c3c` `#c9733f` | `#F4B942` | `#FF8A3D` | `#F3E6C8` | `#2B1D14` |
| `indigo` | Night, technical | `#0c1024` `#1d2445` `#3d4a78` | `#FF3B30` | `#7FB2FF` | `#E9E2D0` | `#141420` |
| `crimson` | Tense | `#0a0508` `#2a0a14` `#6b1424` | `#FF3B30` | `#FF7A45` | `#EADBCB` | `#1a0a0c` |
| `dawn` | Fresh, hopeful | `#0f2a44` `#3f7fb0` `#f2c48d` | `#4FC3F7` | `#F4B942` | `#F4EEE2` | `#0f1c28` |

### Shared colours

| Use | Colour |
| --- | --- |
| Titles | white `#FFFFFF` |
| The word that matters | gold `#FFD166` |
| Warnings | red `#FF4D4D` |
| Cards | cream `#FFF8E7` with ink `#24262E` |
| Good side, bad side | `#3FAE62`, `#E2362E` |

Drawings (characters, sets, props) keep their own colours inside `src/components`. Everything else uses the theme.

## Fonts

| Use | Font |
| --- | --- |
| Titles, headings, tags | Anton, in capitals |
| Sentences and labels | Inter, weight 800 |
| Special cases in hand-made videos | Playfair Display, Special Elite, VT323, Caveat |

Titles are white with a solid dark extrusion below, never a blurry glow. Text shrinks to fit its box, but never below 32 px.

## Sizes and spacing

| | Wide 1920x1080 | Vertical 1080x1920 |
| --- | --- | --- |
| Safe box | x 160 to 1760, y 100 to 980 | x 160 to 920, y 170 to 1580 |
| Title | 190 px | 160 px |
| Heading | 112 px | 104 px |
| Body | 46 px | 46 px |
| List item | 50 px | 48 px |
| Label | 42 px | 42 px |

Gaps are 16, 28, 48 or 80 px. Cards have 28 px corners, tags have 14 px corners.

Captions of a voiceover use Anton in a strip at the bottom of the safe box: 110 px high in wide, 170 px in vertical. Everything else in the scene stays above it.

## Easing

| Name | Use it for |
| --- | --- |
| `COMIC_SNAP` | Light things: titles, icons, cards. Quick, with a small overshoot |
| `HEAVY_IMPACT` | Heavy things: stamps, the VS badge. Add a short `trauma` shake |
| `POP_BOUNCE` | The default spring |
| `SMOOTH_REVEAL` | Wipes, lines that draw, the camera push |
| `EASE_IN_OUT` | Camera pans and slow planned moves |
| `HEAD_TURN`, `BODY_TURN` | A character's head and body following its eyes |

Straight, even motion is only for things that loop.

## Timing

Everything runs at 60 frames per second. Values are frames after the scene starts, or lengths in frames.

| Name | Frames | Meaning |
| --- | --- | --- |
| `heading` | 4 | The heading starts |
| `visual` | 12 | The main picture lands |
| `sub` | 16 | The line under the heading starts |
| `firstItem` | 34 | The first list item, card or box |
| `itemGap` | 66 | Longest wait between two items |
| `draw` | 20 | An arrow draws |
| `fadeOut` | 8 | Things fade out |
| `flash` | 4 | The white flash on a cut |
| `captionPop` | 6 | A caption pops up |
| `transition` | 24 | A fade, wipe or iris |
| `musicFade` | 45 | Music fades in and out |
| `headAfterEyes` | 6 | The head follows the eyes |
| `bodyAfterEyes` | 12 | The body follows the eyes |
| `crouch` | 13 | A crouch before a change of pose |
| `cameraJump` | 24 | The longest camera move that still counts as a jump |

All items have arrived by 62% of the scene (`itemsDoneBy`), so the rest is reading time. A scene must last at least half a second plus one second for every 25 letters on screen.

## Transitions

A transition plays at the start of a scene. It covers the cut, so it adds no time.

| Name | Look | Use it for |
| --- | --- | --- |
| `flash` | Hard cut with a white flash | The default |
| `cut` | Hard cut | Fast lists, tension |
| `fade` | Up from black | The first scene, a change of topic |
| `wipe` | A diagonal panel sweeps away | A new place |
| `iris` | A circle opens | A reveal, a joke |

## Camera

`push-in` is the default. `pull-out` suits an ending. `pan-left` and `pan-right` suit wide sets. `hold` still drifts a little. The camera has layers: the background moves less than what is in front of it.

Give each shot the move it needs, and never use the same move twice in a row:

| Move | Use it for |
| --- | --- |
| Pull back | Showing the whole place, or that someone is alone |
| Slide or follow | Something that travels: a walk, a ship |
| Slow move in | A closer look at one thing |
| Jump in, 12 to 24 frames | A name, a shock, a place found. Two to four in a short video |
| Hold still | A punchline, a number, a stamp, or a picture that already moves a lot |

- Move, then rest. Slow moves take 0.6 to 2 seconds and end before the cut. Only a follow shot moves all the way through.
- When the camera holds still, something in the picture keeps moving.
- Never show the edge of a set, and never push a face or a title out of the safe box.

Videos made by hand set this with `cam` on `Rig` and `WideRig`: see [docs/GUIDE.md](docs/GUIDE.md).

## Acting

- The eyes move first, then the head, then the body.
- A small crouch comes before a big gesture, and a small stretch after it.
- Two characters never react on the same frame. Leave 6 to 12 frames between them.
- People look at what the words are about, then at the viewer for the joke.

`Actor` does the first two by itself.

## Do

- Show one idea per scene, with one big picture.
- Let the heading land first and the details follow.
- Keep headings to a few words.
- Give each hit, pop and wipe a sound.
- Use gold for one word or number, not a whole sentence.
- Mix scene types, transitions and camera moves.

## Do not

- Do not write a colour, font or timing inside a scene. Add it to `src/theme` and to this page.
- Do not use CSS transitions, CSS animations, timers or `Math.random()`. Use `useCurrentFrame()` and Remotion's `random("seed")`.
- Do not put text outside the safe box.
- Do not leave a frame completely still.
- Do not zoom in on every shot.
- Do not use gradients on text, glass panels, neon glows or stock photos.
- Do not use animated blur or `drop-shadow`. They make rendering very slow.
- Do not use characters, music, logos or clips that belong to someone else.
