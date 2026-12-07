"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mail, Volume2, VolumeX } from "lucide-react";

import { WiiClock } from "@/components/ui/WiiClock";
import { useSound } from "@/lib/sound";
import type { OpenableChannel } from "@/types/portfolio";

const WAVE_LINE =
  "M0 30 C 152 30 214 79 360 87 C 510 95 598 96 720 96 C 842 96 930 95 1080 87 C 1226 79 1288 28 1440 32";
const WAVE_FILL = `${WAVE_LINE} L 1440 180 L 0 180 Z`;

interface BottomBarProps {
  hovered: OpenableChannel | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenMenu: () => void;
  onOpenChannel: (id: string) => void;
}

export function BottomBar({
  hovered,
  soundEnabled,
  onToggleSound,
  onOpenMenu,
  onOpenChannel,
}: BottomBarProps) {
  const { play } = useSound();

  return (
    <footer
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[clamp(116px,16.5vh,178px)]"
      aria-label="Wii Menu navigation"
    >
      <svg
        className="wii-bar-svg absolute inset-x-0 bottom-0 h-full w-full"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="wii-bar-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fcfdfd" />
            <stop offset="0.36" stopColor="#eef2f4" />
            <stop offset="0.72" stopColor="#e0e6e9" />
            <stop offset="1" stopColor="#d2dade" />
          </linearGradient>
          <linearGradient id="wii-bar-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a5dcec" />
            <stop offset="0.2" stopColor="#5cc6e6" />
            <stop offset="0.5" stopColor="#b3e6f2" />
            <stop offset="0.8" stopColor="#57c4e6" />
            <stop offset="1" stopColor="#a2dfee" />
          </linearGradient>
        </defs>
        <path d={WAVE_FILL} fill="url(#wii-bar-fill)" />
        <path
          d={WAVE_LINE}
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.85"
          strokeWidth="7"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={WAVE_LINE}
          fill="none"
          stroke="url(#wii-bar-line)"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative z-10 flex h-full items-end justify-between gap-3 px-[clamp(12px,3vw,52px)] pb-[clamp(9px,1.6vh,20px)]">
        <div className="pointer-events-auto flex items-end gap-[clamp(8px,1.4vw,20px)]">
          <button
            type="button"
            onClick={() => {
              play("select");
              onOpenMenu();
            }}
            onPointerEnter={() => play("hover")}
            aria-label="Open Wii Menu options"
            aria-haspopup="dialog"
            className="group relative grid h-[clamp(50px,6.6vw,78px)] w-[clamp(50px,6.6vw,78px)] shrink-0 place-items-center rounded-full border border-[#c3ced4] bg-[radial-gradient(circle_at_35%_24%,#ffffff_0%,#f4f7f8_34%,#e2e8eb_68%,#c8d2d7_100%)] shadow-[0_2px_0_#b9c4ca,0_5px_10px_-2px_rgba(55,75,85,.28),inset_0_2px_2px_rgba(255,255,255,.9)] transition-[filter,transform] hover:brightness-[1.025] active:translate-y-[2px]"
          >
            <span
              aria-hidden
              className="absolute inset-[10%] rounded-full border border-[#b8d8e4] shadow-[inset_0_1px_1px_rgba(255,255,255,.9),0_0_0_2px_rgba(255,255,255,.5)]"
            />
            <span
              aria-hidden
              className="absolute inset-x-[24%] top-[13%] h-[24%] rounded-full bg-white/60 blur-[1px]"
            />
            <span className="relative z-10 text-[clamp(16px,2vw,24px)] font-extrabold tracking-[-0.02em] text-[#8b969c] drop-shadow-[0_1px_0_#fff]">
              Wii
            </span>
          </button>

          <div
            className="mb-1 hidden flex-col items-center gap-1 sm:flex"
            aria-hidden
          >
            <div className="flex h-[clamp(28px,3vw,36px)] w-[clamp(21px,2.3vw,27px)] flex-col items-center justify-center rounded-[3px] border border-[#aab9c1] bg-[linear-gradient(160deg,#fff,#e2e9ec)] shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(50,70,80,.2)]">
              <span className="text-[7px] font-extrabold tracking-wide text-[#57b1d0]">
                SD
              </span>
              <span className="mt-[2px] h-[2px] w-[40%] rounded bg-[#8fc9dc]" />
            </div>
            <span className="text-[7px] font-bold uppercase tracking-[0.13em] text-[#96a2a8]">
              SD
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            onPointerEnter={() => play("hover")}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled
                ? "Turn off sound effects"
                : "Turn on sound effects"
            }
            title={soundEnabled ? "Sound effects on" : "Sound effects off"}
            className="relative mb-[3px] grid h-[clamp(34px,3.1vw,36px)] w-[clamp(34px,3.1vw,36px)] place-items-center rounded-full border border-[#c1cdd3] bg-[linear-gradient(180deg,#fff,#e7ecef)] text-[#74828a] shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(50,70,80,.22)] transition-colors after:absolute after:-inset-1 after:content-[''] hover:text-[#1c9ccd] active:translate-y-[1px]"
          >
            {soundEnabled ? (
              <Volume2 size={15} strokeWidth={2.3} aria-hidden />
            ) : (
              <VolumeX size={15} strokeWidth={2.3} aria-hidden />
            )}
          </button>
        </div>

        <div className="pointer-events-none hidden min-w-0 flex-1 justify-center pb-[clamp(2px,0.6vh,8px)] md:flex">
          <div className="min-w-[190px] max-w-[360px] px-3 text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={hovered?.id ?? "idle"}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
              >
                <p className="text-[8.5px] font-extrabold uppercase tracking-[0.28em] text-[#9ba7ad]">
                  {hovered ? `Channel ${hovered.number}` : "Wii Menu"}
                </p>
                <p className="mt-[3px] truncate text-[13px] font-extrabold leading-tight text-[#66747c]">
                  {hovered ? hovered.title : "Select a channel"}
                </p>
                <p className="mt-[3px] truncate text-[8px] font-bold uppercase tracking-[0.14em] text-[#aab4b9]">
                  {hovered
                    ? hovered.subtitle
                    : "Arrow keys to browse · Enter to open"}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="pointer-events-auto flex items-end gap-[clamp(8px,1.6vw,22px)]">
          <button
            type="button"
            onClick={() => {
              play("select");
              onOpenChannel("contact");
            }}
            onPointerEnter={() => play("hover")}
            aria-label="Open Contact channel"
            className="relative mb-[4px] grid h-[clamp(42px,5.2vw,58px)] w-[clamp(42px,5.2vw,58px)] place-items-center rounded-full border border-[#c1ccd2] bg-[radial-gradient(circle_at_35%_22%,#ffffff_0%,#f3f6f7_36%,#e1e7ea_72%,#cbd5da_100%)] text-[#7a878e] shadow-[0_2px_0_#bdc8ce,0_4px_9px_-2px_rgba(55,75,85,.25),inset_0_2px_2px_rgba(255,255,255,.9)] transition-[filter,transform] after:absolute after:-inset-1 after:content-[''] hover:brightness-[1.03] active:translate-y-[1px]"
          >
            <Mail
              size={20}
              strokeWidth={1.9}
              className="drop-shadow-[0_1px_0_#fff]"
              aria-hidden
            />
            <span className="absolute -right-[2px] -top-[2px] grid h-[18px] min-w-[18px] place-items-center rounded-full border border-white bg-[#2ba9dc] px-[3px] text-[9px] font-extrabold text-white shadow-[0_1px_2px_rgba(20,90,120,.3)]">
              1
            </span>
          </button>
          <WiiClock />
        </div>
      </div>
    </footer>
  );
}
