import { CharacterModifier } from "./types";
import { buildGlobalCustomId } from "./util";

export const ROTMG_CLASSES = [
  "Knight",
  "Warrior",
  "Paladin",
  "Assassin",
  "Rogue",
  "Trickster",
  "Archer",
  "Huntress",
  "Mystic",
  "Wizard",
  "Necromancer",
  "Ninja",
  "Samurai",
  "Priest",
  "Sorcerer",
  "Bard",
  "Summoner",
  "Kensei",
  "Druid"
] as const;

export const CHARACTER_MODIFIERS = [
  "No_Pet",
  "Crucible",
  "UT_ST_Only",
  "Duo",
  "No_Loot_Boosts",
  "Quest_Chests_Allowed",
  "Shiny_Only",
] as const;
export const SELECTABLE_CHARACTER_MODIFIERS = [
  "No_Pet",
  "UT_ST_Only",
  "No_Loot_Boosts",
  "Quest_Chests_Allowed",
  "Shiny_Only",
] as const;
export const CHARACTER_MODIFER_PERCENTS: Record<CharacterModifier, number> = {
  No_Pet: 10,
  Crucible: 7,
  UT_ST_Only: 3,
  Duo: -5,
  No_Loot_Boosts: 5,
  Quest_Chests_Allowed: -5,
  Shiny_Only: 5,
} as const;

export const ACL_GROUPS = ["Admin", "Moderator", "Officer", "Contest Staff", "Contestant"] as const;

export const DEFAULT_TIMEOUT_MS = 300_000; // 5 minutes

export const CONTEST_POST_BUTTON_CUSTOM_IDS = {
  signUp: buildGlobalCustomId("contestPost", "signUp"),
  signOut: buildGlobalCustomId("contestPost", "signOut"),
  newCharacter: buildGlobalCustomId("contestPost", "newCharacter"),
  editCharacter: buildGlobalCustomId("contestPost", "editCharacter"),
};

export const SUBMISSION_POST_BUTTON_CUSTOM_IDS = {
  accept: buildGlobalCustomId("submissionPost", "accept"),
  reject: buildGlobalCustomId("submissionPost", "reject"),
};
