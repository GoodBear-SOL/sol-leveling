export type StatKey = "str" | "agi" | "vit" | "int" | "per" | "luk";

export const STAT_KEYS: StatKey[] = ["str", "agi", "vit", "int", "per", "luk"];

export const STAT_BLURB: Record<StatKey, string> = {
  str: "Attack",
  agi: "Speed and strike rate",
  vit: "Health and defense",
  int: "Coins and tonic strength",
  per: "Experience and reach",
  luk: "Critical strikes",
};

export type ItemKind = "tonic" | "elixir" | "weapon" | "armor" | "charm";

export type Item = {
  id: string;
  name: string;
  cost: number;
  blurb: string;
  kind: ItemKind;
  atk?: number;
  def?: number;
  hp?: number;
  agi?: number;
  vit?: number;
  luk?: number;
  heal?: number;
};

export const ITEMS: Item[] = [
  { id: "tonic", name: "Gate Tonic", cost: 28, blurb: "Restore 48 HP. Carry up to 9.", kind: "tonic", heal: 48 },
  { id: "elixir", name: "Deep Elixir", cost: 85, blurb: "Restore 140 HP. Carry up to 5.", kind: "elixir", heal: 140 },
  { id: "blade1", name: "Hunter Blade", cost: 70, blurb: "+5 attack", kind: "weapon", atk: 5 },
  { id: "blade2", name: "Rift Edge", cost: 260, blurb: "+12 attack", kind: "weapon", atk: 12 },
  { id: "blade3", name: "Monarch Fang", cost: 880, blurb: "+24 attack", kind: "weapon", atk: 24 },
  { id: "coat1", name: "Ash Coat", cost: 90, blurb: "+3 defense, +24 HP", kind: "armor", def: 3, hp: 24 },
  { id: "coat2", name: "Gate Plate", cost: 340, blurb: "+8 defense, +60 HP", kind: "armor", def: 8, hp: 60 },
  { id: "coat3", name: "Abyss Mail", cost: 1040, blurb: "+16 defense, +130 HP", kind: "armor", def: 16, hp: 130 },
  { id: "charm1", name: "Luck Thread", cost: 160, blurb: "+4 luck", kind: "charm", luk: 4 },
  { id: "charm2", name: "Swift Seal", cost: 210, blurb: "+6 agility", kind: "charm", agi: 6 },
  { id: "charm3", name: "Vital Core", cost: 210, blurb: "+6 vitality", kind: "charm", vit: 6 },
];

export function itemById(id: string | null): Item | undefined {
  if (!id) return undefined;
  return ITEMS.find((item) => item.id === id);
}

export type BeastShape = "rat" | "wolf" | "thorn" | "wraith" | "knight" | "lord";

export type BeastKind = {
  id: string;
  name: string;
  shape: BeastShape;
  min: number;
  max: number;
  minDist: number;
  maxDist: number;
  count: number;
  hp: number;
  atk: number;
  speed: number;
  aggro: number;
  touch: number;
  r: number;
  coin: number;
  xp: number;
  stat: StatKey;
  tint: string;
  accent: string;
};

export const KINDS: BeastKind[] = [
  { id: "rat", name: "Gate Rat", shape: "rat", min: 1, max: 6, minDist: 6, maxDist: 15, count: 8, hp: 18, atk: 5, speed: 74, aggro: 150, touch: 22, r: 12, coin: 3, xp: 8, stat: "agi", tint: "#8a6244", accent: "#e6c2a0" },
  { id: "wolf", name: "Ash Wolf", shape: "wolf", min: 7, max: 16, minDist: 13, maxDist: 24, count: 7, hp: 30, atk: 8, speed: 108, aggro: 190, touch: 26, r: 15, coin: 5, xp: 14, stat: "str", tint: "#6e7f78", accent: "#d5e2da" },
  { id: "thorn", name: "Thornback", shape: "thorn", min: 12, max: 22, minDist: 18, maxDist: 30, count: 6, hp: 48, atk: 11, speed: 58, aggro: 150, touch: 30, r: 16, coin: 8, xp: 20, stat: "vit", tint: "#3f6b45", accent: "#b7d7a8" },
  { id: "wraith", name: "Rift Wraith", shape: "wraith", min: 18, max: 32, minDist: 26, maxDist: 38, count: 5, hp: 42, atk: 16, speed: 96, aggro: 210, touch: 26, r: 14, coin: 12, xp: 30, stat: "int", tint: "#6d628f", accent: "#d9d2f0" },
  { id: "knight", name: "Gate Knight", shape: "knight", min: 26, max: 42, minDist: 34, maxDist: 48, count: 4, hp: 78, atk: 18, speed: 54, aggro: 170, touch: 32, r: 16, coin: 18, xp: 44, stat: "str", tint: "#b7a88a", accent: "#f3e6c4" },
  { id: "lord", name: "Abyss Lord", shape: "lord", min: 36, max: 55, minDist: 42, maxDist: 60, count: 3, hp: 120, atk: 26, speed: 64, aggro: 230, touch: 36, r: 20, coin: 36, xp: 70, stat: "luk", tint: "#8f3d32", accent: "#f0b08a" },
];

export function rankOf(level: number): { code: string; title: string } {
  if (level >= 42) return { code: "S", title: "Sovereign" };
  if (level >= 30) return { code: "A", title: "Ascendant" };
  if (level >= 20) return { code: "B", title: "Slayer" };
  if (level >= 12) return { code: "C", title: "Gatewalker" };
  if (level >= 5) return { code: "D", title: "Tracker" };
  return { code: "E", title: "Unawakened" };
}

export function xpToNext(level: number): number {
  return Math.round(22 + level * 14 + level * level * 0.65);
}

export type Derived = {
  str: number;
  agi: number;
  vit: number;
  int: number;
  per: number;
  luk: number;
  bonusAgi: number;
  bonusVit: number;
  bonusLuk: number;
  atk: number;
  def: number;
  maxHp: number;
  speed: number;
  crit: number;
  range: number;
  attackCd: number;
  weaponName: string;
  armorName: string;
  charmName: string;
};

export function derived(p: {
  level: number;
  str: number;
  agi: number;
  vit: number;
  int: number;
  per: number;
  luk: number;
  weaponId: string | null;
  armorId: string | null;
  charmId: string | null;
}): Derived {
  const weapon = itemById(p.weaponId);
  const armor = itemById(p.armorId);
  const charm = itemById(p.charmId);
  const agi = p.agi + (charm?.agi ?? 0);
  const vit = p.vit + (charm?.vit ?? 0);
  const luk = p.luk + (charm?.luk ?? 0);
  return {
    str: p.str,
    agi,
    vit,
    int: p.int,
    per: p.per,
    luk,
    bonusAgi: charm?.agi ?? 0,
    bonusVit: charm?.vit ?? 0,
    bonusLuk: charm?.luk ?? 0,
    atk: 4 + p.level * 1.15 + p.str * 1.55 + (weapon?.atk ?? 0),
    def: vit * 0.4 + (armor?.def ?? 0),
    maxHp: Math.round(36 + p.level * 6 + vit * 7 + (armor?.hp ?? 0)),
    speed: 128 + agi * 1.6,
    crit: Math.min(0.45, 0.04 + luk * 0.007),
    range: 36 + p.per * 0.4,
    attackCd: Math.max(0.26, 0.56 - agi * 0.0055),
    weaponName: weapon?.name ?? "Bare hands",
    armorName: armor?.name ?? "None",
    charmName: charm?.name ?? "None",
  };
}

export function objective(p: {
  kills: number;
  weaponId: string | null;
  level: number;
  points: number;
}): string {
  if (p.kills < 1) return "Leave camp by any road. Aim with the mouse. Strike with click or Space.";
  if (p.kills < 4) return "Fell a few more beasts. Coins and stats come from the kill.";
  if (!p.weaponId) return "Open Provisions and buy a blade before you push further from camp.";
  if (p.points > 0) return "You have unspent stat points. Open the record and assign them.";
  if (p.level < 8) return "Ashwood is the next ring out from camp. Stronger beasts pay better.";
  if (p.level < 18) return "The Rift lies beyond Ashwood. Armor matters there.";
  if (p.level < 32) return "The Abyss waits in the far corners of the map. Lords do not forgive a rush.";
  return "Keep hunting. Rank S is earned, not given.";
}
