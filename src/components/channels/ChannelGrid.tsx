"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";

import type { Channel } from "@/types/portfolio";

import { ChannelTile } from "./ChannelTile";

interface ChannelGridProps {
  channels: Channel[];
  onOpen: (channel: Channel) => void;
  onHover: (channel: Channel | null) => void;
}

export function ChannelGrid({ channels, onOpen, onHover }: ChannelGridProps) {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [columns, setColumns] = useState(4);
  const tileRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const updateColumns = () => {
      const template = getComputedStyle(grid).gridTemplateColumns;
      if (!template || template === "none") return;
      const count = template.split(" ").filter(Boolean).length;
      if (count > 0) setColumns(count);
    };

    updateColumns();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateColumns);
      return () => window.removeEventListener("resize", updateColumns);
    }

    const observer = new ResizeObserver(updateColumns);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  const focusTile = useCallback(
    (index: number) => {
      const total = channels.length;
      const next = ((index % total) + total) % total;
      setFocusedIndex(next);
      tileRefs.current[next]?.focus();
    },
    [channels.length],
  );

  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    const target = event.target;
    const index = tileRefs.current.findIndex((node) => node === target);
    if (index >= 0) setFocusedIndex(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const active = document.activeElement;
    const currentIndex = tileRefs.current.findIndex((node) => node === active);
    const from = currentIndex === -1 ? focusedIndex : currentIndex;

    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = from + 1;
        break;
      case "ArrowLeft":
        nextIndex = from - 1;
        break;
      case "ArrowDown":
        nextIndex = from + columns;
        break;
      case "ArrowUp":
        nextIndex = from - columns;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = channels.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    focusTile(nextIndex);
  };

  return (
    <div
      ref={gridRef}
      role="group"
      aria-label="Wii channels"
      onFocus={handleFocus}
      onKeyDown={handleKeyDown}
      className="grid grid-cols-2 gap-[clamp(8px,1.05vw,16px)] sm:grid-cols-3 lg:grid-cols-4"
    >
      {channels.map((channel, index) => (
        <ChannelTile
          key={channel.id}
          channel={channel}
          tabIndex={index === focusedIndex ? 0 : -1}
          registerRef={(node) => {
            tileRefs.current[index] = node;
          }}
          onOpen={onOpen}
          onHover={onHover}
        />
      ))}
    </div>
  );
}
