"use client";

import { motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import type { ReactNode } from "react";

import { ChannelArt } from "@/components/channels/ChannelArt";
import { useModalA11y } from "@/lib/useModalA11y";
import { useSound } from "@/lib/sound";
import type { Channel } from "@/types/portfolio";

interface ChannelWindowProps {
  channel: Channel;
  onClose: () => void;
  children: ReactNode;
}

export function ChannelWindow({
  channel,
  onClose,
  children,
}: ChannelWindowProps) {
  const ref = useModalA11y(onClose, {
    fallbackFocusSelector: `[data-wii-channel="${channel.id}"]`,
  });
  const { play } = useSound();

  const handleClose = () => {
    play("back");
    onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-stretch justify-center md:p-4 xl:p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      <button
        type="button"
        aria-label="Close channel and return to Wii Menu"
        tabIndex={-1}
        onClick={handleClose}
        className="absolute inset-0 h-full w-full cursor-default bg-[#1b2b34]/55"
      />

      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`channel-window-title-${channel.id}`}
        tabIndex={-1}
        className="relative flex h-full w-full max-w-[1440px] flex-col overflow-hidden border-0 bg-[#f6f8f9] shadow-[0_40px_90px_-30px_rgba(0,0,0,.7)] md:rounded-[18px] md:border md:border-[#aebcc3]"
        initial={{ opacity: 0, scale: 0.962, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.975, y: 10 }}
        transition={{ type: "spring", stiffness: 280, damping: 30, mass: 0.8 }}
      >
        <header className="relative z-10 flex h-[58px] shrink-0 items-center gap-2.5 border-b border-[#c6d1d7] bg-[linear-gradient(180deg,#fdfeff,#edf2f4)] px-3 shadow-[inset_0_1px_0_#fff] md:h-[64px] md:px-5">
          <button
            type="button"
            data-autofocus
            onClick={handleClose}
            aria-label="Back to Wii Menu"
            className="group flex items-center gap-2 rounded-full border border-[#c3cfd5] bg-[linear-gradient(180deg,#fff,#eef2f4)] py-1 pl-1 pr-2.5 text-[10.5px] font-extrabold text-[#5b6c75] shadow-[inset_0_1px_0_#fff,0_1px_1px_rgba(60,80,90,.13)] transition hover:border-[#77c9e4] hover:text-[#1a8bb5] active:translate-y-[1px] sm:pr-3"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[linear-gradient(180deg,#fff,#e4eaed)] shadow-[inset_0_1px_0_#fff,0_1px_1px_rgba(40,60,70,.18)]">
              <ArrowLeft size={14} strokeWidth={2.6} aria-hidden />
            </span>
            <span className="hidden sm:inline">Wii Menu</span>
          </button>

          <span className="h-7 w-px bg-[#d2dce1]" aria-hidden />

          {channel.art ? (
            <span className="relative h-8 w-[57px] shrink-0 overflow-hidden rounded-[5px] border border-[#b7c4ca] shadow-[0_1px_1px_rgba(40,60,70,.12)]">
              <ChannelArt art={channel.art} compact />
            </span>
          ) : null}

          <div className="min-w-0">
            <h1
              id={`channel-window-title-${channel.id}`}
              className="truncate text-[13px] font-extrabold leading-tight text-[#46545b] md:text-[14px]"
            >
              {channel.title}
            </h1>
            <p className="truncate text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#8e9aa0] md:text-[8.5px]">
              Channel {channel.number} · {channel.subtitle}
            </p>
          </div>

          <div className="ml-auto flex items-center gap-1.5">
            <span className="mr-0.5 hidden items-center gap-1.5 rounded-full border border-[#ccd8dd] bg-[#f8fafb] px-2 py-1 text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#97a3a9] lg:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5bc7e8]" />
              Wii
            </span>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close channel"
              className="relative grid h-9 w-9 place-items-center rounded-full border border-[#c4cfd5] bg-[linear-gradient(180deg,#fff,#e9eef1)] text-[#6c7b83] shadow-[inset_0_1px_0_#fff,0_1px_1px_rgba(50,70,80,.18)] transition after:absolute after:-inset-1 after:content-[''] hover:text-[#c25b4d] active:translate-y-[1px]"
            >
              <X size={15} strokeWidth={2.6} aria-hidden />
            </button>
          </div>
        </header>

        <div className="channel-scroll channel-surface relative flex-1 overflow-y-auto">
          {children}
        </div>

        <motion.div
          className="pointer-events-none absolute inset-0 z-20 bg-white"
          initial={{ opacity: 0.38 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          aria-hidden
        />
      </motion.div>
    </motion.div>
  );
}
