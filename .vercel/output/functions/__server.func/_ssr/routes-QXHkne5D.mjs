import { o as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Swords, n as VolumeX, o as ScrollText, r as Volume2, s as Coins, t as Wallet } from "../_libs/lucide-react.mjs";
import { n as previewPathPrefix } from "./router-CwuG37MU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-QXHkne5D.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function createAudio() {
	let ctx = null;
	let muted = false;
	const ac = () => {
		if (typeof window === "undefined") return null;
		if (!ctx) ctx = new AudioContext();
		if (ctx.state === "suspended") ctx.resume();
		return ctx;
	};
	const tone = (freq, dur, type, gain, delay = 0) => {
		if (muted) return;
		const audio = ac();
		if (!audio) return;
		const t = audio.currentTime + delay;
		const osc = audio.createOscillator();
		const amp = audio.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(freq, t);
		amp.gain.setValueAtTime(Math.max(1e-4, gain), t);
		amp.gain.exponentialRampToValueAtTime(1e-4, t + dur);
		osc.connect(amp);
		amp.connect(audio.destination);
		osc.start(t);
		osc.stop(t + dur + .02);
	};
	return {
		unlock: () => {
			ac();
		},
		setMuted: (value) => {
			muted = value;
		},
		play: (event) => {
			if (event === "swing") tone(150, .05, "triangle", .028);
			else if (event === "hit") tone(230, .07, "square", .032);
			else if (event === "hurt") tone(88, .16, "sawtooth", .04);
			else if (event === "kill") {
				tone(420, .08, "square", .04);
				tone(660, .12, "square", .032, .07);
			} else if (event === "level") {
				tone(523, .12, "triangle", .045);
				tone(784, .16, "triangle", .04, .1);
			} else if (event === "coin") tone(880, .05, "square", .022);
			else if (event === "potion") tone(360, .12, "sine", .04);
		}
	};
}
var STAT_KEYS = [
	"str",
	"agi",
	"vit",
	"int",
	"per",
	"luk"
];
var STAT_BLURB = {
	str: "Attack",
	agi: "Speed and strike rate",
	vit: "Health and defense",
	int: "Coins and tonic strength",
	per: "Experience and reach",
	luk: "Critical strikes"
};
var ITEMS = [
	{
		id: "tonic",
		name: "Gate Tonic",
		cost: 28,
		blurb: "Restore 48 HP. Carry up to 9.",
		kind: "tonic",
		heal: 48
	},
	{
		id: "elixir",
		name: "Deep Elixir",
		cost: 85,
		blurb: "Restore 140 HP. Carry up to 5.",
		kind: "elixir",
		heal: 140
	},
	{
		id: "blade1",
		name: "Hunter Blade",
		cost: 70,
		blurb: "+5 attack",
		kind: "weapon",
		atk: 5
	},
	{
		id: "blade2",
		name: "Rift Edge",
		cost: 260,
		blurb: "+12 attack",
		kind: "weapon",
		atk: 12
	},
	{
		id: "blade3",
		name: "Monarch Fang",
		cost: 880,
		blurb: "+24 attack",
		kind: "weapon",
		atk: 24
	},
	{
		id: "coat1",
		name: "Ash Coat",
		cost: 90,
		blurb: "+3 defense, +24 HP",
		kind: "armor",
		def: 3,
		hp: 24
	},
	{
		id: "coat2",
		name: "Gate Plate",
		cost: 340,
		blurb: "+8 defense, +60 HP",
		kind: "armor",
		def: 8,
		hp: 60
	},
	{
		id: "coat3",
		name: "Abyss Mail",
		cost: 1040,
		blurb: "+16 defense, +130 HP",
		kind: "armor",
		def: 16,
		hp: 130
	},
	{
		id: "charm1",
		name: "Luck Thread",
		cost: 160,
		blurb: "+4 luck",
		kind: "charm",
		luk: 4
	},
	{
		id: "charm2",
		name: "Swift Seal",
		cost: 210,
		blurb: "+6 agility",
		kind: "charm",
		agi: 6
	},
	{
		id: "charm3",
		name: "Vital Core",
		cost: 210,
		blurb: "+6 vitality",
		kind: "charm",
		vit: 6
	}
];
function itemById(id) {
	if (!id) return void 0;
	return ITEMS.find((item) => item.id === id);
}
var KINDS = [
	{
		id: "rat",
		name: "Gate Rat",
		shape: "rat",
		min: 1,
		max: 6,
		minDist: 6,
		maxDist: 15,
		count: 8,
		hp: 18,
		atk: 5,
		speed: 74,
		aggro: 150,
		touch: 22,
		r: 12,
		coin: 3,
		xp: 8,
		stat: "agi",
		tint: "#8a6244",
		accent: "#e6c2a0"
	},
	{
		id: "wolf",
		name: "Ash Wolf",
		shape: "wolf",
		min: 7,
		max: 16,
		minDist: 13,
		maxDist: 24,
		count: 7,
		hp: 30,
		atk: 8,
		speed: 108,
		aggro: 190,
		touch: 26,
		r: 15,
		coin: 5,
		xp: 14,
		stat: "str",
		tint: "#6e7f78",
		accent: "#d5e2da"
	},
	{
		id: "thorn",
		name: "Thornback",
		shape: "thorn",
		min: 12,
		max: 22,
		minDist: 18,
		maxDist: 30,
		count: 6,
		hp: 48,
		atk: 11,
		speed: 58,
		aggro: 150,
		touch: 30,
		r: 16,
		coin: 8,
		xp: 20,
		stat: "vit",
		tint: "#3f6b45",
		accent: "#b7d7a8"
	},
	{
		id: "wraith",
		name: "Rift Wraith",
		shape: "wraith",
		min: 18,
		max: 32,
		minDist: 26,
		maxDist: 38,
		count: 5,
		hp: 42,
		atk: 16,
		speed: 96,
		aggro: 210,
		touch: 26,
		r: 14,
		coin: 12,
		xp: 30,
		stat: "int",
		tint: "#6d628f",
		accent: "#d9d2f0"
	},
	{
		id: "knight",
		name: "Gate Knight",
		shape: "knight",
		min: 26,
		max: 42,
		minDist: 34,
		maxDist: 48,
		count: 4,
		hp: 78,
		atk: 18,
		speed: 54,
		aggro: 170,
		touch: 32,
		r: 16,
		coin: 18,
		xp: 44,
		stat: "str",
		tint: "#b7a88a",
		accent: "#f3e6c4"
	},
	{
		id: "lord",
		name: "Abyss Lord",
		shape: "lord",
		min: 36,
		max: 55,
		minDist: 42,
		maxDist: 60,
		count: 3,
		hp: 120,
		atk: 26,
		speed: 64,
		aggro: 230,
		touch: 36,
		r: 20,
		coin: 36,
		xp: 70,
		stat: "luk",
		tint: "#8f3d32",
		accent: "#f0b08a"
	}
];
function rankOf(level) {
	if (level >= 42) return {
		code: "S",
		title: "Sovereign"
	};
	if (level >= 30) return {
		code: "A",
		title: "Ascendant"
	};
	if (level >= 20) return {
		code: "B",
		title: "Slayer"
	};
	if (level >= 12) return {
		code: "C",
		title: "Gatewalker"
	};
	if (level >= 5) return {
		code: "D",
		title: "Tracker"
	};
	return {
		code: "E",
		title: "Unawakened"
	};
}
function xpToNext(level) {
	return Math.round(22 + level * 14 + level * level * .65);
}
function derived(p) {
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
		def: vit * .4 + (armor?.def ?? 0),
		maxHp: Math.round(36 + p.level * 6 + vit * 7 + (armor?.hp ?? 0)),
		speed: 128 + agi * 1.6,
		crit: Math.min(.45, .04 + luk * .007),
		range: 36 + p.per * .4,
		attackCd: Math.max(.26, .56 - agi * .0055),
		weaponName: weapon?.name ?? "Bare hands",
		armorName: armor?.name ?? "None",
		charmName: charm?.name ?? "None"
	};
}
function objective(p) {
	if (p.kills < 1) return "Step east of camp. Aim with the mouse. Strike with click or Space.";
	if (p.kills < 4) return "Fell a few more beasts. Coins and stats come from the kill.";
	if (!p.weaponId) return "Open Provisions and buy a blade before you push further east.";
	if (p.points > 0) return "You have unspent stat points. Open the record and assign them.";
	if (p.level < 8) return "Ashwood starts further east. Stronger beasts pay better.";
	if (p.level < 18) return "The Rift is east of Ashwood. Armor matters there.";
	if (p.level < 32) return "The Abyss marks the far east. Lords do not forgive a rush.";
	return "Keep hunting. Rank S is earned, not given.";
}
function hash(x, y, s) {
	let n = x * 374761393 + y * 668265263 + s * 1442695041 | 0;
	n = Math.imul(n ^ n >> 13, 1274126177);
	return ((n ^ n >> 16) >>> 0) / 4294967295;
}
function buildWorld() {
	const tiles = /* @__PURE__ */ new Uint8Array(4096);
	const at = (x, y) => y * 64 + x;
	for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
		if (x === 0 || y === 0 || x === 63 || y === 63) {
			tiles[at(x, y)] = 1;
			continue;
		}
		const n = hash(x, y, 7);
		if (n > .86) tiles[at(x, y)] = 1;
		else if (n > .8) tiles[at(x, y)] = 3;
		else if (n > .765 && hash(x, y, 3) > .55) tiles[at(x, y)] = 4;
		else tiles[at(x, y)] = 0;
	}
	for (let y = 27; y <= 37; y++) for (let x = 3; x <= 13; x++) {
		if (x <= 0 || y <= 0 || x >= 63 || y >= 63) continue;
		const dx = x - 8;
		const dy = y - 32;
		if (dx * dx + dy * dy <= 22) tiles[at(x, y)] = 2;
	}
	for (let x = 8; x < 62; x++) for (const y of [
		31,
		32,
		33
	]) {
		const i = at(x, y);
		if (tiles[i] !== 2) tiles[i] = 5;
	}
	return {
		tiles,
		campX: 272,
		campY: 1040,
		npcX: 324,
		npcY: 1046,
		safeR: 164.8
	};
}
var MARKS = [
	{
		x: 480,
		y: 946,
		label: "MEADOW",
		sub: "Lv 1 – 8"
	},
	{
		x: 768,
		y: 946,
		label: "ASHWOOD",
		sub: "Lv 8 – 18"
	},
	{
		x: 1152,
		y: 946,
		label: "THE RIFT",
		sub: "Lv 18 – 32"
	},
	{
		x: 1600,
		y: 946,
		label: "ABYSS",
		sub: "Lv 32 +"
	}
];
function zoneAt(x) {
	const tx = x / 32;
	if (tx < 18) return {
		name: "Meadow",
		range: "Lv 1–8"
	};
	if (tx < 30) return {
		name: "Ashwood",
		range: "Lv 8–18"
	};
	if (tx < 44) return {
		name: "The Rift",
		range: "Lv 18–32"
	};
	return {
		name: "Abyss",
		range: "Lv 32–55"
	};
}
function solidCircle(tiles, x, y, r) {
	const minX = Math.floor((x - r) / 32);
	const maxX = Math.floor((x + r) / 32);
	const minY = Math.floor((y - r) / 32);
	const maxY = Math.floor((y + r) / 32);
	for (let ty = minY; ty <= maxY; ty++) for (let tx = minX; tx <= maxX; tx++) {
		if (tx < 0 || ty < 0 || tx >= 64 || ty >= 64) return true;
		const tile = tiles[ty * 64 + tx] ?? 1;
		if (tile !== 1 && tile !== 3 && tile !== 4) continue;
		const nx = Math.max(tx * 32, Math.min(x, tx * 32 + 32));
		const ny = Math.max(ty * 32, Math.min(y, ty * 32 + 32));
		const dx = x - nx;
		const dy = y - ny;
		if (dx * dx + dy * dy < r * r) return true;
	}
	return false;
}
var CLOAKS = [
	"#1c3a32",
	"#3a2c22",
	"#243246",
	"#3a2430"
];
function cloakFor(id) {
	let h = 0;
	for (let i = 0; i < id.length; i++) h = (h + id.charCodeAt(i) * (i + 3)) % CLOAKS.length;
	return CLOAKS[h] ?? CLOAKS[0];
}
function drawWorld(ctx, sim, remotes, w, h, reduced) {
	const zoom = sim.zoom;
	const mag = reduced ? 0 : sim.shake;
	const shakeX = Math.sin(sim.time * 68) * mag;
	const shakeY = Math.cos(sim.time * 51) * mag;
	const cam = sim.cam;
	const project = (x, y) => ({
		x: (x - cam.x) * zoom + w / 2 + shakeX,
		y: (y - cam.y) * zoom + h / 2 + shakeY
	});
	ctx.clearRect(0, 0, w, h);
	ctx.fillStyle = "#0c1210";
	ctx.fillRect(0, 0, w, h);
	const left = cam.x - w / 2 / zoom - 32;
	const top = cam.y - h / 2 / zoom - 32;
	const x0 = Math.max(0, Math.floor((left - shakeX) / 32));
	const y0 = Math.max(0, Math.floor((top - shakeY) / 32));
	const x1 = Math.min(63, Math.ceil((cam.x + w / 2 / zoom + 32) / 32));
	const y1 = Math.min(63, Math.ceil((cam.y + h / 2 / zoom + 32) / 32));
	const tiles = sim.world.tiles;
	for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
		const tile = tiles[ty * 64 + tx] ?? 0;
		const sx = (tx * 32 - cam.x) * zoom + w / 2 + shakeX;
		const sy = (ty * 32 - cam.y) * zoom + h / 2 + shakeY;
		const size = 32 * zoom + .8;
		const east = tx / 64;
		let floor = east < .32 ? "#15261c" : east < .52 ? "#1b2618" : east < .72 ? "#1a2228" : "#241714";
		if (tile === 2) floor = "#2c261c";
		if (tile === 5) floor = east < .45 ? "#24382c" : "#32281e";
		if (tile === 0 || tile === 2 || tile === 5) {
			ctx.fillStyle = floor;
			ctx.fillRect(sx, sy, size, size);
			const spec = hash(tx, ty, 4);
			if (spec > .72) {
				ctx.fillStyle = spec > .9 ? "rgba(230,160,74,0.18)" : "rgba(232,239,230,0.05)";
				ctx.fillRect(sx + spec * 32 * zoom % (size - 4), sy + (1 - spec) * 12 * zoom % (size - 4), 3 * zoom, 2 * zoom);
			}
		}
		if (tile === 1) drawRock(ctx, sx, sy, size, zoom);
		if (tile === 3) drawTree(ctx, sx, sy, size, zoom, hash(tx, ty, 8));
		if (tile === 4) drawPillar(ctx, sx, sy, size, zoom);
	}
	ctx.save();
	ctx.globalAlpha = .45;
	ctx.fillStyle = "#8fa396";
	ctx.font = `600 ${Math.max(14, 18 * zoom * .55)}px Cinzel, Liberation Serif, serif`;
	ctx.textAlign = "center";
	for (const mark of MARKS) {
		const pos = project(mark.x, mark.y);
		if (pos.x < -80 || pos.y < -40 || pos.x > w + 80 || pos.y > h + 40) continue;
		ctx.fillText(mark.label, pos.x, pos.y);
		ctx.font = `500 ${Math.max(10, 12 * zoom * .5)}px Outfit, Liberation Sans, sans-serif`;
		ctx.fillText(mark.sub, pos.x, pos.y + 16);
		ctx.font = `600 ${Math.max(14, 18 * zoom * .55)}px Cinzel, Liberation Serif, serif`;
	}
	ctx.restore();
	const fire = project(sim.world.campX + 18, sim.world.campY - 8);
	const flicker = .75 + Math.sin(sim.time * 7) * .25;
	const glow = ctx.createRadialGradient(fire.x, fire.y, 4, fire.x, fire.y, 170 * zoom);
	glow.addColorStop(0, `rgba(230,160,74,${.32 * flicker})`);
	glow.addColorStop(1, "rgba(230,160,74,0)");
	ctx.fillStyle = glow;
	ctx.beginPath();
	ctx.arc(fire.x, fire.y, 170 * zoom, 0, Math.PI * 2);
	ctx.fill();
	const order = [];
	order.push({
		y: sim.world.npcY,
		paint: () => {
			const pos = project(sim.world.npcX, sim.world.npcY);
			drawHunter(ctx, pos.x, pos.y, zoom, .2, .98, "#3d3428", 0, 1);
			label(ctx, pos.x, pos.y - 28 * zoom, "Provisioner", "#f3d7a1");
		}
	});
	for (const beast of sim.beasts) {
		if (beast.respawn > 0) continue;
		order.push({
			y: beast.y,
			paint: () => {
				const pos = project(beast.x, beast.y);
				drawBeast(ctx, beast, pos.x, pos.y, zoom);
			}
		});
	}
	for (const remote of remotes) order.push({
		y: remote.y,
		paint: () => {
			const pos = project(remote.x, remote.y);
			drawHunter(ctx, pos.x, pos.y, zoom, remote.fx, remote.fy, cloakFor(remote.id), remote.swing, 1);
			label(ctx, pos.x, pos.y - 30 * zoom, `${remote.name}  ${remote.rank}${remote.level}`, "#e7efe6");
			if (remote.hp < remote.maxHp) bar(ctx, pos.x, pos.y - 22 * zoom, 28 * zoom, remote.hp / remote.maxHp, "#d4654a");
			if (remote.bubble && remote.bubbleT > 0) bubble(ctx, pos.x, pos.y - 48 * zoom, remote.bubble);
		}
	});
	const p = sim.player;
	order.push({
		y: p.y,
		paint: () => {
			const pos = project(p.x, p.y);
			const alpha = p.iframe > 0 && Math.sin(sim.time * 24) > 0 ? .45 : 1;
			drawHunter(ctx, pos.x, pos.y, zoom, p.fx, p.fy, "#16382f", p.swing, alpha);
			if (p.attackTimer <= 0 && p.down <= 0) {
				ctx.fillStyle = "#e6a04a";
				ctx.beginPath();
				ctx.arc(pos.x, pos.y - 26 * zoom, 2.2 * zoom, 0, Math.PI * 2);
				ctx.fill();
			}
		}
	});
	order.sort((a, b) => a.y - b.y);
	for (const item of order) item.paint();
	for (const particle of sim.particles) paintParticle(ctx, particle, project);
	for (const floater of sim.floaters) paintFloater(ctx, floater, project, zoom);
	const vignette = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .25, w / 2, h / 2, Math.max(w, h) * .72);
	vignette.addColorStop(0, "rgba(0,0,0,0)");
	vignette.addColorStop(1, "rgba(6,8,7,0.62)");
	ctx.fillStyle = vignette;
	ctx.fillRect(0, 0, w, h);
	if (p.down > 0) {
		ctx.fillStyle = "rgba(212,101,74,0.16)";
		ctx.fillRect(0, 0, w, h);
	}
}
function drawRock(ctx, x, y, size, zoom) {
	ctx.fillStyle = "#1c2822";
	ctx.fillRect(x, y, size, size);
	ctx.fillStyle = "#31443a";
	ctx.fillRect(x + 2, y + 2, size - 4, size * .42);
	ctx.fillStyle = "#121a16";
	ctx.fillRect(x, y + size - 3 * zoom, size, 3 * zoom);
}
function drawTree(ctx, x, y, size, zoom, n) {
	ctx.fillStyle = "#142018";
	ctx.fillRect(x, y, size, size);
	ctx.fillStyle = "#3a2a1c";
	ctx.fillRect(x + size * .42, y + size * .45, 4 * zoom, size * .5);
	ctx.fillStyle = n > .5 ? "#1f4a32" : "#245c3a";
	ctx.beginPath();
	ctx.arc(x + size * .5, y + size * .42, size * .34, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#173c28";
	ctx.beginPath();
	ctx.arc(x + size * .38, y + size * .5, size * .22, 0, Math.PI * 2);
	ctx.fill();
}
function drawPillar(ctx, x, y, size, zoom) {
	ctx.fillStyle = "#1a2420";
	ctx.fillRect(x, y, size, size);
	ctx.fillStyle = "#4a463c";
	ctx.fillRect(x + size * .28, y + 3, size * .44, size - 6);
	ctx.fillStyle = "#6a6456";
	ctx.fillRect(x + size * .18, y + 2, size * .64, 4 * zoom);
}
function drawHunter(ctx, x, y, zoom, fx, fy, cloak, swing, alpha) {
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
	ctx.fillRect(.8, 2, 2.4, 7);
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
		ctx.arc(8, 0, 16, -.9, .7);
		ctx.stroke();
	}
	ctx.restore();
	ctx.restore();
}
function drawBeast(ctx, beast, x, y, zoom) {
	const s = beast.elite ? 1.22 : 1;
	ctx.save();
	ctx.translate(x, y);
	ctx.scale(zoom * s, zoom * s);
	ctx.fillStyle = "rgba(0,0,0,0.35)";
	ctx.beginPath();
	ctx.ellipse(0, 8, beast.kind.r * .85, 4.5, 0, 0, Math.PI * 2);
	ctx.fill();
	if (beast.flash > 0) ctx.globalAlpha = .85;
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
			const a = i / 8 * Math.PI * 2;
			ctx.beginPath();
			ctx.moveTo(Math.cos(a) * 8, Math.sin(a) * 8);
			ctx.lineTo(Math.cos(a) * 15, Math.sin(a) * 15);
			ctx.stroke();
		}
	} else if (beast.kind.shape === "wraith") {
		ctx.fillStyle = tint;
		ctx.globalAlpha = beast.flash > 0 ? .9 : .78;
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
	ctx.font = `600 ${Math.max(10, 11 * zoom * .72)}px Outfit, Liberation Sans, sans-serif`;
	ctx.textAlign = "center";
	ctx.fillText(`${beast.elite ? "Dire " : ""}Lv.${beast.level}`, x, y - (24 + (beast.elite ? 6 : 0)) * zoom);
	ctx.restore();
}
function bar(ctx, x, y, width, ratio, color) {
	ctx.fillStyle = "rgba(0,0,0,0.55)";
	ctx.fillRect(x - width / 2, y, width, 4);
	ctx.fillStyle = color;
	ctx.fillRect(x - width / 2, y, width * Math.max(0, Math.min(1, ratio)), 4);
}
function label(ctx, x, y, text, color) {
	ctx.save();
	ctx.font = "600 12px Outfit, Liberation Sans, sans-serif";
	ctx.textAlign = "center";
	ctx.fillStyle = "rgba(8,12,10,0.7)";
	ctx.fillText(text, x + 1, y + 1);
	ctx.fillStyle = color;
	ctx.fillText(text, x, y);
	ctx.restore();
}
function bubble(ctx, x, y, text) {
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
function roundRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
}
function paintParticle(ctx, particle, project) {
	const pos = project(particle.x, particle.y);
	ctx.globalAlpha = Math.max(0, particle.life / particle.max);
	ctx.fillStyle = particle.color;
	ctx.beginPath();
	ctx.arc(pos.x, pos.y, particle.r, 0, Math.PI * 2);
	ctx.fill();
	ctx.globalAlpha = 1;
}
function paintFloater(ctx, floater, project, zoom) {
	const pos = project(floater.x, floater.y);
	ctx.save();
	ctx.globalAlpha = Math.max(0, Math.min(1, floater.life));
	ctx.fillStyle = floater.color;
	ctx.font = `700 ${Math.max(12, 13 * zoom * .7)}px Outfit, Liberation Sans, sans-serif`;
	ctx.textAlign = "center";
	ctx.fillText(floater.text, pos.x, pos.y);
	ctx.restore();
}
var KEY = "velora-hunter-v1";
function num$1(value, fallback, min, max) {
	return Math.min(max, Math.max(min, typeof value === "number" && Number.isFinite(value) ? value : fallback));
}
function cleanName(value) {
	if (typeof value !== "string") return "Hunter";
	return value.replace(/[^\p{L}\p{N} '_.-]/gu, "").slice(0, 16).trim() || "Hunter";
}
function parseBlob(raw) {
	if (!raw || typeof raw !== "object") return null;
	const o = raw;
	const stats = {};
	for (const key of STAT_KEYS) stats[key] = num$1(o[key], 5, 1, 99);
	const logRaw = Array.isArray(o.log) ? o.log.slice(-20) : [];
	const log = [];
	for (const line of logRaw) {
		if (!line || typeof line !== "object") continue;
		const row = line;
		const kind = row.kind === "chat" || row.kind === "world" ? row.kind : "system";
		const text = typeof row.text === "string" ? row.text.slice(0, 180) : "";
		if (!text) continue;
		const who = typeof row.who === "string" ? row.who.slice(0, 16) : void 0;
		log.push({
			kind,
			text,
			who
		});
	}
	return {
		version: 1,
		name: cleanName(o.name),
		x: num$1(o.x, 0, 0, 1e4),
		y: num$1(o.y, 0, 0, 1e4),
		fx: num$1(o.fx, 1, -1, 1),
		fy: num$1(o.fy, 0, -1, 1),
		hp: num$1(o.hp, 80, 0, 9999),
		level: num$1(o.level, 1, 1, 60),
		xp: num$1(o.xp, 0, 0, 999999),
		coins: num$1(o.coins, 0, 0, 9999999),
		...stats,
		points: num$1(o.points, 0, 0, 200),
		weaponId: typeof o.weaponId === "string" ? o.weaponId : null,
		armorId: typeof o.armorId === "string" ? o.armorId : null,
		charmId: typeof o.charmId === "string" ? o.charmId : null,
		tonics: num$1(o.tonics, 1, 0, 9),
		elixirs: num$1(o.elixirs, 0, 0, 5),
		kills: num$1(o.kills, 0, 0, 999999),
		log
	};
}
function loadSave() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(KEY);
		if (!raw) return null;
		return parseBlob(JSON.parse(raw));
	} catch {
		return null;
	}
}
function writeSave(blob) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(KEY, JSON.stringify(blob));
	} catch {}
}
var PR = 12;
function clamp(n, min, max) {
	return Math.max(min, Math.min(max, n));
}
function norm(x, y) {
	const l = Math.hypot(x, y);
	if (l < .001) return {
		x: 0,
		y: 0
	};
	return {
		x: x / l,
		y: y / l
	};
}
function bake(kind, level, elite) {
	const scale = .55 + level * .075;
	return {
		maxHp: Math.max(8, Math.round(kind.hp * scale * (elite ? 1.85 : 1))),
		atk: Math.max(2, Math.round(kind.atk * (.65 + level * .055) * (elite ? 1.32 : 1))),
		coins: Math.max(1, Math.round(kind.coin * (.55 + level * .12) * (elite ? 2.1 : 1))),
		xp: Math.max(4, Math.round(kind.xp * (.6 + level * .09) * (elite ? 1.75 : 1))),
		speed: kind.speed * (elite ? 1.06 : 1)
	};
}
function findSpawn(tiles, minDist, maxDist, salt) {
	const campX = 8;
	const campY = 32;
	const cols = 64;
	const ok = (x, y) => {
		if (x < 2 || y < 2 || x >= 62 || y >= 62) return false;
		const d = Math.hypot(x - campX, y - campY);
		if (d < minDist || d > maxDist) return false;
		return tiles[y * cols + x] === 0;
	};
	for (let i = 0; i < 600; i++) {
		const x = 2 + Math.floor(hash(i, salt, 11) * 60);
		const y = 2 + Math.floor(hash(salt, i, 13) * 60);
		if (ok(x, y)) return {
			x: x * 32 + 16,
			y: y * 32 + 16
		};
	}
	for (let y = 2; y < 62; y++) for (let x = 2; x < 62; x++) if (ok(x, y)) return {
		x: x * 32 + 16,
		y: y * 32 + 16
	};
	return null;
}
var Sim = class {
	world;
	beasts = [];
	particles = [];
	floaters = [];
	cam = {
		x: 0,
		y: 0
	};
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
	aim = null;
	keys = /* @__PURE__ */ new Set();
	player = this.freshPlayer();
	onSlay = null;
	log = [];
	logId = 1;
	events = [];
	hitstop = 0;
	useInjected = false;
	injected = /* @__PURE__ */ new Set();
	padAttack = false;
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
			text: "The gate is open. Beasts to the east carry levels, coins, and stat growth."
		});
	}
	freshPlayer() {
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
			weaponId: null,
			armorId: null,
			charmId: null,
			tonics: 1,
			elixirs: 0,
			kills: 0,
			wallet: null,
			attackTimer: 0,
			swing: 0,
			iframe: 0,
			down: 0
		};
	}
	maxHp() {
		return derived(this.player).maxHp;
	}
	setInjected(codes) {
		this.useInjected = true;
		this.injected = new Set(codes);
	}
	setWallet(key) {
		if (this.player.wallet === key) return;
		this.player.wallet = key;
		this.pushLog({
			kind: "system",
			text: key ? "Wallet sealed. Other hunters can see the address. Your record stays in this browser." : "Wallet disconnected. The hunt on this device is unchanged."
		});
	}
	setName(name) {
		const clean = name.replace(/[^\p{L}\p{N} '_.-]/gu, "").slice(0, 16);
		this.player.name = clean || "Hunter";
	}
	pushLog(line) {
		this.log.push({
			id: this.logId++,
			kind: line.kind,
			text: line.text.slice(0, 180),
			who: line.who
		});
		if (this.log.length > 40) this.log.splice(0, this.log.length - 40);
	}
	consumeEvents() {
		if (this.events.length === 0) return [];
		const out = this.events.slice();
		this.events.length = 0;
		return out;
	}
	snapshot() {
		const d = derived(this.player);
		const zone = zoneAt(this.player.x);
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
			ready: this.player.attackTimer <= 0 && this.player.down <= 0
		};
	}
	serialize() {
		const p = this.player;
		const log = this.log.slice(-15).map((line) => ({
			kind: line.kind,
			text: line.text,
			who: line.who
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
			log
		};
	}
	apply(blob) {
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
		if (!solidCircle(this.world.tiles, blob.x, blob.y, PR)) {
			p.x = blob.x;
			p.y = blob.y;
		}
		p.hp = clamp(blob.hp, 1, this.maxHp());
		p.down = 0;
		this.cam.x = p.x;
		this.cam.y = p.y;
		this.log = blob.log.map((line) => ({
			id: this.logId++,
			kind: line.kind,
			text: line.text,
			who: line.who
		}));
	}
	buy(id) {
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
		this.pushLog({
			kind: "system",
			text: `Bought ${item.name} for ${item.cost} coins.`
		});
		this.events.push("coin");
		return `Bought ${item.name}.`;
	}
	spend(stat) {
		const p = this.player;
		if (p.points <= 0) return;
		if (p[stat] >= 99) return;
		p[stat] += 1;
		p.points -= 1;
		if (stat === "vit") p.hp = Math.min(this.maxHp(), p.hp + 7);
		this.pushLog({
			kind: "system",
			text: `${stat.toUpperCase()} raised to ${p[stat]}.`
		});
	}
	useTonic() {
		this.drink("tonic");
	}
	useElixir() {
		this.drink("elixir");
	}
	drink(which) {
		const p = this.player;
		const count = which === "tonic" ? p.tonics : p.elixirs;
		const item = itemById(which);
		if (!item || count <= 0) {
			this.pushLog({
				kind: "system",
				text: which === "tonic" ? "No tonics left." : "No elixirs left."
			});
			return;
		}
		const max = this.maxHp();
		if (p.hp >= max - .5) {
			this.pushLog({
				kind: "system",
				text: "Vitality is already full."
			});
			return;
		}
		const heal = Math.round((item.heal ?? 40) * (1 + p.int * .02));
		p.hp = Math.min(max, p.hp + heal);
		if (which === "tonic") p.tonics -= 1;
		else p.elixirs -= 1;
		this.float(p.x, p.y - 16, `+${heal}`, "#8dcea0");
		this.events.push("potion");
		this.pushLog({
			kind: "system",
			text: `${item.name} restored ${heal} HP.`
		});
	}
	step(dt) {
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
		const axes = blocked ? {
			x: 0,
			y: 0
		} : this.readAxes();
		const moving = axes.x !== 0 || axes.y !== 0;
		const d = derived(p);
		const ox = p.x;
		const oy = p.y;
		if (moving) this.tryMove(p, axes.x * d.speed * dt, axes.y * d.speed * dt, PR);
		p.speed = Math.hypot(p.x - ox, p.y - oy) / dt;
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
		const wantsAttack = !blocked && p.down <= 0 && (this.attackHeld || this.padAttack || (this.useInjected ? this.injected.has("Space") : this.keys.has("Space") || this.keys.has("KeyJ")));
		this.padAttack = false;
		if (wantsAttack && p.attackTimer <= 0) this.swingAt(d);
		this.beastsAI(dt, true);
		this.followCam(dt);
		this.syncProbe(p.speed);
		p.hp = clamp(p.hp, 0, d.maxHp);
	}
	seedBeasts() {
		let id = 1;
		for (const kind of KINDS) for (let n = 0; n < kind.count; n++) {
			const spot = findSpawn(this.world.tiles, kind.minDist, kind.maxDist, id * 17 + n);
			if (!spot) continue;
			const elite = hash(id, n, 19) > .84;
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
				attackTimer: Math.random() * .6,
				flash: 0,
				respawn: 0,
				wanderT: .4 + Math.random(),
				wx: spot.x,
				wy: spot.y,
				knockX: 0,
				knockY: 0
			});
		}
	}
	readAxes() {
		if (this.useInjected) return this.axesFrom(this.injected);
		if (Math.hypot(this.stickX, this.stickY) > .16) return norm(this.stickX, this.stickY);
		if (typeof navigator !== "undefined" && typeof navigator.getGamepads === "function") {
			const pad = navigator.getGamepads()[0];
			if (pad) {
				const gx = pad.axes[0] ?? 0;
				const gy = pad.axes[1] ?? 0;
				if (Math.hypot(gx, gy) > .22) return norm(gx, gy);
				if (pad.buttons[0]?.pressed || pad.buttons[7]?.pressed) this.padAttack = true;
			}
		}
		return this.axesFrom(this.keys);
	}
	/** Screen-space: A / left is negative X (left on screen). W / up is negative Y. */
	axesFrom(keys) {
		let ax = 0;
		let ay = 0;
		if (keys.has("KeyD") || keys.has("ArrowRight")) ax += 1;
		if (keys.has("KeyA") || keys.has("ArrowLeft")) ax -= 1;
		if (keys.has("KeyS") || keys.has("ArrowDown")) ay += 1;
		if (keys.has("KeyW") || keys.has("ArrowUp")) ay -= 1;
		return norm(ax, ay);
	}
	tryMove(body, dx, dy, r) {
		const tiles = this.world.tiles;
		if (!solidCircle(tiles, body.x + dx, body.y, r)) body.x += dx;
		if (!solidCircle(tiles, body.x, body.y + dy, r)) body.y += dy;
	}
	inSafe(x, y) {
		const dx = x - this.world.campX;
		const dy = y - this.world.campY;
		return dx * dx + dy * dy < this.world.safeR * this.world.safeR;
	}
	swingAt(d) {
		const p = this.player;
		p.attackTimer = d.attackCd;
		p.swing = .16;
		this.events.push("swing");
		let hits = 0;
		for (const beast of this.beasts) {
			if (beast.respawn > 0) continue;
			const dx = beast.x - p.x;
			const dy = beast.y - p.y;
			const dist = Math.hypot(dx, dy);
			if (dist > d.range + beast.kind.r) continue;
			const nd = dist || 1;
			if (dx / nd * p.fx + dy / nd * p.fy < .2 && dist > beast.kind.r + 4) continue;
			let raw = d.atk * (.9 + Math.random() * .2);
			const gap = beast.level - p.level;
			raw *= 1 - clamp(gap, -12, 28) * .02;
			let crit = false;
			if (Math.random() < d.crit) {
				raw *= 1.75;
				crit = true;
			}
			raw -= beast.level * .2;
			const dmg = Math.max(1, Math.round(raw));
			beast.hp -= dmg;
			beast.flash = .1;
			beast.knockX = p.fx * (crit ? 22 : 12);
			beast.knockY = p.fy * (crit ? 22 : 12);
			this.float(beast.x, beast.y - 12, crit ? `${dmg}!` : `${dmg}`, crit ? "#f3d7a1" : "#e7efe6");
			this.burst(beast.x, beast.y, beast.kind.accent, crit ? 10 : 5);
			hits += 1;
			if (beast.hp <= 0) this.fell(beast);
		}
		if (hits > 0) {
			this.hitstop = .04;
			this.shake = Math.min(8, this.shake + 2.2);
			this.events.push("hit");
		}
	}
	fell(beast) {
		const p = this.player;
		const d = derived(p);
		const coins = Math.max(1, Math.round(beast.coins * (1 + d.int * .012)));
		const xp = Math.max(1, Math.round(beast.xp * (1 + d.per * .014)));
		p.coins += coins;
		p.kills += 1;
		let statNote = "";
		if (Math.random() < (beast.elite ? .9 : .45)) {
			const key = Math.random() < .72 ? beast.kind.stat : STAT_KEYS[Math.floor(Math.random() * STAT_KEYS.length)];
			if (p[key] < 99) {
				p[key] += 1;
				statNote = `, ${key.toUpperCase()} +1`;
				this.float(beast.x, beast.y - 28, `${key.toUpperCase()} +1`, "#e6a04a");
			}
		}
		const title = `${beast.elite ? "Dire " : ""}${beast.kind.name}`;
		this.pushLog({
			kind: "system",
			text: `Lv.${beast.level} ${title} fell. +${coins} coins, +${xp} XP${statNote}.`
		});
		this.float(beast.x, beast.y - 4, `+${coins}`, "#e6a04a");
		this.grantXp(xp);
		this.events.push("kill");
		this.events.push("coin");
		this.burst(beast.x, beast.y, beast.kind.tint, 16);
		this.onSlay?.({
			name: p.name || "Hunter",
			enemy: title,
			level: beast.level
		});
		beast.hp = 0;
		beast.respawn = 12 + Math.random() * 6;
	}
	grantXp(amount) {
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
				text: `Level ${p.level}. Rank ${rank.code} — ${rank.title}. +3 stat points. Vitality restored.`
			});
			leveled = true;
		}
		if (leveled) {
			this.events.push("level");
			this.shake = Math.max(this.shake, 5);
		}
	}
	beastsAI(dt, canHurt) {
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
					sx += ox / od * .8;
					sy += oy / od * .8;
				}
			}
			let mx = tx - beast.x + sx * 18;
			let my = ty - beast.y + sy * 18;
			const ml = Math.hypot(mx, my);
			if (ml > 6) {
				const sp = (chase ? beast.speed : beast.speed * .42) * dt;
				this.tryMove(beast, mx / ml * sp, my / ml * sp, beast.kind.r * .8);
			}
			this.shoveOutOfCamp(beast);
			if (!solidCircle(this.world.tiles, beast.x, beast.y, beast.kind.r * .6)) {} else if (!solidCircle(this.world.tiles, beast.hx, beast.hy, beast.kind.r * .6)) {
				beast.x = beast.hx;
				beast.y = beast.hy;
			}
			if (chase && dist < beast.kind.touch + PR && beast.attackTimer <= 0 && p.iframe <= 0 && this.live) {
				beast.attackTimer = .85 + Math.random() * .35;
				const def = derived(p).def;
				let raw = beast.atk * (.88 + Math.random() * .24);
				raw *= 80 / (80 + def * 6);
				const dmg = Math.max(1, Math.round(raw));
				p.hp -= dmg;
				p.iframe = .42;
				this.float(p.x, p.y - 18, `-${dmg}`, "#d4654a");
				this.shake = Math.max(this.shake, 4);
				this.events.push("hurt");
				if (p.hp <= 0) this.downPlayer();
			}
		}
	}
	shoveOutOfCamp(beast) {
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
	respawn(beast) {
		const kind = beast.kind;
		beast.level = kind.min + Math.floor(Math.random() * (kind.max - kind.min + 1));
		beast.elite = Math.random() > .86;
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
	downPlayer() {
		const p = this.player;
		const lost = Math.floor(p.coins * .1);
		p.coins -= lost;
		p.hp = 0;
		p.down = 1.6;
		this.pushLog({
			kind: "system",
			text: lost ? `You fell. The gate drags you back to camp. ${lost} coins scattered.` : "You fell. The gate drags you back to camp."
		});
	}
	revive() {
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
	followCam(dt) {
		const k = 1 - Math.exp(-8 * dt);
		this.cam.x += (this.player.x - this.cam.x) * k;
		this.cam.y += (this.player.y - this.cam.y) * k;
		const mapW = 2048;
		const mapH = 2048;
		const halfW = Math.min(this.viewW / 2 / this.zoom, mapW / 2 - 1);
		const halfH = Math.min(this.viewH / 2 / this.zoom, mapH / 2 - 1);
		this.cam.x = clamp(this.cam.x, halfW, mapW - halfW);
		this.cam.y = clamp(this.cam.y, halfH, mapH - halfH);
	}
	syncProbe(speed) {
		this.player.speed = speed;
		this.player.yaw = Math.atan2(-this.player.fx, -this.player.fy);
	}
	presentation(dt) {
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
	float(x, y, text, color) {
		this.floaters.push({
			x,
			y,
			vy: -28,
			life: .85,
			text,
			color
		});
	}
	burst(x, y, color, count) {
		for (let i = 0; i < count; i++) {
			const ang = Math.random() * Math.PI * 2;
			const sp = 30 + Math.random() * 90;
			this.particles.push({
				x,
				y,
				vx: Math.cos(ang) * sp,
				vy: Math.sin(ang) * sp,
				life: .25 + Math.random() * .35,
				max: .5,
				color,
				r: 1.4 + Math.random() * 2.2
			});
		}
	}
};
var FAST_POLL_MS = 400;
var IDLE_POLL_MS = 2e3;
var PING_INTERVAL_MS = 2e3;
var STALL_MS = 1e4;
var MAX_RECOVERY_ATTEMPTS = 3;
var SIGNAL_RETRY_DELAYS_MS = [250, 750];
/** Preview hosts serve the app under /{port_id}/ — bare /api/rtc misses the relay. */
function rtcUrl(search = "") {
	return `${typeof window === "undefined" ? "" : previewPathPrefix(window.location.hostname, window.location.pathname) ?? ""}/api/rtc${search}`;
}
function defaultIceServers() {
	return [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
}
var P2PRoom = class {
	opts;
	peers = /* @__PURE__ */ new Map();
	/** Per-remote-peer signal delivery chains (order-preserving). */
	signalQueues = /* @__PURE__ */ new Map();
	cursor = 0;
	pollTimer = null;
	pingTimer = null;
	closed = false;
	everPolled = false;
	lastPeersFingerprint = "";
	constructor(opts) {
		this.opts = opts;
	}
	/**
	* The first poll IS the join: it registers this peer and returns the
	* roster. A failed first poll (cold DB, offline tab) must not strand the
	* room: the loop and timers start regardless and the next poll retries.
	*/
	async join() {
		try {
			await this.pollOnce();
		} catch {}
		if (this.closed) return;
		this.schedulePoll(this.anyPairConnecting() ? FAST_POLL_MS : IDLE_POLL_MS);
		this.pingTimer = setInterval(() => {
			this.pingAll();
			this.watchdog();
		}, PING_INTERVAL_MS);
	}
	close() {
		this.closed = true;
		if (this.pollTimer) clearTimeout(this.pollTimer);
		if (this.pingTimer) clearInterval(this.pingTimer);
		for (const slot of this.peers.values()) slot.pc.close();
		this.peers.clear();
		fetch(rtcUrl(), {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				op: "leave",
				room: this.opts.room,
				peer: this.opts.selfId
			}),
			keepalive: true
		}).catch(() => {});
	}
	/** Send on the unreliable game-state channel (drops stale packets). */
	broadcast(data) {
		const wire = JSON.stringify({
			t: "d",
			d: data
		});
		for (const slot of this.peers.values()) if (slot.state?.readyState === "open") slot.state.send(wire);
	}
	/** Send reliably (ordered) to one peer, or to all when peerId is omitted. */
	send(data, peerId) {
		const wire = JSON.stringify({
			t: "d",
			d: data
		});
		const targets = peerId ? [this.peers.get(peerId)] : [...this.peers.values()];
		for (const slot of targets) if (slot?.reliable?.readyState === "open") slot.reliable.send(wire);
	}
	peerList() {
		return [...this.peers.values()].map((s) => ({ ...s.info }));
	}
	schedulePoll(delay) {
		if (this.closed) return;
		if (this.pollTimer) clearTimeout(this.pollTimer);
		this.pollTimer = setTimeout(() => void this.poll(), delay);
	}
	anyPairConnecting() {
		for (const s of this.peers.values()) {
			if (s.terminal) continue;
			if (s.info.connectionState !== "connected") return true;
		}
		return false;
	}
	async pollOnce() {
		const params = new URLSearchParams({
			room: this.opts.room,
			peer: this.opts.selfId,
			name: this.opts.name ?? "",
			since: String(this.cursor)
		});
		const res = await fetch(rtcUrl(`?${params}`));
		if (this.closed) return;
		if (!res.ok) throw new Error(`signaling poll failed: ${res.status}`);
		const body = await res.json();
		if (this.closed) return;
		if (!this.everPolled) {
			this.everPolled = true;
			this.opts.onConnected?.();
		}
		this.reconcileRoster(body.peers);
		const roster = new Set(body.peers.map((p) => p.id));
		for (const sig of body.signals) {
			this.cursor = Math.max(this.cursor, sig.id);
			await this.onSignal(sig.from, sig.kind, sig.payload, roster);
			if (this.closed) return;
		}
	}
	async poll() {
		if (this.closed) return;
		try {
			await this.pollOnce();
		} catch {}
		this.schedulePoll(this.anyPairConnecting() ? FAST_POLL_MS : IDLE_POLL_MS);
	}
	reconcileRoster(peers) {
		const alive = new Set(peers.map((p) => p.id));
		for (const p of peers) {
			if (p.id === this.opts.selfId) continue;
			const existing = this.peers.get(p.id);
			if (existing) existing.info.name = p.name;
			else this.connectTo(p.id, p.name, this.opts.selfId > p.id);
		}
		for (const [id, slot] of this.peers) if (!alive.has(id)) {
			slot.pc.close();
			this.peers.delete(id);
		}
		this.emitPeers();
	}
	connectTo(peerId, name, initiator) {
		if (this.closed) return null;
		const pc = new RTCPeerConnection({ iceServers: this.opts.iceServers ?? defaultIceServers() });
		const slot = {
			pc,
			makingOffer: false,
			ignoreOffer: false,
			pendingCandidates: [],
			lastProgressAt: Date.now(),
			recoveryAttempts: 0,
			info: {
				id: peerId,
				name,
				connectionState: pc.connectionState,
				candidateType: null,
				rttMs: null
			}
		};
		this.peers.set(peerId, slot);
		pc.onicecandidate = (e) => {
			if (e.candidate) this.sendSignal(peerId, "ice", e.candidate.toJSON());
		};
		pc.onconnectionstatechange = () => {
			slot.info.connectionState = pc.connectionState;
			if (pc.connectionState === "connecting" || pc.connectionState === "connected") slot.lastProgressAt = Date.now();
			if (pc.connectionState === "connected") {
				slot.recoveryAttempts = 0;
				slot.terminal = false;
				this.readCandidateType(slot);
			}
			this.emitPeers();
			if (pc.connectionState === "failed") pc.restartIce();
			if (pc.connectionState === "failed" || pc.connectionState === "disconnected") this.schedulePoll(FAST_POLL_MS);
		};
		pc.onnegotiationneeded = async () => {
			try {
				slot.makingOffer = true;
				await pc.setLocalDescription();
				await this.sendSignal(peerId, "offer", pc.localDescription.toJSON());
			} catch {} finally {
				slot.makingOffer = false;
			}
		};
		pc.ondatachannel = (e) => this.attachChannel(slot, e.channel);
		if (initiator) {
			this.attachChannel(slot, pc.createDataChannel("state", {
				ordered: false,
				maxRetransmits: 0
			}));
			this.attachChannel(slot, pc.createDataChannel("reliable", { ordered: true }));
		}
		return slot;
	}
	attachChannel(slot, channel) {
		if (channel.label === "state") slot.state = channel;
		else slot.reliable = channel;
		channel.onopen = () => {
			slot.lastProgressAt = Date.now();
		};
		channel.onmessage = (e) => {
			let msg;
			try {
				msg = JSON.parse(e.data);
			} catch {
				return;
			}
			if (msg.t === "ping") {
				if (slot.state?.readyState === "open") slot.state.send(JSON.stringify({ t: "pong" }));
			} else if (msg.t === "pong") {
				if (slot.pingSentAt) {
					slot.info.rttMs = Math.round(performance.now() - slot.pingSentAt);
					slot.pingSentAt = void 0;
					this.emitPeers();
				}
			} else this.opts.onMessage?.(slot.info.id, msg.d, channel.label === "state" ? "state" : "reliable");
		};
	}
	/** Apply buffered ICE candidates once a remote description is in place. */
	async flushPendingCandidates(slot) {
		while (slot.pendingCandidates.length > 0) {
			const candidate = slot.pendingCandidates.shift();
			try {
				await slot.pc.addIceCandidate(candidate);
			} catch (err) {
				if (!slot.ignoreOffer) console.warn("[p2p] addIceCandidate failed:", err);
			}
			if (this.closed) return;
		}
	}
	async onSignal(from, kind, payload, roster) {
		if (this.closed) return;
		let slot = this.peers.get(from);
		if (!slot) {
			if (!roster.has(from)) return;
			const created = this.connectTo(from, "", false);
			if (!created) return;
			slot = created;
		}
		const polite = this.opts.selfId < from;
		try {
			if (kind === "offer" || kind === "answer") {
				const description = payload;
				const collision = kind === "offer" && (slot.makingOffer || slot.pc.signalingState !== "stable");
				slot.ignoreOffer = !polite && collision;
				if (slot.ignoreOffer) return;
				try {
					await slot.pc.setRemoteDescription(description);
				} catch (err) {
					if (kind !== "offer" || slot.recreatedForOffer) throw err;
					const attempts = slot.recoveryAttempts;
					const name = slot.info.name;
					slot.pc.close();
					this.peers.delete(from);
					const fresh = this.connectTo(from, name, false);
					if (!fresh) return;
					fresh.recoveryAttempts = attempts;
					fresh.recreatedForOffer = true;
					slot = fresh;
					await slot.pc.setRemoteDescription(description);
				}
				if (this.closed) return;
				await this.flushPendingCandidates(slot);
				if (this.closed) return;
				if (kind === "offer") {
					await slot.pc.setLocalDescription();
					if (this.closed) return;
					await this.sendSignal(from, "answer", slot.pc.localDescription.toJSON());
				}
			} else if (kind === "ice") {
				const candidate = payload;
				if (!slot.pc.remoteDescription) {
					slot.pendingCandidates.push(candidate);
					return;
				}
				try {
					await slot.pc.addIceCandidate(candidate);
				} catch (err) {
					if (!slot.ignoreOffer) console.warn("[p2p] addIceCandidate failed:", err);
				}
			}
		} catch {}
	}
	/**
	* Signals are serialized per remote peer (a candidate must never overtake
	* its SDP into the DB) and retried on failure with short backoff.
	*/
	sendSignal(to, kind, payload) {
		const next = (this.signalQueues.get(to) ?? Promise.resolve()).then(() => this.postSignal(to, kind, payload));
		this.signalQueues.set(to, next.catch(() => {}));
		return next;
	}
	async postSignal(to, kind, payload) {
		for (let attempt = 0;; attempt++) {
			if (this.closed) return;
			try {
				const res = await fetch(rtcUrl(), {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify({
						op: "signal",
						room: this.opts.room,
						from: this.opts.selfId,
						to,
						kind,
						payload
					})
				});
				if (res.ok) return;
				throw new Error(`signal POST failed: ${res.status}`);
			} catch (err) {
				if (attempt >= SIGNAL_RETRY_DELAYS_MS.length) {
					console.warn(`[p2p] signal ${kind} to ${to} failed after retries`, err);
					return;
				}
				await new Promise((r) => setTimeout(r, SIGNAL_RETRY_DELAYS_MS[attempt]));
			}
		}
	}
	pingAll() {
		const wire = JSON.stringify({ t: "ping" });
		for (const slot of this.peers.values()) {
			if (slot.state?.readyState !== "open") continue;
			const stale = slot.pingSentAt !== void 0 && performance.now() - slot.pingSentAt > 2 * PING_INTERVAL_MS;
			if (slot.pingSentAt === void 0 || stale) {
				slot.pingSentAt = performance.now();
				slot.state.send(wire);
			}
		}
	}
	/**
	* Stuck-pair recovery, piggybacked on the ping interval. A pair that has
	* made no progress for STALL_MS gets rebuilt by the dialer with a FRESH
	* RTCPeerConnection (new DTLS identity — fixes the suspend/resume
	* fingerprint wedge). After MAX_RECOVERY_ATTEMPTS the pair is terminal:
	* visible to the app as its last connectionState, ignored by fast-poll.
	*/
	watchdog() {
		if (this.closed) return;
		const now = Date.now();
		for (const [peerId, slot] of this.peers) {
			const live = slot.pc.connectionState;
			if (live !== slot.info.connectionState) {
				slot.info.connectionState = live;
				if (live === "connecting" || live === "connected") slot.lastProgressAt = now;
				this.emitPeers();
			}
			if (slot.terminal || live === "connected") continue;
			if (now - slot.lastProgressAt <= STALL_MS) continue;
			if (slot.recoveryAttempts >= MAX_RECOVERY_ATTEMPTS) {
				slot.terminal = true;
				this.emitPeers();
				continue;
			}
			slot.recoveryAttempts += 1;
			slot.lastProgressAt = now;
			if (this.opts.selfId > peerId) {
				const { name } = slot.info;
				const attempts = slot.recoveryAttempts;
				slot.pc.close();
				this.peers.delete(peerId);
				const fresh = this.connectTo(peerId, name, true);
				if (fresh) fresh.recoveryAttempts = attempts;
				this.schedulePoll(FAST_POLL_MS);
			}
		}
	}
	async readCandidateType(slot) {
		try {
			const stats = await slot.pc.getStats();
			let selected;
			stats.forEach((s) => {
				if (s.type === "candidate-pair" && s.nominated) selected = s;
			});
			const localId = selected?.localCandidateId;
			if (localId) {
				const local = stats.get(localId);
				slot.info.candidateType = local?.candidateType ?? null;
				this.emitPeers();
			}
		} catch {}
	}
	emitPeers() {
		const list = this.peerList();
		const fingerprint = JSON.stringify(list.map((p) => [
			p.id,
			p.name,
			p.connectionState,
			p.candidateType,
			p.rttMs
		]));
		if (fingerprint === this.lastPeersFingerprint) return;
		this.lastPeersFingerprint = fingerprint;
		this.opts.onPeersChanged?.(list);
	}
};
/**
* React binding for P2PRoom. Identity and room id are captured once on mount
* so re-renders never tear the mesh down.
*/
function defaultRoom() {
	if (typeof window === "undefined") return "velora";
	return `room-${window.location.hostname.split(".")[0]}`.slice(0, 64);
}
function useP2PRoom(options = {}) {
	const [selfId] = (0, import_react.useState)(() => `p-${Math.random().toString(36).slice(2, 10)}`);
	const [room] = (0, import_react.useState)(() => options.room ?? defaultRoom());
	const [name] = (0, import_react.useState)(() => options.name ?? selfId);
	const [peers, setPeers] = (0, import_react.useState)([]);
	const [joined, setJoined] = (0, import_react.useState)(false);
	const roomRef = (0, import_react.useRef)(null);
	const listeners = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		const p2p = new P2PRoom({
			room,
			selfId,
			name,
			onPeersChanged: setPeers,
			onMessage: (from, data, channel) => {
				for (const fn of listeners.current) fn(from, data, channel);
			},
			onConnected: () => setJoined(true)
		});
		roomRef.current = p2p;
		p2p.join();
		return () => {
			roomRef.current = null;
			p2p.close();
		};
	}, [
		room,
		selfId,
		name
	]);
	return {
		selfId,
		room,
		peers,
		joined,
		broadcast: (0, import_react.useCallback)((data) => roomRef.current?.broadcast(data), []),
		send: (0, import_react.useCallback)((data, peerId) => roomRef.current?.send(data, peerId), []),
		onMessage: (0, import_react.useCallback)((fn) => {
			listeners.current.add(fn);
			return () => {
				listeners.current.delete(fn);
			};
		}, [])
	};
}
function keyOf(value) {
	if (!value) return null;
	if (typeof value === "string") return value;
	if (typeof value.toBase58 === "function") return value.toBase58();
	const text = value.toString();
	if (!text || text === "[object Object]") return null;
	return text;
}
function shortKey(key) {
	if (key.length <= 10) return key;
	return `${key.slice(0, 4)}…${key.slice(-4)}`;
}
function detectWallets() {
	if (typeof window === "undefined") return [];
	const w = window;
	const list = [];
	const phantom = w.phantom?.solana;
	if (phantom?.isPhantom) list.push({
		id: "phantom",
		name: "Phantom",
		provider: phantom
	});
	if (w.solflare?.isSolflare) list.push({
		id: "solflare",
		name: "Solflare",
		provider: w.solflare
	});
	if (w.backpack) list.push({
		id: "backpack",
		name: "Backpack",
		provider: w.backpack
	});
	const injected = w.solana;
	if (injected && !list.some((item) => item.provider === injected)) {
		const name = injected.isPhantom ? "Phantom" : injected.isSolflare ? "Solflare" : injected.isBackpack ? "Backpack" : "Browser wallet";
		list.push({
			id: "injected",
			name,
			provider: injected
		});
	}
	return list;
}
function phantomBrowseHref() {
	if (typeof window === "undefined") return null;
	return `https://phantom.app/ul/browse/${encodeURIComponent(window.location.href)}?ref=${encodeURIComponent(window.location.origin)}`;
}
function useSolanaWallet() {
	const [wallets, setWallets] = (0, import_react.useState)([]);
	const [publicKey, setPublicKey] = (0, import_react.useState)(null);
	const [walletName, setWalletName] = (0, import_react.useState)(null);
	const [connecting, setConnecting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	const refresh = (0, import_react.useCallback)(() => {
		setWallets(detectWallets());
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		refresh();
		const onInit = () => refresh();
		window.addEventListener("solana#initialized", onInit);
		window.addEventListener("focus", refresh);
		const found = detectWallets();
		(async () => {
			for (const wallet of found) try {
				const res = await wallet.provider.connect({ onlyIfTrusted: true });
				const key = keyOf(wallet.provider.publicKey) ?? keyOf(res?.publicKey ?? null);
				if (key) {
					setPublicKey(key);
					setWalletName(wallet.name);
					return;
				}
			} catch {}
		})();
		return () => {
			window.removeEventListener("solana#initialized", onInit);
			window.removeEventListener("focus", refresh);
		};
	}, [refresh]);
	return {
		wallets,
		publicKey,
		walletName,
		connecting,
		error,
		ready,
		connect: (0, import_react.useCallback)(async (id) => {
			const wallet = detectWallets().find((item) => item.id === id);
			if (!wallet) {
				setError("That wallet is no longer available in this browser.");
				refresh();
				return;
			}
			setConnecting(true);
			setError(null);
			try {
				const res = await wallet.provider.connect();
				const key = keyOf(wallet.provider.publicKey) ?? keyOf(res?.publicKey ?? null);
				if (!key) throw new Error("The wallet did not return an address.");
				setPublicKey(key);
				setWalletName(wallet.name);
				const onChange = (...args) => {
					const next = args[0];
					if (!next) {
						setPublicKey(null);
						setWalletName(null);
						return;
					}
					const asKey = keyOf(next);
					if (asKey) setPublicKey(asKey);
				};
				wallet.provider.on?.("accountChanged", onChange);
				wallet.provider.on?.("disconnect", () => {
					setPublicKey(null);
					setWalletName(null);
				});
			} catch (err) {
				const message = err instanceof Error ? err.message : "The wallet closed the request.";
				setError(message);
			} finally {
				setConnecting(false);
			}
		}, [refresh]),
		disconnect: (0, import_react.useCallback)(async () => {
			const found = detectWallets();
			await Promise.all(found.map(async (wallet) => {
				try {
					await wallet.provider.disconnect?.();
				} catch {}
			}));
			setPublicKey(null);
			setWalletName(null);
			setError(null);
		}, []),
		refresh
	};
}
var MAP = 2048;
function isTyping(target) {
	if (!(target instanceof HTMLElement)) return false;
	const tag = target.tagName;
	return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
}
function asRecord(data) {
	if (!data || typeof data !== "object") return null;
	return data;
}
function num(value, min, max) {
	if (typeof value !== "number" || !Number.isFinite(value)) return null;
	return Math.min(max, Math.max(min, value));
}
function textOf(value, max) {
	if (typeof value !== "string") return "";
	return value.replace(/\s+/g, " ").trim().slice(0, max);
}
function VeloraApp() {
	const canvasRef = (0, import_react.useRef)(null);
	const simRef = (0, import_react.useRef)(null);
	const audioRef = (0, import_react.useRef)(null);
	const keysRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const stickRef = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const attackRef = (0, import_react.useRef)(false);
	const startedRef = (0, import_react.useRef)(false);
	const shopRef = (0, import_react.useRef)(false);
	const sheetRef = (0, import_react.useRef)(false);
	const walletRef = (0, import_react.useRef)(false);
	const nameRef = (0, import_react.useRef)("Hunter");
	const remotesRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const sendRef = (0, import_react.useRef)(() => {});
	const broadcastRef = (0, import_react.useRef)(() => {});
	const knobRef = (0, import_react.useRef)(null);
	const seenPeers = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const [hud, setHud] = (0, import_react.useState)(null);
	const [started, setStarted] = (0, import_react.useState)(false);
	const [hasSave, setHasSave] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("Hunter");
	const [shop, setShop] = (0, import_react.useState)(false);
	const [sheet, setSheet] = (0, import_react.useState)(false);
	const [walletOpen, setWalletOpen] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [muted, setMuted] = (0, import_react.useState)(false);
	const [touch, setTouch] = (0, import_react.useState)(false);
	const [linked, setLinked] = (0, import_react.useState)(0);
	const net = useP2PRoom({
		room: "velora",
		name: "Hunter"
	});
	const wallet = useSolanaWallet();
	shopRef.current = shop;
	sheetRef.current = sheet;
	walletRef.current = walletOpen;
	nameRef.current = name;
	sendRef.current = net.send;
	broadcastRef.current = net.broadcast;
	function ensureSim() {
		if (simRef.current) return simRef.current;
		const sim = new Sim();
		sim.onSlay = (info) => {
			sendRef.current({
				t: "w",
				text: `${info.name} felled a Lv.${info.level} ${info.enemy}.`
			});
		};
		simRef.current = sim;
		window.__controlsTest = {
			getYaw: () => sim.player.yaw,
			getSpeed: () => sim.player.speed,
			setKeys: (codes) => {
				sim.setInjected(codes);
				sim.live = true;
			}
		};
		return sim;
	}
	function refreshHud() {
		const sim = simRef.current;
		if (sim) setHud(sim.snapshot());
	}
	function begin(blob) {
		const sim = ensureSim();
		if (blob) sim.apply(blob);
		else {
			sim.setName(nameRef.current);
			writeSave(sim.serialize());
		}
		if (blob) sim.setName(nameRef.current || blob.name);
		audioRef.current?.unlock();
		startedRef.current = true;
		setStarted(true);
		setShop(false);
		setSheet(false);
		refreshHud();
	}
	function toggleShop() {
		setSheet(false);
		setWalletOpen(false);
		setShop((open) => !open);
		setNote(null);
	}
	function toggleSheet() {
		setShop(false);
		setWalletOpen(false);
		setSheet((open) => !open);
	}
	function toggleWallet() {
		setShop(false);
		setSheet(false);
		setWalletOpen((open) => !open);
	}
	function closePanels() {
		setShop(false);
		setSheet(false);
		setWalletOpen(false);
	}
	function buy(id) {
		const sim = simRef.current;
		if (!sim) return;
		setNote(sim.buy(id));
		refreshHud();
	}
	function spend(stat) {
		simRef.current?.spend(stat);
		refreshHud();
	}
	function drink(which) {
		const sim = simRef.current;
		if (!sim) return;
		if (which === "tonic") sim.useTonic();
		else sim.useElixir();
		refreshHud();
	}
	function say(raw) {
		const sim = simRef.current;
		const text = textOf(raw, 140);
		if (!sim || !text) return;
		const who = sim.player.name || "Hunter";
		sim.pushLog({
			kind: "chat",
			text,
			who
		});
		sendRef.current({
			t: "c",
			text,
			name: who
		});
		refreshHud();
	}
	(0, import_react.useEffect)(() => {
		const blob = loadSave();
		if (blob) {
			setHasSave(true);
			setName(blob.name);
		}
		const coarse = window.matchMedia("(pointer: coarse)");
		const applyTouch = () => setTouch(coarse.matches || window.innerWidth < 760);
		applyTouch();
		coarse.addEventListener("change", applyTouch);
		window.addEventListener("resize", applyTouch);
		return () => {
			coarse.removeEventListener("change", applyTouch);
			window.removeEventListener("resize", applyTouch);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const sim = ensureSim();
		if (wallet.publicKey !== sim.player.wallet) sim.setWallet(wallet.publicKey);
		refreshHud();
	}, [wallet.publicKey]);
	(0, import_react.useEffect)(() => {
		audioRef.current?.setMuted(muted);
	}, [muted]);
	(0, import_react.useEffect)(() => {
		const sim = simRef.current;
		if (!sim) return;
		const now = /* @__PURE__ */ new Set();
		for (const peer of net.peers) {
			if (peer.connectionState !== "connected") continue;
			now.add(peer.id);
			if (!seenPeers.current.has(peer.id)) sim.pushLog({
				kind: "world",
				text: `${peer.name || "A hunter"} linked into the gate.`
			});
		}
		seenPeers.current = now;
		setLinked(now.size);
	}, [net.peers]);
	(0, import_react.useEffect)(() => {
		return net.onMessage((from, data) => {
			const sim = simRef.current;
			const msg = asRecord(data);
			if (!sim || !msg) return;
			if (msg.t === "s") {
				const x = num(msg.x, 0, MAP);
				const y = num(msg.y, 0, MAP);
				if (x === null || y === null) return;
				const nameText = textOf(msg.name, 16) || "Hunter";
				const rank = textOf(msg.rank, 2) || rankOf(num(msg.level, 1, 60) ?? 1).code;
				const level = num(msg.level, 1, 60) ?? 1;
				const hp = num(msg.hp, 0, 9999) ?? 1;
				const maxHp = num(msg.maxHp, 1, 9999) ?? 1;
				const fx = num(msg.fx, -1, 1) ?? 1;
				const fy = num(msg.fy, -1, 1) ?? 0;
				const swing = num(msg.swing, 0, 1) ?? 0;
				const prev = remotesRef.current.get(from);
				if (prev) {
					prev.tx = x;
					prev.ty = y;
					prev.fx = fx;
					prev.fy = fy;
					prev.name = nameText;
					prev.level = level;
					prev.rank = rank;
					prev.hp = hp;
					prev.maxHp = maxHp;
					prev.swing = swing;
					prev.seen = performance.now();
				} else remotesRef.current.set(from, {
					id: from,
					x,
					y,
					tx: x,
					ty: y,
					fx,
					fy,
					name: nameText,
					level,
					rank,
					hp,
					maxHp,
					swing,
					bubble: "",
					bubbleT: 0,
					seen: performance.now()
				});
				return;
			}
			if (msg.t === "c") {
				const text = textOf(msg.text, 140);
				const who = textOf(msg.name, 16) || "Hunter";
				if (!text) return;
				sim.pushLog({
					kind: "chat",
					text,
					who
				});
				const remote = remotesRef.current.get(from);
				if (remote) {
					remote.bubble = text;
					remote.bubbleT = 4.2;
				}
				refreshHud();
				return;
			}
			if (msg.t === "w") {
				const text = textOf(msg.text, 180);
				if (!text) return;
				sim.pushLog({
					kind: "world",
					text
				});
				refreshHud();
			}
		});
	}, [net.onMessage]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const sim = ensureSim();
		if (!audioRef.current) audioRef.current = createAudio();
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let raf = 0;
		let last = performance.now();
		let acc = 0;
		let hudAcc = 0;
		let saveAcc = 0;
		let netAcc = 0;
		const step = 1 / 60;
		const frame = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			const rect = canvas.getBoundingClientRect();
			const cssW = Math.max(1, rect.width);
			const cssH = Math.max(1, rect.height);
			const dpr = Math.min(2, window.devicePixelRatio || 1);
			const bw = Math.round(cssW * dpr);
			const bh = Math.round(cssH * dpr);
			if (canvas.width !== bw || canvas.height !== bh) {
				canvas.width = bw;
				canvas.height = bh;
			}
			sim.viewW = cssW;
			sim.viewH = cssH;
			sim.zoom = cssW < 720 ? 1.42 : 1.85;
			sim.live = startedRef.current;
			sim.block = !startedRef.current || shopRef.current || sheetRef.current || walletRef.current;
			if (sim.block) sim.aim = null;
			sim.stickX = stickRef.current.x;
			sim.stickY = stickRef.current.y;
			sim.keys = keysRef.current;
			sim.attackHeld = attackRef.current && startedRef.current;
			acc += dt;
			let n = 0;
			while (acc >= step && n < 5) {
				sim.step(step);
				acc -= step;
				n += 1;
			}
			for (const event of sim.consumeEvents()) audioRef.current?.play(event);
			const remotes = remotesRef.current;
			for (const [id, remote] of remotes) {
				if (now - remote.seen > 1600) {
					remotes.delete(id);
					continue;
				}
				const k = 1 - Math.exp(-12 * dt);
				remote.x += (remote.tx - remote.x) * k;
				remote.y += (remote.ty - remote.y) * k;
				remote.bubbleT = Math.max(0, remote.bubbleT - dt);
			}
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			drawWorld(ctx, sim, [...remotes.values()], cssW, cssH, reduced);
			if (startedRef.current) {
				hudAcc += dt;
				saveAcc += dt;
				netAcc += dt;
				if (hudAcc >= .12) {
					hudAcc = 0;
					setHud(sim.snapshot());
				}
				if (saveAcc >= 4) {
					saveAcc = 0;
					writeSave(sim.serialize());
				}
				if (netAcc >= .12) {
					netAcc = 0;
					const p = sim.player;
					broadcastRef.current({
						t: "s",
						x: p.x,
						y: p.y,
						fx: p.fx,
						fy: p.fy,
						name: p.name,
						level: p.level,
						rank: rankOf(p.level).code,
						hp: p.hp,
						maxHp: sim.maxHp(),
						swing: p.swing
					});
				}
			}
			raf = requestAnimationFrame(frame);
		};
		raf = requestAnimationFrame(frame);
		const aimFrom = (clientX, clientY) => {
			const rect = canvas.getBoundingClientRect();
			const sx = clientX - rect.left;
			const sy = clientY - rect.top;
			sim.aim = {
				x: (sx - rect.width / 2) / sim.zoom + sim.cam.x,
				y: (sy - rect.height / 2) / sim.zoom + sim.cam.y
			};
		};
		const onPointerDown = (event) => {
			if (!startedRef.current || event.button !== 0) return;
			if (shopRef.current || sheetRef.current || walletRef.current) return;
			aimFrom(event.clientX, event.clientY);
			attackRef.current = true;
			audioRef.current?.unlock();
		};
		const onPointerMove = (event) => {
			if (event.pointerType === "touch" && event.buttons === 0) return;
			aimFrom(event.clientX, event.clientY);
		};
		const onPointerUp = () => {
			attackRef.current = false;
		};
		const onKeyDown = (event) => {
			if (event.code === "Escape") {
				closePanels();
				return;
			}
			if (isTyping(event.target)) return;
			if ([
				"Space",
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight"
			].includes(event.code)) event.preventDefault();
			keysRef.current.add(event.code);
			if (event.repeat || !startedRef.current) return;
			if (event.code === "KeyE") toggleShop();
			if (event.code === "KeyC") toggleSheet();
			if (event.code === "Digit1") drink("tonic");
			if (event.code === "Digit2") drink("elixir");
		};
		const onKeyUp = (event) => {
			keysRef.current.delete(event.code);
		};
		const onBlur = () => {
			keysRef.current.clear();
			attackRef.current = false;
			stickRef.current = {
				x: 0,
				y: 0
			};
		};
		const onLeave = () => {
			if (startedRef.current) writeSave(sim.serialize());
		};
		const onContext = (event) => event.preventDefault();
		canvas.addEventListener("pointerdown", onPointerDown);
		window.addEventListener("pointermove", onPointerMove);
		window.addEventListener("pointerup", onPointerUp);
		window.addEventListener("keydown", onKeyDown);
		window.addEventListener("keyup", onKeyUp);
		window.addEventListener("blur", onBlur);
		window.addEventListener("beforeunload", onLeave);
		canvas.addEventListener("contextmenu", onContext);
		return () => {
			cancelAnimationFrame(raf);
			canvas.removeEventListener("pointerdown", onPointerDown);
			window.removeEventListener("pointermove", onPointerMove);
			window.removeEventListener("pointerup", onPointerUp);
			window.removeEventListener("keydown", onKeyDown);
			window.removeEventListener("keyup", onKeyUp);
			window.removeEventListener("blur", onBlur);
			window.removeEventListener("beforeunload", onLeave);
			canvas.removeEventListener("contextmenu", onContext);
		};
	}, []);
	const hpRatio = hud ? Math.max(0, Math.min(1, hud.hp / Math.max(1, hud.maxHp))) : 0;
	const xpRatio = hud ? Math.max(0, Math.min(1, hud.xp / Math.max(1, hud.xpNext))) : 0;
	const panelOpen = shop || sheet || walletOpen;
	const phantomHref = phantomBrowseHref();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-dvh w-full overflow-hidden bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				className: "world-canvas",
				"aria-label": "Velora hunting grounds"
			}),
			started && hud && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-0 z-10 flex flex-col pad-safe",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-auto panel flex flex-wrap items-center gap-3 p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-36 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-lg leading-none",
											children: hud.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-accent",
											children: [
												hud.rankCode,
												" · Lv.",
												hud.level
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-sm text-muted",
										children: [
											hud.rankTitle,
											" · ",
											hud.zone,
											" ",
											hud.zoneRange
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "meter mt-2",
										"aria-label": `Health ${hud.hp} of ${hud.maxHp}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "meter-hp",
											style: { width: `${hpRatio * 100}%` }
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1 flex justify-between text-xs text-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"HP ",
											hud.hp,
											"/",
											hud.maxHp
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"XP ",
											hud.xp,
											"/",
											hud.xpNext
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "meter mt-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "meter-xp",
											style: { width: `${xpRatio * 100}%` }
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-accent",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, {
									className: "size-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xl",
									children: hud.coins
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn",
										onClick: toggleShop,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, {
											className: "mr-1 inline size-4",
											"aria-hidden": "true"
										}), "Provisions"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn",
										onClick: toggleSheet,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, {
											className: "mr-1 inline size-4",
											"aria-hidden": "true"
										}), "Record"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn",
										onClick: toggleWallet,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {
											className: "mr-1 inline size-4",
											"aria-hidden": "true"
										}), hud.wallet ? shortKey(hud.wallet) : "Wallet"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn",
										onClick: () => drink("tonic"),
										disabled: hud.tonics <= 0,
										children: ["Tonic ", hud.tonics]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn",
										onClick: () => drink("elixir"),
										disabled: hud.elixirs <= 0,
										children: ["Elixir ", hud.elixirs]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "btn",
										onClick: () => setMuted((m) => !m),
										"aria-label": muted ? "Unmute" : "Mute",
										children: muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4" })
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "pointer-events-none mt-3 max-w-xl text-sm text-accent-2",
						children: hud.objective
					}),
					hud.nearNpc && !panelOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "pointer-events-none mt-1 text-sm text-muted",
						children: "The provisioner is beside you. E opens the stall."
					}),
					hud.down && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "pointer-events-none mt-3 font-display text-2xl text-hp",
						children: "The gate is dragging you back to camp."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel pointer-events-none max-h-36 w-full overflow-hidden p-3 sm:max-w-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-1 text-xs tracking-wide text-muted",
								children: linked > 0 ? `${linked} hunter${linked === 1 ? "" : "s"} linked` : net.joined ? "Gate quiet — you are signed in" : "Seeking the gate relay…"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1 text-sm",
								children: hud.log.slice(-5).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: line.kind === "chat" ? "text-fg" : "text-muted",
									children: line.kind === "chat" ? `${line.who ?? "Hunter"}: ${line.text}` : line.text
								}, line.id))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "pointer-events-auto flex w-full gap-2 sm:max-w-md",
							onSubmit: (event) => {
								event.preventDefault();
								say(draft);
								setDraft("");
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "sr-only",
									htmlFor: "say",
									children: "Say something to nearby hunters"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "say",
									className: "field",
									value: draft,
									maxLength: 140,
									placeholder: "Speak to other hunters",
									onChange: (event) => setDraft(event.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "btn btn-accent",
									children: "Say"
								})
							]
						})]
					})
				]
			}),
			started && touch && !panelOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-x-0 bottom-36 z-20 flex items-end justify-between px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "joy pointer-events-auto",
					onPointerDown: (event) => {
						event.currentTarget.setPointerCapture(event.pointerId);
						const rect = event.currentTarget.getBoundingClientRect();
						const dx = event.clientX - (rect.left + rect.width / 2);
						const dy = event.clientY - (rect.top + rect.height / 2);
						const max = rect.width / 2;
						stickRef.current = {
							x: dx / max,
							y: dy / max
						};
						const len = Math.hypot(dx, dy) || 1;
						const clamp = Math.min(max - 22, len);
						if (knobRef.current) knobRef.current.style.transform = `translate(${dx / len * clamp}px, ${dy / len * clamp}px)`;
					},
					onPointerMove: (event) => {
						if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
						const rect = event.currentTarget.getBoundingClientRect();
						const dx = event.clientX - (rect.left + rect.width / 2);
						const dy = event.clientY - (rect.top + rect.height / 2);
						const max = rect.width / 2;
						stickRef.current = {
							x: dx / max,
							y: dy / max
						};
						const len = Math.hypot(dx, dy) || 1;
						const clamp = Math.min(max - 22, len);
						if (knobRef.current) knobRef.current.style.transform = `translate(${dx / len * clamp}px, ${dy / len * clamp}px)`;
					},
					onPointerUp: (event) => {
						if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
						stickRef.current = {
							x: 0,
							y: 0
						};
						if (knobRef.current) knobRef.current.style.transform = "translate(0px, 0px)";
					},
					"aria-label": "Move",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: knobRef,
						className: "joy-knob"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "fab pointer-events-auto",
					onPointerDown: (event) => {
						event.preventDefault();
						attackRef.current = true;
						audioRef.current?.unlock();
					},
					onPointerUp: () => {
						attackRef.current = false;
					},
					onPointerCancel: () => {
						attackRef.current = false;
					},
					children: "Strike"
				})]
			}),
			shop && hud && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-30 flex items-end justify-center p-3 sm:items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel flex max-h-[80dvh] w-full max-w-lg flex-col",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl",
								children: "Provisions"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [hud.coins, " coins on hand"]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn",
								onClick: () => setShop(false),
								children: "Close"
							})]
						}),
						note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-4 text-sm text-accent",
							children: note
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "min-h-0 flex-1 space-y-2 overflow-y-auto p-4",
							children: ITEMS.map((item) => {
								const worn = item.kind === "weapon" && hud.weaponId === item.id || item.kind === "armor" && hud.armorId === item.id || item.kind === "charm" && hud.charmId === item.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center justify-between gap-3 rounded-xl border border-line bg-bg p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: item.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: item.blurb
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "btn btn-accent shrink-0",
										disabled: worn,
										onClick: () => buy(item.id),
										children: worn ? "Worn" : `${item.cost}`
									})]
								}, item.id);
							})
						})
					]
				})
			}),
			sheet && hud && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-30 flex items-end justify-center p-3 sm:items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel w-full max-w-lg p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl",
								children: "Hunter record"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									"Rank ",
									hud.rankCode,
									" ",
									hud.rankTitle,
									" · ",
									hud.kills,
									" slain · ",
									hud.points,
									" points"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn",
								onClick: () => setSheet(false),
								children: "Close"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm text-muted",
							children: [
								hud.weapon,
								" · ",
								hud.armor,
								" · ",
								hud.charm,
								" · ATK ",
								hud.atk,
								" · DEF ",
								hud.def,
								" · CRIT ",
								Math.round(hud.crit * 100),
								"%"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 grid grid-cols-2 gap-2",
							children: STAT_KEYS.map((stat) => {
								const bonus = stat === "agi" ? hud.bonusAgi : stat === "vit" ? hud.bonusVit : stat === "luk" ? hud.bonusLuk : 0;
								const base = hud[stat];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-xl border border-line bg-bg p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold uppercase",
												children: stat
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-display text-xl",
												children: [base + bonus, bonus > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-sm text-accent",
													children: [" +", bonus]
												}) : null]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted",
											children: STAT_BLURB[stat]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "btn mt-2 w-full",
											disabled: hud.points <= 0 || base >= 99,
											onClick: () => spend(stat),
											children: "Raise"
										})
									]
								}, stat);
							})
						})
					]
				})
			}),
			walletOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-30 flex items-end justify-center p-3 sm:items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel w-full max-w-md p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl",
								children: "Solana wallet"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn",
								onClick: () => setWalletOpen(false),
								children: "Close"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "A wallet names you to other hunters. On a computer, use Phantom, Solflare, or Backpack. On a phone, open this gate inside the wallet app. Progress stays on this device."
						}),
						wallet.publicKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold",
									children: wallet.walletName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "break-all text-sm text-accent",
									children: wallet.publicKey
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn mt-3",
									onClick: () => void wallet.disconnect(),
									children: "Disconnect"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-col gap-2",
							children: [
								wallet.wallets.length === 0 && wallet.ready && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "No wallet extension is installed in this browser."
								}),
								wallet.wallets.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn btn-accent",
									disabled: wallet.connecting,
									onClick: () => void wallet.connect(item.id),
									children: ["Connect ", item.name]
								}, item.id)),
								wallet.wallets.length === 0 && phantomHref && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "btn text-center",
									href: phantomHref,
									children: "Open in Phantom"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "btn text-center",
									href: "https://phantom.app/",
									target: "_blank",
									rel: "noreferrer",
									children: "Get Phantom"
								}),
								wallet.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-hp",
									children: wallet.error
								})
							]
						})
					]
				})
			}),
			!started && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "veil absolute inset-0 z-40 flex items-center justify-center pad-safe",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel w-full max-w-md p-6 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/favicon.svg",
							alt: "",
							width: 56,
							height: 56
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm tracking-widest text-accent",
							children: "HUNTER GATE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-5xl leading-none",
							children: "Velora"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-muted",
							children: "East of camp the beasts carry levels. Kill them for coins and stat growth, then spend both before the rift."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-5 block text-sm text-muted",
							htmlFor: "hunter-name",
							children: ["Hunter name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "hunter-name",
								className: "field mt-1",
								value: name,
								maxLength: 16,
								onChange: (event) => setName(event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-accent mt-4 w-full",
							onClick: () => begin(loadSave()),
							children: "Start"
						}),
						hasSave && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn mt-2 w-full",
							onClick: () => {
								setHasSave(false);
								begin(null);
							},
							children: "New hunt"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn mt-2 w-full",
							onClick: toggleWallet,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {
								className: "mr-1 inline size-4",
								"aria-hidden": "true"
							}), wallet.publicKey ? shortKey(wallet.publicKey) : "Connect wallet"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm text-muted",
							children: "WASD or arrows to move. Mouse aims. Click or Space strikes. E opens provisions. C opens your record."
						})
					]
				})
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VeloraApp, {});
}
//#endregion
export { Home as component };
