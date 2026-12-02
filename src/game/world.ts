export const TILE = 32;
export const COLS = 64;
export const ROWS = 64;
export const CAMP_TX = 8;
export const CAMP_TY = 32;

export type World = {
  tiles: Uint8Array;
  campX: number;
  campY: number;
  npcX: number;
  npcY: number;
  safeR: number;
};

export type Mark = { x: number; y: number; label: string; sub: string };

export function hash(x: number, y: number, s: number): number {
  let n = (x * 374761393 + y * 668265263 + s * 1442695041) | 0;
  n = Math.imul(n ^ (n >> 13), 1274126177);
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
}

export function buildWorld(): World {
  const tiles = new Uint8Array(COLS * ROWS);
  const at = (x: number, y: number) => y * COLS + x;
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const edge = x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1;
      if (edge) {
        tiles[at(x, y)] = 1;
        continue;
      }
      const n = hash(x, y, 7);
      if (n > 0.86) tiles[at(x, y)] = 1;
      else if (n > 0.8) tiles[at(x, y)] = 3;
      else if (n > 0.765 && hash(x, y, 3) > 0.55) tiles[at(x, y)] = 4;
      else tiles[at(x, y)] = 0;
    }
  }
  for (let y = CAMP_TY - 5; y <= CAMP_TY + 5; y++) {
    for (let x = CAMP_TX - 5; x <= CAMP_TX + 5; x++) {
      if (x <= 0 || y <= 0 || x >= COLS - 1 || y >= ROWS - 1) continue;
      const dx = x - CAMP_TX;
      const dy = y - CAMP_TY;
      if (dx * dx + dy * dy <= 22) tiles[at(x, y)] = 2;
    }
  }
  for (let x = CAMP_TX; x < COLS - 2; x++) {
    for (const y of [CAMP_TY - 1, CAMP_TY, CAMP_TY + 1]) {
      const i = at(x, y);
      if (tiles[i] !== 2) tiles[i] = 5;
    }
  }
  return {
    tiles,
    campX: CAMP_TX * TILE + TILE / 2,
    campY: CAMP_TY * TILE + TILE / 2,
    npcX: CAMP_TX * TILE + TILE / 2 + 52,
    npcY: CAMP_TY * TILE + TILE / 2 + 6,
    safeR: 5.15 * TILE,
  };
}

export const MARKS: Mark[] = [
  { x: 15 * TILE, y: CAMP_TY * TILE - 78, label: "MEADOW", sub: "Lv 1 – 8" },
  { x: 24 * TILE, y: CAMP_TY * TILE - 78, label: "ASHWOOD", sub: "Lv 8 – 18" },
  { x: 36 * TILE, y: CAMP_TY * TILE - 78, label: "THE RIFT", sub: "Lv 18 – 32" },
  { x: 50 * TILE, y: CAMP_TY * TILE - 78, label: "ABYSS", sub: "Lv 32 +" },
];

export function zoneAt(x: number): { name: string; range: string } {
  const tx = x / TILE;
  if (tx < 18) return { name: "Meadow", range: "Lv 1–8" };
  if (tx < 30) return { name: "Ashwood", range: "Lv 8–18" };
  if (tx < 44) return { name: "The Rift", range: "Lv 18–32" };
  return { name: "Abyss", range: "Lv 32–55" };
}

export function solidCircle(tiles: Uint8Array, x: number, y: number, r: number): boolean {
  const minX = Math.floor((x - r) / TILE);
  const maxX = Math.floor((x + r) / TILE);
  const minY = Math.floor((y - r) / TILE);
  const maxY = Math.floor((y + r) / TILE);
  for (let ty = minY; ty <= maxY; ty++) {
    for (let tx = minX; tx <= maxX; tx++) {
      if (tx < 0 || ty < 0 || tx >= COLS || ty >= ROWS) return true;
      const tile = tiles[ty * COLS + tx] ?? 1;
      if (tile !== 1 && tile !== 3 && tile !== 4) continue;
      const nx = Math.max(tx * TILE, Math.min(x, tx * TILE + TILE));
      const ny = Math.max(ty * TILE, Math.min(y, ty * TILE + TILE));
      const dx = x - nx;
      const dy = y - ny;
      if (dx * dx + dy * dy < r * r) return true;
    }
  }
  return false;
}
