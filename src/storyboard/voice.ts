/* =============================================================================
 * The voiceover of a storyboard. One recording holds the whole script. The
 * functions here find where each scene and each word is spoken, using only the
 * loudness of the recording and the script. `npm run voice` calls them.
 * ========================================================================== */

export interface VoiceWord {
  w: string;
  /** Start and end in seconds, counted from the start of the scene's audio. */
  s: number;
  e: number;
}
export interface SceneVoice {
  /** The text that was recorded. If the storyboard says something else now, the recording is out of date. */
  say: string;
  seconds: number;
  words: VoiceWord[];
}
export interface VoiceTrack {
  voice: string;
  scenes: Record<string, SceneVoice>;
}

/** Seconds of quiet before and after the voice in every scene. */
export const VOICE_LEAD = 0.3;
export const VOICE_TAIL = 0.6;

/** The folder in public/ that holds a storyboard's voice, made from its title. */
export const voiceFolder = (title: string) => {
  const slug = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  // Titles without Latin letters still need a name of their own.
  return `voice/${slug || `video-${[...title].map((c) => c.codePointAt(0)!.toString(36)).join("")}`}`;
};

/** A scene's recording, or null when there is none or its text has changed since. */
export const voiceOf = (scene: { id: string; say?: string }, track: VoiceTrack | null | undefined): SceneVoice | null => {
  const voice = track?.scenes[scene.id];
  return scene.say && voice?.say === scene.say ? voice : null;
};

/** A scene lasts as long as the storyboard says, or longer if the voice needs it. */
export const secondsWithVoice = (scene: { id: string; say?: string; duration: number }, track: VoiceTrack | null | undefined) => {
  const voice = voiceOf(scene, track);
  return voice ? Math.max(scene.duration, Math.ceil((VOICE_LEAD + voice.seconds + VOICE_TAIL) * 10) / 10) : scene.duration;
};

/* ------------------------------------------------------------------ listening */
/** The recording is measured in steps of a hundredth of a second. */
export const STEP = 0.01;

/** For every step: is somebody speaking? */
export const findSpeech = (samples: Int16Array, rate: number): boolean[] => {
  const size = Math.round(rate * STEP);
  const loudness = Array.from({ length: Math.floor(samples.length / size) }, (_, i) => {
    let sum = 0;
    for (let k = i * size; k < (i + 1) * size; k++) sum += samples[k] ** 2;
    return Math.sqrt(sum / size);
  });
  const loud = [...loudness].sort((a, b) => a - b)[Math.floor(loudness.length * 0.95)] ?? 0;
  return loudness.map((x) => x > loud * 0.03);
};

/** How long a word takes to say, roughly: its letters. Digits and the letters of "LED" are words of their own. */
const weight = (word: string) => {
  const spelled = /^[^\p{L}]*\p{Lu}{2,}[^\p{L}]*$/u.test(word);
  return [...word].reduce((sum, c) => sum + (/\d/.test(c) ? 4 : /[\p{L}%+=]/u.test(c) ? (spelled ? 3 : 1) : 0), 0) + 1;
};
const tokens = (text: string) => text.split(/\s+/).filter(Boolean);
const textWeight = (text: string) => tokens(text).reduce((sum, w) => sum + weight(w), 0);

const SHORTEST_PAUSE = 0.15 / STEP;

/** The pauses between the first and the last word. `spoken` counts the steps of speech before each. */
const findPauses = (speech: boolean[], shortest: number) => {
  const first = speech.indexOf(true);
  const last = speech.lastIndexOf(true) + 1;
  const pauses: Array<{ from: number; to: number; spoken: number }> = [];
  let spoken = 0;
  for (let i = first; i >= 0 && i < last; i++) {
    if (speech[i]) {
      spoken++;
      continue;
    }
    const from = i;
    while (!speech[i + 1]) i++;
    if (i + 1 - from >= shortest) pauses.push({ from, to: i + 1, spoken });
  }
  return { first, last, spoken, pauses };
};

/**
 * Cuts one recording into scenes. Scenes are separated by pauses, but there are pauses inside
 * scenes too. This picks the set of pauses that fits the length of each scene's text best,
 * and prefers long ones. Returns [first step, last step] for each scene.
 */
export const splitScenes = (speech: boolean[], texts: string[]): Array<[number, number]> => {
  const { first, last, spoken, pauses } = findPauses(speech, SHORTEST_PAUSE);
  if (first < 0) throw new Error("The recording is silent.");
  const cuts = texts.length - 1;
  if (pauses.length < cuts)
    throw new Error(
      `The recording has ${pauses.length} pauses, but ${texts.length} scenes need ${cuts}. Leave about a second of silence between scenes.`,
    );

  const all = texts.reduce((sum, t) => sum + textWeight(t), 0);
  const share = texts.map((t) => textWeight(t) / all);
  /** How badly a stretch of speech fits a scene: 0 is perfect. */
  const misfit = (scene: number, a: number, b: number) => (((b - a) / spoken - share[scene]) / share[scene]) ** 2;

  // best[p] is the cheapest way to end the current scene at pause p.
  let best = pauses.map((p) => ({ cost: misfit(0, 0, p.spoken), path: [] as number[] }));
  const reward = pauses.map((p) => 0.2 * Math.min(1.2, (p.to - p.from) * STEP));
  best = best.map((b, p) => ({ cost: b.cost - reward[p], path: [p] }));
  for (let scene = 1; scene < cuts; scene++) {
    best = pauses.map((pause, p) => {
      let win = { cost: Infinity, path: [] as number[] };
      for (let q = 0; q < p; q++) {
        const cost = best[q].cost + misfit(scene, pauses[q].spoken, pause.spoken) - reward[p];
        if (cost < win.cost) win = { cost, path: [...best[q].path, p] };
      }
      return win;
    });
  }
  const end =
    cuts === 0
      ? []
      : best
          .map((b, p) => ({ cost: b.cost + misfit(cuts, pauses[p].spoken, spoken), path: b.path }))
          .reduce((a, b) => (b.cost < a.cost ? b : a)).path;
  const chosen = end.map((p) => pauses[p]);
  return texts.map((_, i) => [i === 0 ? first : chosen[i - 1].to, i === cuts ? last : chosen[i].from]);
};

/**
 * Says when each word of a scene is spoken. Sentences are found by the pauses between them, and
 * commas by the pauses that are close to where they should be. The words in between are spread
 * over the moments when somebody speaks, so pauses never get a word.
 */
export const timeWords = (text: string, speech: boolean[]): VoiceWord[] => {
  const sentences = text.split(/(?<=[.?!]["')]?)\s+/).filter(Boolean);
  if (sentences.length < 2) return timeSentence(text, speech);
  try {
    return splitScenes(speech, sentences).flatMap(([from, to], i) => later(timeSentence(sentences[i], speech.slice(from, to)), from));
  } catch {
    return timeSentence(text, speech); // read without a pause between two sentences
  }
};

const round = (seconds: number) => Math.round(seconds * 100) / 100;

const later = (words: VoiceWord[], steps: number) =>
  words.map(({ w, s, e }) => ({ w, s: round(s + steps * STEP), e: round(e + steps * STEP) }));

/**
 * Matches the commas of a sentence with its pauses, all at once, and spreads the words in between.
 * A comma may go without a pause, because people often read straight past one.
 */
const timeSentence = (text: string, speech: boolean[]): VoiceWord[] => {
  const clauses = text.split(/(?<=[,;:]["')]?)\s+/);
  const { first, last, spoken, pauses } = findPauses(speech, 0.1 / STEP);
  const perWeight = spoken / textWeight(text);
  // Every place where a clause can end: [clauses before it, speech before it, where it stops, where the next one starts].
  type Stop = { clauses: number; spoken: number; from: number; to: number; cost: number; before: Stop | null };
  const start: Stop = { clauses: 0, spoken: 0, from: first, to: first, cost: 0, before: null };
  const stops: Stop[] = [start];
  const arrive = (stop: Omit<Stop, "cost" | "before">, reward: number) => {
    let best: Stop = { ...stop, cost: Infinity, before: null };
    for (const before of stops) {
      if (before.clauses >= stop.clauses || before.spoken >= stop.spoken) continue;
      const expected = textWeight(clauses.slice(before.clauses, stop.clauses).join(" ")) * perWeight * STEP;
      const cost = before.cost + ((stop.spoken - before.spoken) * STEP - expected) ** 2 / (expected + 0.3) - reward;
      if (cost < best.cost) best = { ...stop, cost, before };
    }
    return best;
  };
  for (let n = 1; n < clauses.length; n++) {
    const found = pauses.map((p) => arrive({ clauses: n, ...p }, 1.5 * Math.min(0.6, (p.to - p.from) * STEP)));
    stops.push(...found.filter((s) => s.before));
  }
  const words: VoiceWord[] = [];
  for (let stop = arrive({ clauses: clauses.length, spoken, from: last, to: last }, 0); stop.before; stop = stop.before)
    words.unshift(
      ...later(
        spreadWords(clauses.slice(stop.before.clauses, stop.clauses).join(" "), speech.slice(stop.before.to, stop.from)),
        stop.before.to,
      ),
    );
  return words;
};

const spreadWords = (text: string, speech: boolean[]): VoiceWord[] => {
  const spokenSteps = speech.flatMap((on, i) => (on ? [i] : []));
  const words = tokens(text);
  const all = textWeight(text);
  const at = (share: number) => spokenSteps[Math.min(spokenSteps.length - 1, Math.round(share * spokenSteps.length))] ?? 0;
  let done = 0;
  return words.map((w) => {
    const s = at(done / all);
    done += weight(w);
    const e = at(done / all);
    return { w, s: round(s * STEP), e: round(Math.max(e, s + 1) * STEP) };
  });
};

/* ------------------------------------------------------------------- captions */
const CUE_WORDS = 4;
const CUE_LETTERS = 22;

/** Groups words into short captions that break at punctuation and pauses. */
export const toCues = (words: VoiceWord[]) => {
  const groups: VoiceWord[][] = [];
  let group: VoiceWord[] = [];
  words.forEach((word, i) => {
    group.push(word);
    const next = words[i + 1];
    const letters = group.map((x) => x.w).join(" ").length;
    const full = !next || group.length >= CUE_WORDS || letters + 1 + next.w.length > CUE_LETTERS;
    if (full || /[.?!]$/.test(word.w) || (/[,;:]$/.test(word.w) && group.length >= 2) || next.s - word.e > 0.3) {
      groups.push(group);
      group = [];
    }
  });
  return groups.map((g, i) => {
    const end = g[g.length - 1].e;
    const next = groups[i + 1]?.[0].s ?? Infinity;
    return {
      startSec: g[0].s,
      endSec: Math.min(Math.max(end + 0.25, g[0].s + 0.4), next),
      text: g.map((x) => x.w).join(" "),
      words: g.map((x) => ({ ...x, h: /\d/.test(x.w) ? ("gold" as const) : ("" as const) })),
    };
  });
};
