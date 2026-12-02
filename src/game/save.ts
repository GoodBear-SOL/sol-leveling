import type { StatKey } from "./content";
import { STAT_KEYS } from "./content";

export type LogBlob = { kind: "system" | "chat" | "world"; text: string; who?: string };

export type HunterBlob = {
  version: 1;
  name: string;
  x: number;
  y: number;
  fx: number;
  fy: number;
  hp: number;
  level: number;
  xp: number;
  coins: number;
  str: number;
  agi: number;
  vit: number;
  int: number;
  per: number;
  luk: number;
  points: number;
  weaponId: string | null;
  armorId: string | null;
  charmId: string | null;
  tonics: number;
  elixirs: number;
  kills: number;
  log: LogBlob[];
};

const KEY = "velora-hunter-v1";

function num(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === "number" && Number.isFinite(value) ? value : fallback;
  return Math.min(max, Math.max(min, n));
}

function cleanName(value: unknown): string {
  if (typeof value !== "string") return "Hunter";
  const name = value.replace(/[^\p{L}\p{N} '_.-]/gu, "").slice(0, 16).trim();
  return name || "Hunter";
}

export function parseBlob(raw: unknown): HunterBlob | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const stats = {} as Record<StatKey, number>;
  for (const key of STAT_KEYS) stats[key] = num(o[key], 5, 1, 99);
  const logRaw = Array.isArray(o.log) ? o.log.slice(-20) : [];
  const log: LogBlob[] = [];
  for (const line of logRaw) {
    if (!line || typeof line !== "object") continue;
    const row = line as Record<string, unknown>;
    const kind = row.kind === "chat" || row.kind === "world" ? row.kind : "system";
    const text = typeof row.text === "string" ? row.text.slice(0, 180) : "";
    if (!text) continue;
    const who = typeof row.who === "string" ? row.who.slice(0, 16) : undefined;
    log.push({ kind, text, who });
  }
  return {
    version: 1,
    name: cleanName(o.name),
    x: num(o.x, 0, 0, 10000),
    y: num(o.y, 0, 0, 10000),
    fx: num(o.fx, 1, -1, 1),
    fy: num(o.fy, 0, -1, 1),
    hp: num(o.hp, 80, 0, 9999),
    level: num(o.level, 1, 1, 60),
    xp: num(o.xp, 0, 0, 999999),
    coins: num(o.coins, 0, 0, 9999999),
    ...stats,
    points: num(o.points, 0, 0, 200),
    weaponId: typeof o.weaponId === "string" ? o.weaponId : null,
    armorId: typeof o.armorId === "string" ? o.armorId : null,
    charmId: typeof o.charmId === "string" ? o.charmId : null,
    tonics: num(o.tonics, 1, 0, 9),
    elixirs: num(o.elixirs, 0, 0, 5),
    kills: num(o.kills, 0, 0, 999999),
    log,
  };
}

export function loadSave(): HunterBlob | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    return parseBlob(JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
}

export function writeSave(blob: HunterBlob): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(blob));
  } catch {
    // Private mode or a full disk should not crash the hunt.
  }
}
