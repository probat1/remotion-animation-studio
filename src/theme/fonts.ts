import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadSpecialElite } from "@remotion/google-fonts/SpecialElite";
import { loadFont as loadVT323 } from "@remotion/google-fonts/VT323";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";

/* Every font comes from Google Fonts under an open licence (see CREDITS.md). */
export const FONTS = {
  display: loadAnton().fontFamily,
  body: loadInter("normal", { weights: ["400", "600", "800", "900"], subsets: ["latin"] }).fontFamily,
  serif: loadPlayfair("normal", { weights: ["700", "900"], subsets: ["latin"] }).fontFamily,
  type: loadSpecialElite().fontFamily,
  crt: loadVT323().fontFamily,
  hand: loadCaveat("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily,
};
