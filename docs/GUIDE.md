# How to make a video with a voiceover

This guide is for videos built by hand around a spoken script. To make a video from a storyboard, see [STORYBOARD.md](STORYBOARD.md) instead.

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

Pick the format first:

- **Vertical (1080x1920, Shorts and Reels):** follow `src/Demo.tsx` and use the pieces in `src/kit.tsx`.
- **Wide (1920x1080, long-form videos):** follow `src/DemoWide.tsx` and use `src/wide.tsx`. It has `WideRig`, `WideTitle`, `WideStamp`, `WideChip`, `WideCaptions`, `WideGrade`, `WideFx` and `Wv` (a full-frame canvas). `Cut`, `Flash` and `Pop` from `kit.tsx` work in both. In the wide frame, keep titles between y 110 and 330 and leave the bottom 160 px for captions.

Both demos read the same script, so you can make one video in both formats from one voiceover.

The main pieces in `src/kit.tsx` are:

- `Cut`: one shot, from one frame to another, with an optional flash.
- `Rig`: a camera with far, mid, fore and fx layers, plus push, pan, tilt and shakes, or a planned `cam` (see below).
- `WideStage`: fits a 1920x1080 set into the vertical frame. `focusX` picks which part of the set is in view.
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

### Acting

`Actor` in `src/components/Actor.tsx` is the same character with poses, expressions and looks on their own frames. The eyes move first, then the head, then the body, and each new pose gets a small crouch before it:

```tsx
<Actor id="hero" look={LOOKS.king} x={540} y={1760} scale={2.2}
  pose={[[0, "idle"], [wf(sc, "nothing"), "shrug"]]}
  expression={[[0, "smile"], [wf(sc, "nothing"), "worried"]]}
  gaze={[[0, [0.9, 0]], [wf(sc, "nothing") - 6, [0, 0]]]} />
```

In `gaze`, x is 1 the way the character faces and -1 behind it, and y is 1 for down and -1 for up. `[0, 0]` looks at the viewer.

### A planned camera

`cam` on `Rig` and `WideRig` is a list of keys: `[frame, x, y, zoom, frames to get there]`. The point x, y of the picture goes to the middle of the screen. The first key is where the camera starts:

```tsx
<Rig d={d} cam={[[0, 540, 1000, 1.45], [24, 540, 960, 1, 90]]} />           {/* pull back */}
<Rig d={d} cam={[[0, 540, 960, 1], [wf(sc, "gold"), 540, 1010, 1.35, 14]]} />  {/* jump in on a word */}
<Rig d={d} cam={[[0, 540, 960, 1]]} />                                      {/* hold still */}
```

A move of up to 24 frames lands fast. Longer moves start and stop gently. A sixth value sets another easing, such as `(t) => t` to follow someone who walks. Look at the first and last frame of every move for the edge of a set. [STYLE.md](../STYLE.md) says when to use which move, and the **CameraAndActing** composition shows them.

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

A sound effect, using any file name from `public/sfx` without `.mp3`:

```tsx
<Sfx at={wf(sc, "castle")} s="stamp_thud" v={0.5} />
```

A set:

Each set in `Sets.tsx` and `MoreSets.tsx` comes in three layers. Give each one to the matching camera plane, and stand the cast on the floor at about y 950 to 1010:

```tsx
<WideRig d={d}
  far={<Classroom pal={pal} layer="far" />}
  mid={<Classroom pal={pal} layer="mid" />}
  fore={<><Classroom pal={pal} layer="ground" /><Wv>{/* characters */}</Wv></>} />
```

In a vertical video, wrap each layer in `<WideStage focusX={960}>`. The **SetsVertical** gallery sheet shows how every set looks cropped that way.

### Falling things with real physics

`src/components/Physics.tsx` plays back falls that were simulated once with a physics engine, so they look the same in the Studio and in the render. Each has a sound with every collision in it. Start both on the same frame:

```tsx
const cash = cutAt(sc, "eight billion");
<MoneyRain at={cash} />                             {/* inside a Wv */}
<Sfx at={cash} s="fall_money" v={0.6} />
```

- `MoneyRain` fills the bottom of the wide frame.
- `MarbleSpill` pours marbles over a rock.
- `Trapdoor` drops most of a pile. Its doors open `FALLS.trapdoor.open` frames after it starts, so start it that many frames before the word: `at={wf(sc, "gone") - FALLS.trapdoor.open}`.

To change a fall or add one, edit `scripts/bake_physics.mjs`, then:

```
npm i --no-save @dimforge/rapier2d-compat@0.21.0
npm run physics
npm run physics:sounds
```

### Big moments

`src/components/Moments.tsx` has four, all shown in the **Moments** composition:

- `Combo`: an arcade "x4 COMBO" badge for a list that keeps growing. Use it once in a video, or it stops being funny. Pair each hit with the `combo_hit` sound.
- `BurstChart`: compound growth drawn from the real formula, which smashes out of the top of the blackboard. `burstFrame(at, dur, times)` gives the frame it breaks, for the shake and the sound. The curve is only right for steady growth, so check that your numbers are.
- `BeforeAfter`: wipes from one full picture to another. Frame both the same way.
- `ThroughDoor`: wrap a shot in it to end by walking through a doorway into the next one.

## 4. Check and render

```
npm run check
npm run dev
npm run build
```

`npm run check` finds type errors and style problems. `npm run check:voice` finds any timing word that is not in the voiceover. `npm run build` renders the Demo; change the composition name in `package.json` for your own. `python scripts/export_srt.py out/captions.srt` writes a subtitle file.

## Style tips

- Show one subject per shot, and make it big.
- Change something every 1.5 to 2.5 seconds: a cut, a new prop, or a transformation.
- Leave a title up long enough to read: about half a second, plus one second for every 25 letters.
- If the viewer sees something hit, land or open, let them hear it. Put the sound's loudest moment on the hit, not its start.
- Look for your longest shots. If one runs past five seconds with nothing new, split it on a spoken word.
- Go nearly silent just before the biggest moment.
- Give each shot the camera move it needs, and never the same one twice in a row. Hold still for a punchline.
- Let characters look with their eyes first, and never let two react on the same frame.
- Let heavy things land hard with a short shake. Light things pop and settle quickly.
- Bring the main subject in first, with details a few frames later.
- Change the sky and colours when the mood changes.
- On phones, keep important content inside x 70 to 920 and y 160 to 1580. App buttons cover the rest.
