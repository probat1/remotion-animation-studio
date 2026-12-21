# How to make a video

Audio comes first. The voiceover is measured word by word, and every cut and animation is tied to those measurements. Change the script, rebuild the audio, and the video retimes itself.

## 1. Write the script

Edit `scripts/script.json`:

- `scenes`: each has an `id`, a `title`, an `act` from 1 to 4 (sets the music mood and colour palette) and the spoken `text`.
- `gold` and `red`: caption words to colour, lowercase, including their punctuation.
- `voice` and `rate`: the `edge-tts` voice and its speed.
- `music.style`: `greek`, `maya`, `egypt`, `persian`, `roman`, `celtic` or `english`.

## 2. Build the audio

```
npm run audio
npm run music
```

This writes the voiceover, the music, `src/timing.ts` and `src/captions.ts`. If the voice service drops the connection, run it again. Finished scenes are cached.

## 3. Build the scenes

Use `src/Demo.tsx` as the pattern. The main pieces in `src/kit.tsx` are:

- `Cut`: one shot, from one frame to another, with an optional flash.
- `Rig`: a camera with far, mid, fore and fx layers, plus push, pan, tilt and shakes.
- `WideStage`: fits a 1920x1080 set from `Sets.tsx` into the vertical frame.
- `VTitle`, `VStamp`, `Chip`, `Pop`: titles and pop-ins.
- `Captions`, `Grade`, `Fx`: captions, vignette and grain, particles.

Timing helpers in `src/scenes/helpers.tsx` return frames relative to the scene:

- `wf(sc, "word", nth)`: when a word starts.
- `pf(sc, "some phrase")` and `pe(sc, "some phrase")`: when a phrase starts and ends.
- `cutAt(sc, "some phrase")`: four frames before a phrase, which feels right for cuts.

A character:

```tsx
<PuppetCharacter id="hero" look={LOOKS.king} x={540} y={1900} scale={3} talking expression="grin" pose={POSES.cheer} />
```

Its origin is between the feet, and it is about 440 px tall at scale 1. To make a new character, add an entry to `src/components/Characters.ts`.

### A different cast for every video

If the same judge turns up in every video, viewers notice. Pick people by role and give your video's name as the seed:

```tsx
const [judge] = cast("judge", "my-video-name");
const [copA, copB] = cast("cop", "my-video-name", 2);
```

`cast` returns a list; the third value is how many people you need. The same name always gives the same people, so a character stays the same for the whole video. The roles are listed in `CAST`.

For crowds, or when you have used everyone in a role, `vary` makes a new person in the same clothes:

```tsx
const newJudge = vary(LOOKS.judge, "my-video-name");
const crowd = Array.from({ length: 12 }, (_, i) => vary(LOOKS.casual, `crowd${i}`, true));
```

The `true` also changes the colour of the top. Some characters hold something by default; pass `hold` to change it.

### Objects, animals, buildings and vehicles

Import them from their file and place them with `x`, `y` and `s` (scale). Most stand on their origin; planets and icons are centred on it. Browse the names in the **Gallery** folder in the Studio.

```tsx
<Courthouse x={540} y={1500} s={1.4} />
<Dog x={300} y={1700} run={1} />
<Taxi x={700} y={1720} run={1} flip />
```

A sound effect, using any file name from `public/sfx`:

```tsx
<Sfx at={wf(sc, "castle")} s="stamp_thud" v={0.5} />
```

## 4. Check and render

```
npm run check
npm run dev
npm run build
```

`npm run check` finds type errors and any timing word that is not in the voiceover. `npm run build` renders the Demo; change the composition name in `package.json` for your own. `python scripts/export_srt.py out/captions.srt` writes a subtitle file.

## Style tips

- Show one subject per shot, and make it big.
- Change something every 1.5 to 2.5 seconds: a cut, a new prop, or a transformation.
- Give every shot a slow camera move, with parallax between layers.
- Let heavy things land hard with a short shake. Light things pop and settle quickly.
- Bring the main subject in first, with details a few frames later.
- Change the sky and colours when the mood changes.
- On phones, keep important content inside x 70 to 920 and y 160 to 1580. App buttons cover the rest.
