export const TILE = 32;
export const COLS = 96;
export const ROWS = 96;
export const CAMP_TX = 48;
export const CAMP_TY = 48;

// Zones are rings around the camp: Meadow, Ashwood, The Rift, then the Abyss out in the corners.
export const ZONE_EDGES = [14, 26, 38];

export function ringAt(tx: number, ty: number): number {
  const d = Math.hypot(tx - CAMP_TX, ty - CAMP_TY);
  if (d < ZONE_EDGES[0]!) return 0;
  if (d < ZONE_EDGES[1]!) return 1;
  if (d < ZONE_EDGES[2]!) return 2;
  return 3;
}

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
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

export function buildWorld(): World {
  const tiles = new Uint8Array(COLS * ROWS);
  const at = (x: number, y: number) => y * COLS + x;
  const inside = (x: number, y: number) => x > 0 && y > 0 && x < COLS - 1 && y < ROWS - 1;

  // Scatter: denser rock and pillars the further you are from camp.
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (!inside(x, y)) {
        tiles[at(x, y)] = 1;
        continue;
      }
      const ring = ringAt(x, y);
      const n = hash(x, y, 7);
      const rock = 0.9 - ring * 0.025;
      const tree = rock - 0.06;
      const pillar = tree - (0.035 + ring * 0.01);
      if (n > rock) tiles[at(x, y)] = 1;
      else if (n > tree) tiles[at(x, y)] = 3;
      else if (n > pillar && hash(x, y, 3) > 0.55) tiles[at(x, y)] = 4;
      else tiles[at(x, y)] = 0;
    }
  }

  // Ridges between zones, with wide gaps so the player can cut across between roads.
  for (let y = 1; y < ROWS - 1; y++) {
    for (let x = 1; x < COLS - 1; x++) {
      const dx = x - CAMP_TX;
      const dy = y - CAMP_TY;
      const d = Math.hypot(dx, dy);
      for (let i = 0; i < ZONE_EDGES.length; i++) {
        if (Math.abs(d - ZONE_EDGES[i]!) > 1.1) continue;
        const seg = Math.floor(((Math.atan2(dy, dx) + Math.PI) / (Math.PI * 2)) * 14);
        if (hash(seg, i, 41) < 0.55) tiles[at(x, y)] = 1;
      }
    }
  }

  // Open glades so every zone has places to fight and rest.
  for (let g = 0; g < 26; g++) {
    const gx = 6 + Math.floor(hash(g, 1, 51) * (COLS - 12));
    const gy = 6 + Math.floor(hash(g, 2, 53) * (ROWS - 12));
    const gr = 3 + Math.floor(hash(g, 3, 57) * 3);
    for (let y = gy - gr; y <= gy + gr; y++) {
      for (let x = gx - gr; x <= gx + gr; x++) {
        if (!inside(x, y)) continue;
        if ((x - gx) ** 2 + (y - gy) ** 2 <= gr * gr) tiles[at(x, y)] = 0;
      }
    }
  }

  // Camp ground.
  for (let y = CAMP_TY - 5; y <= CAMP_TY + 5; y++) {
    for (let x = CAMP_TX - 5; x <= CAMP_TX + 5; x++) {
      if (!inside(x, y)) continue;
      const dx = x - CAMP_TX;
      const dy = y - CAMP_TY;
      if (dx * dx + dy * dy <= 22) tiles[at(x, y)] = 2;
    }
  }

  // Winding roads out of camp in every direction, wide enough to walk three abreast.
  const dirs: Array<[number, number, number]> = [
    [1, 0, 0.3],
    [0, 1, 1.7],
    [-1, 0, 2.9],
    [0, -1, 4.1],
  ];
  for (const [ux, uy, phase] of dirs) {
    const px = -uy;
    const py = ux;
    for (let t = 4; t <= 46; t += 0.5) {
      const sway = Math.sin(t * 0.21 + phase) * 4 + Math.sin(t * 0.09 + phase * 2) * 3;
      const cx = CAMP_TX + ux * t + px * sway;
      const cy = CAMP_TY + uy * t + py * sway;
      for (let w = -1; w <= 1; w++) {
        const x = Math.round(cx + px * w);
        const y = Math.round(cy + py * w);
        if (!inside(x, y)) continue;
        if (tiles[at(x, y)] !== 2) tiles[at(x, y)] = 5;
      }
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
  { x: CAMP_TX * TILE, y: (CAMP_TY - 9) * TILE, label: "MEADOW", sub: "Lv 1 – 8" },
  { x: (CAMP_TX + 20) * TILE, y: (CAMP_TY - 3) * TILE, label: "ASHWOOD", sub: "Lv 8 – 18" },
  { x: (CAMP_TX - 3) * TILE, y: (CAMP_TY + 32) * TILE, label: "THE RIFT", sub: "Lv 18 – 32" },
  { x: (CAMP_TX - 42) * TILE, y: (CAMP_TY - 3) * TILE, label: "ABYSS", sub: "Lv 32 +" },
];

export function zoneAt(x: number, y: number): { name: string; range: string } {
  const ring = ringAt(x / TILE, y / TILE);
  if (ring === 0) return { name: "Meadow", range: "Lv 1–8" };
  if (ring === 1) return { name: "Ashwood", range: "Lv 8–18" };
  if (ring === 2) return { name: "The Rift", range: "Lv 18–32" };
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
