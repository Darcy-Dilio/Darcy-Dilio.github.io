"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type SoundName =
  | "hover"
  | "select"
  | "launch"
  | "back"
  | "toggle"
  | "error";

type Note = {
  freq: number;
  to?: number;
  at: number;
  dur: number;
  type: OscillatorType;
  gain: number;
};

/**
 * Tiny synthesized blips — deliberately soft, and short enough to sit under
 * the interface instead of on top of it.
 */
const NOTES: Record<SoundName, Note[]> = {
  hover: [
    { freq: 1318, to: 1568, at: 0, dur: 0.055, type: "sine", gain: 0.14 },
  ],
  select: [
    { freq: 660, at: 0, dur: 0.05, type: "sine", gain: 0.18 },
    { freq: 990, at: 0.045, dur: 0.09, type: "sine", gain: 0.14 },
  ],
  launch: [
    { freq: 523.25, at: 0, dur: 0.16, type: "sine", gain: 0.15 },
    { freq: 659.25, at: 0.065, dur: 0.16, type: "sine", gain: 0.14 },
    { freq: 783.99, at: 0.13, dur: 0.18, type: "sine", gain: 0.13 },
    { freq: 1046.5, at: 0.2, dur: 0.24, type: "sine", gain: 0.1 },
  ],
  back: [{ freq: 740, to: 440, at: 0, dur: 0.13, type: "sine", gain: 0.12 }],
  toggle: [
    { freq: 880, to: 1174, at: 0, dur: 0.08, type: "sine", gain: 0.12 },
  ],
  error: [
    { freq: 220, at: 0, dur: 0.09, type: "triangle", gain: 0.1 },
    { freq: 185, at: 0.1, dur: 0.12, type: "triangle", gain: 0.09 },
  ],
};

class WiiAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private lastHoverAt = 0;

  unlock() {
    this.ensure();
  }

  private ensure(): AudioContext | null {
    if (typeof window === "undefined") return null;

    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (
          window as unknown as {
            webkitAudioContext?: typeof AudioContext;
          }
        ).webkitAudioContext;

      if (!Ctor) return null;

      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.16;
      this.master.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => undefined);
    }

    return this.ctx;
  }

  play(name: SoundName) {
    const ctx = this.ensure();
    const master = this.master;
    if (!ctx || !master) return;

    if (name === "hover") {
      const now = performance.now();
      if (now - this.lastHoverAt < 75) return;
      this.lastHoverAt = now;
    }

    const base = ctx.currentTime + 0.006;

    for (const note of NOTES[name]) {
      const oscillator = ctx.createOscillator();
      const envelope = ctx.createGain();
      const start = base + note.at;
      const end = start + note.dur;

      oscillator.type = note.type;
      oscillator.frequency.setValueAtTime(note.freq, start);
      if (note.to) {
        oscillator.frequency.exponentialRampToValueAtTime(note.to, end);
      }

      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.exponentialRampToValueAtTime(note.gain, start + 0.012);
      envelope.gain.exponentialRampToValueAtTime(0.0001, end);

      oscillator.connect(envelope);
      envelope.connect(master);
      oscillator.start(start);
      oscillator.stop(end + 0.03);
    }
  }
}

interface SoundContextValue {
  enabled: boolean;
  toggle: () => void;
  play: (name: SoundName) => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

const STORAGE_KEY = "wii-menu:sound";

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(true);
  const enabledRef = useRef(true);
  const audioRef = useRef<WiiAudio | null>(null);

  const getAudio = useCallback(() => {
    if (!audioRef.current) audioRef.current = new WiiAudio();
    return audioRef.current;
  }, []);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "off") {
        enabledRef.current = false;
        setEnabled(false);
      }
    } catch {
      /* storage can be unavailable in private mode */
    }

    const unlock = () => getAudio().unlock();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [getAudio]);

  const play = useCallback(
    (name: SoundName) => {
      if (!enabledRef.current) return;
      getAudio().play(name);
    },
    [getAudio],
  );

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);

    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    } catch {
      /* ignore */
    }

    getAudio().play("toggle");
  }, [getAudio]);

  const value = useMemo(
    () => ({ enabled, toggle, play }),
    [enabled, toggle, play],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error("useSound must be used inside a SoundProvider");
  }
  return ctx;
}
