# Instructions for AI assistants

This repo is a toolkit for making animated videos with Remotion. Read [docs/GUIDE.md](docs/GUIDE.md) before building a video. `src/Demo.tsx` (vertical) and `src/DemoWide.tsx` (wide, for long-form videos) are small working examples, `src/MomentsDemo.tsx` shows the physics and big reveals, and the `Gallery` compositions show every asset.

## Rules

- Reuse the characters, sets, props and sounds here before drawing new ones.
- Give every video its own cast. Pick people with `cast("judge", "my-video-name")`, not `LOOKS.judge`, so two videos do not share the same faces.
- Build the audio first. Tie cuts and animation to spoken words with the helpers in `src/scenes/helpers.tsx`; do not hard-code frame numbers for them.
- Do not edit `src/timing.ts` or `src/captions.ts`. `npm run audio` generates them.
- Drive all motion from `useCurrentFrame()`. Do not use CSS transitions, CSS animations, timers or `Math.random()`; use Remotion's `random("seed")`.
- Things that fall or bounce use the baked physics in `src/components/Physics.tsx`. Do not run a physics engine while rendering.
- Clamp `interpolate()` unless a loop is intended.
- Avoid animated `drop-shadow` and full-screen blur filters. They make rendering very slow.
- Check names, dates and numbers against real sources.
- Run `npm run check`, then look at every scene in `npm run dev`. Ask before rendering the full video.
- Never commit API keys, voice audio or rendered videos.
