import type { Beast, Floater, Particle, Sim } from "./sim";
import { COLS, MARKS, ROWS, TILE, hash } from "./world";

export type DrawRemote = {
  id: string;
  x: number;
  y: number;
  fx: number;
  fy: number;
  name: string;
  level: number;
  rank: string;
  hp: number;
  maxHp: number;
  swing: number;
  bubble: string;
  bubbleT: number;
};

const CLOAKS = ["#1c3a32", "#3a2c22", "#243246", "#3a2430"];

function cloakFor(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h + id.charCodeAt(i) * (i + 3)) % CLOAKS.length;
  return CLOAKS[h] ?? CLOAKS[0]!;
}

export function drawWorld(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  remotes: DrawRemote[],
  w: number,
  h: number,
  reduced: boolean,
) {
  const zoom = sim.zoom;
  const mag = reduced ? 0 : sim.shake;
  const shakeX = Math.sin(sim.time * 68) * mag;
  const shakeY = Math.cos(sim.time * 51) * mag;
  const cam = sim.cam;

  const project = (x: number, y: number) => ({
    x: (x - cam.x) * zoom + w / 2 + shakeX,
    y: (y - cam.y) * zoom + h / 2 + shakeY,
  });

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0c1210";
  ctx.fillRect(0, 0, w, h);

  const left = cam.x - w / 2 / zoom - TILE;
  const top = cam.y - h / 2 / zoom - TILE;
  const x0 = Math.max(0, Math.floor((left - shakeX) / TILE));
  const y0 = Math.max(0, Math.floor((top - shakeY) / TILE));
  const x1 = Math.min(COLS - 1, Math.ceil((cam.x + w / 2 / zoom + TILE) / TILE));
  const y1 = Math.min(ROWS - 1, Math.ceil((cam.y + h / 2 / zoom + TILE) / TILE));
  const tiles = sim.world.tiles;

  for (let ty = y0; ty <= y1; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      const tile = tiles[ty * COLS + tx] ?? 0;
      const sx = (tx * TILE - cam.x) * zoom + w / 2 + shakeX;
      const sy = (ty * TILE - cam.y) * zoom + h / 2 + shakeY;
      const size = TILE * zoom + 0.8;
      const east = tx / COLS;
      let floor = east < 0.32 ? "#15261c" : east < 0.52 ? "#1b2618" : east < 0.72 ? "#1a2228" : "#241714";
      if (tile === 2) floor = "#2c261c";
      if (tile === 5) floor = east < 0.45 ? "#24382c" : "#32281e";
      if (tile === 0 || tile === 2 || tile === 5) {
        ctx.fillStyle = floor;
        ctx.fillRect(sx, sy, size, size);
        const spec = hash(tx, ty, 4);
        if (spec > 0.72) {
          ctx.fillStyle = spec > 0.9 ? "rgba(230,160,74,0.18)" : "rgba(232,239,230,0.05)";
          ctx.fillRect(sx + (spec * TILE * zoom) % (size - 4), sy + ((1 - spec) * 12 * zoom) % (size - 4), 3 * zoom, 2 * zoom);
        }
      }
      if (tile === 1) drawRock(ctx, sx, sy, size, zoom);
      if (tile === 3) drawTree(ctx, sx, sy, size, zoom, hash(tx, ty, 8));
      if (tile === 4) drawPillar(ctx, sx, sy, size, zoom);
    }
  }

  ctx.save();
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = "#8fa396";
  ctx.font = `600 ${Math.max(14, 18 * zoom * 0.55)}px Cinzel, Liberation Serif, serif`;
  ctx.textAlign = "center";
  for (const mark of MARKS) {
    const pos = project(mark.x, mark.y);
    if (pos.x < -80 || pos.y < -40 || pos.x > w + 80 || pos.y > h + 40) continue;
    ctx.fillText(mark.label, pos.x, pos.y);
    ctx.font = `500 ${Math.max(10, 12 * zoom * 0.5)}px Outfit, Liberation Sans, sans-serif`;
    ctx.fillText(mark.sub, pos.x, pos.y + 16);
    ctx.font = `600 ${Math.max(14, 18 * zoom * 0.55)}px Cinzel, Liberation Serif, serif`;
  }
  ctx.restore();

  const fire = project(sim.world.campX + 18, sim.world.campY - 8);
  const flicker = 0.75 + Math.sin(sim.time * 7) * 0.25;
  const glow = ctx.createRadialGradient(fire.x, fire.y, 4, fire.x, fire.y, 170 * zoom);
  glow.addColorStop(0, `rgba(230,160,74,${0.32 * flicker})`);
  glow.addColorStop(1, "rgba(230,160,74,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(fire.x, fire.y, 170 * zoom, 0, Math.PI * 2);
  ctx.fill();

  type Order = { y: number; paint: () => void };
  const order: Order[] = [];

  order.push({
    y: sim.world.npcY,
    paint: () => {
      const pos = project(sim.world.npcX, sim.world.npcY);
      drawHunter(ctx, pos.x, pos.y, zoom, 0.2, 0.98, "#3d3428", 0, 1);
      label(ctx, pos.x, pos.y - 28 * zoom, "Provisioner", "#f3d7a1");
    },
  });

  for (const beast of sim.beasts) {
    if (beast.respawn > 0) continue;
    order.push({
      y: beast.y,
      paint: () => {
        const pos = project(beast.x, beast.y);
        drawBeast(ctx, beast, pos.x, pos.y, zoom);
      },
    });
  }

  for (const remote of remotes) {
    order.push({
      y: remote.y,
      paint: () => {
        const pos = project(remote.x, remote.y);
        drawHunter(ctx, pos.x, pos.y, zoom, remote.fx, remote.fy, cloakFor(remote.id), remote.swing, 1);
        label(ctx, pos.x, pos.y - 30 * zoom, `${remote.name}  ${remote.rank}${remote.level}`, "#e7efe6");
        if (remote.hp < remote.maxHp) bar(ctx, pos.x, pos.y - 22 * zoom, 28 * zoom, remote.hp / remote.maxHp, "#d4654a");
        if (remote.bubble && remote.bubbleT > 0) bubble(ctx, pos.x, pos.y - 48 * zoom, remote.bubble);
      },
    });
  }

  const p = sim.player;
  order.push({
    y: p.y,
    paint: () => {
      const pos = project(p.x, p.y);
      const alpha = p.iframe > 0 && Math.sin(sim.time * 24) > 0 ? 0.45 : 1;
      drawHunter(ctx, pos.x, pos.y, zoom, p.fx, p.fy, "#16382f", p.swing, alpha);
      if (p.attackTimer <= 0 && p.down <= 0) {
        ctx.fillStyle = "#e6a04a";
        ctx.beginPath();
        ctx.arc(pos.x, pos.y - 26 * zoom, 2.2 * zoom, 0, Math.PI * 2);
        ctx.fill();
      }
    },
  });

  order.sort((a, b) => a.y - b.y);
  for (const item of order) item.paint();

  for (const particle of sim.particles) paintParticle(ctx, particle, project);
  for (const floater of sim.floaters) paintFloater(ctx, floater, project, zoom);

  const vignette = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, Math.max(w, h) * 0.72);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(6,8,7,0.62)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  if (p.down > 0) {
    ctx.fillStyle = "rgba(212,101,74,0.16)";
    ctx.fillRect(0, 0, w, h);
  }
}

function drawRock(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, zoom: number) {
  ctx.fillStyle = "#1c2822";
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = "#31443a";
  ctx.fillRect(x + 2, y + 2, size - 4, size * 0.42);
  ctx.fillStyle = "#121a16";
  ctx.fillRect(x, y + size - 3 * zoom, size, 3 * zoom);
}

function drawTree(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, zoom: number, n: number) {
  ctx.fillStyle = "#142018";
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = "#3a2a1c";
  ctx.fillRect(x + size * 0.42, y + size * 0.45, 4 * zoom, size * 0.5);
  ctx.fillStyle = n > 0.5 ? "#1f4a32" : "#245c3a";
  ctx.beginPath();
  ctx.arc(x + size * 0.5, y + size * 0.42, size * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#173c28";
  ctx.beginPath();
  ctx.arc(x + size * 0.38, y + size * 0.5, size * 0.22, 0, Math.PI * 2);
  ctx.fill();
}

function drawPillar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, zoom: number) {
  ctx.fillStyle = "#1a2420";
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = "#4a463c";
  ctx.fillRect(x + size * 0.28, y + 3, size * 0.44, size - 6);
  ctx.fillStyle = "#6a6456";
  ctx.fillRect(x + size * 0.18, y + 2, size * 0.64, 4 * zoom);
}

function drawHunter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  zoom: number,
  fx: number,
  fy: number,
  cloak: string,
  swing: number,
  alpha: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(zoom, zoom);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 8, 11, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = cloak;
  ctx.beginPath();
  ctx.moveTo(-8, -2);
  ctx.lineTo(0, -14);
  ctx.lineTo(8, -2);
  ctx.lineTo(6, 10);
  ctx.lineTo(-6, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#101614";
  ctx.fillRect(-3.2, 2, 2.4, 7);
  ctx.fillRect(0.8, 2, 2.4, 7);
  ctx.fillStyle = "#243830";
  ctx.beginPath();
  ctx.arc(0, -6, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e6a04a";
  ctx.fillRect(-1.6, -7.2, 3.2, 1.3);
  const ang = Math.atan2(fy, fx);
  ctx.save();
  ctx.rotate(ang);
  ctx.translate(swing > 0 ? 3 : 0, swing > 0 ? -2 : 0);
  ctx.fillStyle = "#c8c2b4";
  ctx.fillRect(4, -1.1, 14, 2.2);
  ctx.fillStyle = "#e6a04a";
  ctx.beginPath();
  ctx.moveTo(16, -3.2);
  ctx.lineTo(23, 0);
  ctx.lineTo(16, 3.2);
  ctx.closePath();
  ctx.fill();
  if (swing > 0) {
    ctx.strokeStyle = "rgba(243,215,161,0.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(8, 0, 16, -0.9, 0.7);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

function drawBeast(ctx: CanvasRenderingContext2D, beast: Beast, x: number, y: number, zoom: number) {
  const s = beast.elite ? 1.22 : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(zoom * s, zoom * s);
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 8, beast.kind.r * 0.85, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  if (beast.flash > 0) ctx.globalAlpha = 0.85;
  const tint = beast.flash > 0 ? "#f4f7f2" : beast.kind.tint;
  const accent = beast.kind.accent;
  if (beast.kind.shape === "rat") {
    ctx.fillStyle = tint;
    ctx.beginPath();
    ctx.ellipse(0, 0, 11, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-6, -6, 3.2, 0, Math.PI * 2);
    ctx.arc(-2, -7, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = tint;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(8, 2);
    ctx.quadraticCurveTo(16, 8, 14, 12);
    ctx.stroke();
  } else if (beast.kind.shape === "wolf") {
    ctx.fillStyle = tint;
    ctx.beginPath();
    ctx.ellipse(-2, 1, 14, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(6, -2);
    ctx.lineTo(16, 1);
    ctx.lineTo(6, 5);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-8, -5);
    ctx.lineTo(-6, -12);
    ctx.lineTo(-3, -5);
    ctx.moveTo(-2, -6);
    ctx.lineTo(0, -13);
    ctx.lineTo(3, -5);
    ctx.fill();
  } else if (beast.kind.shape === "thorn") {
    ctx.fillStyle = tint;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 8, Math.sin(a) * 8);
      ctx.lineTo(Math.cos(a) * 15, Math.sin(a) * 15);
      ctx.stroke();
    }
  } else if (beast.kind.shape === "wraith") {
    ctx.fillStyle = tint;
    ctx.globalAlpha = beast.flash > 0 ? 0.9 : 0.78;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.quadraticCurveTo(12, -4, 8, 12);
    ctx.quadraticCurveTo(0, 6, -8, 12);
    ctx.quadraticCurveTo(-12, -4, 0, -16);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = accent;
    ctx.fillRect(-4, -6, 2, 3);
    ctx.fillRect(2, -6, 2, 3);
  } else if (beast.kind.shape === "knight") {
    ctx.fillStyle = tint;
    ctx.fillRect(-8, -8, 16, 18);
    ctx.fillStyle = "#2a2824";
    ctx.fillRect(-10, -4, 5, 12);
    ctx.fillStyle = accent;
    ctx.fillRect(-6, -12, 12, 6);
  } else {
    ctx.fillStyle = tint;
    ctx.beginPath();
    ctx.arc(0, 2, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(-8, -6);
    ctx.lineTo(-12, -16);
    ctx.lineTo(-2, -8);
    ctx.moveTo(8, -6);
    ctx.lineTo(12, -16);
    ctx.lineTo(2, -8);
    ctx.fill();
    ctx.fillRect(-4, -14, 8, 3);
  }
  ctx.restore();
  const bw = 26 * zoom;
  bar(ctx, x, y - (18 + (beast.elite ? 6 : 0)) * zoom, bw, Math.max(0, beast.hp / beast.maxHp), beast.elite ? "#e6a04a" : "#d4654a");
  ctx.save();
  ctx.fillStyle = "#e7efe6";
  ctx.font = `600 ${Math.max(10, 11 * zoom * 0.72)}px Outfit, Liberation Sans, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(`${beast.elite ? "Dire " : ""}Lv.${beast.level}`, x, y - (24 + (beast.elite ? 6 : 0)) * zoom);
  ctx.restore();
}

function bar(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, ratio: number, color: string) {
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.fillRect(x - width / 2, y, width, 4);
  ctx.fillStyle = color;
  ctx.fillRect(x - width / 2, y, width * Math.max(0, Math.min(1, ratio)), 4);
}

function label(ctx: CanvasRenderingContext2D, x: number, y: number, text: string, color: string) {
  ctx.save();
  ctx.font = "600 12px Outfit, Liberation Sans, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(8,12,10,0.7)";
  ctx.fillText(text, x + 1, y + 1);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function bubble(ctx: CanvasRenderingContext2D, x: number, y: number, text: string) {
  const shown = text.length > 42 ? `${text.slice(0, 40)}…` : text;
  ctx.save();
  ctx.font = "500 12px Outfit, Liberation Sans, sans-serif";
  const width = Math.min(180, ctx.measureText(shown).width + 16);
  ctx.fillStyle = "rgba(22,33,28,0.92)";
  ctx.strokeStyle = "#2c4036";
  roundRect(ctx, x - width / 2, y - 18, width, 22, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#e7efe6";
  ctx.textAlign = "center";
  ctx.fillText(shown, x, y - 3);
  ctx.restore();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function paintParticle(
  ctx: CanvasRenderingContext2D,
  particle: Particle,
  project: (x: number, y: number) => { x: number; y: number },
) {
  const pos = project(particle.x, particle.y);
  ctx.globalAlpha = Math.max(0, particle.life / particle.max);
  ctx.fillStyle = particle.color;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, particle.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function paintFloater(
  ctx: CanvasRenderingContext2D,
  floater: Floater,
  project: (x: number, y: number) => { x: number; y: number },
  zoom: number,
) {
  const pos = project(floater.x, floater.y);
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, floater.life));
  ctx.fillStyle = floater.color;
  ctx.font = `700 ${Math.max(12, 13 * zoom * 0.7)}px Outfit, Liberation Sans, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(floater.text, pos.x, pos.y);
  ctx.restore();
}
