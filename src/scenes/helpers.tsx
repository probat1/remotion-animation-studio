import React from "react";
import { AbsoluteFill } from "remotion";
import { FilmGrain, Vignette } from "../components/CameraRig";
import { Ambience, SceneEntry } from "../components/EditorialWipe";
import { ACT_PALETTES, C, Palette } from "../theme";
import { SceneTiming, sceneById } from "../timing";

const normW = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");

/** Scene-relative frame where the nth occurrence of `word` starts (measured from audio). */
export const wf = (sc: SceneTiming, word: string, nth = 1, offset = 0): number => {
  const target = normW(word);
  let k = 0;
  for (const w of sc.words) {
    if (normW(w.w) === target) {
      k++;
      if (k === nth) return w.f + offset;
    }
  }
  throw new Error(`Word "${word}" (#${nth}) not found in scene ${sc.id}`);
};

/** Scene-relative frame where the given multi-word phrase begins. */
export const pf = (sc: SceneTiming, phrase: string, offset = 0): number => {
  const parts = phrase.split(/\s+/).map(normW);
  for (let i = 0; i <= sc.words.length - parts.length; i++) {
    let ok = true;
    for (let j = 0; j < parts.length; j++) if (normW(sc.words[i + j].w) !== parts[j]) ok = false;
    if (ok) return sc.words[i].f + offset;
  }
  throw new Error(`Phrase "${phrase}" not found in scene ${sc.id}`);
};

/** Scene-relative end frame of the phrase's last word. */
export const pe = (sc: SceneTiming, phrase: string, offset = 0): number => {
  const parts = phrase.split(/\s+/).map(normW);
  for (let i = 0; i <= sc.words.length - parts.length; i++) {
    let ok = true;
    for (let j = 0; j < parts.length; j++) if (normW(sc.words[i + j].w) !== parts[j]) ok = false;
    if (ok) return sc.words[i + parts.length - 1].t + offset;
  }
  throw new Error(`Phrase "${phrase}" not found in scene ${sc.id}`);
};

/** Shot cut point: a few frames before the phrase so the picture leads the word. */
export const cutAt = (sc: SceneTiming, phrase: string, lead = 4) => Math.max(0, pf(sc, phrase) - lead);

export const useScene = (id: string) => {
  const sc = sceneById(id);
  const pal: Palette = ACT_PALETTES[sc.act];
  return { sc, pal, dur: sc.durationFrames };
};

export const SceneShell: React.FC<{
  sc: SceneTiming;
  entry?: "fade" | "diag" | "iris" | "dissolve" | "cut" | "blackout";
  entryFrames?: number;
  entryColor?: string;
  ambience?: Array<{ s: string; v?: number; from?: number; to?: number }>;
  grain?: number;
  vignette?: number;
  children: React.ReactNode;
}> = ({ sc, entry = "cut", entryFrames, entryColor, ambience = [], grain = 0.07, vignette = 0.6, children }) => (
  <AbsoluteFill style={{ background: C.stage, overflow: "hidden" }}>
    {children}
    <Vignette strength={vignette} />
    <FilmGrain opacity={grain} />
    <SceneEntry kind={entry} frames={entryFrames} color={entryColor} />
    {ambience.map((a, i) => {
      const from = a.from ?? 0;
      const to = a.to ?? sc.durationFrames;
      return <Ambience key={i} s={a.s} v={a.v ?? 0.22} from={from} dur={to - from} />;
    })}
  </AbsoluteFill>
);
