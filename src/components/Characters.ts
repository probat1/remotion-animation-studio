import { random } from "remotion";
import type { HairStyle, Look } from "./PuppetCharacter";
import { Species, shade } from "./Wardrobe";

/* =============================================================================
 * Every ready-made character. Use them as LOOKS.judge4, or let cast("judge",
 * "my-video") pick one, so that each video gets its own faces.
 * ========================================================================== */
/* ------------------------------------------------------------ colour tables */
/** [skin, skin shadow] */
export const SKINS = {
  porcelain: ["#F7D9C4", "#E0B49A"], fair: ["#F3CDB0", "#DDAA8A"], light: ["#F1C6A3", "#D9A07E"], golden: ["#E9BC8B", "#C79560"], tan: ["#E0AC82", "#BF855E"],
  olive: ["#D09B70", "#AE7950"], brown: ["#B97A4E", "#965D37"], deep: ["#8E5A38", "#704426"], ebony: ["#6E442B", "#52301D"],
} as const;
export type SkinName = keyof typeof SKINS;
export const HAIRS = { black: "#1E1512", brown: "#4A2E1C", chestnut: "#7A4526", auburn: "#A8482A", ginger: "#D8662E", blonde: "#DDB060", sand: "#B98A4E", grey: "#A8A29A", silver: "#D6D2CA", white: "#F1EEE6" } as const;
export type HairName = keyof typeof HAIRS;

/** Short way to write a character: skin, hair colour, hairstyle, top colour, bottom colour, then anything else. */
const person = (skin: SkinName, hair: HairName | `#${string}`, hairStyle: HairStyle, top: string, bottom: string, rest: Partial<Look> = {}): Look => ({
  skin: SKINS[skin][0], skinShade: SKINS[skin][1], hair: hair in HAIRS ? HAIRS[hair as HairName] : hair, hairStyle,
  top, topShade: shade(top, 0.8), bottom, bottomStyle: "pants", shoes: "#24201E", ...rest,
});
const suit = (c: string) => ({ color: c, shade: shade(c, 0.78) });

/* ------------------------------------------------------------ modern people */
export const MODERN: Record<string, Look> = {
  suit: {
    skin: "#F1C6A3", skinShade: "#D9A07E", hair: "#3A2418", hairStyle: "wavy",
    top: "#E9DCC2", topShade: "#CDBE9F", bottom: "#4A3A30", bottomStyle: "flares", shoes: "#24160F",
    jacket: { color: "#6B4A33", shade: "#563A27" }, tie: "#8C2F2B",
  },
  casual: {
    skin: "#F1C6A3", skinShade: "#D9A07E", hair: "#3A2418", hairStyle: "wavy",
    top: "#C9A36B", topShade: "#AD8752", bottom: "#3B4A66", bottomStyle: "flares", shoes: "#2A1A12",
  },
  jumpsuit: {
    skin: "#EDC0A0", skinShade: "#D49C7A", hair: "#3A2418", hairStyle: "wavy",
    top: "#D9792E", topShade: "#B8611F", bottom: "#D9792E", bottomStyle: "pants", shoes: "#3A2A20",
  },
  detective: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#6B5340", hairStyle: "short",
    top: "#EEF0F2", topShade: "#CDD2D8", bottom: "#3A3F4A", bottomStyle: "pants", shoes: "#1A1A1E",
    tie: "#2F4E7A", mustache: true,
  },
  detective2: {
    skin: "#C98E6A", skinShade: "#A8724F", hair: "#1E1510", hairStyle: "short",
    top: "#DCE3EA", topShade: "#B9C4CF", bottom: "#47402F", bottomStyle: "pants", shoes: "#1A1A1E",
    jacket: { color: "#6E6250", shade: "#584D3E" }, tie: "#7A2F2F", glasses: true,
  },
  cop: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#3B2A20", hairStyle: "short",
    top: "#2C3F66", topShade: "#223152", bottom: "#1E2A44", bottomStyle: "pants", shoes: "#0E0E12",
    hat: "police", hatColor: "#1B2640", badge: true, tie: "#111827",
  },
  trooper: {
    skin: "#F1C6A3", skinShade: "#D9A07E", hair: "#5A4030", hairStyle: "short",
    top: "#C8B48A", topShade: "#AB9670", bottom: "#4B4A3C", bottomStyle: "pants", shoes: "#0E0E12",
    hat: "trooper", hatColor: "#6B5A3A", badge: true, tie: "#3B2F22", mustache: true,
  },
  guard: {
    skin: "#D9A57F", skinShade: "#B88560", hair: "#2A2420", hairStyle: "short",
    top: "#5D6B57", topShade: "#4A5645", bottom: "#3D463A", bottomStyle: "pants", shoes: "#0E0E12",
    hat: "police", hatColor: "#2F382C", badge: true,
  },
  womanA: {
    skin: "#F3CDB0", skinShade: "#DDAA8A", hair: "#5A3A22", hairStyle: "long",
    top: "#E58F6A", topShade: "#C9724F", bottom: "#3F5A8A", bottomStyle: "flares", shoes: "#3A2A20",
  },
  womanB: {
    skin: "#EFC4A2", skinShade: "#D5A07D", hair: "#2B1C14", hairStyle: "long",
    top: "#7FA67A", topShade: "#64895F", bottom: "#6B4A33", bottomStyle: "skirt", shoes: "#2A1A12",
  },
  womanC: {
    skin: "#C98E6A", skinShade: "#A8724F", hair: "#1A120E", hairStyle: "curly",
    top: "#F2C14E", topShade: "#D6A535", bottom: "#4A3A5A", bottomStyle: "flares", shoes: "#2A1A12",
  },
  womanD: {
    skin: "#F3CDB0", skinShade: "#DDAA8A", hair: "#B98A4E", hairStyle: "bob",
    top: "#B7C9E2", topShade: "#97ABC8", bottom: "#4C5568", bottomStyle: "pants", shoes: "#2A2A30",
  },
  womanE: {
    skin: "#F3CDB0", skinShade: "#DDAA8A", hair: "#8A5A2E", hairStyle: "long",
    top: "#C0617A", topShade: "#A04C62", bottom: "#3B4A66", bottomStyle: "flares", shoes: "#2A1A12",
  },
  judge: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#BDB5AA", hairStyle: "bald",
    top: "#16161C", topShade: "#0B0B10", bottom: "#16161C", bottomStyle: "robe", shoes: "#0B0B10", glasses: true,
  },
  politician: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#7A7068", hairStyle: "short",
    top: "#EEF0F2", topShade: "#CDD2D8", bottom: "#2F3542", bottomStyle: "pants", shoes: "#111111",
    jacket: { color: "#2F3542", shade: "#232833" }, tie: "#9C2A2A",
  },
  scientist: {
    skin: "#8E5A38", skinShade: "#704426", hair: "#17110E", hairStyle: "curly", glasses: true,
    top: "#7FB0D6", topShade: "#5F90B6", bottom: "#33415C", bottomStyle: "pants", shoes: "#1A1A1E", jacket: { color: "#F4F6F8", shade: "#CBD3DB" },
  },
  tourist: {
    skin: "#F3CDB0", skinShade: "#DDAA8A", hair: "#B98A4E", hairStyle: "short",
    top: "#E8604C", topShade: "#C44A38", bottom: "#4F6E8C", bottomStyle: "pants", shoes: "#F3EBD8", outfit: "tunic", trim: "#FFD166",
  },
  // law: eight judges, five lawyers
  judge2: person("deep", "black", "bun", "#1C1C26", "#1C1C26", { bottomStyle: "robe", outfit: "judgeRobe", trim: "#2C2C3A", extras: ["pearls", "earrings"], lashes: true, lips: "#A83A4A", face: "heart" }),
  judge3: person("porcelain", "white", "wig", "#A8242E", "#A8242E", { bottomStyle: "robe", outfit: "judgeRobe", trim: "#F4EDE0", extras: ["jabot", "wrinkles"], face: "long", nose: "hooked" }),
  judge4: person("fair", "ginger", "bangs", "#23263C", "#23263C", { bottomStyle: "robe", outfit: "judgeRobe", trim: "#4A3C7A", extras: ["jabot", "freckles"], glasses: true, glassesStyle: "cat", lashes: true, lips: "#C2485A" }),
  judge5: person("brown", "grey", "receding", "#18181F", "#18181F", { bottomStyle: "robe", outfit: "judgeRobe", trim: "#8E1D2F", beard: "#B8B2A8", face: "square", nose: "wide", build: "heavy", extras: ["wrinkles"] }),
  judge6: person("golden", "black", "sidePart", "#20222C", "#20222C", { bottomStyle: "robe", outfit: "judgeRobe", trim: "#34465E", glasses: true, glassesStyle: "round", build: "slim", face: "long", tie: "#34465E" }),
  judge7: person("light", "silver", "bob", "#1A1A24", "#1A1A24", { bottomStyle: "robe", outfit: "judgeRobe", trim: "#D9A441", extras: ["jabot", "earrings", "wrinkles"], face: "round", lashes: true, lips: "#B8505A" }),
  judge8: person("olive", "white", "bald", "#2A1A2E", "#2A1A2E", { bottomStyle: "robe", outfit: "judgeRobe", trim: "#6A3A7A", mustache: true, mustacheStyle: "walrus", face: "jowly", nose: "big", build: "heavy", extras: ["monocle"] }),
  lawyer: person("deep", "black", "flattop", "#F4F4F6", "#23283A", { jacket: suit("#23283A"), tie: "#D9A441", hold: "briefcase", face: "square" }),
  lawyer2: person("fair", "blonde", "ponytail", "#F4E8E8", "#4A3A5A", { jacket: suit("#5A4470"), extras: ["pearls"], lashes: true, lips: "#C2485A", bottomStyle: "skirt", hold: "binder" }),
  lawyer3: person("golden", "black", "undercut", "#E8EEF6", "#5A5E6A", { jacket: suit("#7A808E"), tie: "#2F6FB0", glasses: true, build: "slim" }),
  lawyer4: person("tan", "chestnut", "waves", "#FFFFFF", "#8E2F3A", { jacket: suit("#A83A48"), lashes: true, lips: "#8E1D2F", extras: ["earrings", "necklace"], accent: "#2F8FB0", face: "heart" }),
  lawyer5: person("light", "grey", "combover", "#F2E8D2", "#6B5A3E", { jacket: suit("#8A7448"), tie: "#A8242E", face: "jowly", nose: "big", build: "heavy", extras: ["mole"] }),
  courtArtist: person("porcelain", "auburn", "pixie", "#E8A23C", "#3B4A66", { outfit: "apron", trim: "#F0E4CC", extras: ["earrings"], glasses: true, glassesStyle: "round", hold: "palette" }),
  jurorMan: person("brown", "black", "buzz", "#6A8E5A", "#4A4238", { outfit: "turtleneck", extras: ["stubble"], face: "round" }),
  jurorWoman: person("light", "sand", "bob", "#D87A8E", "#4C5568", { lashes: true, face: "round", extras: ["necklace"], accent: "#F4C64E" }),
  bailiff: person("ebony", "black", "bald", "#8A7A5A", "#4B4232", { badge: true, tie: "#33291C", build: "broad", mustache: true, face: "square" }),

  // police, crime and rescue
  detective3: person("ebony", "black", "dreads", "#E8E2D2", "#4A4030", { jacket: suit("#7A6246"), tie: "#2F5A4A", extras: ["stubble"], hold: "paper" }),
  detective4: person("fair", "auburn", "waves", "#DCE6EC", "#2F3A4A", { jacket: suit("#33475E"), lashes: true, lips: "#B8485A", extras: ["lanyard"], accent: "#2F6FB0", hold: "phone" }),
  detective5: person("golden", "grey", "sidePart", "#F0EAD8", "#5E5346", { outfit: "coat", cape: "#C2A06C", trim: "#8E6E40", hat: "bowler", hatColor: "#5A4632", extras: ["wrinkles", "pipe"] }),
  sleuth: person("light", "brown", "short", "#E8DCC0", "#5A4A38", { outfit: "poncho", cape: "#A8845A", trim: "#6E5030", hat: "deerstalker", extras: ["pipe"], face: "long", nose: "hooked", hold: "magnifier", build: "slim" }),
  cop2: person("deep", "black", "bun", "#35507E", "#22304E", { hat: "police", hatColor: "#22304E", badge: true, tie: "#141C2E", lashes: true, lips: "#A04050" }),
  cop3: person("golden", "black", "undercut", "#2A3246", "#1C2230", { outfit: "vest", trim: "#1A1E2A", badge: true, hat: "baseball", hatColor: "#1C2438", build: "slim" }),
  cop4: person("fair", "ginger", "short", "#4A6FA0", "#24304A", { hat: "police", hatColor: "#24304A", badge: true, tie: "#1C2434", build: "heavy", face: "jowly", mustache: true, mustacheStyle: "walrus", extras: ["freckles"] }),
  securityGuard: person("olive", "brown", "receding", "#EDEFF2", "#23283A", { hat: "baseball", hatColor: "#23283A", tie: "#23283A", extras: ["lanyard", "stubble"], accent: "#C8344A", build: "broad" }),
  agent: person("brown", "black", "buzz", "#F4F4F6", "#16181E", { jacket: suit("#1C1E26"), tie: "#16181E", extras: ["headset"], face: "square", build: "broad" }),
  prisoner: person("tan", "brown", "buzz", "#F2EEE4", "#F2EEE4", { outfit: "stripes", trim: "#2B2E3A", extras: ["stubble", "scar"], hat: "none", nose: "big" }),
  burglar: person("light", "brown", "short", "#2A2C34", "#3A3E4A", { outfit: "stripes", trim: "#E8E4DA", hat: "beanie", hatColor: "#24262E", extras: ["stubble", "bandit"], hold: "coinbag" }),
  firefighter: person("tan", "chestnut", "short", "#D9A03C", "#C08A2C", { outfit: "hiVis", trim: "#C8782A", hat: "fireHelmet", mustache: true, build: "broad" }),
  firefighter2: person("ebony", "black", "bun", "#3A3E4A", "#33363F", { outfit: "hiVis", trim: "#4A4E58", hat: "fireHelmet", hatColor: "#F4B72E", lashes: true, lips: "#8E3A44" }),
  paramedic: person("brown", "black", "ponytail", "#2F7A5A", "#24503C", { outfit: "hiVis", trim: "#4FA86A", extras: ["stethoscope", "redCross"], lashes: true, lips: "#A04048", hold: "medkit" }),
  soldier: person("tan", "brown", "buzz", "#6B7548", "#5A6240", { hat: "armyHelmet", outfit: "vest", trim: "#4E5634", extras: ["backpack", "stubble"], face: "square" }),
  soldier2: person("deep", "black", "bun", "#7A8254", "#5E6640", { hat: "beret", hatColor: "#3A4A2E", extras: ["medals"], lashes: true, tie: "#4A5232" }),
  general: person("light", "silver", "short", "#4E5A3C", "#3E482F", { jacket: suit("#5E6A46"), tie: "#2B3220", hat: "police", hatColor: "#3E482F", extras: ["medals", "wrinkles"], mustache: true, mustacheStyle: "handlebar", face: "square", build: "broad" }),
  pilot: person("fair", "chestnut", "sidePart", "#F4F6F8", "#22304E", { jacket: suit("#22304E"), tie: "#141C2E", hat: "police", hatColor: "#F0F2F4", badge: true }),
  aviator: person("tan", "brown", "wavy", "#E8DCC0", "#6B5A3E", { outfit: "bomber", trim: "#5E3A22", jacket: suit("#8A5A34"), hat: "aviator", extras: ["scarf"], accent: "#F0E8D8" }),
  shipCaptain: person("light", "white", "short", "#F4F6F8", "#22304E", { jacket: suit("#263A5E"), hat: "police", hatColor: "#F4F6F8", beard: "#EDE9E0", extras: ["pipe", "wrinkles"], build: "heavy", face: "round" }),

  // medicine and science
  doctor: person("golden", "black", "sidePart", "#8FC0DE", "#3A4660", { outfit: "labcoat", extras: ["stethoscope"], trim: "#2F6FB0", hold: "clipboard" }),
  doctor2: person("ebony", "black", "braids", "#E8788C", "#4A4668", { outfit: "labcoat", extras: ["stethoscope", "earrings"], trim: "#C8344A", lashes: true, lips: "#A03A4C" }),
  doctor3: person("fair", "white", "receding", "#D9CDB4", "#5E5346", { outfit: "labcoat", extras: ["stethoscope", "wrinkles"], tie: "#6A3A7A", glasses: true, glassesStyle: "round", mustache: true, mustacheStyle: "walrus", face: "long" }),
  surgeon: person("brown", "black", "short", "#4FA8A2", "#4FA8A2", { outfit: "scrubs", hat: "surgical", face: "square" }),
  nurse: person("light", "chestnut", "bun", "#8AC0E8", "#8AC0E8", { outfit: "scrubs", hat: "nurse", extras: ["redCross"], lashes: true, lips: "#C85A6A", face: "round" }),
  nurse2: person("deep", "black", "buzz", "#6A78B8", "#6A78B8", { outfit: "scrubs", extras: ["stethoscope", "lanyard"], accent: "#F4C64E", build: "broad" }),
  dentist: person("olive", "brown", "curly", "#B8E0D8", "#4A6A78", { outfit: "labcoat", trim: "#2FA08E", glasses: true, extras: ["earrings"], lashes: true, lips: "#B8505A" }),
  scientist2: person("porcelain", "ginger", "bangs", "#6A4A8A", "#33323E", { outfit: "labcoat", trim: "#8E5AC8", glasses: true, glassesStyle: "round", lashes: true, extras: ["freckles"], hold: "flask" }),
  madScientist: person("fair", "white", "spiky", "#7FB04E", "#3A3440", { outfit: "labcoat", trim: "#C8344A", glasses: true, glassesStyle: "round", face: "long", nose: "pointed", build: "slim", hold: "flask" }),
  professor: person("tan", "grey", "afro", "#C8B48A", "#5A4636", { outfit: "vest", trim: "#7A3A2E", extras: ["bowtie", "wrinkles"], accent: "#C8344A", glasses: true, hold: "books" }),
  astronaut: person("brown", "black", "short", "#EEF2F6", "#EEF2F6", { outfit: "spacesuit", hat: "astronaut", trim: "#E8842E", shoes: "#8792A0", extras: ["backpack"] }),
  astronaut2: person("fair", "blonde", "pixie", "#E8842E", "#E8842E", { outfit: "spacesuit", hat: "astronaut", hatColor: "#2F6FB0", trim: "#2F6FB0", shoes: "#4A4A56", lashes: true }),

  // work and school
  teacher: person("light", "chestnut", "bun", "#E8B04A", "#4A5A7A", { outfit: "turtleneck", glasses: true, glassesStyle: "cat", extras: ["necklace"], lashes: true, lips: "#C2485A", hold: "books" }),
  teacher2: person("deep", "black", "receding", "#F0EAD8", "#5E4A38", { outfit: "vest", trim: "#4A7A5A", tie: "#A8482A", glasses: true, beard: "#2A1F1A" }),
  student: person("golden", "black", "bowl", "#E8604C", "#3B5A8A", { outfit: "hoodie", extras: ["backpack"], shoes: "#F2F2F2", build: "slim" }),
  student2: person("brown", "black", "twinBuns", "#8E6AC8", "#33323E", { outfit: "hoodie", extras: ["backpack"], shoes: "#F2C14E", lashes: true, glasses: true, glassesStyle: "round" }),
  graduate: person("olive", "brown", "waves", "#23263A", "#23263A", { bottomStyle: "robe", hat: "graduate", outfit: "judgeRobe", trim: "#C8344A", extras: ["medal"], accent: "#2F6FB0", lashes: true, lips: "#B8485A", hold: "diploma" }),
  businesswoman: person("ebony", "black", "pixie", "#F6F0E4", "#2F6F73", { jacket: suit("#3A8A8E"), extras: ["earrings", "necklace"], accent: "#F4C64E", lashes: true, lips: "#C2485A", hold: "tablet" }),
  businessman: person("light", "blonde", "pompadour", "#DCE8F4", "#33405E", { jacket: suit("#3E5078"), tie: "#E8842E", hold: "coffee" }),
  tycoon: person("fair", "white", "bald", "#F4F0E6", "#2A2A34", { outfit: "tuxedo", jacket: suit("#2A2A34"), trim: "#C8344A", hat: "topper", hatColor: "#24242E", extras: ["monocle"], mustache: true, mustacheStyle: "walrus", face: "jowly", build: "heavy", hold: "coinbag" }),
  officeWorker: person("tan", "brown", "combover", "#CFE0D4", "#6B6250", { tie: "#5A7A4A", extras: ["lanyard"], accent: "#2F6FB0", glasses: true, hold: "coffee" }),
  reporter: person("light", "black", "bob", "#C8344A", "#2A2E3E", { jacket: suit("#D8485A"), extras: ["earrings"], lashes: true, lips: "#A8242E", hold: "microphone" }),
  reporter2: person("brown", "black", "flattop", "#EAF0F4", "#5A5346", { outfit: "coat", cape: "#B89868", trim: "#8E7040", extras: ["lanyard"], accent: "#E8842E", hold: "microphone" }),
  photographer: person("porcelain", "sand", "topknot", "#5E6A5A", "#3A3E4A", { outfit: "vest", trim: "#C2A878", extras: ["camera"], beard: "#A8783E" }),
  influencer: person("tan", "#E878B0", "waves", "#FFD166", "#F4F0F4", { extras: ["earrings", "freckles"], lashes: true, lips: "#E8487A", hold: "smartphone", sleeves: "short", bottomStyle: "flares" }),
  programmer: person("deep", "black", "afro", "#3A4A5E", "#2A2E3A", { outfit: "hoodie", glasses: true, extras: ["headset"], hold: "laptop" }),
  gamer: person("fair", "#3FA7D6", "spiky", "#2B2E3E", "#4A4E6A", { outfit: "hoodie", hat: "headphones", trim: "#F25F8C", hold: "gamepad" }),
  mechanic: person("olive", "black", "short", "#4A6E9A", "#4A6E9A", { hat: "baseball", hatColor: "#C8344A", extras: ["stubble"], hold: "wrench", face: "square" }),
  builder: person("tan", "sand", "short", "#E8E4DA", "#4F6E8C", { outfit: "hiVis", trim: "#F28A2E", hat: "hardhat", mustache: true, build: "broad", hold: "hammer" }),
  builder2: person("brown", "black", "ponytail", "#5E7A9A", "#4A4238", { outfit: "hiVis", trim: "#C8DC3E", hat: "hardhat", hatColor: "#F4F4F6", lashes: true, hold: "clipboard" }),
  plumber: person("light", "brown", "short", "#C2D6E4", "#5A7AA8", { outfit: "overalls", hat: "cap", hatColor: "#5A7AA8", mustache: true, build: "heavy", face: "round", nose: "big", hold: "wrench" }),
  farmer2: person("fair", "blonde", "braids", "#D8574A", "#5A7AA0", { outfit: "overalls", hat: "straw", trim: "#2FA06A", extras: ["freckles"], lashes: true, hold: "pitchfork" }),
  gardener: person("golden", "grey", "bun", "#8EB87A", "#5E7A9A", { outfit: "overalls", hat: "straw", extras: ["wrinkles"], hold: "wateringCan", trim: "#F28AA0" }),
  mailCarrier: person("ebony", "black", "short", "#7FA8D0", "#3A4E70", { hat: "baseball", hatColor: "#3A4E70", extras: ["satchel"], hold: "letter" }),
  chef: person("light", "brown", "short", "#F6F6F4", "#5A5E6A", { outfit: "chefJacket", trim: "#C8344A", hat: "chef", mustache: true, mustacheStyle: "handlebar", face: "round", build: "heavy", hold: "ladle" }),
  chef2: person("golden", "black", "bun", "#33363F", "#24262E", { outfit: "chefJacket", trim: "#F4C64E", hat: "chef", lashes: true, hold: "pan" }),
  waiter: person("olive", "black", "sidePart", "#F4F4F6", "#1E2028", { outfit: "vest", trim: "#24262E", extras: ["bowtie"], accent: "#1E2028", mustache: true, build: "slim", hold: "tray" }),
  barista: person("brown", "auburn", "pixie", "#5E8A6A", "#3A3E4A", { outfit: "apron", trim: "#4A3428", extras: ["earrings"], lashes: true, sleeves: "short", hold: "coffee" }),
  butcher: person("porcelain", "ginger", "receding", "#E8E0D8", "#4A4A56", { outfit: "apron", trim: "#D8574A", beard: "#D8662E", build: "heavy", face: "jowly" }),
  painter: person("tan", "chestnut", "curly", "#5A88B0", "#3A4660", { outfit: "apron", trim: "#F0E4CC", hat: "beret", extras: ["mole"], mustache: true, mustacheStyle: "handlebar", hold: "palette" }),
  musician: person("ebony", "black", "dreads", "#C8344A", "#2A2E3E", { outfit: "bomber", trim: "#24242E", jacket: suit("#5A2E6A"), hold: "guitar" }),
  rocker: person("porcelain", "#D8344A", "mohawk", "#24242E", "#33333E", { outfit: "bomber", trim: "#8792A0", jacket: suit("#24242E"), extras: ["earrings", "scar"], hold: "guitar" }),
  singer: person("deep", "black", "beehive", "#E8485E", "#E8485E", { outfit: "gown", bottomStyle: "skirt", trim: "#F4C64E", extras: ["earrings", "pearls"], lashes: true, lips: "#C8243E", sleeves: "none", hold: "microphone" }),
  magician: person("fair", "black", "pompadour", "#F4F4F6", "#1E1C26", { outfit: "tuxedo", jacket: suit("#24222E"), trim: "#C8344A", hat: "topper", hatColor: "#1E1C26", cape: "#7A1E2E", mustache: true, mustacheStyle: "handlebar", face: "long", hold: "wand" }),
  clown: person("porcelain", "#F2703A", "afro", "#F4C64E", "#4FB0D6", { outfit: "stripes", trim: "#E8485E", extras: ["clownNose", "bowtie"], accent: "#8E5AC8", shoes: "#E8485E", hold: "balloon", build: "heavy" }),
  spaceTourist: person("olive", "silver", "bob", "#F25F8C", "#5A5E8A", { outfit: "spacesuit", hat: "astronaut", hatColor: "#8E5AC8", trim: "#8E5AC8", extras: ["earrings"], lashes: true, lips: "#C2485A" }),

  // sport
  athlete: person("ebony", "black", "flattop", "#2F8FB0", "#1E4A6A", { outfit: "jersey", trim: "#F4C64E", sleeves: "none", shoes: "#F2F2F2", build: "slim", hold: "basketball" }),
  footballer: person("olive", "brown", "undercut", "#C8344A", "#F2F2F2", { outfit: "jersey", trim: "#FFFFFF", sleeves: "short", shoes: "#F4C64E", hold: "ball" }),
  runner: person("deep", "black", "ponytail", "#F2703A", "#2B2E3E", { outfit: "jersey", trim: "#FFFFFF", hat: "sweatband", hatColor: "#F4C64E", sleeves: "none", shoes: "#4FE0C0", lashes: true, extras: ["medal"], accent: "#2F6FB0" }),
  coach: person("light", "grey", "short", "#2F7A4C", "#24503A", { outfit: "bomber", trim: "#F4F4F6", jacket: suit("#2F7A4C"), hat: "baseball", hatColor: "#2F7A4C", extras: ["whistle", "wrinkles"], build: "heavy", face: "jowly", hold: "clipboard" }),
  boxer: person("tan", "black", "buzz", "#E0AC82", "#C8344A", { sleeves: "none", extras: ["bandage"], nose: "wide", build: "broad", hold: "boxingGlove", holdL: "boxingGlove", face: "square" }),
  cyclist: person("golden", "black", "short", "#C8DC3E", "#24262E", { outfit: "jersey", trim: "#24262E", hat: "bikeHelmet", build: "slim", sleeves: "short", shoes: "#F2F2F2" }),

  // everyday people, all ages
  teen: person("fair", "sand", "bangs", "#6AB0A8", "#5A6A9A", { outfit: "hoodie", extras: ["freckles"], lashes: true, build: "slim", shoes: "#F2F2F2", hold: "smartphone" }),
  teen2: person("ebony", "black", "dreads", "#F4B72E", "#3A4A6A", { outfit: "hoodie", hat: "headphones", trim: "#2F6FB0", build: "slim", shoes: "#F2F2F2" }),
  hipster: person("light", "auburn", "undercut", "#B8543C", "#3A4660", { outfit: "stripes", trim: "#8E3A28", beard: "#A8482A", glasses: true, hold: "coffee" }),
  punkGirl: person("porcelain", "#8E5AC8", "undercut", "#24242E", "#5A2E3E", { outfit: "bomber", trim: "#F25F8C", jacket: suit("#2E2A38"), extras: ["earrings"], lashes: true, lips: "#5A2E6A" }),
  dad: person("tan", "brown", "receding", "#5A8AB8", "#B8A078", { outfit: "stripes", trim: "#E8EEF4", build: "heavy", face: "round", extras: ["stubble"], shoes: "#8A5A34" }),
  mum: person("olive", "black", "waves", "#E8A0A8", "#4A6A8E", { lashes: true, lips: "#C2485A", extras: ["necklace"], accent: "#2FA08E", face: "round" }),
  grandma: person("fair", "silver", "bun", "#9A7AB8", "#9A7AB8", { outfit: "dress", bottomStyle: "skirt", trim: "#E8DCF0", extras: ["wrinkles", "pearls", "earrings"], glasses: true, glassesStyle: "round", lashes: true, build: "short", face: "round" }),
  grandma2: person("brown", "white", "curly", "#E8842E", "#E8842E", { outfit: "dress", bottomStyle: "skirt", trim: "#F4C64E", extras: ["wrinkles", "earrings", "scarf"], accent: "#2FA08E", build: "short", face: "jowly" }),
  grandpa: person("light", "white", "combover", "#C8B06A", "#6E5E4A", { outfit: "vest", trim: "#8A4A3A", extras: ["wrinkles", "bowtie"], accent: "#3A5A7A", glasses: true, nose: "big", build: "short", mustache: true, mustacheStyle: "walrus", hold: "cane" }),
  grandpa2: person("deep", "white", "bald", "#5E7A6A", "#4A4238", { outfit: "turtleneck", extras: ["wrinkles"], beard: "#F1EEE6", hat: "cap", hatColor: "#6E5E4A", build: "slim", face: "long", hold: "cane" }),
  boy: person("fair", "ginger", "bowl", "#4FA0D8", "#5A5E8A", { outfit: "stripes", trim: "#F4F4F6", extras: ["freckles"], build: "child", shoes: "#E8604C", sleeves: "short" }),
  boy2: person("deep", "black", "flattop", "#F4B72E", "#3A5A7A", { outfit: "overalls", build: "child", shoes: "#F2F2F2" }),
  girl: person("golden", "black", "pigtails", "#F28AA0", "#F28AA0", { outfit: "dress", bottomStyle: "skirt", trim: "#FFFFFF", build: "child", lashes: true, shoes: "#C8344A" }),
  girl2: person("brown", "black", "afro", "#8E6AC8", "#4A6A9A", { outfit: "overalls", build: "child", lashes: true, extras: ["flower"], shoes: "#F4C64E" }),
  girl3: person("porcelain", "blonde", "braids", "#F4C64E", "#4A6A8E", { outfit: "raincoat", trim: "#C8962E", build: "child", lashes: true, shoes: "#C8344A" }),
  toddler: person("light", "sand", "pixie", "#8AD0C0", "#8AD0C0", { outfit: "stripes", trim: "#FFFFFF", build: "toddler", face: "round", shoes: "#8AD0C0", hold: "teddy" }),
  hijabWoman: person("olive", "black", "none", "#5A8E9A", "#3A4660", { hat: "hijab", hatColor: "#E0788A", outfit: "coat", trim: "#3E6A76", lashes: true, lips: "#B8485A" }),
  sariWoman: person("brown", "black", "bun", "#C8344A", "#C8344A", { outfit: "sari", bottomStyle: "robe", trim: "#F2703A", extras: ["earrings", "necklace"], accent: "#F4C64E", lashes: true, lips: "#A8242E", sleeves: "short" }),
  kimonoWoman: person("porcelain", "black", "bun", "#5E8EC0", "#5E8EC0", { outfit: "kimono", bottomStyle: "robe", trim: "#C8344A", extras: ["flower"], accent: "#F28AA0", lashes: true, lips: "#C8243E", hold: "fan" }),
  bride: person("deep", "black", "waves", "#FBF8F2", "#FBF8F2", { outfit: "gown", bottomStyle: "skirt", trim: "#E8E0D0", hat: "tiara", extras: ["earrings", "pearls"], lashes: true, lips: "#B83A50", hold: "flowers", sleeves: "none" }),
  groom: person("tan", "brown", "wavy", "#F4F4F6", "#3A4458", { outfit: "tuxedo", jacket: suit("#46526A"), trim: "#D8B06A" }),
  hiker: person("fair", "brown", "ponytail", "#D8782E", "#6B6248", { extras: ["backpack", "scarf"], accent: "#4A8A6A", hat: "beanie", hatColor: "#4A8A6A", lashes: true, shoes: "#6B4426", hold: "map" }),
  beachGuy: person("golden", "blonde", "wavy", "#4FC0B8", "#F2703A", { sleeves: "short", extras: ["necklace", "stubble"], accent: "#F6F0E2", hat: "straw", shoes: "#D9B98A", hold: "iceCream" }),
  rainyDay: person("brown", "black", "short", "#F4C64E", "#3A4660", { outfit: "raincoat", trim: "#B8862A", shoes: "#C8344A", hold: "umbrella", glasses: true }),
  partyGuest: person("olive", "chestnut", "curly", "#8E3FA0", "#33323E", { hat: "party", extras: ["bowtie"], accent: "#F4C64E", hold: "glass" }),
  fan: person("light", "grey", "short", "#2F5AA8", "#C8344A", { outfit: "stripes", trim: "#F4F4F6", hat: "party", hatColor: "#C8344A", extras: ["wrinkles"], hold: "flag" }),
};

/* ------------------------------------------------------ history and royalty */
export const HISTORY: Record<string, Look> = {
  celt: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#8A4B22", hairStyle: "long", beard: "#A55A28",
    top: "#4F7A5B", topShade: "#3B5F46", bottom: "#7A5A3A", bottomStyle: "pants", shoes: "#3A2618", outfit: "cloak", cape: "#7C3B2A", trim: "#D9A441",
  },
  villager: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#4A2E1C", hairStyle: "short", beard: "#5E3A22",
    top: "#B4763C", topShade: "#925B2A", bottom: "#5D4630", bottomStyle: "pants", shoes: "#2E1F14", outfit: "tunic", trim: "#E8D3A0",
  },
  roman: {
    skin: "#E2AC82", skinShade: "#BF855E", hair: "#2E1E14", hairStyle: "none",
    top: "#B3282A", topShade: "#8E1D1F", bottom: "#D29C74", bottomStyle: "pants", shoes: "#4A2C18", hat: "roman", outfit: "lorica",
  },
  saxon: {
    skin: "#F3CDB0", skinShade: "#D9A585", hair: "#C99A4B", hairStyle: "long", beard: "#D8AC5E",
    top: "#3E6A8C", topShade: "#2D5270", bottom: "#5D4630", bottomStyle: "pants", shoes: "#2E1F14", outfit: "cloak", cape: "#6E3150", trim: "#E0B04A",
  },
  viking: {
    skin: "#EBBE9E", skinShade: "#C99573", hair: "#B5562A", hairStyle: "short", beard: "#C8642F",
    top: "#59626E", topShade: "#434B55", bottom: "#4A3A30", bottomStyle: "pants", shoes: "#241810", hat: "viking", outfit: "mail", trim: "#B98B3E", cape: "#5B2A22",
  },
  craftsman: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#5E3A22", hairStyle: "bald", mustache: true,
    top: "#8E5A3C", topShade: "#74472D", bottom: "#4A4238", bottomStyle: "pants", shoes: "#2E1F14", outfit: "apron", trim: "#C99A5E",
  },
  king: {
    skin: "#F0C2A0", skinShade: "#D39B77", hair: "#8A3F1E", hairStyle: "short", mustache: true,
    top: "#B3282A", topShade: "#8E1D1F", bottom: "#4A3A30", bottomStyle: "pants", shoes: "#2A1A12", hat: "crown", outfit: "cloak", cape: "#27477F", trim: "#F4C64E",
  },
  knight: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#3B2A20", hairStyle: "none",
    top: "#8A94A0", topShade: "#69737F", bottom: "#5A4636", bottomStyle: "pants", shoes: "#241810", hat: "nasal", outfit: "mail", trim: "#C79A3F",
  },
  lord: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#5A4030", hairStyle: "bob", beard: "#6B4D3A",
    top: "#6A4A86", topShade: "#523768", bottom: "#4A3A30", bottomStyle: "pants", shoes: "#2A1A12", outfit: "cloak", cape: "#2F5E4E", trim: "#E0B04A",
  },
  bishop: {
    skin: "#F1C6A3", skinShade: "#D9A07E", hair: "#C9C1B4", hairStyle: "short", beard: "#D9D3C6",
    top: "#F4EDDD", topShade: "#D8CDB4", bottom: "#F4EDDD", bottomStyle: "robe", shoes: "#5A2A22", hat: "mitre", hatColor: "#D9A93C", outfit: "vestment", cape: "#2E7560", trim: "#F0C24E",
  },
  bishop2: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#4A3020", hairStyle: "short",
    top: "#F4EDDD", topShade: "#D8CDB4", bottom: "#F4EDDD", bottomStyle: "robe", shoes: "#5A2A22", hat: "mitre", hatColor: "#D9A93C", outfit: "vestment", cape: "#A32C3A", trim: "#F0C24E",
  },
  monk: {
    skin: "#F1C6A3", skinShade: "#D9A07E", hair: "#6B4A30", hairStyle: "tonsure",
    top: "#EFE6D2", topShade: "#CFC2A5", bottom: "#EFE6D2", bottomStyle: "robe", shoes: "#3A2618", outfit: "habit", trim: "#A8743C",
  },
  monk2: {
    skin: "#D9A57F", skinShade: "#B88560", hair: "#2E2018", hairStyle: "tonsure", beard: "#3A2A20",
    top: "#5D4A3E", topShade: "#48392F", bottom: "#5D4A3E", bottomStyle: "robe", shoes: "#241810", outfit: "habit", trim: "#D9C79A",
  },
  monk3: {
    skin: "#F3CDB0", skinShade: "#DDAA8A", hair: "#B5662E", hairStyle: "tonsure",
    top: "#E4D7BA", topShade: "#C3B390", bottom: "#E4D7BA", bottomStyle: "robe", shoes: "#3A2618", outfit: "habit", trim: "#7A5230",
  },
  hooded: {
    skin: "#F1C6A3", skinShade: "#D9A07E", hair: "#5A4030", hairStyle: "none",
    top: "#6E5642", topShade: "#574231", bottom: "#6E5642", bottomStyle: "robe", shoes: "#241810", hat: "hood", hatColor: "#6E5642", outfit: "habit", trim: "#D9C79A",
  },
  hooded2: {
    skin: "#D9A57F", skinShade: "#B88560", hair: "#2E2018", hairStyle: "none", glasses: false,
    top: "#3F5F78", topShade: "#30495E", bottom: "#3F5F78", bottomStyle: "robe", shoes: "#241810", hat: "hood", hatColor: "#3F5F78", outfit: "habit", trim: "#D9C79A",
  },
  townswoman: {
    skin: "#F3CDB0", skinShade: "#DDAA8A", hair: "#8A5A2E", hairStyle: "bun",
    top: "#C0617A", topShade: "#A04C62", bottom: "#C0617A", bottomStyle: "robe", shoes: "#3A2618", outfit: "habit", trim: "#F0E3C4",
  },
  townsman: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#5A3A22", hairStyle: "bob", mustache: true,
    top: "#D08A3C", topShade: "#AD6E2A", bottom: "#4F5B49", bottomStyle: "pants", shoes: "#2A1A12", outfit: "tunic", trim: "#5D3A1E",
  },
  gentleman: {
    skin: "#F3CDB0", skinShade: "#DDAA8A", hair: "#8B7B68", hairStyle: "wig",
    top: "#D9C08A", topShade: "#BCA26C", bottom: "#E8DCC2", bottomStyle: "pants", shoes: "#1A1412", hat: "tricorn", hatColor: "#2A2530", outfit: "coat", cape: "#8C2F3B", trim: "#E8C368",
  },
  gentleman2: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#8B7B68", hairStyle: "wig",
    top: "#C9B9D6", topShade: "#A996B8", bottom: "#D9CDB4", bottomStyle: "pants", shoes: "#1A1412", hat: "tricorn", hatColor: "#3A2A22", outfit: "coat", cape: "#2E5C7A", trim: "#E8C368",
  },
  gentleman3: {
    skin: "#F1C6A3", skinShade: "#D9A07E", hair: "#8B7B68", hairStyle: "wig", mustache: false,
    top: "#E7E0CF", topShade: "#C9C0A9", bottom: "#C9B78E", bottomStyle: "pants", shoes: "#1A1412", hat: "tricorn", hatColor: "#24352C", outfit: "coat", cape: "#3E6B4A", trim: "#E8C368",
  },
  statesman: {
    skin: "#F3CDB0", skinShade: "#DDAA8A", hair: "#8B7B68", hairStyle: "wig",
    top: "#E9DFC6", topShade: "#CBBE9C", bottom: "#E8DCC2", bottomStyle: "pants", shoes: "#1A1412", outfit: "coat", cape: "#24406E", trim: "#F0C24E",
  },
  worker: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#3B2A20", hairStyle: "short", mustache: true,
    top: "#6E7A80", topShade: "#566066", bottom: "#3F3A3A", bottomStyle: "pants", shoes: "#1A1412", hat: "cap", hatColor: "#4A4440", outfit: "apron", trim: "#8A6A48",
  },
  workerWoman: {
    skin: "#F3CDB0", skinShade: "#DDAA8A", hair: "#5A3A22", hairStyle: "bun",
    top: "#7A5A72", topShade: "#61455A", bottom: "#7A5A72", bottomStyle: "robe", shoes: "#1A1412", outfit: "habit", trim: "#D9CDB4",
  },
  pharaoh: {
    skin: "#C98A5C", skinShade: "#A66C43", hair: "#1E1512", hairStyle: "none",
    top: "#C98A5C", topShade: "#A66C43", bottom: "#C98A5C", bottomStyle: "pants", shoes: "#D9A441", hat: "nemes", outfit: "kilt", trim: "#F4C64E", collar: "#2B6CB0", cape: "#F7F0DF",
  },
  labourer: {
    skin: "#B97A4E", skinShade: "#965D37", hair: "#1E1512", hairStyle: "short",
    top: "#B97A4E", topShade: "#965D37", bottom: "#B97A4E", bottomStyle: "pants", shoes: "#6B4426", outfit: "kilt", trim: "#8C5A33",
  },
  labourer2: {
    skin: "#8E5A38", skinShade: "#704426", hair: "#17110E", hairStyle: "bald",
    top: "#8E5A38", topShade: "#704426", bottom: "#8E5A38", bottomStyle: "pants", shoes: "#4A2E1A", outfit: "kilt", trim: "#B3482E",
  },
  labourer3: {
    skin: "#CF9468", skinShade: "#AB724A", hair: "#2A1B14", hairStyle: "none",
    top: "#CF9468", topShade: "#AB724A", bottom: "#CF9468", bottomStyle: "pants", shoes: "#6B4426", hat: "cloth", hatColor: "#F3EBD8", outfit: "kilt", trim: "#2F7A8C",
  },
  boatman: {
    skin: "#BE8052", skinShade: "#9A623A", hair: "#1E1512", hairStyle: "short", mustache: false,
    top: "#F3EBD8", topShade: "#D3C7AC", bottom: "#BE8052", bottomStyle: "pants", shoes: "#6B4426", hat: "cap", hatColor: "#C0392B", outfit: "tunic", trim: "#C0392B",
  },
  ancientBaker: {
    skin: "#B97A4E", skinShade: "#965D37", hair: "#1E1512", hairStyle: "long",
    top: "#F0E4CC", topShade: "#CFC0A0", bottom: "#F0E4CC", bottomStyle: "robe", shoes: "#6B4426", outfit: "habit", trim: "#2F7A8C",
  },
  archaeologist: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#5A4030", hairStyle: "short", mustache: true,
    top: "#D9C08A", topShade: "#B99F68", bottom: "#8A7048", bottomStyle: "pants", shoes: "#3A2618", hat: "pith", hatColor: "#EFE2C2", outfit: "tunic", trim: "#A8855A",
  },
  archaeologist2: {
    skin: "#A8724F", skinShade: "#875838", hair: "#1E1510", hairStyle: "bun", glasses: true,
    top: "#7FA0A8", topShade: "#62828A", bottom: "#6B5A3E", bottomStyle: "pants", shoes: "#3A2618", outfit: "tunic", trim: "#D9C79A",
  },
  stonemason: {
    skin: "#C08A62", skinShade: "#9C6C48", hair: "#2A1B14", hairStyle: "none", beard: "#2A1B14",
    top: "#4F7F8C", topShade: "#3C6470", bottom: "#4F7F8C", bottomStyle: "robe", shoes: "#4A2E1A", hat: "turban", hatColor: "#F3EBD8", outfit: "habit", trim: "#D9A441",
  },
  stonemason2: {
    skin: "#D7A078", skinShade: "#B37E58", hair: "#4A3020", hairStyle: "none", mustache: true,
    top: "#B8643C", topShade: "#934C2A", bottom: "#B8643C", bottomStyle: "robe", shoes: "#4A2E1A", hat: "turban", hatColor: "#D9A441", outfit: "habit", trim: "#F3EBD8",
  },
  sultan: {
    skin: "#D7A078", skinShade: "#B37E58", hair: "#1E1512", hairStyle: "none", beard: "#2A1B14",
    top: "#1F6B5A", topShade: "#165044", bottom: "#1F6B5A", bottomStyle: "robe", shoes: "#8C2F3B", hat: "turban", hatColor: "#FFFFFF", outfit: "cloak", cape: "#8C2F3B", trim: "#F4C64E", badge: true,
  },
  shah: {
    skin: "#D7A078", skinShade: "#B37E58", hair: "#24160F", hairStyle: "bob",
    top: "#8E3FA0", topShade: "#6C2C7C", bottom: "#C8344A", bottomStyle: "pants", shoes: "#D9A441", beard: "#2E1C13", mustache: true, hat: "stepCrown", outfit: "cloak", cape: "#C8344A", trim: "#F4C64E",
  },
  merchant: {
    skin: "#CF9468", skinShade: "#AB724A", hair: "#24160F", hairStyle: "short",
    top: "#2F8FA0", topShade: "#226E7C", bottom: "#E3D2AC", bottomStyle: "pants", shoes: "#6B4426", beard: "#2E1C13", hat: "cap", hatColor: "#E8A23C", outfit: "tunic", trim: "#F4C64E",
  },
  merchantWoman: {
    skin: "#D7A078", skinShade: "#B37E58", hair: "#2A1B14", hairStyle: "long",
    top: "#D8574A", topShade: "#B03E34", bottom: "#D8574A", bottomStyle: "robe", shoes: "#6B4426", outfit: "habit", trim: "#F4C64E",
  },
  merchant2: {
    skin: "#B97A4E", skinShade: "#965D37", hair: "#1E1512", hairStyle: "none",
    top: "#6A8E3E", topShade: "#4F6C2C", bottom: "#7A4B28", bottomStyle: "pants", shoes: "#4A2E1A", mustache: true, hat: "cloth", hatColor: "#F3EBD8", outfit: "tunic", trim: "#E8A23C",
  },
  emperor: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#8A7560", hairStyle: "short",
    top: "#B3282A", topShade: "#8E1D1F", bottom: "#D29C74", bottomStyle: "pants", shoes: "#4A2C18", hat: "laurel", outfit: "lorica", cape: "#B3282A",
  },
  emperor2: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#4A2E1C", hairStyle: "short",
    top: "#6E3A8C", topShade: "#55296E", bottom: "#D29C74", bottomStyle: "pants", shoes: "#4A2C18", beard: "#5E3A22", hat: "laurel", outfit: "lorica", cape: "#7A3F9C",
  },
  cityWoman: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#5A3A22", hairStyle: "bun",
    top: "#F0E4CC", topShade: "#CFC0A0", bottom: "#F0E4CC", bottomStyle: "robe", shoes: "#6B4426", outfit: "habit", trim: "#3E7AB0",
  },
  cityMan: {
    skin: "#D9A57F", skinShade: "#B88560", hair: "#2E2018", hairStyle: "short",
    top: "#5E8CC0", topShade: "#466C98", bottom: "#D9A57F", bottomStyle: "pants", shoes: "#6B4426", beard: "#3A2A20", outfit: "tunic", trim: "#F3EBD8",
  },
  desertRider: {
    skin: "#B97A4E", skinShade: "#965D37", hair: "#1E1512", hairStyle: "none",
    top: "#8E98A4", topShade: "#6B7480", bottom: "#E3D2AC", bottomStyle: "pants", shoes: "#4A2E1A", beard: "#1E1512", hat: "turban", hatColor: "#F3EBD8", outfit: "mail", trim: "#2F7A6A", cape: "#2F7A6A",
  },
  caliph: {
    skin: "#CF9468", skinShade: "#AB724A", hair: "#1E1512", hairStyle: "none",
    top: "#2B2B36", topShade: "#1C1C26", bottom: "#2B2B36", bottomStyle: "robe", shoes: "#4A2E1A", beard: "#1E1512", hat: "turban", hatColor: "#4A4A5A", outfit: "cloak", cape: "#17171F", trim: "#F4C64E",
  },
  adviser: {
    skin: "#D7A078", skinShade: "#B37E58", hair: "#B8B0A4", hairStyle: "none",
    top: "#2F7A6A", topShade: "#225C50", bottom: "#2F7A6A", bottomStyle: "robe", shoes: "#4A2E1A", beard: "#D9D3C6", hat: "turban", hatColor: "#F3EBD8", outfit: "habit", trim: "#F4C64E",
  },
  emperor3: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#B8703A", hairStyle: "curly",
    top: "#7A3F9C", topShade: "#5C2C78", bottom: "#7A3F9C", bottomStyle: "robe", shoes: "#6B4426", hat: "laurel", outfit: "cloak", cape: "#8E1D3F", trim: "#F4C64E", beard: "#B8703A",
  },
  emperor4: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#C9BBA8", hairStyle: "bald",
    top: "#B3282A", topShade: "#8E1D1F", bottom: "#F3EBD8", bottomStyle: "robe", shoes: "#6B4426", hat: "laurel", outfit: "cloak", cape: "#B3282A", trim: "#F4C64E",
  },
  emperor5: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#6B4426", hairStyle: "short",
    top: "#F3EBD8", topShade: "#D3C6A8", bottom: "#F3EBD8", bottomStyle: "robe", shoes: "#6B4426", hat: "laurel", outfit: "cloak", cape: "#C8344A", trim: "#F4C64E",
  },
  gladiator: {
    skin: "#D9A57F", skinShade: "#B88560", hair: "#3A2618", hairStyle: "short",
    top: "#C98A5E", topShade: "#A46E48", bottom: "#B3282A", bottomStyle: "pants", shoes: "#6B4426", hat: "gladiator", hatColor: "#C8344A", outfit: "tunic", trim: "#F4C64E",
  },
  gladiator2: {
    skin: "#B97A4E", skinShade: "#965D37", hair: "#24160F", hairStyle: "short",
    top: "#8E6A48", topShade: "#6E5034", bottom: "#2F6B9A", bottomStyle: "pants", shoes: "#6B4426", hat: "gladiator", hatColor: "#2F8FB0", outfit: "tunic", trim: "#D9DEE6", beard: "#24160F",
  },
  lionHunter: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#D9A84E", hairStyle: "curly",
    top: "#C98A5E", topShade: "#A46E48", bottom: "#8E3FA0", bottomStyle: "pants", shoes: "#6B4426", hat: "lion", outfit: "tunic", trim: "#F4C64E", beard: "#C8963C",
  },
  senator: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#D9D3C6", hairStyle: "short",
    top: "#F6F0E2", topShade: "#D9CDB2", bottom: "#F6F0E2", bottomStyle: "robe", shoes: "#6B4426", outfit: "habit", trim: "#8E1D3F", hat: "laurel",
  },
  senator2: {
    skin: "#D9A57F", skinShade: "#B88560", hair: "#6E6258", hairStyle: "bald",
    top: "#F6F0E2", topShade: "#D9CDB2", bottom: "#F6F0E2", bottomStyle: "robe", shoes: "#6B4426", outfit: "habit", trim: "#8E1D3F", hat: "laurel", beard: "#8E8478",
  },
  romanWoman: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#5A3422", hairStyle: "bun",
    top: "#5E9CA8", topShade: "#467C88", bottom: "#5E9CA8", bottomStyle: "robe", shoes: "#6B4426", outfit: "habit", trim: "#F3EBD8",
  },
  romanWoman2: {
    skin: "#B97A4E", skinShade: "#965D37", hair: "#24160F", hairStyle: "long",
    top: "#E8A23C", topShade: "#C07E26", bottom: "#E8A23C", bottomStyle: "robe", shoes: "#6B4426", outfit: "habit", trim: "#F3EBD8",
  },
  citizen: {
    skin: "#D9A57F", skinShade: "#B88560", hair: "#4A2E1C", hairStyle: "short",
    top: "#B98A54", topShade: "#946A3C", bottom: "#8A5A34", bottomStyle: "pants", shoes: "#4A2C18", outfit: "tunic", trim: "#F3EBD8",
  },
  sailor: {
    skin: "#B97A4E", skinShade: "#965D37", hair: "#24160F", hairStyle: "short",
    top: "#F3EBD8", topShade: "#D3C6A8", bottom: "#2F6B9A", bottomStyle: "pants", shoes: "#4A2C18", hat: "cap", hatColor: "#2F6B9A", outfit: "tunic", trim: "#2F6B9A", beard: "#24160F",
  },
  knight2: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#5A3422", hairStyle: "short",
    top: "#8E98A4", topShade: "#6B7480", bottom: "#B3282A", bottomStyle: "pants", shoes: "#4A2C18", hat: "nasal", outfit: "mail", cape: "#B3282A",
  },
  bishop3: {
    skin: "#E8B48F", skinShade: "#C98E6A", hair: "#D9D3C6", hairStyle: "short",
    top: "#F6F0E2", topShade: "#D9CDB2", bottom: "#F6F0E2", bottomStyle: "robe", shoes: "#B3282A", hat: "mitre", outfit: "vestment", trim: "#F4C64E", beard: "#E8E2D6", cape: "#C8344A",
  },
  naturalist: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#8A5A34", hairStyle: "short",
    top: "#5E7A4A", topShade: "#466036", bottom: "#6E5A48", bottomStyle: "pants", shoes: "#3A2618", hat: "topper", hatColor: "#3A3440", outfit: "coat", mustache: true, beard: "#8A5A34",
  },
  featherKing: {
    skin: "#B9794E", skinShade: "#965C36", hair: "#1E1512", hairStyle: "long",
    top: "#C8344A", topShade: "#9A2438", bottom: "#F3EBD8", bottomStyle: "pants", shoes: "#6B4426", hat: "feather", hatColor: "#2FA06A", outfit: "tunic", trim: "#3FBF9A", cape: "#E8A23C",
  },
  featherQueen: {
    skin: "#C68A5E", skinShade: "#A26A42", hair: "#1E1512", hairStyle: "long",
    top: "#F3EBD8", topShade: "#D9CDB2", bottom: "#F3EBD8", bottomStyle: "robe", shoes: "#6B4426", hat: "feather", hatColor: "#E8553E", outfit: "habit", trim: "#C8344A",
  },
  jungleVillager: {
    skin: "#A5673F", skinShade: "#824C2A", hair: "#1E1512", hairStyle: "short",
    top: "#E8A23C", topShade: "#C07E26", bottom: "#F3EBD8", bottomStyle: "pants", shoes: "#6B4426", outfit: "tunic", trim: "#2FA06A",
  },
  jungleWoman: {
    skin: "#C68A5E", skinShade: "#A26A42", hair: "#1E1512", hairStyle: "bun",
    top: "#5EA0C8", topShade: "#467EA4", bottom: "#5EA0C8", bottomStyle: "robe", shoes: "#6B4426", outfit: "habit", trim: "#F3EBD8",
  },
  jungleVillager2: {
    skin: "#B9794E", skinShade: "#965C36", hair: "#1E1512", hairStyle: "none",
    top: "#6A8E3E", topShade: "#4F6C2C", bottom: "#F3EBD8", bottomStyle: "pants", shoes: "#6B4426", hat: "cloth", hatColor: "#F3EBD8", outfit: "tunic", trim: "#E8A23C",
  },
  jungleWarrior: {
    skin: "#A5673F", skinShade: "#824C2A", hair: "#1E1512", hairStyle: "none",
    top: "#D8574A", topShade: "#B03E34", bottom: "#2B2430", bottomStyle: "pants", shoes: "#4A2C18", hat: "feather", hatColor: "#F2A23C", outfit: "mail", trim: "#F4C64E", cape: "#8E1D1F",
  },
  featherKing2: {
    skin: "#B9794E", skinShade: "#965C36", hair: "#1E1512", hairStyle: "long",
    top: "#2F8FA0", topShade: "#226E7C", bottom: "#F3EBD8", bottomStyle: "pants", shoes: "#6B4426", hat: "feather", hatColor: "#4FB6C9", outfit: "tunic", trim: "#F4C64E",
  },
  snakeWarrior: {
    skin: "#A5673F", skinShade: "#824C2A", hair: "#1E1512", hairStyle: "none",
    top: "#3E7A3E", topShade: "#2C5A2C", bottom: "#2B2430", bottomStyle: "pants", shoes: "#4A2C18", hat: "snake", outfit: "tunic", trim: "#F4C64E", cape: "#24482A",
  },
  explorer: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#6B4426", hairStyle: "short",
    top: "#D9C49A", topShade: "#B8A074", bottom: "#A08858", bottomStyle: "pants", shoes: "#4A2C18", hat: "pith", hatColor: "#EFE2C2", outfit: "coat", mustache: true,
  },
  warriorQueen: {
    skin: "#F2C6A4", skinShade: "#D69F7C", hair: "#D8552A", hairStyle: "long",
    top: "#2F7A4C", topShade: "#1F5A36", bottom: "#2F7A4C", bottomStyle: "robe", shoes: "#4A2C18", hat: "crown", outfit: "cloak", cape: "#8E1D3F", trim: "#F4C64E",
  },
  king2: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#C8923C", hairStyle: "short",
    top: "#5E6FB0", topShade: "#445490", bottom: "#4A3A34", bottomStyle: "pants", shoes: "#4A2C18", hat: "crown", outfit: "tunic", trim: "#F4C64E", beard: "#C8923C",
  },
  youngWarrior: {
    skin: "#F2C6A4", skinShade: "#D69F7C", hair: "#E8B43C", hairStyle: "curly",
    top: "#C8344A", topShade: "#9A2438", bottom: "#5A4636", bottomStyle: "pants", shoes: "#4A2C18", outfit: "tunic", trim: "#F4C64E",
  },
  clansman: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#8A4A26", hairStyle: "short",
    top: "#7A8E4E", topShade: "#5C6E38", bottom: "#5A4636", bottomStyle: "pants", shoes: "#4A2C18", outfit: "tunic", trim: "#E8D8A8", beard: "#8A4A26",
  },
  clanswoman: {
    skin: "#F2C6A4", skinShade: "#D69F7C", hair: "#5A3422", hairStyle: "long",
    top: "#B0683C", topShade: "#8A4C28", bottom: "#B0683C", bottomStyle: "robe", shoes: "#4A2C18", outfit: "habit", trim: "#E8D8A8",
  },
  clansman2: {
    skin: "#F2C6A4", skinShade: "#D69F7C", hair: "#3A2618", hairStyle: "curly",
    top: "#4E7A9A", topShade: "#386078", bottom: "#4A3A34", bottomStyle: "pants", shoes: "#4A2C18", outfit: "tunic", trim: "#E8D8A8", mustache: true,
  },
  monk4: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#6B4426", hairStyle: "tonsure",
    top: "#6E5038", topShade: "#523A28", bottom: "#6E5038", bottomStyle: "robe", shoes: "#3A2618", outfit: "habit", trim: "#D9C49A",
  },
  farmer: {
    skin: "#EDBE9A", skinShade: "#CF9670", hair: "#B0A89C", hairStyle: "short",
    top: "#5E7A5A", topShade: "#466044", bottom: "#5A5048", bottomStyle: "pants", shoes: "#2E4A34", hat: "cap", hatColor: "#7A6A54", outfit: "coat", beard: "#B0A89C",
  },
  queen: person("fair", "auburn", "waves", "#8E2F6A", "#8E2F6A", { outfit: "gown", bottomStyle: "skirt", trim: "#F4C64E", hat: "crown", cape: "#5A1E46", extras: ["pearls", "earrings"], lashes: true, lips: "#B8243E" }),
  queen2: person("ebony", "black", "braids", "#E8A23C", "#E8A23C", { outfit: "gown", bottomStyle: "skirt", trim: "#2F8FA0", hat: "crown", cape: "#8E1D3F", extras: ["necklace", "earrings"], accent: "#C8344A", lashes: true, lips: "#8E2A3A" }),
  queen3: person("porcelain", "white", "beehive", "#22242E", "#22242E", { outfit: "gown", bottomStyle: "skirt", trim: "#D9D3C6", hat: "tiara", extras: ["sash", "wrinkles", "pearls"], accent: "#3A6AB0", lashes: true, build: "short", face: "jowly" }),
  king3: person("deep", "black", "short", "#2F6B4A", "#3A3440", { hat: "crown", outfit: "cloak", cape: "#E8A23C", trim: "#F4C64E", beard: "#1E1512", build: "broad", face: "square" }),
  king4: person("fair", "silver", "waves", "#4A3A8E", "#3A3440", { hat: "crown", outfit: "cloak", cape: "#8E1D2F", trim: "#F4C64E", beard: "#E4E0D6", beardStyle: "long", extras: ["wrinkles"] }),
  princess: person("golden", "black", "waves", "#F2A0C0", "#F2A0C0", { outfit: "gown", bottomStyle: "skirt", trim: "#FFFFFF", hat: "tiara", hatColor: "#4FB6E0", extras: ["earrings"], lashes: true, lips: "#D8485E" }),
  prince: person("brown", "black", "wavy", "#3A5AA0", "#F0EAD8", { outfit: "tunic", trim: "#F4C64E", cape: "#C8344A", extras: ["sash", "medals"], accent: "#F4C64E" }),
  jester: person("light", "ginger", "none", "#C8344A", "#2F8FB0", { hat: "jester", outfit: "stripes", trim: "#F4C64E", nose: "pointed", face: "long", build: "slim" }),
  plateKnight: person("tan", "brown", "none", "#B9C3CE", "#8E99A6", { hat: "plateHelm", outfit: "plate", shoes: "#6B7684", trim: "#D9A441", cape: "#C8344A", hold: "sword" }),
  plateKnight2: person("brown", "black", "bob", "#C2CAD4", "#8E99A6", { outfit: "plate", shoes: "#6B7684", trim: "#2F6FB0", cape: "#2F4E8A", lashes: true, extras: ["scar"], hold: "shield" }),
  samurai: person("golden", "black", "topknot", "#8E1D2F", "#33323E", { hat: "samurai", outfit: "lorica", trim: "#F4C64E", mustache: true, beard: "#1E1512", beardStyle: "goatee", hold: "katana" }),
  ninja: person("golden", "black", "none", "#24262E", "#24262E", { hat: "hood", hatColor: "#24262E", outfit: "kimono", trim: "#C8344A", hold: "katana", build: "slim", faceMask: "#24262E" }),
  swordMaster: person("golden", "white", "topknot", "#5A6A7A", "#33404E", { outfit: "kimono", bottomStyle: "robe", trim: "#24303A", beard: "#F1EEE6", beardStyle: "long", extras: ["wrinkles"] }),
  pirate: person("tan", "black", "dreads", "#F2EEE4", "#3A2E2A", { hat: "pirate", outfit: "coat", cape: "#8E2430", beard: "#24180F", extras: ["eyepatch", "earrings"], hold: "sword" }),
  pirate2: person("brown", "auburn", "waves", "#F2EEE4", "#5A4636", { hat: "bandana", outfit: "stripes", trim: "#C8344A", extras: ["bandolier", "earrings"], lashes: true, lips: "#A83A44", hold: "spyglass" }),
  pirate3: person("fair", "white", "receding", "#3A6A8A", "#6B5A46", { hat: "bandana", hatColor: "#2F4E7A", outfit: "vest", trim: "#7A4B28", beard: "#EDE9E0", extras: ["parrot", "wrinkles", "earrings"], build: "heavy", nose: "big" }),
  cowboy: person("tan", "sand", "short", "#D8B878", "#4A6284", { hat: "cowboy", outfit: "vest", trim: "#6E4426", extras: ["scarf", "stubble"], accent: "#C8344A", shoes: "#6E4426", hold: "lasso" }),
  cowgirl: person("brown", "black", "braids", "#E8604C", "#4F6E9A", { hat: "cowboy", hatColor: "#F0E4CC", outfit: "vest", trim: "#8A5A34", extras: ["scarf"], accent: "#F4C64E", lashes: true, shoes: "#8A5A34" }),
  sheriff: person("light", "grey", "short", "#E8E0CC", "#4A3E34", { hat: "cowboy", hatColor: "#3A3028", outfit: "vest", trim: "#3E3228", badge: true, mustache: true, mustacheStyle: "handlebar", face: "long", extras: ["bandolier"] }),
  goldMiner: person("fair", "white", "bald", "#C8443A", "#5A6A8A", { outfit: "overalls", hat: "cowboy", hatColor: "#8A7450", beard: "#EDE9E0", beardStyle: "long", nose: "big", hold: "pick" }),
  victorianLady: person("porcelain", "brown", "bun", "#5A3A6A", "#5A3A6A", { outfit: "gown", bottomStyle: "skirt", trim: "#D8C0E4", hat: "straw", hatColor: "#E8DCC8", extras: ["necklace"], lashes: true, lips: "#B8505A", hold: "parasol" }),
  victorianGent: person("light", "black", "short", "#E8DCC8", "#4A4656", { hat: "topper", hatColor: "#2A2832", outfit: "coat", cape: "#3E4A5E", mustache: true, mustacheStyle: "handlebar", extras: ["monocle"], hold: "cane" }),
  flapper: person("light", "black", "bob", "#2FA08E", "#2FA08E", { outfit: "dress", bottomStyle: "skirt", trim: "#F4C64E", hat: "sweatband", hatColor: "#24242E", extras: ["pearls", "feather"], lashes: true, lips: "#C8243E", sleeves: "none" }),
  gangster: person("olive", "black", "sidePart", "#24242E", "#3A3A48", { jacket: suit("#4A4A5A"), tie: "#F4F4F6", hat: "bowler", hatColor: "#3A3A48", extras: ["scar", "stubble"], face: "square", build: "broad" }),
  suffragist: person("fair", "chestnut", "bun", "#F4F0E6", "#F4F0E6", { outfit: "gown", bottomStyle: "skirt", trim: "#6A4A8E", hat: "straw", extras: ["sash"], accent: "#4A8A5A", lashes: true, hold: "sign" }),
  inventor: person("light", "white", "wavy", "#E8DCC0", "#4A4238", { outfit: "vest", trim: "#5E4A3A", extras: ["bowtie", "wrinkles"], accent: "#2F5A7A", hold: "blueprint", mustache: true, mustacheStyle: "walrus" }),
  railwayMan: person("deep", "black", "short", "#3A4A6A", "#2A3650", { hat: "police", hatColor: "#2A3650", outfit: "vest", trim: "#24304A", extras: ["whistle"], beard: "#2A201C", hold: "lantern" }),
  hoplite: person("tan", "brown", "none", "#C89A4A", "#D9A57F", { hat: "roman", outfit: "lorica", cape: "#2F5A9A", beard: "#4A2E1C", hold: "spear", holdL: "roundShield" }),
  philosopher: person("tan", "white", "bald", "#F4EEDF", "#F4EEDF", { bottomStyle: "robe", outfit: "habit", trim: "#5A8EB8", beard: "#EDE9E0", beardStyle: "long", extras: ["wrinkles"], nose: "big", hold: "scroll" }),
  caveman: person("tan", "brown", "spiky", "#A8743C", "#A8743C", { outfit: "tunic", trim: "#6E4524", beard: "#4A2E1C", face: "square", nose: "wide", build: "broad", sleeves: "none", hold: "club", shoes: "#BF855E" }),
  cavewoman: person("olive", "auburn", "afro", "#C89048", "#C89048", { outfit: "dress", bottomStyle: "skirt", trim: "#7A4E28", extras: ["necklace"], accent: "#F2EEE2", sleeves: "none", lashes: true, shoes: "#AE7950", hold: "torch" }),
  steppeArcher: person("golden", "black", "braids", "#3A6A7A", "#5A4636", { hat: "ushanka", hatColor: "#8E2F2A", outfit: "tunic", trim: "#D9A441", extras: ["quiver"], mustache: true, hold: "bow" }),
  forestArcher: person("fair", "sand", "short", "#4A8A4A", "#5A4636", { hat: "hood", hatColor: "#3A6E3A", outfit: "tunic", trim: "#8A5A34", extras: ["quiver"], beard: "#B98A4E", beardStyle: "goatee", hold: "bow" }),
  mountainVillager: person("olive", "black", "braids", "#E8604C", "#5A3E5E", { outfit: "poncho", cape: "#C8443E", trim: "#F4C64E", hat: "bowler", hatColor: "#5A3A28", extras: ["earrings"], lashes: true }),
  mariachi: person("olive", "black", "short", "#F4F4F6", "#24242E", { outfit: "bomber", jacket: suit("#2A2832"), trim: "#F4C64E", hat: "sombrero", mustache: true, mustacheStyle: "handlebar", hold: "guitar" }),
  nun: person("light", "brown", "none", "#24242E", "#24242E", { bottomStyle: "robe", hat: "hijab", hatColor: "#2E2E3A", extras: ["clerical", "necklace"], accent: "#F4C64E" }),
  vicar: person("deep", "grey", "receding", "#24242E", "#24242E", { jacket: suit("#33333E"), extras: ["clerical"], glasses: true, glassesStyle: "round", hold: "books", mustache: true }),
};

/* ----------------------------------------- fantasy, robots and animal people */
const beast = (species: Species, fur: string, top: string, bottom: string, rest: Partial<Look> = {}): Look => ({
  skin: fur, skinShade: shade(fur, 0.8), hair: shade(fur, 0.45), hairStyle: "none", top, topShade: shade(top, 0.8), bottom, bottomStyle: "pants", shoes: shade(fur, 0.6), species, ...rest,
});
export const FANTASY: Record<string, Look> = {
  wizard: person("fair", "white", "waves", "#4A3C9A", "#4A3C9A", { bottomStyle: "robe", outfit: "habit", trim: "#F4C64E", hat: "wizard", beard: "#F1EEE6", beardStyle: "long", nose: "big", extras: ["wrinkles"], hold: "orbStaff" }),
  wizard2: person("ebony", "white", "none", "#1F6B6A", "#1F6B6A", { bottomStyle: "robe", outfit: "habit", trim: "#E8DCC0", hat: "wizard", hatColor: "#1F6B6A", beard: "#F1EEE6", beardStyle: "goatee", glasses: true, glassesStyle: "round", hold: "wand" }),
  witch: person("porcelain", "black", "waves", "#4A2E5E", "#4A2E5E", { outfit: "gown", bottomStyle: "skirt", trim: "#7FB04E", hat: "witch", lashes: true, lips: "#8E2A5A", nose: "pointed", hold: "broom" }),
  witch2: { ...person("light", "ginger", "twinBuns", "#24242E", "#24242E", { outfit: "gown", bottomStyle: "skirt", trim: "#F28A2E", hat: "witch", hatColor: "#3A2A4A", nose: "hooked", extras: ["mole"], hold: "crystalBall" }), skin: "#A8C87A", skinShade: "#86A65C" },
  vampire: person("porcelain", "black", "receding", "#F4F4F6", "#1E1C26", { skinShade: "#C8B8C8", outfit: "tuxedo", jacket: suit("#24222E"), trim: "#A8242E", cape: "#5A0E1E", extras: ["fangs"], face: "long", nose: "pointed", build: "slim" }),
  vampireQueen: person("porcelain", "black", "waves", "#7A1428", "#7A1428", { skinShade: "#C8B8C8", outfit: "gown", bottomStyle: "skirt", trim: "#24222E", cape: "#24222E", extras: ["fangs", "necklace"], accent: "#C8243E", lashes: true, lips: "#A8142A" }),
  patchMonster: { ...person("light", "black", "flattop", "#4A4238", "#33302E", { jacket: suit("#5E5246"), extras: ["bolts", "stitches"], face: "square", nose: "wide", build: "broad" }), skin: "#9CC08A", skinShade: "#7A9E6A" },
  mummy: { ...person("light", "sand", "none", "#EFE6CC", "#EFE6CC", { hat: "sweatband", hatColor: "#CDBF98", outfit: "stripes", trim: "#CDBF98", shoes: "#CDBF98" }), skin: "#EFE6CC", skinShade: "#CDBF98" },
  zombie: { ...person("light", "brown", "combover", "#8A9AA8", "#5A5E50", { tie: "#7A2F2F", extras: ["stitches", "scar"], face: "long" }), skin: "#A8BC94", skinShade: "#849A72" },
  skeleton: { ...beast("skeleton", "#F2EEE2", "#2B2A34", "#2B2A34"), outfit: "bones", hair: "#B8B2A0", shoes: "#F2EEE2" },
  angel: person("deep", "black", "curly", "#FBF8F2", "#FBF8F2", { bottomStyle: "robe", outfit: "habit", trim: "#F4C64E", hat: "halo", extras: ["wings"], lashes: true }),
  imp: { ...person("light", "black", "short", "#5A1420", "#33121A", { hat: "horns", outfit: "hoodie", beard: "#24141A", beardStyle: "goatee", nose: "pointed", hold: "pitchfork", cape: "#24141A" }), skin: "#D8483E", skinShade: "#A8302C" },
  fairy: person("golden", "#F28AC0", "pixie", "#8AD0A0", "#8AD0A0", { outfit: "dress", bottomStyle: "skirt", trim: "#F4C64E", extras: ["wings", "flower"], lashes: true, lips: "#E8688A", build: "slim", hold: "wand", sleeves: "none" }),
  elf: person("fair", "blonde", "waves", "#4A8A6A", "#6B5A46", { species: "elf", outfit: "tunic", trim: "#F4C64E", cape: "#2F5E4A", extras: ["quiver"], build: "slim", hold: "bow" }),
  workshopElf: person("light", "ginger", "short", "#3A9A4A", "#C8344A", { species: "elf", hat: "santa", outfit: "tunic", trim: "#C8344A", build: "child", extras: ["freckles"], hold: "gift" }),
  goblin: { ...person("light", "black", "none", "#7A5A3A", "#5A4636", { species: "goblin", outfit: "vest", trim: "#5E3A22", nose: "hooked", build: "short", extras: ["fangs", "earrings"], hold: "coinbag" }), skin: "#8EB04E", skinShade: "#6C8A36" },
  dwarf: person("tan", "auburn", "waves", "#5A7A9A", "#5A4636", { outfit: "mail", trim: "#D9A441", hat: "viking", beard: "#A8482A", beardStyle: "long", build: "short", nose: "big", hold: "axe" }),
  giftGiver: person("fair", "white", "waves", "#D2322E", "#D2322E", { outfit: "tunic", trim: "#FFFFFF", hat: "santa", beard: "#FBF9F4", beardStyle: "long", build: "heavy", face: "round", nose: "button", glasses: true, glassesStyle: "round", hold: "gift" }),
  superhero: person("light", "black", "pompadour", "#2F5AB8", "#2F5AB8", { outfit: "hero", trim: "#C8344A", cape: "#C8344A", shoes: "#C8344A", build: "broad", face: "square", extras: ["bandit"], accent: "#1E3A7E" }),
  superheroine: person("deep", "black", "waves", "#C8344A", "#2F3A7A", { outfit: "hero", trim: "#24306A", cape: "#F4B72E", shoes: "#C8344A", lashes: true, lips: "#A8242E" }),
  villain: person("porcelain", "white", "undercut", "#3A2A4E", "#24202E", { outfit: "hero", trim: "#4FA05A", cape: "#1E1A28", extras: ["monocle", "scar"], beard: "#EDE9E0", beardStyle: "goatee", face: "long" }),
  rocketGirl: person("brown", "#4FC0E0", "ponytail", "#F4F6F8", "#4A5A8A", { outfit: "bomber", jacket: suit("#D8485E"), trim: "#F4C64E", extras: ["jetpack"], lashes: true, shoes: "#F4F6F8" }),
  goldStatue: { ...person("light", "sand", "curly", "#F4C64E", "#E3B03C", { bottomStyle: "robe", shoes: "#C8922A", outfit: "cloak", cape: "#D9A52E", trim: "#FFF0B8" }), skin: "#F4C64E", skinShade: "#C8922A", hair: "#D9A52E" },
  marbleStatue: { ...person("light", "sand", "curly", "#E4E6EA", "#D8DBE0", { bottomStyle: "robe", shoes: "#B8BCC4", outfit: "cloak", cape: "#CDD1D8", trim: "#F6F7F9" }), skin: "#E8EAEE", skinShade: "#BFC4CC", hair: "#CDD1D8" },
  robot: { ...beast("robot", "#B9C6D2", "#6FA8C8", "#5A6E82"), outfit: "circuit", shoes: "#4A5A6A", hair: "#E8EEF4" },
  robot2: { ...beast("robot", "#F2A04A", "#D8782E", "#5A5E6A"), outfit: "circuit", shoes: "#4A4A56", hair: "#FFE2A8", build: "heavy" },
  robot3: { ...beast("robot", "#F4F0F4", "#E878A0", "#C85A84"), outfit: "circuit", shoes: "#A8446A", hair: "#FFD0E0", build: "slim", lashes: true },
  alien: { ...beast("alien", "#8ED06A", "#5A4A9A", "#5A4A9A"), outfit: "spacesuit", trim: "#F4C64E", build: "slim" },
  alien2: { ...beast("alien", "#B89AE0", "#2FA08E", "#246E64"), bottomStyle: "robe", outfit: "habit", trim: "#F4F0FA" },
  catPerson: beast("cat", "#F2A04A", "#4A6A9A", "#33405E", { outfit: "turtleneck" }),
  catDetective: beast("cat", "#6A6E7E", "#E8E2D2", "#4A4030", { outfit: "coat", cape: "#B8925A", trim: "#8A6A3E", hat: "bowler", hatColor: "#5A4632", hold: "magnifier" }),
  dogPerson: beast("dog", "#D9A05E", "#C8443E", "#4F6E9A", { outfit: "hoodie" }),
  dogCop: beast("dog", "#A8764A", "#2C3F66", "#1E2A44", { badge: true, tie: "#111827", hat: "police", hatColor: "#1B2640" }),
  bearPerson: beast("bear", "#8E5E3A", "#4A8A5A", "#4A4238", { outfit: "overalls", build: "heavy", trim: "#F4C64E" }),
  pandaPerson: beast("panda", "#F6F4F0", "#3FA08E", "#2B2A32", { outfit: "kimono", trim: "#C8344A", shoes: "#2B2A32", build: "heavy" }),
  foxPerson: beast("fox", "#E8743A", "#2F6F5A", "#3A3440", { outfit: "vest", trim: "#8E5A2E" }),
  foxLady: beast("fox", "#D8562E", "#7A3F9C", "#7A3F9C", { outfit: "gown", bottomStyle: "skirt", trim: "#F4C64E", lashes: true, extras: ["necklace"] }),
  rabbitPerson: beast("rabbit", "#F0ECE8", "#8AB8E0", "#6A6E8A", { outfit: "vest", trim: "#C8344A", extras: ["bowtie"], accent: "#F4C64E" }),
  lionKing: beast("lion", "#E8B05C", "#8E1D3F", "#4A2E3E", { outfit: "cloak", cape: "#C8344A", trim: "#F4C64E", hat: "crown", build: "broad" }),
  lionJudge: beast("lion", "#E0A850", "#1C1C26", "#1C1C26", { bottomStyle: "robe", outfit: "judgeRobe", trim: "#8E1D2F", extras: ["jabot"] }),
  pigPerson: beast("pig", "#F4B0B4", "#5A8AB8", "#5A7AA0", { outfit: "overalls", build: "heavy" }),
  frogPerson: beast("frog", "#7FC05A", "#C89048", "#6B5A46", { outfit: "vest", trim: "#8E3A2E", extras: ["bowtie"], accent: "#C8344A" }),
  mousePerson: beast("mouse", "#B0AAB4", "#F2C14E", "#C8344A", { outfit: "stripes", trim: "#FFFFFF", build: "child" }),
  wolfPerson: beast("wolf", "#7A8290", "#2A2C34", "#3A4458", { outfit: "bomber", trim: "#8792A0", jacket: suit("#33353F"), build: "broad" }),
};

export const LOOKS: Record<string, Look> = { ...MODERN, ...HISTORY, ...FANTASY };

/* ----------------------------------------------------------- casting helpers */
/** Every role with more than one face, so no two videos need the same judge. */
export const CAST = {
  judge: ["judge", "judge2", "judge3", "judge4", "judge5", "judge6", "judge7", "judge8", "lionJudge"],
  lawyer: ["lawyer", "lawyer2", "lawyer3", "lawyer4", "lawyer5"],
  jury: ["jurorMan", "jurorWoman", "womanA", "womanC", "officeWorker", "hipster", "grandma2", "grandpa2", "hijabWoman", "dad", "mum", "teacher2"],
  detective: ["detective", "detective2", "detective3", "detective4", "detective5", "sleuth", "catDetective"],
  police: ["cop", "cop2", "cop3", "cop4", "trooper", "bailiff", "dogCop"],
  guard: ["guard", "securityGuard", "bailiff", "agent"],
  criminal: ["jumpsuit", "prisoner", "burglar", "gangster"],
  rescue: ["firefighter", "firefighter2", "paramedic"],
  military: ["soldier", "soldier2", "general"],
  doctor: ["doctor", "doctor2", "doctor3", "surgeon", "dentist"],
  nurse: ["nurse", "nurse2", "paramedic"],
  scientist: ["scientist", "scientist2", "madScientist", "professor"],
  teacher: ["teacher", "teacher2", "professor"],
  student: ["student", "student2", "graduate", "teen", "teen2"],
  reporter: ["reporter", "reporter2", "photographer"],
  business: ["businessman", "businesswoman", "tycoon", "officeWorker", "suit"],
  politician: ["politician", "statesman", "businesswoman", "lawyer5"],
  builder: ["builder", "builder2", "worker", "mechanic", "plumber"],
  cook: ["chef", "chef2", "waiter", "barista", "butcher"],
  performer: ["musician", "rocker", "singer", "magician", "clown", "mariachi"],
  athlete: ["athlete", "footballer", "runner", "boxer", "cyclist", "coach"],
  child: ["boy", "boy2", "girl", "girl2", "girl3", "toddler"],
  elder: ["grandma", "grandma2", "grandpa", "grandpa2"],
  man: ["casual", "dad", "hipster", "jurorMan", "programmer", "businessman", "tourist", "beachGuy", "rainyDay", "partyGuest"],
  woman: ["womanA", "womanB", "womanC", "womanD", "womanE", "mum", "jurorWoman", "influencer", "punkGirl", "hijabWoman", "sariWoman", "hiker"],
  king: ["king", "king2", "king3", "king4", "shah", "pharaoh", "featherKing", "lionKing"],
  queen: ["queen", "queen2", "queen3", "warriorQueen", "featherQueen", "princess"],
  emperor: ["emperor", "emperor2", "emperor3", "emperor4", "emperor5"],
  knight: ["knight", "knight2", "plateKnight", "plateKnight2"],
  warrior: ["viking", "saxon", "samurai", "hoplite", "gladiator", "gladiator2", "snakeWarrior", "jungleWarrior", "youngWarrior", "steppeArcher", "forestArcher"],
  cleric: ["bishop", "bishop2", "bishop3", "monk", "monk2", "monk3", "monk4", "nun", "vicar"],
  peasant: ["villager", "townsman", "townswoman", "clansman", "clansman2", "clanswoman", "craftsman", "citizen", "farmer"],
  explorer: ["explorer", "archaeologist", "archaeologist2", "naturalist", "aviator", "hiker"],
  pirate: ["pirate", "pirate2", "pirate3"],
  western: ["cowboy", "cowgirl", "sheriff", "goldMiner"],
  magic: ["wizard", "wizard2", "witch", "witch2", "fairy", "elf"],
  monster: ["vampire", "vampireQueen", "patchMonster", "mummy", "zombie", "skeleton", "imp", "goblin"],
  hero: ["superhero", "superheroine", "rocketGirl"],
  robot: ["robot", "robot2", "robot3"],
  alien: ["alien", "alien2"],
  animal: ["catPerson", "dogPerson", "bearPerson", "pandaPerson", "foxPerson", "foxLady", "rabbitPerson", "pigPerson", "frogPerson", "mousePerson", "wolfPerson"],
} as const;
export type Role = keyof typeof CAST;

/** Picks `n` different characters for a role. The seed decides which, so use the video's name: same video, same cast; new video, new cast. */
export const cast = (role: Role, seed: string, n = 1): Look[] =>
  [...CAST[role]].sort((a, b) => random(`${seed}-${role}-${a}`) - random(`${seed}-${role}-${b}`)).slice(0, n).map((k) => LOOKS[k]);

const pick = <T,>(list: readonly T[], seed: string) => list[Math.floor(random(seed) * list.length)];
const SHORT_HAIR: HairStyle[] = ["short", "sidePart", "receding", "combover", "bald", "buzz", "undercut", "flattop", "wavy", "curly", "afro", "dreads", "pompadour", "spiky", "bowl", "topknot"];
const LONG_HAIR: HairStyle[] = ["long", "bob", "bun", "waves", "bangs", "pixie", "ponytail", "curly", "afro", "braids", "twinBuns"];
/**
 * Makes a new person from an existing look: same job and clothes, different skin, hair, face, nose, beard and glasses.
 * vary(LOOKS.judge, "case-12") gives a judge nobody has seen before. Endless crowds: vary(LOOKS.casual, `crowd${i}`, true).
 * Pass true as the third argument to change the colour of the top as well.
 */
export const vary = (look: Look, seed: string, recolour = false): Look => {
  if (look.species && look.species !== "human") return look;
  const chance = (k: string, p: number) => random(`${seed}${k}`) < p;
  const skinName = pick(Object.keys(SKINS) as SkinName[], `${seed}s`);
  const [skin, skinShade] = SKINS[skinName];
  const darkSkin = skinName === "deep" || skinName === "ebony" || skinName === "brown";
  const hair = HAIRS[pick(darkSkin ? (["black", "black", "brown", "grey", "white"] as const) : (Object.keys(HAIRS) as HairName[]), `${seed}h`)];
  const woman = look.lashes || (LONG_HAIR.includes(look.hairStyle) && !look.beard && !look.mustache && !SHORT_HAIR.includes(look.hairStyle));
  const covered = look.hat && look.hat !== "none";
  const bearded = !woman && chance("b", 0.35);
  const bare = look.top === look.skin;
  const cloth = pick(["#C8443E", "#E8842E", "#E8B04A", "#5E9A5A", "#2FA08E", "#4A7AB0", "#6A5AA8", "#C0617A", "#8A6A4A", "#5A6472"], `${seed}c`);
  return {
    ...look, skin, skinShade, hair,
    hairStyle: covered ? look.hairStyle : pick(woman ? LONG_HAIR : SHORT_HAIR, `${seed}k`),
    beard: bearded ? hair : undefined, beardStyle: pick(["full", "goatee"] as const, `${seed}bs`),
    mustache: !woman && !bearded && chance("m", 0.3), mustacheStyle: pick(["plain", "walrus", "handlebar"] as const, `${seed}ms`),
    glasses: chance("g", 0.4), glassesStyle: pick(woman ? (["square", "round", "cat"] as const) : (["square", "round"] as const), `${seed}gs`),
    build: look.build ?? pick(["average", "average", "slim", "broad", "heavy"] as const, `${seed}w`),
    face: pick(["oval", "round", "long", "square", "heart", "jowly"] as const, `${seed}f`),
    nose: pick(["small", "button", "big", "pointed", "wide", "hooked"] as const, `${seed}n`),
    ...(bare ? { top: skin, topShade: skinShade, bottom: look.bottom === look.skin ? skin : look.bottom } : recolour ? { top: cloth, topShade: shade(cloth, 0.8) } : {}),
  };
};
