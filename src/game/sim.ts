import {
  KINDS,
  STAT_KEYS,
  derived,
  itemById,
  objective,
  rankOf,
  xpToNext,
  type BeastKind,
  type StatKey,
} from "./content";
import type { HunterBlob, LogBlob } from "./save";
import { COLS, ROWS, CAMP_TX, CAMP_TY, TILE, buildWorld, hash, solidCircle, zoneAt, type World } from "./world";

export type LogLine = { id: number; kind: "system" | "chat" | "world"; text: string; who?: string };

export type Hud = {
  name: string;
  level: number;
  rankCode: string;
  rankTitle: string;
  xp: number;
  xpNext: number;
  hp: number;
  maxHp: number;
  coins: number;
  points: number;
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
  crit: number;
  weapon: string;
  armor: string;
  charm: string;
  weaponId: string | null;
  armorId: string | null;
  charmId: string | null;
  tonics: number;
  elixirs: number;
  kills: number;
  wallet: string | null;
  down: boolean;
  nearNpc: boolean;
  objective: string;
  zone: string;
  zoneRange: string;
  log: LogLine[];
  ready: boolean;
};

export type Beast = {
  id: number;
  kind: BeastKind;
  level: number;
  elite: boolean;
  x: number;
  y: number;
  hx: number;
  hy: number;
  hp: number;
  maxHp: number;
  atk: number;
  speed: number;
  coins: number;
  xp: number;
  attackTimer: number;
  flash: number;
  respawn: number;
  wanderT: number;
  wx: number;
  wy: number;
  knockX: number;
  knockY: number;
};

export type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string; r: number };
export type Floater = { x: number; y: number; vy: number; life: number; text: string; color: string };

export type SlayInfo = { name: string; enemy: string; level: number };

const PR = 12;

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function norm(x: number, y: number) {
  const l = Math.hypot(x, y);
  if (l < 0.001) return { x: 0, y: 0 };
  return { x: x / l, y: y / l };
}

function bake(kind: BeastKind, level: number, elite: boolean) {
  const scale = 0.55 + level * 0.075;
  return {
    maxHp: Math.max(8, Math.round(kind.hp * scale * (elite ? 1.85 : 1))),
    atk: Math.max(2, Math.round(kind.atk * (0.65 + level * 0.055) * (elite ? 1.32 : 1))),
    coins: Math.max(1, Math.round(kind.coin * (0.55 + level * 0.12) * (elite ? 2.1 : 1))),
    xp: Math.max(4, Math.round(kind.xp * (0.6 + level * 0.09) * (elite ? 1.75 : 1))),
    speed: kind.speed * (elite ? 1.06 : 1),
  };
}

function findSpawn(tiles: Uint8Array, minDist: number, maxDist: number, salt: number) {
  const campX = CAMP_TX;
  const campY = CAMP_TY;
  const cols = COLS;
  const rows = ROWS;
  const ok = (x: number, y: number) => {
    if (x < 2 || y < 2 || x >= cols - 2 || y >= rows - 2) return false;
    const d = Math.hypot(x - campX, y - campY);
    if (d < minDist || d > maxDist) return false;
    return tiles[y * cols + x] === 0;
  };
  for (let i = 0; i < 600; i++) {
    const x = 2 + Math.floor(hash(i, salt, 11) * (cols - 4));
    const y = 2 + Math.floor(hash(salt, i, 13) * (rows - 4));
    if (ok(x, y)) return { x: x * TILE + TILE / 2, y: y * TILE + TILE / 2 };
  }
  for (let y = 2; y < rows - 2; y++) {
    for (let x = 2; x < cols - 2; x++) {
      if (ok(x, y)) return { x: x * TILE + TILE / 2, y: y * TILE + TILE / 2 };
    }
  }
  return null;
}

export class Sim {
  readonly world: World;
  readonly beasts: Beast[] = [];
  particles: Particle[] = [];
  floaters: Floater[] = [];
  readonly cam = { x: 0, y: 0 };
  shake = 0;
  time = 0;
  zoom = 1.8;
  viewW = 1280;
  viewH = 720;
  live = false;
  block = false;
  stickX = 0;
  stickY = 0;
  attackHeld = false;
  aim: { x: number; y: number } | null = null;
  keys = new Set<string>();
  player = this.freshPlayer();
  onSlay: ((info: SlayInfo) => void) | null = null;

  private log: LogLine[] = [];
  private logId = 1;
  private events: string[] = [];
  private hitstop = 0;
  private useInjected = false;
  private injected = new Set<string>();
  private padAttack = false;

  constructor() {
    this.world = buildWorld();
    this.player.x = this.world.campX;
    this.player.y = this.world.campY;
    this.player.hp = this.maxHp();
    this.cam.x = this.player.x;
    this.cam.y = this.player.y;
    this.seedBeasts();
    this.pushLog({
      kind: "system",
      text: "The gate is open. Beasts out in the wild carry levels, coins, and stat growth.",
    });
  }

  private freshPlayer() {
    return {
      name: "Hunter",
      x: 0,
      y: 0,
      fx: 1,
      fy: 0,
      yaw: 0,
      speed: 0,
      hp: 80,
      level: 1,
      xp: 0,
      coins: 0,
      str: 5,
      agi: 5,
      vit: 5,
      int: 5,
      per: 5,
      luk: 5,
      points: 0,
      weaponId: null as string | null,
      armorId: null as string | null,
      charmId: null as string | null,
      tonics: 1,
      elixirs: 0,
      kills: 0,
      wallet: null as string | null,
      attackTimer: 0,
      swing: 0,
      iframe: 0,
      down: 0,
    };
  }

  maxHp() {
    return derived(this.player).maxHp;
  }

  setInjected(codes: string[]) {
    this.useInjected = true;
    this.injected = new Set(codes);
  }

  setWallet(key: string | null) {
    if (this.player.wallet === key) return;
    this.player.wallet = key;
    this.pushLog({
      kind: "system",
      text: key
        ? "Wallet sealed. Other hunters can see the address. Your record stays in this browser."
        : "Wallet disconnected. The hunt on this device is unchanged.",
    });
  }

  setName(name: string) {
    const clean = name.replace(/[^\p{L}\p{N} '_.-]/gu, "").slice(0, 16);
    this.player.name = clean || "Hunter";
  }

  pushLog(line: { kind: LogLine["kind"]; text: string; who?: string }) {
    this.log.push({ id: this.logId++, kind: line.kind, text: line.text.slice(0, 180), who: line.who });
    if (this.log.length > 40) this.log.splice(0, this.log.length - 40);
  }

  consumeEvents(): string[] {
    if (this.events.length === 0) return [];
    const out = this.events.slice();
    this.events.length = 0;
    return out;
  }

  snapshot(): Hud {
    const d = derived(this.player);
    const zone = zoneAt(this.player.x, this.player.y);
    const rank = rankOf(this.player.level);
    const npc = Math.hypot(this.player.x - this.world.npcX, this.player.y - this.world.npcY);
    return {
      name: this.player.name,
      level: this.player.level,
      rankCode: rank.code,
      rankTitle: rank.title,
      xp: this.player.xp,
      xpNext: xpToNext(this.player.level),
      hp: Math.max(0, Math.round(this.player.hp)),
      maxHp: d.maxHp,
      coins: this.player.coins,
      points: this.player.points,
      str: this.player.str,
      agi: this.player.agi,
      vit: this.player.vit,
      int: this.player.int,
      per: this.player.per,
      luk: this.player.luk,
      bonusAgi: d.bonusAgi,
      bonusVit: d.bonusVit,
      bonusLuk: d.bonusLuk,
      atk: Math.round(d.atk),
      def: Math.round(d.def),
      crit: d.crit,
      weapon: d.weaponName,
      armor: d.armorName,
      charm: d.charmName,
      weaponId: this.player.weaponId,
      armorId: this.player.armorId,
      charmId: this.player.charmId,
      tonics: this.player.tonics,
      elixirs: this.player.elixirs,
      kills: this.player.kills,
      wallet: this.player.wallet,
      down: this.player.down > 0,
      nearNpc: npc < 78,
      objective: objective(this.player),
      zone: zone.name,
      zoneRange: zone.range,
      log: this.log,
      ready: this.player.attackTimer <= 0 && this.player.down <= 0,
    };
  }

  serialize(): HunterBlob {
    const p = this.player;
    const log: LogBlob[] = this.log.slice(-15).map((line) => ({
      kind: line.kind,
      text: line.text,
      who: line.who,
    }));
    return {
      version: 1,
      name: p.name,
      x: p.x,
      y: p.y,
      fx: p.fx,
      fy: p.fy,
      hp: p.hp,
      level: p.level,
      xp: p.xp,
      coins: p.coins,
      str: p.str,
      agi: p.agi,
      vit: p.vit,
      int: p.int,
      per: p.per,
      luk: p.luk,
      points: p.points,
      weaponId: p.weaponId,
      armorId: p.armorId,
      charmId: p.charmId,
      tonics: p.tonics,
      elixirs: p.elixirs,
      kills: p.kills,
      log,
    };
  }

  apply(blob: HunterBlob) {
    const p = this.player;
    p.name = blob.name;
    p.level = blob.level;
    p.xp = blob.xp;
    p.coins = blob.coins;
    p.str = blob.str;
    p.agi = blob.agi;
    p.vit = blob.vit;
    p.int = blob.int;
    p.per = blob.per;
    p.luk = blob.luk;
    p.points = blob.points;
    p.weaponId = itemById(blob.weaponId)?.kind === "weapon" ? blob.weaponId : null;
    p.armorId = itemById(blob.armorId)?.kind === "armor" ? blob.armorId : null;
    p.charmId = itemById(blob.charmId)?.kind === "charm" ? blob.charmId : null;
    p.tonics = blob.tonics;
    p.elixirs = blob.elixirs;
    p.kills = blob.kills;
    p.fx = blob.fx || 1;
    p.fy = blob.fy;
    const facing = Math.hypot(p.fx, p.fy) || 1;
    p.fx /= facing;
    p.fy /= facing;
    // The world layout changed, so saved coordinates no longer mean anything: start at camp.
    p.hp = clamp(blob.hp, 1, this.maxHp());
    p.down = 0;
    this.cam.x = p.x;
    this.cam.y = p.y;
    this.log = blob.log.map((line) => ({
      id: this.logId++,
      kind: line.kind,
      text: line.text,
      who: line.who,
    }));
  }

  buy(id: string): string {
    const item = itemById(id);
    if (!item) return "That item is gone.";
    const p = this.player;
    if (p.coins < item.cost) return `Need ${item.cost} coins.`;
    if (item.kind === "tonic") {
      if (p.tonics >= 9) return "Tonic belt is full.";
      p.tonics += 1;
    } else if (item.kind === "elixir") {
      if (p.elixirs >= 5) return "Elixir belt is full.";
      p.elixirs += 1;
    } else if (item.kind === "weapon") {
      const cur = itemById(p.weaponId)?.atk ?? 0;
      if ((item.atk ?? 0) <= cur) return "You already carry a stronger blade.";
      p.weaponId = item.id;
    } else if (item.kind === "armor") {
      const cur = itemById(p.armorId)?.def ?? 0;
      if ((item.def ?? 0) <= cur) return "You already wear stronger armor.";
      p.armorId = item.id;
    } else {
      if (p.charmId === item.id) return "That charm is already worn.";
      p.charmId = item.id;
    }
    p.coins -= item.cost;
    this.pushLog({ kind: "system", text: `Bought ${item.name} for ${item.cost} coins.` });
    this.events.push("coin");
    return `Bought ${item.name}.`;
  }

  spend(stat: StatKey) {
    const p = this.player;
    if (p.points <= 0) return;
    if (p[stat] >= 99) return;
    p[stat] += 1;
    p.points -= 1;
    if (stat === "vit") p.hp = Math.min(this.maxHp(), p.hp + 7);
    this.pushLog({ kind: "system", text: `${stat.toUpperCase()} raised to ${p[stat]}.` });
  }

  useTonic() {
    this.drink("tonic");
  }

  useElixir() {
    this.drink("elixir");
  }

  private drink(which: "tonic" | "elixir") {
    const p = this.player;
    const count = which === "tonic" ? p.tonics : p.elixirs;
    const item = itemById(which);
    if (!item || count <= 0) {
      this.pushLog({ kind: "system", text: which === "tonic" ? "No tonics left." : "No elixirs left." });
      return;
    }
    const max = this.maxHp();
    if (p.hp >= max - 0.5) {
      this.pushLog({ kind: "system", text: "Vitality is already full." });
      return;
    }
    const heal = Math.round((item.heal ?? 40) * (1 + p.int * 0.02));
    p.hp = Math.min(max, p.hp + heal);
    if (which === "tonic") p.tonics -= 1;
    else p.elixirs -= 1;
    this.float(p.x, p.y - 16, `+${heal}`, "#8dcea0");
    this.events.push("potion");
    this.pushLog({ kind: "system", text: `${item.name} restored ${heal} HP.` });
  }

  step(dt: number) {
    this.time += dt;
    this.presentation(dt);
    if (this.hitstop > 0) {
      this.hitstop -= dt;
      this.syncProbe(0);
      return;
    }
    const p = this.player;
    p.attackTimer = Math.max(0, p.attackTimer - dt);
    p.swing = Math.max(0, p.swing - dt);
    p.iframe = Math.max(0, p.iframe - dt);

    if (p.down > 0) {
      p.down -= dt;
      p.speed = 0;
      if (p.down <= 0) this.revive();
      this.beastsAI(dt, false);
      this.followCam(dt);
      this.syncProbe(0);
      return;
    }

    const blocked = this.block && !this.useInjected;
    const axes = blocked ? { x: 0, y: 0 } : this.readAxes();
    const moving = axes.x !== 0 || axes.y !== 0;
    const d = derived(p);
    const ox = p.x;
    const oy = p.y;
    if (moving) {
      this.tryMove(p, axes.x * d.speed * dt, axes.y * d.speed * dt, PR);
    }
    const moved = Math.hypot(p.x - ox, p.y - oy);
    p.speed = moved / dt;

    if (!this.useInjected && this.aim) {
      const adx = this.aim.x - p.x;
      const ady = this.aim.y - p.y;
      const al = Math.hypot(adx, ady);
      if (al > 8) {
        p.fx = adx / al;
        p.fy = ady / al;
      }
    } else if (moving) {
      p.fx = axes.x;
      p.fy = axes.y;
    }
    p.yaw = Math.atan2(-p.fx, -p.fy);

    const wantsAttack =
      !blocked &&
      p.down <= 0 &&
      (this.attackHeld ||
        this.padAttack ||
        (this.useInjected ? this.injected.has("Space") : this.keys.has("Space") || this.keys.has("KeyJ")));
    this.padAttack = false;
    if (wantsAttack && p.attackTimer <= 0) this.swingAt(d);

    this.beastsAI(dt, true);
    this.followCam(dt);
    this.syncProbe(p.speed);
    p.hp = clamp(p.hp, 0, d.maxHp);
  }

  private seedBeasts() {
    let id = 1;
    for (const kind of KINDS) {
      for (let n = 0; n < Math.round(kind.count * 1.8); n++) {
        const spot = findSpawn(this.world.tiles, kind.minDist, kind.maxDist, id * 17 + n);
        if (!spot) continue;
        const elite = hash(id, n, 19) > 0.84;
        const level = kind.min + Math.floor(hash(id, n, 23) * (kind.max - kind.min + 1));
        const stats = bake(kind, level, elite);
        this.beasts.push({
          id: id++,
          kind,
          level,
          elite,
          x: spot.x,
          y: spot.y,
          hx: spot.x,
          hy: spot.y,
          hp: stats.maxHp,
          maxHp: stats.maxHp,
          atk: stats.atk,
          speed: stats.speed,
          coins: stats.coins,
          xp: stats.xp,
          attackTimer: Math.random() * 0.6,
          flash: 0,
          respawn: 0,
          wanderT: 0.4 + Math.random(),
          wx: spot.x,
          wy: spot.y,
          knockX: 0,
          knockY: 0,
        });
      }
    }
  }

  private readAxes() {
    if (this.useInjected) return this.axesFrom(this.injected);
    if (Math.hypot(this.stickX, this.stickY) > 0.16) return norm(this.stickX, this.stickY);
    if (typeof navigator !== "undefined" && typeof navigator.getGamepads === "function") {
      const pad = navigator.getGamepads()[0];
      if (pad) {
        const gx = pad.axes[0] ?? 0;
        const gy = pad.axes[1] ?? 0;
        if (Math.hypot(gx, gy) > 0.22) return norm(gx, gy);
        if (pad.buttons[0]?.pressed || pad.buttons[7]?.pressed) this.padAttack = true;
      }
    }
    return this.axesFrom(this.keys);
  }

  /** Screen-space: A / left is negative X (left on screen). W / up is negative Y. */
  private axesFrom(keys: Set<string>) {
    let ax = 0;
    let ay = 0;
    if (keys.has("KeyD") || keys.has("ArrowRight")) ax += 1;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) ax -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) ay += 1;
    if (keys.has("KeyW") || keys.has("ArrowUp")) ay -= 1;
    return norm(ax, ay);
  }

  private tryMove(body: { x: number; y: number }, dx: number, dy: number, r: number) {
    const tiles = this.world.tiles;
    if (!solidCircle(tiles, body.x + dx, body.y, r)) body.x += dx;
    if (!solidCircle(tiles, body.x, body.y + dy, r)) body.y += dy;
  }

  private inSafe(x: number, y: number) {
    const dx = x - this.world.campX;
    const dy = y - this.world.campY;
    return dx * dx + dy * dy < this.world.safeR * this.world.safeR;
  }

  private swingAt(d: ReturnType<typeof derived>) {
    const p = this.player;
    p.attackTimer = d.attackCd;
    p.swing = 0.16;
    this.events.push("swing");
    let hits = 0;
    for (const beast of this.beasts) {
      if (beast.respawn > 0) continue;
      const dx = beast.x - p.x;
      const dy = beast.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist > d.range + beast.kind.r) continue;
      const nd = dist || 1;
      const dot = (dx / nd) * p.fx + (dy / nd) * p.fy;
      if (dot < 0.2 && dist > beast.kind.r + 4) continue;
      let raw = d.atk * (0.9 + Math.random() * 0.2);
      const gap = beast.level - p.level;
      raw *= 1 - clamp(gap, -12, 28) * 0.02;
      let crit = false;
      if (Math.random() < d.crit) {
        raw *= 1.75;
        crit = true;
      }
      raw -= beast.level * 0.2;
      const dmg = Math.max(1, Math.round(raw));
      beast.hp -= dmg;
      beast.flash = 0.1;
      beast.knockX = p.fx * (crit ? 22 : 12);
      beast.knockY = p.fy * (crit ? 22 : 12);
      this.float(beast.x, beast.y - 12, crit ? `${dmg}!` : `${dmg}`, crit ? "#f3d7a1" : "#e7efe6");
      this.burst(beast.x, beast.y, beast.kind.accent, crit ? 10 : 5);
      hits += 1;
      if (beast.hp <= 0) this.fell(beast);
    }
    if (hits > 0) {
      this.hitstop = 0.04;
      this.shake = Math.min(8, this.shake + 2.2);
      this.events.push("hit");
    }
  }

  private fell(beast: Beast) {
    const p = this.player;
    const d = derived(p);
    const coins = Math.max(1, Math.round(beast.coins * (1 + d.int * 0.012)));
    const xp = Math.max(1, Math.round(beast.xp * (1 + d.per * 0.014)));
    p.coins += coins;
    p.kills += 1;
    let statNote = "";
    if (Math.random() < (beast.elite ? 0.9 : 0.45)) {
      const key = Math.random() < 0.72 ? beast.kind.stat : STAT_KEYS[Math.floor(Math.random() * STAT_KEYS.length)]!;
      if (p[key] < 99) {
        p[key] += 1;
        statNote = `, ${key.toUpperCase()} +1`;
        this.float(beast.x, beast.y - 28, `${key.toUpperCase()} +1`, "#e6a04a");
      }
    }
    const title = `${beast.elite ? "Dire " : ""}${beast.kind.name}`;
    this.pushLog({
      kind: "system",
      text: `Lv.${beast.level} ${title} fell. +${coins} coins, +${xp} XP${statNote}.`,
    });
    this.float(beast.x, beast.y - 4, `+${coins}`, "#e6a04a");
    this.grantXp(xp);
    this.events.push("kill");
    this.events.push("coin");
    this.burst(beast.x, beast.y, beast.kind.tint, 16);
    this.onSlay?.({ name: p.name || "Hunter", enemy: title, level: beast.level });
    beast.hp = 0;
    beast.respawn = 12 + Math.random() * 6;
  }

  private grantXp(amount: number) {
    const p = this.player;
    p.xp += amount;
    let leveled = false;
    while (p.level < 60 && p.xp >= xpToNext(p.level)) {
      p.xp -= xpToNext(p.level);
      p.level += 1;
      p.points += 3;
      p.hp = this.maxHp();
      const rank = rankOf(p.level);
      this.pushLog({
        kind: "system",
        text: `Level ${p.level}. Rank ${rank.code} — ${rank.title}. +3 stat points. Vitality restored.`,
      });
      leveled = true;
    }
    if (leveled) {
      this.events.push("level");
      this.shake = Math.max(this.shake, 5);
    }
  }

  private beastsAI(dt: number, canHurt: boolean) {
    const p = this.player;
    const safe = this.inSafe(p.x, p.y);
    for (const beast of this.beasts) {
      beast.flash = Math.max(0, beast.flash - dt);
      beast.attackTimer = Math.max(0, beast.attackTimer - dt);
      if (beast.respawn > 0) {
        beast.respawn -= dt;
        if (beast.respawn <= 0) this.respawn(beast);
        continue;
      }
      beast.x += beast.knockX;
      beast.y += beast.knockY;
      beast.knockX *= Math.exp(-10 * dt);
      beast.knockY *= Math.exp(-10 * dt);
      const dx = p.x - beast.x;
      const dy = p.y - beast.y;
      const dist = Math.hypot(dx, dy);
      const home = Math.hypot(beast.x - beast.hx, beast.y - beast.hy);
      const chase = this.live && canHurt && p.down <= 0 && !safe && dist < beast.kind.aggro && home < 420;
      let tx = beast.wx;
      let ty = beast.wy;
      if (chase) {
        tx = p.x;
        ty = p.y;
      } else {
        beast.wanderT -= dt;
        if (beast.wanderT <= 0) {
          beast.wanderT = 1.4 + Math.random() * 2.4;
          const ang = Math.random() * Math.PI * 2;
          const rad = 18 + Math.random() * 64;
          beast.wx = beast.hx + Math.cos(ang) * rad;
          beast.wy = beast.hy + Math.sin(ang) * rad;
        }
        tx = beast.wx;
        ty = beast.wy;
      }
      let sx = 0;
      let sy = 0;
      for (const other of this.beasts) {
        if (other === beast || other.respawn > 0) continue;
        const ox = beast.x - other.x;
        const oy = beast.y - other.y;
        const od = Math.hypot(ox, oy);
        const gap = beast.kind.r + other.kind.r;
        if (od > 0 && od < gap) {
          sx += (ox / od) * 0.8;
          sy += (oy / od) * 0.8;
        }
      }
      let mx = tx - beast.x + sx * 18;
      let my = ty - beast.y + sy * 18;
      const ml = Math.hypot(mx, my);
      if (ml > 6) {
        const sp = (chase ? beast.speed : beast.speed * 0.42) * dt;
        this.tryMove(beast, (mx / ml) * sp, (my / ml) * sp, beast.kind.r * 0.8);
      }
      this.shoveOutOfCamp(beast);
      if (!solidCircle(this.world.tiles, beast.x, beast.y, beast.kind.r * 0.6)) {
        // position already valid
      } else if (!solidCircle(this.world.tiles, beast.hx, beast.hy, beast.kind.r * 0.6)) {
        beast.x = beast.hx;
        beast.y = beast.hy;
      }
      if (chase && dist < beast.kind.touch + PR && beast.attackTimer <= 0 && p.iframe <= 0 && this.live) {
        beast.attackTimer = 0.85 + Math.random() * 0.35;
        const def = derived(p).def;
        let raw = beast.atk * (0.88 + Math.random() * 0.24);
        raw *= 80 / (80 + def * 6);
        const dmg = Math.max(1, Math.round(raw));
        p.hp -= dmg;
        p.iframe = 0.42;
        this.float(p.x, p.y - 18, `-${dmg}`, "#d4654a");
        this.shake = Math.max(this.shake, 4);
        this.events.push("hurt");
        if (p.hp <= 0) this.downPlayer();
      }
    }
  }

  private shoveOutOfCamp(beast: Beast) {
    const dx = beast.x - this.world.campX;
    const dy = beast.y - this.world.campY;
    const dist = Math.hypot(dx, dy);
    if (dist < this.world.safeR - 6) {
      const nx = dx / (dist || 1);
      const ny = dy / (dist || 1);
      beast.x = this.world.campX + nx * this.world.safeR;
      beast.y = this.world.campY + ny * this.world.safeR;
    }
  }

  private respawn(beast: Beast) {
    const kind = beast.kind;
    beast.level = kind.min + Math.floor(Math.random() * (kind.max - kind.min + 1));
    beast.elite = Math.random() > 0.86;
    const stats = bake(kind, beast.level, beast.elite);
    beast.maxHp = stats.maxHp;
    beast.hp = stats.maxHp;
    beast.atk = stats.atk;
    beast.coins = stats.coins;
    beast.xp = stats.xp;
    beast.speed = stats.speed;
    beast.x = beast.hx;
    beast.y = beast.hy;
    beast.respawn = 0;
  }

  private downPlayer() {
    const p = this.player;
    const lost = Math.floor(p.coins * 0.1);
    p.coins -= lost;
    p.hp = 0;
    p.down = 1.6;
    this.pushLog({
      kind: "system",
      text: lost
        ? `You fell. The gate drags you back to camp. ${lost} coins scattered.`
        : "You fell. The gate drags you back to camp.",
    });
  }

  private revive() {
    const p = this.player;
    p.x = this.world.campX;
    p.y = this.world.campY;
    p.hp = this.maxHp();
    p.iframe = 1.8;
    p.down = 0;
    p.fx = 1;
    p.fy = 0;
    this.cam.x = p.x;
    this.cam.y = p.y;
  }

  private followCam(dt: number) {
    const k = 1 - Math.exp(-8 * dt);
    this.cam.x += (this.player.x - this.cam.x) * k;
    this.cam.y += (this.player.y - this.cam.y) * k;
    const mapW = COLS * TILE;
    const mapH = ROWS * TILE;
    const halfW = Math.min(this.viewW / 2 / this.zoom, mapW / 2 - 1);
    const halfH = Math.min(this.viewH / 2 / this.zoom, mapH / 2 - 1);
    this.cam.x = clamp(this.cam.x, halfW, mapW - halfW);
    this.cam.y = clamp(this.cam.y, halfH, mapH - halfH);
  }

  private syncProbe(speed: number) {
    this.player.speed = speed;
    this.player.yaw = Math.atan2(-this.player.fx, -this.player.fy);
  }

  private presentation(dt: number) {
    this.shake *= Math.exp(-7 * dt);
    for (const floater of this.floaters) {
      floater.life -= dt;
      floater.y += floater.vy * dt;
    }
    if (this.floaters.length > 36) this.floaters.splice(0, this.floaters.length - 36);
    this.floaters = this.floaters.filter((floater) => floater.life > 0);
    for (const particle of this.particles) {
      particle.life -= dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
    }
    if (this.particles.length > 120) this.particles.splice(0, this.particles.length - 120);
    this.particles = this.particles.filter((particle) => particle.life > 0);
  }

  private float(x: number, y: number, text: string, color: string) {
    this.floaters.push({ x, y, vy: -28, life: 0.85, text, color });
  }

  private burst(x: number, y: number, color: string, count: number) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = 30 + Math.random() * 90;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp,
        life: 0.25 + Math.random() * 0.35,
        max: 0.5,
        color,
        r: 1.4 + Math.random() * 2.2,
      });
    }
  }
}

declare global {
  interface Window {
    __controlsTest?: {
      getYaw: () => number;
      getSpeed: () => number;
      setKeys?: (codes: string[]) => void;
    };
  }
}
