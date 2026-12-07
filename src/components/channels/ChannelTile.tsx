"use client";

import { motion, useReducedMotion } from "framer-motion";

import { useSound } from "@/lib/sound";
import type { Channel } from "@/types/portfolio";

import { ChannelArt } from "./ChannelArt";

interface ChannelTileProps {
  channel: Channel;
  tabIndex: number;
  registerRef: (node: HTMLButtonElement | null) => void;
  onOpen: (channel: Channel) => void;
  onHover: (channel: Channel | null) => void;
}

export function ChannelTile({
  channel,
  tabIndex,
  registerRef,
  onOpen,
  onHover,
}: ChannelTileProps) {
  const { play } = useSound();
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      ref={registerRef}
      type="button"
      tabIndex={tabIndex}
      data-wii-channel={channel.id}
      aria-label={`Open ${channel.title} channel — ${channel.subtitle}`}
      className="wii-tile group"
      whileHover={reduceMotion ? undefined : { y: -4, scale: 1.018 }}
      whileTap={reduceMotion ? undefined : { scale: 0.962 }}
      transition={{ type: "spring", stiffness: 380, damping: 26, mass: 0.7 }}
      onPointerEnter={() => {
        onHover(channel);
        play("hover");
      }}
      onPointerLeave={() => onHover(null)}
      onFocus={() => onHover(channel)}
      onBlur={() => onHover(null)}
      onClick={() => onOpen(channel)}
    >
      <ChannelArt art={channel.art} />
      <span className="tile-shine" aria-hidden />
    </motion.button>
  );
}
