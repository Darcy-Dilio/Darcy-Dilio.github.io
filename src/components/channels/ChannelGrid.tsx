"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";

import { isOpenableChannel } from "@/data/channels";
import type { Channel, OpenableChannel } from "@/types/portfolio";

import { ChannelTile } from "./ChannelTile";

interface ChannelGridProps {
  channels: Channel[];
  onOpen: (channel: OpenableChannel) => void;
  onHover: (channel: OpenableChannel | null) => void;
}

export function ChannelGrid({ channels, onOpen, onHover }: ChannelGridProps) {
  const [focusedIndex, setFocusedIndex] = useState(() => {
    const first = channels.findIndex(isOpenableChannel);
    return first === -1 ? 0 : first;
  });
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

  /** Only channels with content can be focused or opened. */
  const openableIndices = channels.reduce<number[]>((indices, channel, index) => {
    if (isOpenableChannel(channel)) indices.push(index);
    return indices;
  }, []);

  const focusAt = (channelIndex: number) => {
    setFocusedIndex(channelIndex);
    tileRefs.current[channelIndex]?.focus();
  };

  const moveBy = (delta: number) => {
    const total = openableIndices.length;
    if (total === 0) return;

    const position = openableIndices.indexOf(focusedIndex);
    const from = position === -1 ? 0 : position;
    const next = (((from + delta) % total) + total) % total;
    focusAt(openableIndices[next]);
  };

  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    const target = event.target;
    const index = tileRefs.current.findIndex((node) => node === target);
    if (index >= 0) setFocusedIndex(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const active = document.activeElement;
    const currentIndex = tileRefs.current.findIndex((node) => node === active);
    if (currentIndex >= 0) setFocusedIndex(currentIndex);

    let delta: number;

    switch (event.key) {
      case "ArrowRight":
        delta = 1;
        break;
      case "ArrowLeft":
        delta = -1;
        break;
      case "ArrowDown":
        delta = columns;
        break;
      case "ArrowUp":
        delta = -columns;
        break;
      case "Home":
        event.preventDefault();
        if (openableIndices.length > 0) focusAt(openableIndices[0]);
        return;
      case "End":
        event.preventDefault();
        if (openableIndices.length > 0) {
          focusAt(openableIndices[openableIndices.length - 1]);
        }
        return;
      default:
        return;
    }

    event.preventDefault();
    moveBy(delta);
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
