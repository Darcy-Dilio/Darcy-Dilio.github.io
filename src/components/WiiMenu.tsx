"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useMemo, useState } from "react";

import { BottomBar } from "@/components/bottom/BottomBar";
import { SystemMenu } from "@/components/bottom/SystemMenu";
import { ChannelGrid } from "@/components/channels/ChannelGrid";
import { WiiCursor } from "@/components/cursor/WiiCursor";
import { AboutChannel } from "@/components/overlay/AboutChannel";
import { ChannelWindow } from "@/components/overlay/ChannelWindow";
import { ContactChannel } from "@/components/overlay/ContactChannel";
import { ProjectChannel } from "@/components/overlay/ProjectChannel";
import { SkillsChannel } from "@/components/overlay/SkillsChannel";
import { channels, isOpenableChannel } from "@/data/channels";
import { SoundProvider, useSound } from "@/lib/sound";
import type { OpenableChannel } from "@/types/portfolio";

export function WiiMenu() {
  return (
    <SoundProvider>
      <WiiMenuShell />
    </SoundProvider>
  );
}

function WiiMenuShell() {
  const { enabled: soundEnabled, toggle: toggleSound, play } = useSound();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [systemOpen, setSystemOpen] = useState(false);
  const [hovered, setHovered] = useState<OpenableChannel | null>(null);

  const activeChannel = useMemo(
    () =>
      channels.find(
        (channel): channel is OpenableChannel =>
          channel.id === activeId && isOpenableChannel(channel),
      ) ?? null,
    [activeId],
  );

  const openChannel = useCallback(
    (id: string) => {
      play("launch");
      setActiveId(id);
      setSystemOpen(false);
    },
    [play],
  );

  const closeChannel = useCallback(() => {
    setActiveId(null);
  }, []);

  const closeSystemMenu = useCallback(() => {
    setSystemOpen(false);
  }, []);

  return (
    <div className="wii-surface relative min-h-[100svh] overflow-x-hidden">
      <a
        href="#channels"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:border focus:border-[#8fd3e8] focus:bg-white focus:px-4 focus:py-2 focus:text-[12px] focus:font-extrabold focus:text-[#2b7794] focus:shadow-lg"
      >
        Skip to channels
      </a>

      <h1 className="sr-only">
        Darcy Dilio — developer portfolio, presented as a Wii Menu
      </h1>

      <div inert={Boolean(activeChannel) || systemOpen}>
        <main
          id="channels"
          tabIndex={-1}
          className="relative z-10 flex min-h-[100svh] flex-col justify-center px-[clamp(12px,3.4vw,64px)] pb-[clamp(112px,16.5vh,182px)] pt-[clamp(16px,5vh,54px)]"
        >
          <div className="mx-auto w-full max-w-[1480px]">
            <ChannelGrid
              channels={channels}
              onOpen={(channel) => openChannel(channel.id)}
              onHover={setHovered}
            />
          </div>
        </main>

        <BottomBar
          hovered={hovered}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onOpenMenu={() => setSystemOpen(true)}
          onOpenChannel={openChannel}
        />
      </div>

      <AnimatePresence mode="wait">
        {activeChannel ? (
          <ChannelWindow
            key={activeChannel.id}
            channel={activeChannel}
            onClose={closeChannel}
          >
            {activeChannel.kind === "project" && activeChannel.project ? (
              <ProjectChannel
                channel={activeChannel}
                project={activeChannel.project}
                onClose={closeChannel}
                onOpenChannel={openChannel}
              />
            ) : null}

            {activeChannel.kind === "about" ? (
              <AboutChannel
                channel={activeChannel}
                onOpenChannel={openChannel}
              />
            ) : null}

            {activeChannel.kind === "skills" ? (
              <SkillsChannel channel={activeChannel} />
            ) : null}

            {activeChannel.kind === "contact" ? (
              <ContactChannel channel={activeChannel} />
            ) : null}
          </ChannelWindow>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {systemOpen ? (
          <SystemMenu
            channels={channels}
            soundEnabled={soundEnabled}
            onToggleSound={toggleSound}
            onClose={closeSystemMenu}
            onOpenChannel={openChannel}
          />
        ) : null}
      </AnimatePresence>

      <WiiCursor />
    </div>
  );
}
