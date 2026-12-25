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

## Next

- [ ] The owner looks at the video and the README, then says when to push
- [ ] The owner decides about the sound files below

## Good to know

- Work happens on the branch `storyboard-kit`. Nothing is pushed yet.
- Uncommitted on purpose: new versions of the files in `public/sfx`, plus `scripts/build_music.py` and `scripts/sfx_everyday.py`. They stop bass cancelling out on phone speakers. The owner has not decided whether to commit them (about 30 MB), so stage files by name and never use `git add -A`.
