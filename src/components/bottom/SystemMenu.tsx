"use client";

import { motion } from "framer-motion";
import { Keyboard, Volume2, VolumeX, X } from "lucide-react";

import { ChannelArt } from "@/components/channels/ChannelArt";
import { WiiButton } from "@/components/ui/WiiButton";
import { isOpenableChannel } from "@/data/channels";
import { useModalA11y } from "@/lib/useModalA11y";
import { useSound } from "@/lib/sound";
import type { Channel, OpenableChannel } from "@/types/portfolio";

interface SystemMenuProps {
  channels: Channel[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onClose: () => void;
  onOpenChannel: (id: string) => void;
}

export function SystemMenu({
  channels,
  soundEnabled,
  onToggleSound,
  onClose,
  onOpenChannel,
}: SystemMenuProps) {
  const ref = useModalA11y(onClose);
  const { play } = useSound();
  const systemChannels = channels.filter(
    (channel): channel is OpenableChannel =>
      isOpenableChannel(channel) &&
      ["about", "skills", "contact"].includes(channel.kind),
  );
  const channelCount = channels.filter(isOpenableChannel).length;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      <button
        type="button"
        aria-label="Close Wii Menu options"
        className="absolute inset-0 h-full w-full cursor-default bg-[#22343e]/45 backdrop-blur-[1px]"
        onClick={onClose}
        tabIndex={-1}
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Wii Menu options"
        tabIndex={-1}
        className="relative max-h-[92svh] w-full max-w-[540px] overflow-y-auto rounded-[16px] border border-[#b6c3ca] bg-[#f6f8f9] shadow-[0_30px_70px_-24px_rgba(15,35,45,.65),inset_0_1px_0_#fff]"
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <header className="flex items-center gap-3 border-b border-[#cbd6dc] bg-[linear-gradient(180deg,#fdfefe,#e9eef0)] px-4 py-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#c2ced4] bg-[radial-gradient(circle_at_35%_25%,#fff,#e5ebee_70%,#ccd6db)] shadow-[inset_0_1px_0_#fff]">
            <span className="text-[10px] font-extrabold text-[#8c989e]">
              Wii
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-[8px] font-extrabold uppercase tracking-[0.22em] text-[#95a1a7]">
              System menu
            </p>
            <h2 className="truncate text-[15px] font-extrabold text-[#48565e]">
              Wii Menu options
            </h2>
          </div>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            aria-label="Close Wii Menu options"
            className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#c4cfd5] bg-[linear-gradient(180deg,#fff,#e9eef1)] text-[#6c7b83] shadow-[inset_0_1px_0_#fff,0_1px_1px_rgba(50,70,80,.18)] transition hover:text-[#c25b4d] active:translate-y-[1px]"
          >
            <X size={15} strokeWidth={2.6} aria-hidden />
          </button>
        </header>

        <div className="space-y-3.5 p-4">
          <div>
            <p className="mb-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#8e9ba1]">
              Jump to a channel
            </p>
            <div className="grid grid-cols-3 gap-2">
              {systemChannels.map((channel) => (
                <button
                  key={channel.id}
                  type="button"
                  onPointerEnter={() => play("hover")}
                  onClick={() => onOpenChannel(channel.id)}
                  className="group rounded-[9px] border border-[#c9d4da] bg-white p-1.5 text-center shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(50,75,90,.08)] transition hover:-translate-y-[1px] hover:border-[#79cbe5] hover:shadow-[0_4px_10px_-4px_rgba(40,140,175,.35)] active:translate-y-0"
                >
                  <span className="relative block aspect-[16/9] overflow-hidden rounded-[5px] border border-[#c0cdd3]">
                    <ChannelArt art={channel.art} compact />
                  </span>
                  <span className="mt-1.5 block truncate text-[10.5px] font-extrabold text-[#5b6b73]">
                    {channel.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-[10px] border border-[#ccd8dd] bg-white px-3 py-2.5 shadow-[inset_0_1px_0_#fff]">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#d5e4ea] bg-[#eef6f9] text-[#3d9dc3]">
              {soundEnabled ? (
                <Volume2 size={15} strokeWidth={2.3} aria-hidden />
              ) : (
                <VolumeX size={15} strokeWidth={2.3} aria-hidden />
              )}
            </span>
            <div className="min-w-0">
              <p className="text-[11.5px] font-extrabold text-[#58676f]">
                Sound effects
              </p>
              <p className="text-[9px] font-semibold text-[#95a1a6]">
                Hover ticks and channel launch blips
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={soundEnabled}
              aria-label="Sound effects"
              onClick={onToggleSound}
              className={`relative ml-auto h-6 w-11 shrink-0 rounded-full border transition-colors ${
                soundEnabled
                  ? "border-[#159dcf] bg-[linear-gradient(180deg,#7ed9f0,#35b1db)] shadow-[inset_0_1px_2px_rgba(10,90,120,.18)]"
                  : "border-[#c3cdd2] bg-[#dde4e7] shadow-[inset_0_1px_2px_rgba(50,70,80,.1)]"
              }`}
            >
              <span
                aria-hidden
                className={`absolute top-[2px] h-[18px] w-[18px] rounded-full border border-[#b9c5cb] bg-[linear-gradient(180deg,#fff,#e9eef1)] shadow-[0_1px_2px_rgba(40,60,70,.22)] transition-all ${
                  soundEnabled ? "left-[22px]" : "left-[2px]"
                }`}
              />
            </button>
          </div>

          <div className="rounded-[10px] border border-[#ccd8dd] bg-white px-3 py-3 shadow-[inset_0_1px_0_#fff]">
            <div className="flex items-center gap-1.5">
              <Keyboard size={12} className="text-[#62a8c1]" aria-hidden />
              <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#87959b]">
                Getting around
              </p>
            </div>
            <dl className="mt-2 grid gap-1.5 text-[10px]">
              {[
                { label: "Move between channels", keys: ["←", "→", "↑", "↓"] },
                { label: "Open a channel", keys: ["Enter"] },
                { label: "Close a channel", keys: ["Esc"] },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3"
                >
                  <dt className="font-semibold text-[#77858c]">
                    {item.label}
                  </dt>
                  <dd className="flex shrink-0 gap-1">
                    {item.keys.map((key) => (
                      <kbd
                        key={key}
                        className="min-w-[20px] rounded-[4px] border border-[#c8d3d8] bg-[#f4f7f8] px-1.5 py-0.5 text-center font-mono text-[8.5px] font-bold text-[#6f7f87] shadow-[inset_0_1px_0_#fff,0_1px_0_#d9e1e5]"
                      >
                        {key}
                      </kbd>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-[#d3dde2] bg-[#eef2f4] px-4 py-2.5">
          <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#98a4aa]">
            Wii Menu · {channelCount} channels
          </p>
          <WiiButton size="sm" icon={X} onClick={onClose}>
            Close
          </WiiButton>
        </footer>
      </motion.div>
    </motion.div>
  );
}
