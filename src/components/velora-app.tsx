import { useEffect, useRef, useState } from "react";
import { Coins, FlaskConical, Heart, RotateCw, ScrollText, ShoppingBag, Sparkles, Volume2, VolumeX, Wallet } from "lucide-react";
import { createAudio, type GameAudio } from "@/game/audio";
import { ITEMS, STAT_BLURB, STAT_KEYS, rankOf, type StatKey } from "@/game/content";
import { drawWorld, type DrawRemote } from "@/game/draw";
import { loadSave, writeSave, type HunterBlob } from "@/game/save";
import { Sim, type Hud } from "@/game/sim";
import { useP2PRoom } from "@/lib/multiplayer/use-p2p-room";
import { phantomBrowseHref, shortKey, useSolanaWallet } from "@/lib/solana-wallet";

type Remote = DrawRemote & { tx: number; ty: number; seen: number };

const MAP = 96 * 32;

function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
}

function asRecord(data: unknown): Record<string, unknown> | null {
  if (!data || typeof data !== "object") return null;
  return data as Record<string, unknown>;
}

function num(value: unknown, min: number, max: number): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  return Math.min(max, Math.max(min, value));
}

function textOf(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function isCoarsePointer(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
}

// Fullscreen + orientation lock works on Android Chrome and most wallet in-app browsers.
// iOS Safari ignores it, so the portrait overlay below asks the player to rotate instead.
async function tryLandscape() {
  if (typeof document === "undefined" || !isCoarsePointer()) return;
  try {
    const el = document.documentElement;
    if (!document.fullscreenElement && el.requestFullscreen) await el.requestFullscreen({ navigationUI: "hide" });
  } catch {
    /* fullscreen refused */
  }
  try {
    const orientation = screen.orientation as unknown as { lock?: (mode: string) => Promise<void> };
    await orientation.lock?.("landscape");
  } catch {
    /* lock unsupported */
  }
}

export function VeloraApp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<Sim | null>(null);
  const audioRef = useRef<GameAudio | null>(null);
  const keysRef = useRef(new Set<string>());
  const stickRef = useRef({ x: 0, y: 0 });
  const attackRef = useRef(false);
  const startedRef = useRef(false);
  const shopRef = useRef(false);
  const sheetRef = useRef(false);
  const walletRef = useRef(false);
  const nameRef = useRef("Hunter");
  const remotesRef = useRef(new Map<string, Remote>());
  const sendRef = useRef<(data: unknown) => void>(() => {});
  const broadcastRef = useRef<(data: unknown) => void>(() => {});
  const knobRef = useRef<HTMLDivElement>(null);
  const seenPeers = useRef(new Set<string>());

  const [hud, setHud] = useState<Hud | null>(null);
  const [started, setStarted] = useState(false);
  const [hasSave, setHasSave] = useState(false);
  const [name, setName] = useState("Hunter");
  const [shop, setShop] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [muted, setMuted] = useState(false);
  const [touch, setTouch] = useState(false);
  const [linked, setLinked] = useState(0);
  const [portrait, setPortrait] = useState(false);
  const [portraitOk, setPortraitOk] = useState(false);

  const net = useP2PRoom({ room: "velora", name: "Hunter" });
  const wallet = useSolanaWallet();

  shopRef.current = shop;
  sheetRef.current = sheet;
  walletRef.current = walletOpen;
  nameRef.current = name;
  sendRef.current = net.send;
  broadcastRef.current = net.broadcast;

  function ensureSim(): Sim {
    if (simRef.current) return simRef.current;
    const sim = new Sim();
    sim.onSlay = (info) => {
      sendRef.current({
        t: "w",
        text: `${info.name} felled a Lv.${info.level} ${info.enemy}.`,
      });
    };
    simRef.current = sim;
    window.__controlsTest = {
      getYaw: () => sim.player.yaw,
      getSpeed: () => sim.player.speed,
      setKeys: (codes: string[]) => {
        sim.setInjected(codes);
        sim.live = true;
      },
    };
    if (import.meta.env.DEV) {
      (window as unknown as { __velora?: Sim }).__velora = sim;
    }
    return sim;
  }

  function refreshHud() {
    const sim = simRef.current;
    if (sim) setHud(sim.snapshot());
  }

  function begin(blob: HunterBlob | null) {
    const sim = ensureSim();
    if (blob) sim.apply(blob);
    else {
      sim.setName(nameRef.current);
      writeSave(sim.serialize());
    }
    if (blob) sim.setName(nameRef.current || blob.name);
    audioRef.current?.unlock();
    void tryLandscape();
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

  function buy(id: string) {
    const sim = simRef.current;
    if (!sim) return;
    setNote(sim.buy(id));
    refreshHud();
  }

  function spend(stat: StatKey) {
    simRef.current?.spend(stat);
    refreshHud();
  }

  function drink(which: "tonic" | "elixir") {
    const sim = simRef.current;
    if (!sim) return;
    if (which === "tonic") sim.useTonic();
    else sim.useElixir();
    refreshHud();
  }

  useEffect(() => {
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

  useEffect(() => {
    const sim = ensureSim();
    if (wallet.publicKey !== sim.player.wallet) sim.setWallet(wallet.publicKey);
    if (wallet.publicKey) void tryLandscape();
    refreshHud();
  }, [wallet.publicKey]);

  useEffect(() => {
    const query = window.matchMedia("(orientation: portrait)");
    const apply = () => setPortrait(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    audioRef.current?.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    const sim = simRef.current;
    if (!sim) return;
    const now = new Set<string>();
    for (const peer of net.peers) {
      if (peer.connectionState !== "connected") continue;
      now.add(peer.id);
      if (!seenPeers.current.has(peer.id)) {
        sim.pushLog({ kind: "world", text: `${peer.name || "A hunter"} linked into the gate.` });
      }
    }
    seenPeers.current = now;
    setLinked(now.size);
  }, [net.peers]);

  useEffect(() => {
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
        } else {
          remotesRef.current.set(from, {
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
            seen: performance.now(),
          });
        }
        return;
      }
      if (msg.t === "w") {
        const text = textOf(msg.text, 180);
        if (!text) return;
        sim.pushLog({ kind: "world", text });
        refreshHud();
      }
    });
  }, [net.onMessage]);

  useEffect(() => {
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

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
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
        if (hudAcc >= 0.12) {
          hudAcc = 0;
          setHud(sim.snapshot());
        }
        if (saveAcc >= 4) {
          saveAcc = 0;
          writeSave(sim.serialize());
        }
        if (netAcc >= 0.12) {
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
            swing: p.swing,
          });
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const aimFrom = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      sim.aim = {
        x: (sx - rect.width / 2) / sim.zoom + sim.cam.x,
        y: (sy - rect.height / 2) / sim.zoom + sim.cam.y,
      };
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!startedRef.current || event.button !== 0) return;
      if (shopRef.current || sheetRef.current || walletRef.current) return;
      aimFrom(event.clientX, event.clientY);
      attackRef.current = true;
      audioRef.current?.unlock();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" && event.buttons === 0) return;
      aimFrom(event.clientX, event.clientY);
    };
    const onPointerUp = () => {
      attackRef.current = false;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Escape") {
        closePanels();
        return;
      }
      if (isTyping(event.target)) return;
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.code)) {
        event.preventDefault();
      }
      keysRef.current.add(event.code);
      if (event.repeat || !startedRef.current) return;
      if (event.code === "KeyE") toggleShop();
      if (event.code === "KeyC") toggleSheet();
      if (event.code === "Digit1") drink("tonic");
      if (event.code === "Digit2") drink("elixir");
    };
    const onKeyUp = (event: KeyboardEvent) => {
      keysRef.current.delete(event.code);
    };
    const onBlur = () => {
      keysRef.current.clear();
      attackRef.current = false;
      stickRef.current = { x: 0, y: 0 };
    };
    const onLeave = () => {
      if (startedRef.current) writeSave(sim.serialize());
    };
    const onContext = (event: Event) => event.preventDefault();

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
    // Panel toggles close over stale closures; refs carry the live flags.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hpRatio = hud ? Math.max(0, Math.min(1, hud.hp / Math.max(1, hud.maxHp))) : 0;
  const xpRatio = hud ? Math.max(0, Math.min(1, hud.xp / Math.max(1, hud.xpNext))) : 0;
  const panelOpen = shop || sheet || walletOpen;
  const phantomHref = phantomBrowseHref();

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-bg text-fg">
      <canvas ref={canvasRef} className="world-canvas" aria-label="Velora hunting grounds" />

      {started && hud && !touch && (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col pad-safe">
          <div className="pointer-events-none flex items-center gap-2">
            <div
              className="panel pointer-events-auto flex w-40 items-center gap-1.5 px-2 py-1 sm:w-52"
              aria-label={`Life points ${hud.hp} of ${hud.maxHp}`}
            >
              <Heart className="size-3.5 shrink-0 text-hp" aria-hidden="true" />
              <div className="meter flex-1">
                <span className="meter-hp" style={{ width: `${hpRatio * 100}%` }} />
              </div>
              <span className="text-xs tabular-nums text-muted">
                {hud.hp}/{hud.maxHp}
              </span>
            </div>
            <div className="panel pointer-events-auto flex items-center gap-1.5 px-2 py-1 text-accent" aria-label={`${hud.coins} coins`}>
              <Coins className="size-3.5" aria-hidden="true" />
              <span className="text-xs font-semibold tabular-nums">{hud.coins}</span>
            </div>
          </div>

          <div className="pointer-events-auto panel mt-2 flex items-center gap-2 px-2 py-1.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs leading-none">
                <span className="font-display">{hud.name}</span>
                <span className="ml-1.5 text-accent">
                  {hud.rankCode} · Lv.{hud.level}
                </span>
              </p>
              <div className="meter mt-1" aria-label={`Experience ${hud.xp} of ${hud.xpNext}`}>
                <span className="meter-xp" style={{ width: `${xpRatio * 100}%` }} />
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" className="btn icon-btn" onClick={toggleShop} title="Provisions" aria-label="Provisions">
                <ShoppingBag className="size-4" aria-hidden="true" />
              </button>
              <button type="button" className="btn icon-btn" onClick={toggleSheet} title="Record" aria-label="Record">
                <ScrollText className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn icon-btn"
                onClick={toggleWallet}
                title={hud.wallet ? shortKey(hud.wallet) : "Wallet"}
                aria-label={hud.wallet ? `Wallet ${shortKey(hud.wallet)}` : "Wallet"}
              >
                <Wallet className="size-4" aria-hidden="true" />
              </button>
              <button type="button" className="btn icon-btn" onClick={() => drink("tonic")} disabled={hud.tonics <= 0} title={`Tonic ${hud.tonics}`} aria-label={`Tonic ${hud.tonics}`}>
                <FlaskConical className="size-4" aria-hidden="true" />
                <span className="icon-badge">{hud.tonics}</span>
              </button>
              <button type="button" className="btn icon-btn" onClick={() => drink("elixir")} disabled={hud.elixirs <= 0} title={`Elixir ${hud.elixirs}`} aria-label={`Elixir ${hud.elixirs}`}>
                <Sparkles className="size-4" aria-hidden="true" />
                <span className="icon-badge">{hud.elixirs}</span>
              </button>
              <button type="button" className="btn icon-btn" onClick={() => setMuted((m) => !m)} title={muted ? "Unmute" : "Mute"} aria-label={muted ? "Unmute" : "Mute"}>
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>
          </div>

          <p className="pointer-events-none mt-2 max-w-xl text-xs text-accent-2">{hud.objective}</p>
          {hud.nearNpc && !panelOpen && (
            <p className="pointer-events-none mt-1 text-sm text-muted">The provisioner is beside you. E opens the stall.</p>
          )}
          {hud.down && (
            <p className="pointer-events-none mt-3 font-display text-2xl text-hp">The gate is dragging you back to camp.</p>
          )}

          <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="panel pointer-events-none max-h-36 w-full overflow-hidden p-3 sm:max-w-md">
              <p className="mb-1 text-xs tracking-wide text-muted">
                {linked > 0 ? `${linked} hunter${linked === 1 ? "" : "s"} linked` : net.joined ? "Gate quiet — you are signed in" : "Seeking the gate relay…"}
              </p>
              <ul className="space-y-1 text-sm">
                {hud.log.filter((line) => line.kind !== "chat").slice(-4).map((line) => (
                  <li key={line.id} className="text-muted">
                    {line.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {started && hud && touch && (
        <div className="pointer-events-none absolute inset-0 z-10 pad-safe">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <div className="mini-hud pointer-events-auto" aria-label={`${hud.name} level ${hud.level}`}>
                <span className="lv-badge">{hud.level}</span>
                <div className="w-24">
                  <div className="flex items-center gap-1" aria-label={`Life points ${hud.hp} of ${hud.maxHp}`}>
                    <Heart className="size-3 shrink-0 text-hp" aria-hidden="true" />
                    <div className="meter meter-sm flex-1">
                      <span className="meter-hp" style={{ width: `${hpRatio * 100}%` }} />
                    </div>
                  </div>
                  <div className="meter meter-xs mt-1" aria-label={`Experience ${hud.xp} of ${hud.xpNext}`}>
                    <span className="meter-xp" style={{ width: `${xpRatio * 100}%` }} />
                  </div>
                </div>
                <span className="text-[10px] tabular-nums text-muted">
                  {hud.hp}/{hud.maxHp}
                </span>
              </div>
              <div className="mini-hud pointer-events-auto text-accent" aria-label={`${hud.coins} coins`}>
                <Coins className="ml-1 size-3.5" aria-hidden="true" />
                <span className="text-xs font-semibold tabular-nums">{hud.coins}</span>
              </div>
            </div>
            <div className="pointer-events-auto flex items-center gap-1.5">
              <button type="button" className="round-btn" onClick={toggleShop} aria-label="Provisions">
                <ShoppingBag className="size-4" aria-hidden="true" />
              </button>
              <button type="button" className="round-btn" onClick={toggleSheet} aria-label="Record">
                <ScrollText className="size-4" aria-hidden="true" />
              </button>
              <button type="button" className="round-btn" onClick={toggleWallet} aria-label="Wallet">
                <Wallet className="size-4" aria-hidden="true" />
              </button>
              <button type="button" className="round-btn" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute" : "Mute"}>
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>
          </div>
          <p className="pointer-events-none mt-1 max-w-[16rem] truncate text-[11px] text-accent-2">{hud.objective}</p>
          {hud.nearNpc && !panelOpen && <p className="pointer-events-none text-[11px] text-muted">Provisioner nearby — tap the bag.</p>}
          {hud.down && <p className="pointer-events-none mt-2 text-center font-display text-lg text-hp">Dragging you back to camp…</p>}
        </div>
      )}

      {started && touch && !panelOpen && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between pad-safe">
          <div
            className="joy pointer-events-auto"
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              const rect = event.currentTarget.getBoundingClientRect();
              const dx = event.clientX - (rect.left + rect.width / 2);
              const dy = event.clientY - (rect.top + rect.height / 2);
              const max = rect.width / 2;
              stickRef.current = { x: dx / max, y: dy / max };
              const len = Math.hypot(dx, dy) || 1;
              const clamp = Math.min(max - 22, len);
              if (knobRef.current) {
                knobRef.current.style.transform = `translate(${(dx / len) * clamp}px, ${(dy / len) * clamp}px)`;
              }
            }}
            onPointerMove={(event) => {
              if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
              const rect = event.currentTarget.getBoundingClientRect();
              const dx = event.clientX - (rect.left + rect.width / 2);
              const dy = event.clientY - (rect.top + rect.height / 2);
              const max = rect.width / 2;
              stickRef.current = { x: dx / max, y: dy / max };
              const len = Math.hypot(dx, dy) || 1;
              const clamp = Math.min(max - 22, len);
              if (knobRef.current) {
                knobRef.current.style.transform = `translate(${(dx / len) * clamp}px, ${(dy / len) * clamp}px)`;
              }
            }}
            onPointerUp={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId);
              }
              stickRef.current = { x: 0, y: 0 };
              if (knobRef.current) knobRef.current.style.transform = "translate(0px, 0px)";
            }}
            aria-label="Move"
          >
            <div ref={knobRef} className="joy-knob" />
          </div>
          <div className="pointer-events-none flex items-end gap-2">
            <div className="flex flex-col gap-2 pb-1">
              <button type="button" className="skill-btn pointer-events-auto" onClick={() => drink("elixir")} disabled={!hud || hud.elixirs <= 0} aria-label="Elixir">
                <Sparkles className="size-5" aria-hidden="true" />
                <span className="icon-badge">{hud?.elixirs ?? 0}</span>
              </button>
              <button type="button" className="skill-btn pointer-events-auto" onClick={() => drink("tonic")} disabled={!hud || hud.tonics <= 0} aria-label="Tonic">
                <FlaskConical className="size-5" aria-hidden="true" />
                <span className="icon-badge">{hud?.tonics ?? 0}</span>
              </button>
            </div>
          <button
            type="button"
            className="fab pointer-events-auto"
            onPointerDown={(event) => {
              event.preventDefault();
              attackRef.current = true;
              audioRef.current?.unlock();
            }}
            onPointerUp={() => {
              attackRef.current = false;
            }}
            onPointerCancel={() => {
              attackRef.current = false;
            }}
          >
            Strike
          </button>
          </div>
        </div>
      )}

      {started && touch && portrait && !portraitOk && (
        <div className="veil absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <RotateCw className="size-10 text-accent" aria-hidden="true" />
          <p className="font-display text-xl">Turn your phone sideways</p>
          <p className="max-w-xs text-sm text-muted">Velora plays best in landscape.</p>
          <button type="button" className="btn btn-accent" onClick={() => void tryLandscape()}>
            Switch to landscape
          </button>
          <button type="button" className="text-xs text-muted underline" onClick={() => setPortraitOk(true)}>
            Keep portrait
          </button>
        </div>
      )}

      {shop && hud && (
        <div className="absolute inset-0 z-30 flex items-end justify-center p-3 sm:items-center">
          <div className="panel flex max-h-[80dvh] w-full max-w-lg flex-col">
            <div className="flex items-center justify-between gap-3 p-4">
              <div>
                <h2 className="font-display text-2xl">Provisions</h2>
                <p className="text-sm text-muted">{hud.coins} coins on hand</p>
              </div>
              <button type="button" className="btn" onClick={() => setShop(false)}>
                Close
              </button>
            </div>
            {note && <p className="px-4 text-sm text-accent">{note}</p>}
            <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto p-4">
              {ITEMS.map((item) => {
                const worn =
                  (item.kind === "weapon" && hud.weaponId === item.id) ||
                  (item.kind === "armor" && hud.armorId === item.id) ||
                  (item.kind === "charm" && hud.charmId === item.id);
                return (
                  <li key={item.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-bg p-3">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted">{item.blurb}</p>
                    </div>
                    <button type="button" className="btn btn-accent shrink-0" disabled={worn} onClick={() => buy(item.id)}>
                      {worn ? "Worn" : `${item.cost}`}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {sheet && hud && (
        <div className="absolute inset-0 z-30 flex items-end justify-center p-3 sm:items-center">
          <div className="panel w-full max-w-lg p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl">Hunter record</h2>
                <p className="text-sm text-muted">
                  Rank {hud.rankCode} {hud.rankTitle} · {hud.kills} slain · {hud.points} points
                </p>
              </div>
              <button type="button" className="btn" onClick={() => setSheet(false)}>
                Close
              </button>
            </div>
            <p className="mt-3 text-sm text-muted">
              {hud.weapon} · {hud.armor} · {hud.charm} · ATK {hud.atk} · DEF {hud.def} · CRIT {Math.round(hud.crit * 100)}%
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {STAT_KEYS.map((stat) => {
                const bonus = stat === "agi" ? hud.bonusAgi : stat === "vit" ? hud.bonusVit : stat === "luk" ? hud.bonusLuk : 0;
                const base = hud[stat];
                return (
                  <li key={stat} className="rounded-xl border border-line bg-bg p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold uppercase">{stat}</p>
                      <p className="font-display text-xl">
                        {base + bonus}
                        {bonus > 0 ? <span className="text-sm text-accent"> +{bonus}</span> : null}
                      </p>
                    </div>
                    <p className="text-sm text-muted">{STAT_BLURB[stat]}</p>
                    <button type="button" className="btn mt-2 w-full" disabled={hud.points <= 0 || base >= 99} onClick={() => spend(stat)}>
                      Raise
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {walletOpen && (
        <div className="absolute inset-0 z-30 flex items-end justify-center p-3 sm:items-center">
          <div className="panel w-full max-w-md p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl">Solana wallet</h2>
              <button type="button" className="btn" onClick={() => setWalletOpen(false)}>
                Close
              </button>
            </div>
            <p className="mt-2 text-sm text-muted">
              A wallet names you to other hunters. On a computer, use Phantom, Solflare, or Backpack. On a phone, open this gate inside the wallet app. Progress stays on this device.
            </p>
            {wallet.publicKey ? (
              <div className="mt-4">
                <p className="font-semibold">{wallet.walletName}</p>
                <p className="break-all text-sm text-accent">{wallet.publicKey}</p>
                <button type="button" className="btn mt-3" onClick={() => void wallet.disconnect()}>
                  Disconnect
                </button>
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-2">
                {wallet.wallets.length === 0 && wallet.ready && (
                  <p className="text-sm text-muted">No wallet extension is installed in this browser.</p>
                )}
                {wallet.wallets.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="btn btn-accent"
                    disabled={wallet.connecting}
                    onClick={() => void wallet.connect(item.id)}
                  >
                    Connect {item.name}
                  </button>
                ))}
                {wallet.wallets.length === 0 && phantomHref && (
                  <a className="btn text-center" href={phantomHref}>
                    Open in Phantom
                  </a>
                )}
                <a className="btn text-center" href="https://phantom.app/" target="_blank" rel="noreferrer">
                  Get Phantom
                </a>
                {wallet.error && <p className="text-sm text-hp">{wallet.error}</p>}
              </div>
            )}
          </div>
        </div>
      )}

      {!started && (
        <div className="veil absolute inset-0 z-40 flex items-center justify-center pad-safe">
          <div className="panel w-full max-w-md p-6 sm:p-8">
            <img src="/favicon.svg" alt="" width={56} height={56} />
            <p className="mt-4 text-sm tracking-widest text-accent">HUNTER GATE</p>
            <h1 className="font-display text-5xl leading-none">Velora</h1>
            <p className="mt-3 text-muted">
              Out past camp the beasts carry levels. Follow the roads or cut across the wild, kill for coins and stat growth, then spend both before the rift.
            </p>
            <label className="mt-5 block text-sm text-muted" htmlFor="hunter-name">
              Hunter name
              <input
                id="hunter-name"
                className="field mt-1"
                value={name}
                maxLength={16}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <button type="button" className="btn btn-accent mt-4 w-full" onClick={() => begin(loadSave())}>
              Start
            </button>
            {hasSave && (
              <button
                type="button"
                className="btn mt-2 w-full"
                onClick={() => {
                  setHasSave(false);
                  begin(null);
                }}
              >
                New hunt
              </button>
            )}
            <button type="button" className="btn mt-2 w-full" onClick={toggleWallet}>
              <Wallet className="mr-1 inline size-4" aria-hidden="true" />
              {wallet.publicKey ? shortKey(wallet.publicKey) : "Connect wallet"}
            </button>
            <p className="mt-4 text-sm text-muted">WASD or arrows to move. Mouse aims. Click or Space strikes. E opens provisions. C opens your record.</p>
          </div>
        </div>
      )}
    </div>
  );
}
