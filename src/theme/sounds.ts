/* Which sound plays when. Names are files in public/sfx, volumes are 0 to 1. */
export const SOUNDS = {
  title: { s: "stamp_thud", v: 0.45 },
  heading: { s: "whoosh_soft", v: 0.35 },
  visual: { s: "pop", v: 0.4 },
  item: { s: "pop", v: 0.32 },
  arrow: { s: "swoosh_bright", v: 0.22 },
  versus: { s: "stamp_thud", v: 0.45 },
  outro: { s: "chime", v: 0.4 },
  flash: { s: "whoosh", v: 0.32 },
  wipe: { s: "whoosh", v: 0.32 },
  iris: { s: "swoosh_bright", v: 0.3 },
} as const;
export const MUSIC = { file: "music.mp3", volume: 0.32, /** While there is a voiceover. */ underVoice: 0.09 } as const;
