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

## Next

- [ ] Add the description and topics on the GitHub page

## Good to know

- The music is an 18.9 second loop. For a longer tune, change `scripts/build_music.py`.
