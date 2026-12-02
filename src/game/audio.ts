export type GameAudio = {
  unlock: () => void;
  setMuted: (muted: boolean) => void;
  play: (event: string) => void;
};

export function createAudio(): GameAudio {
  let ctx: AudioContext | null = null;
  let muted = false;

  const ac = () => {
    if (typeof window === "undefined") return null;
    if (!ctx) ctx = new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  };

  const tone = (freq: number, dur: number, type: OscillatorType, gain: number, delay = 0) => {
    if (muted) return;
    const audio = ac();
    if (!audio) return;
    const t = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const amp = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    amp.gain.setValueAtTime(Math.max(0.0001, gain), t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp);
    amp.connect(audio.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  };

  return {
    unlock: () => {
      ac();
    },
    setMuted: (value) => {
      muted = value;
    },
    play: (event) => {
      if (event === "swing") tone(150, 0.05, "triangle", 0.028);
      else if (event === "hit") tone(230, 0.07, "square", 0.032);
      else if (event === "hurt") tone(88, 0.16, "sawtooth", 0.04);
      else if (event === "kill") {
        tone(420, 0.08, "square", 0.04);
        tone(660, 0.12, "square", 0.032, 0.07);
      } else if (event === "level") {
        tone(523, 0.12, "triangle", 0.045);
        tone(784, 0.16, "triangle", 0.04, 0.1);
      } else if (event === "coin") tone(880, 0.05, "square", 0.022);
      else if (event === "potion") tone(360, 0.12, "sine", 0.04);
    },
  };
}
