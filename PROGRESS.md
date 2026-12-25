# Progress

Read this first if you are picking up the work in a new chat.

## Goal

Someone links this repo to an AI agent, pastes a storyboard, and gets a Remotion video in one fixed style.

## Done

- [x] Stage 1: `npm run check` works on a fresh clone, MIT licence, author, unused packages removed
- [x] Stage 2: the style lives in `src/theme/`, `STYLE.md` explains it, `npm run check` keeps them equal
- [x] Stage 3: storyboard format in `src/storyboard/schema.ts`, checked by `npm run validate`
- [x] Stage 4: six scenes in `src/scenes/` and the `Storyboard` composition, which works out its own length
- [x] Stage 5: `examples/led-resistor.json` and `examples/coffee.json`; stills of every scene looked at in both formats, also with the longest text the format allows
- [x] Stage 6: `AGENTS.md`, `docs/STORYBOARD.md`, README and demo GIF
- [x] Stage 7: `npm run check` passes on a fresh clone; `examples/led-resistor.json` rendered in full (40 seconds) and looked at

- [x] Sound effects rebuilt so that bass no longer cancels out on phone speakers
- [x] `storyboard-kit` merged into `main`
- [x] Planned camera (`cam` on `Rig`) and characters that act (`Actor`), with rules in `STYLE.md` and the `CameraAndActing` composition

- [x] Voiceover for storyboards: `say` in a scene, `npm run voice`, captions, and scenes that stretch to fit
- [x] Sound effects stored as MP3 (48 MB to 5 MB), tests, and a GitHub check on every push

## Next

- [ ] A demo video with sound at the top of the README
- [ ] Add topics on the GitHub page

## Good to know

- `npm run dev` loads `scripts/local_only.cjs`, because the Studio has no password and would otherwise be open to the whole Wi-Fi.
- Sound scripts write WAV files. `npm run sfx:pack` turns them into the MP3s that the videos play.
- Word times in a storyboard voiceover are estimated from pauses and word length. Scene cuts are exact.
- The music is an 18.9 second loop. For a longer tune, change `scripts/build_music.py`.
