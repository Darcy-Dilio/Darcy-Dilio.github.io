import type { ChannelArtConfig } from "@/types/portfolio";

import { MiiFace } from "@/components/ui/MiiFace";
import { cn } from "@/lib/cn";

import {
  Flag,
  Sparkles,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react";

function Pattern({ art }: { art: ChannelArtConfig }) {
  if (!art.pattern || art.pattern === "none") return null;

  const className =
    art.pattern === "stars"
      ? "pattern-stars opacity-90"
      : art.pattern === "grid"
        ? "pattern-grid-dark opacity-70"
        : art.pattern === "dots"
          ? "pattern-dots opacity-60"
          : art.pattern === "rays"
            ? "pattern-rays opacity-80"
            : "pattern-pinstripe opacity-80";

  return <div className={cn("art-pattern", className)} />;
}

function IconWatermark({
  icon: Icon,
  className,
  color,
  strokeWidth = 1.15,
}: {
  icon: LucideIcon;
  className?: string;
  color: string;
  strokeWidth?: number;
}) {
  return (
    <Icon
      aria-hidden
      strokeWidth={strokeWidth}
      className={cn("absolute", className)}
      style={{ color }}
    />
  );
}

const MINES: Array<{ n?: number; open?: boolean; flag?: boolean }> = [
  { n: 1, open: true },
  { n: 1, open: true },
  { open: true },
  { flag: true },
  { n: 1, open: true },
  { open: true },
  { n: 1, open: true },
  { n: 2, open: true },
  { n: 2, open: true },
  { n: 2, open: true },
  { flag: true },
  { open: true },
  { open: true },
  { n: 1, open: true },
  { flag: true },
  { n: 3, open: true },
  { n: 2, open: true },
  { flag: true },
  { n: 2, open: true },
  { flag: true },
  { n: 2, open: true },
  { n: 1, open: true },
  { n: 1, open: true },
  { flag: true },
  { n: 2, open: true },
  { flag: true },
  { flag: true },
  { n: 1, open: true },
  { n: 1, open: true },
  { flag: true },
];

const NUMBER_COLOURS: Record<number, string> = {
  1: "#1c72a0",
  2: "#2c8a55",
  3: "#bf5b3e",
};

// Left-to-right lineup for the "party" art: back-left, front-left, centre
// front, centre-right, back-right. Sizes and bottoms give the depth order.
const PARTY_SLOTS = [
  { left: "4%", bottom: "1%", width: "37%", z: 1 },
  { left: "18%", bottom: "-3%", width: "39%", z: 3 },
  { left: "29%", bottom: "-4%", width: "42%", z: 5 },
  { left: "46%", bottom: "-2%", width: "38%", z: 4 },
  { left: "59%", bottom: "3%", width: "35%", z: 2 },
];

// Two-character lineup for the "party" art, side by side on one row.
const DUO_SLOTS = [
  { left: "4%", bottom: "0%", width: "50%", z: 1 },
  { left: "44%", bottom: "0%", width: "50%", z: 2 },
];

// Honeycomb board for the "hexes" art, drawn in a 168 x 124 box.
const HEX_CELLS = [
  "42.79,2 63.58,14 63.58,38 42.79,50 22,38 22,14",
  "84.36,2 105.15,14 105.15,38 84.36,50 63.57,38 63.57,14",
  "125.93,2 146.72,14 146.72,38 125.93,50 105.14,38 105.14,14",
  "22,38 42.79,50 42.79,74 22,86 1.21,74 1.21,50",
  "63.57,38 84.36,50 84.36,74 63.57,86 42.78,74 42.78,50",
  "105.14,38 125.93,50 125.93,74 105.14,86 84.35,74 84.35,50",
  "146.71,38 167.5,50 167.5,74 146.71,86 125.92,74 125.92,50",
  "42.79,74 63.58,86 63.58,110 42.79,122 22,110 22,86",
  "84.36,74 105.15,86 105.15,110 84.36,122 63.57,110 63.57,86",
  "125.93,74 146.72,86 146.72,110 125.93,122 105.14,110 105.14,86",
];

function MinesBoard() {
  return (
    <div className="w-full rotate-[2deg] rounded-[1.6cqw] border border-[#8fb6c0] bg-[#d9ecf1] p-[1.4cqw] shadow-[0_7px_16px_-4px_rgba(24,72,86,.35)]">
      <div className="flex items-center justify-between rounded-[.9cqw] border border-[#1c5663] bg-[#245f6d] px-[1.3cqw] py-[.7cqw] text-[2.3cqw] font-extrabold leading-none text-white shadow-[inset_0_1px_0_rgba(255,255,255,.18)]">
        <span className="tracking-[.1em]">010</span>
        <span className="grid h-[2.8cqw] w-[2.8cqw] place-items-center rounded-full bg-[#f6e7a9] text-[1.7cqw] text-[#6a5411] shadow-inner">
          :)
        </span>
        <span className="tracking-[.1em]">032</span>
      </div>
      <div className="mt-[1.2cqw] grid grid-cols-6 gap-[.55cqw]">
        {MINES.map((cell, index) => {
          const closed = !cell.open;
          return (
            <span
              key={index}
              className={cn(
                "grid aspect-square place-items-center rounded-[.45cqw] border text-[2.1cqw] font-extrabold leading-none",
                closed
                  ? "border-[#7fa9b4] bg-[linear-gradient(180deg,#bfdde5,#a4cbd5)] text-[#386777] shadow-[inset_0_1px_0_rgba(255,255,255,.65)]"
                  : "border-[#c4dce2] bg-[#eef8fa] text-transparent shadow-[inset_0_0_0_1px_rgba(255,255,255,.4)]",
              )}
            >
              {cell.flag ? (
                <Flag
                  size={8}
                  strokeWidth={2.6}
                  className="text-[#bf5f45]"
                  fill="currentColor"
                  aria-hidden
                />
              ) : cell.open && cell.n ? (
                <span style={{ color: NUMBER_COLOURS[cell.n] }}>{cell.n}</span>
              ) : null}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function ChannelArt({
  art,
  compact = false,
  className,
}: {
  art: ChannelArtConfig;
  compact?: boolean;
  className?: string;
}) {
  const Icon = art.icon;
  const PhotoIcon = art.media?.[0];
  const SecondaryPhotoIcon = art.media?.[1];
  const wordmark = art.wordmark ?? art.title.toLowerCase();
  const titleColour = art.ink === "light" ? "#ffffff" : "#3c4a51";
  const captionColour =
    art.ink === "light" ? "rgba(255,255,255,.68)" : "rgba(80,104,116,.72)";
  const isLightText = art.ink === "light";

  // When the image sits over the drawn art, keep rendering the art behind it.
  const overlayImage = art.image && art.imageLayer === "overlay" ? art.image : null;

  // A plain <img> on purpose: next/image would send animated GIFs through the
  // optimiser and flatten them to a still frame.
  if (
    art.image &&
    !overlayImage &&
    art.style !== "portrait" &&
    art.style !== "chat"
  ) {
    return (
      <div
        className={cn("channel-art", className)}
        style={{ background: art.bg }}
        aria-hidden
      >
        <img
          src={art.image}
          alt=""
          draggable={false}
          decoding="async"
          className="absolute inset-0 h-full w-full select-none object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 z-[3]"
          style={{
            boxShadow:
              "inset 0 0 0 1px rgba(255,255,255,.12), inset 0 -26px 36px -28px rgba(12,30,42,.38)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={cn("channel-art", className)}
      style={{ background: art.bg }}
      aria-hidden
    >
      {compact ? (
        <>
          <Pattern art={art} />
          <div className="absolute inset-0 grid place-items-center">
            <div
              className="grid h-[42%] w-[42%] place-items-center rounded-[16%] border border-white/40"
              style={{
                background: isLightText
                  ? "rgba(255,255,255,.14)"
                  : "rgba(255,255,255,.55)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,.5)",
              }}
            >
              <Icon
                className="h-[58%] w-[58%]"
                strokeWidth={1.8}
                style={{
                  color: isLightText ? "rgba(255,255,255,.92)" : art.accent,
                }}
              />
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 z-[2] shadow-[inset_0_0_0_1px_rgba(255,255,255,.12),inset_0_-12px_18px_-16px_rgba(10,25,35,.4)]" />
        </>
      ) : null}

      {!compact && art.style === "miis" ? (
        <>
          <div className="art-pattern pattern-diamonds opacity-[0.16]" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(255,255,255,.32),rgba(255,255,255,0) 42%)" }} />
          <div className="absolute left-[7%] top-[12%] aspect-square w-[27%] -rotate-[5deg] overflow-hidden rounded-full border border-white/90 shadow-[0_5px_12px_rgba(120,80,40,.22)]">
            <MiiFace variant={2} />
          </div>
          <div className="absolute left-[31%] top-[3%] aspect-square w-[34%] overflow-hidden rounded-full border-[1.5px] border-white/90 shadow-[0_7px_16px_rgba(120,80,40,.24)]">
            <MiiFace variant={0} />
          </div>
          <div className="absolute right-[5%] top-[14%] aspect-square w-[25%] rotate-[6deg] overflow-hidden rounded-full border border-white/90 shadow-[0_5px_12px_rgba(120,80,40,.2)]">
            <MiiFace variant={1} />
          </div>
          <div className="absolute bottom-[8%] left-[6%] flex -rotate-[1.5deg] items-center gap-[1.6cqw] rounded-[1cqw] bg-white/95 px-[2.4cqw] py-[1.3cqw] shadow-[0_3px_9px_rgba(110,75,35,.2)]">
            <span className="grid h-[5.6cqw] w-[5.6cqw] place-items-center rounded-full bg-[#39afd9] text-white shadow-inner">
              <User size={11} strokeWidth={2.5} />
            </span>
            <span className="leading-none">
              <span className="block text-[clamp(11px,4.4cqw,20px)] font-extrabold tracking-[-0.01em] text-[#584430]">
                About Me
              </span>
              <span className="mt-[.6cqw] block text-[clamp(5px,2.1cqw,8px)] font-extrabold uppercase tracking-[0.2em] text-[#a68d72]">
                Mii Channel
              </span>
            </span>
          </div>
        </>
      ) : null}

      {!compact && art.style === "portrait" ? (
        <>
          <div className="art-pattern pattern-diamonds opacity-[0.18]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,0) 46%)",
            }}
          />
          {art.image ? (
            <img
              src={art.image}
              alt=""
              draggable={false}
              decoding="async"
              className="absolute bottom-[0%] right-[0%] h-[100%] w-auto select-none object-contain drop-shadow-[0_6px_12px_rgba(120,80,40,.16)]"
            />
          ) : null}
          <div className="absolute bottom-[8%] left-[6%] flex -rotate-[1.5deg] items-center gap-[1.6cqw] rounded-[1cqw] bg-white/95 px-[2.4cqw] py-[1.3cqw] shadow-[0_3px_9px_rgba(110,75,35,.2)]">
            <span className="grid h-[5.6cqw] w-[5.6cqw] place-items-center rounded-full bg-[#39afd9] text-white shadow-inner">
              <User size={11} strokeWidth={2.5} />
            </span>
            <span className="leading-none">
              <span className="block text-[clamp(11px,4.4cqw,20px)] font-extrabold tracking-[-0.01em] text-[#584430]">
                About Me
              </span>
              <span className="mt-[.6cqw] block text-[clamp(5px,2.1cqw,8px)] font-extrabold uppercase tracking-[0.2em] text-[#a68d72]">
                Mii Channel
              </span>
            </span>
          </div>
        </>
      ) : null}

      {!compact && art.style === "wordmark" ? (
        <>
          <IconWatermark
            icon={Icon}
            className="right-[3%] top-1/2 h-[54%] w-[54%] -translate-y-1/2 opacity-[0.07]"
            color={art.accent}
            strokeWidth={1.1}
          />
          <div className="absolute inset-x-[8%] top-[22%]">
            <div className="flex items-center gap-[2cqw]">
              <span
                className="font-extrabold leading-[0.9] tracking-[-0.035em]"
                style={{
                  color: art.accent,
                  fontSize: "clamp(21px, 12.5cqw, 56px)",
                  textShadow:
                    "0 1px 0 rgba(255,255,255,.95), 0 -1px 0 rgba(10,60,80,.06)",
                }}
              >
                {wordmark}
              </span>
              <span
                className="mb-[1.4cqw] h-[.45cqw] min-w-[4cqw] flex-1 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${art.accent}55, ${art.accent}00)`,
                }}
              />
            </div>
            <p
              className="mt-[1.6cqw] text-[clamp(6px,2.35cqw,10px)] font-extrabold uppercase tracking-[0.26em]"
              style={{ color: captionColour }}
            >
              {art.caption}
            </p>
          </div>
          <div className="absolute bottom-[9%] left-[8%] flex items-center gap-[1.3cqw]">
            <span
              className="h-[.7cqw] w-[.7cqw] rounded-full"
              style={{ background: art.accent }}
            />
            <span className="text-[clamp(5px,2.05cqw,8.5px)] font-extrabold uppercase tracking-[0.2em] text-[#91a3ab]">
              {art.title} · Wii
            </span>
          </div>
          <div
            className="absolute left-[8%] top-[16%] h-[46%] w-[2px] opacity-30"
            style={{ background: art.accent }}
          />
        </>
      ) : null}

      {!compact && art.style === "party" ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(72% 85% at 50% 78%, rgba(217,154,43,.36), rgba(60,35,20,.12) 58%, transparent 80%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,.55), transparent 36%, transparent 68%, rgba(8,5,4,.55))",
            }}
          />
          <div className="absolute inset-x-0 top-[4%] z-10 flex flex-col items-center text-center leading-none">
            <p
              className="font-extrabold tracking-[-0.02em]"
              style={{
                color: "#efc56a",
                fontSize: "clamp(13px, 7.2cqw, 32px)",
                textShadow: "0 2px 0 rgba(0,0,0,.55), 0 4px 10px rgba(0,0,0,.5)",
              }}
            >
              {art.title}
            </p>
            <p
              className="mt-[.8cqw] font-extrabold tracking-[0.02em]"
              style={{
                color: "#9fd2ef",
                fontSize: "clamp(9px, 5.1cqw, 23px)",
                textShadow: "0 2px 0 rgba(0,0,0,.55), 0 3px 8px rgba(0,0,0,.45)",
              }}
            >
              {art.caption}
            </p>
          </div>
          {(art.sprites ?? []).map((src, index) => {
            const slots =
              (art.sprites?.length ?? 0) <= 2 ? DUO_SLOTS : PARTY_SLOTS;
            const slot = slots[index % slots.length];
            return (
              // A plain <img> keeps the GIF animating.
              <img
                key={src}
                src={src}
                alt=""
                draggable={false}
                decoding="async"
                className="pointer-events-none absolute select-none object-contain"
                style={{
                  left: slot.left,
                  bottom: slot.bottom,
                  width: slot.width,
                  zIndex: slot.z,
                  filter: "drop-shadow(0 4px 5px rgba(0,0,0,.45))",
                }}
              />
            );
          })}
        </>
      ) : null}

      {!compact && art.style === "hexes" ? (
        <>
          <div className="art-pattern pattern-dots opacity-20" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 90% at 50% 62%, rgba(232,190,92,.2), transparent 70%)",
            }}
          />
          <div className="absolute left-[18%] top-[20%] w-[64%]">
            <div className="relative aspect-[168/124] w-full">
              <svg
                viewBox="0 0 168 124"
                className="absolute inset-0 h-full w-full drop-shadow-[0_4px_6px_rgba(0,0,0,.45)]"
                aria-hidden
              >
                {HEX_CELLS.map((points) => (
                  <polygon
                    key={points}
                    points={points}
                    fill="#768caa"
                    stroke="#2e3d52"
                    strokeWidth={2.4}
                    strokeLinejoin="round"
                  />
                ))}
              </svg>
            </div>
          </div>

          <div className="absolute inset-x-0 top-[4%] z-10 flex justify-center text-center leading-none">
            <p
              className="font-extrabold tracking-[-0.02em]"
              style={{
                color: "#f2c96b",
                fontSize: "clamp(13px, 7.2cqw, 32px)",
                textShadow:
                  "0 2px 0 rgba(0,0,0,.55), 0 4px 10px rgba(0,0,0,.5)",
              }}
            >
              {art.title}
            </p>
          </div>

          {(art.sprites ?? []).map((src, index) => {
            const slot = DUO_SLOTS[index % DUO_SLOTS.length];
            return (
              <img
                key={src}
                src={src}
                alt=""
                draggable={false}
                decoding="async"
                className="pointer-events-none absolute select-none object-contain"
                style={{
                  left: slot.left,
                  bottom: slot.bottom,
                  width: slot.width,
                  zIndex: slot.z,
                  filter: "drop-shadow(0 4px 5px rgba(0,0,0,.45))",
                }}
              />
            );
          })}
        </>
      ) : null}

      {!compact && art.style === "broadcast" ? (
        <>
          <Pattern art={art} />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(75% 95% at 82% 82%, rgba(255,255,255,.15), transparent 62%)",
            }}
          />
          <div className="absolute left-[7%] top-[9%] max-w-[68%]">
            <p
              className="font-extrabold leading-[0.95] tracking-[-0.02em]"
              style={{
                color: "#fff",
                fontSize: "clamp(15px, 6.6cqw, 30px)",
                textShadow: "0 1px 0 rgba(0,0,0,.2), 0 3px 8px rgba(0,0,0,.25)",
              }}
            >
              {art.title}
            </p>
            <p
              className="mt-[1.6cqw] text-[clamp(5.5px,2.3cqw,9px)] font-extrabold uppercase tracking-[0.22em]"
              style={{ color: "rgba(255,255,255,.62)" }}
            >
              {art.caption}
            </p>
          </div>
          <IconWatermark
            icon={Icon}
            className="bottom-[8%] right-[6%] h-[38%] w-[38%]"
            color="rgba(255,255,255,.88)"
            strokeWidth={1.1}
          />
          <div
            className="absolute bottom-[6%] left-[7%] h-[.4cqw] w-[14cqw] rounded-full"
            style={{ background: art.accent, opacity: 0.62 }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[1.1%]"
            style={{
              background: `linear-gradient(90deg, transparent, ${art.accent}77, transparent)`,
            }}
          />
        </>
      ) : null}

      {!compact && art.style === "chat" ? (
        <>
          <Pattern art={art} />
          <IconWatermark
            icon={Icon}
            className="bottom-[4%] right-[32%] h-[38%] w-[38%] opacity-[0.08]"
            color={art.accent}
            strokeWidth={1.1}
          />
          <div className="absolute left-[6%] top-[9%] max-w-[42%]">
            <p
              className="font-extrabold leading-[0.95] tracking-[-0.02em]"
              style={{
                color: titleColour,
                fontSize: "clamp(15px, 6.4cqw, 29px)",
              }}
            >
              {art.title}
            </p>
            <p
              className="mt-[1.4cqw] text-[clamp(5.5px,2.15cqw,8.5px)] font-extrabold uppercase tracking-[0.19em]"
              style={{ color: captionColour }}
            >
              {art.caption}
            </p>
            <div className="mt-[3cqw] flex items-center gap-[1.2cqw]">
              <span
                className="grid h-[5cqw] w-[5cqw] place-items-center rounded-full text-white"
                style={{ background: art.accent }}
              >
                <Sparkles size={9} strokeWidth={2.5} />
              </span>
              <span className="text-[clamp(5px,1.9cqw,7.5px)] font-bold uppercase tracking-[0.14em] text-[#7d8aa5]">
                Gemini assisted
              </span>
            </div>
          </div>
          <div className="wii-chat-bubbles absolute bottom-[9%] left-[6%] w-[38%] space-y-[2.2cqw]">
            <p
              className="ml-auto w-fit max-w-full rounded-[1.7cqw] rounded-br-[.45cqw] px-[2.1cqw] py-[1.4cqw] text-[clamp(5px,2.4cqw,9px)] font-semibold leading-snug text-white shadow-[0_3px_8px_rgba(60,80,180,.2)]"
              style={{ background: art.accent }}
            >
              {art.lines?.[0] ?? "Need a tutor for finals week."}
            </p>
            <p className="w-fit max-w-full rounded-[1.7cqw] rounded-bl-[.45cqw] border border-white/80 bg-white/95 px-[2.1cqw] py-[1.4cqw] text-[clamp(5px,2.4cqw,9px)] font-semibold leading-snug text-[#4e5b7a] shadow-[0_3px_8px_rgba(60,80,140,.14)]">
              {art.lines?.[1] ?? "3 matches — Priya is free."}
            </p>
          </div>
          {art.image ? null : (
            <div className="absolute bottom-[8%] right-[4%] flex items-center gap-[1.4cqw] rounded-full bg-white/85 px-[2cqw] py-[1.1cqw] shadow-[0_2px_7px_rgba(65,90,150,.12)]">
              <span
                className="h-[1.1cqw] w-[1.1cqw] rounded-full"
                style={{ background: "#43b57c" }}
              />
              <span className="text-[clamp(4.5px,1.9cqw,7.5px)] font-extrabold uppercase tracking-[0.15em] text-[#7d89a1]">
                3 tutors matched
              </span>
            </div>
          )}
          {art.image ? (
            <img
              src={art.image}
              alt=""
              draggable={false}
              decoding="async"
              className="absolute bottom-[-9%] right-[-13%] h-[90%] w-auto select-none object-contain drop-shadow-[0_6px_12px_rgba(45,65,165,.2)]"
            />
          ) : null}
        </>
      ) : null}

      {!compact && art.style === "glow" ? (
        <>
          <Pattern art={art} />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(58% 82% at 82% 16%, rgba(255,255,255,.62), transparent 62%)",
            }}
          />
          <div className="absolute right-[8%] top-[12%] grid aspect-square w-[36%] place-items-center rounded-full border border-white/70 bg-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,.8),0_5px_12px_rgba(170,100,35,.12)]">
            <Icon
              className="h-[50%] w-[50%]"
              strokeWidth={1.35}
              style={{
                color: art.accent,
                filter: "drop-shadow(0 2px 3px rgba(120,70,20,.2))",
              }}
            />
          </div>
          <div className="absolute bottom-[9%] left-[7%] right-[16%]">
            <p
              className="font-extrabold leading-[0.95] tracking-[-0.02em]"
              style={{
                color: titleColour,
                fontSize: "clamp(15px, 6.6cqw, 30px)",
              }}
            >
              {art.title}
            </p>
            <p
              className="mt-[1.4cqw] text-[clamp(5.5px,2.3cqw,9px)] font-extrabold uppercase tracking-[0.2em]"
              style={{ color: captionColour }}
            >
              {art.caption}
            </p>
            <div className="mt-[2.4cqw] flex items-end gap-[.7cqw]">
              {[34, 58, 42, 76, 52, 88, 62].map((height, index) => (
                <span
                  key={index}
                  className="w-[1.2cqw] rounded-full"
                  style={{
                    height: `${height * 0.13}cqw`,
                    background: art.accent,
                    opacity: 0.35 + index * 0.08,
                  }}
                />
              ))}
            </div>
          </div>
        </>
      ) : null}

      {!compact && art.style === "mines" ? (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.34),rgba(255,255,255,0)_46%)]" />
          <div className="absolute bottom-[16%] left-[6%] top-[13%] w-[45%]">
            <MinesBoard />
          </div>
          <div className="absolute right-[7%] top-[18%] w-[41%]">
            <Flag
              className="h-[12%] w-[12%] rotate-[12deg] text-[#bf5c43] opacity-80"
              strokeWidth={2.2}
              fill="currentColor"
              aria-hidden
            />
            <p
              className="mt-[1.6cqw] font-extrabold leading-[0.92] tracking-[-0.02em]"
              style={{
                color: titleColour,
                fontSize: "clamp(13px, 5.8cqw, 26px)",
              }}
            >
              {art.title}
            </p>
            <p
              className="mt-[1.4cqw] text-[clamp(5px,2.1cqw,8px)] font-extrabold uppercase tracking-[0.18em]"
              style={{ color: captionColour }}
            >
              {art.caption}
            </p>
            <div className="mt-[2.6cqw] flex items-center gap-[1.1cqw]">
              <Wrench
                size={9}
                className="text-[#6f929b]"
                strokeWidth={2.2}
                aria-hidden
              />
              <span className="text-[clamp(4.5px,1.85cqw,7px)] font-bold uppercase tracking-[0.12em] text-[#70919a]">
                Hand-built · v1.2
              </span>
            </div>
          </div>
        </>
      ) : null}

      {!compact && art.style === "diamonds" ? (
        <>
          <div className="art-pattern pattern-diamonds" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,0)_38%)]" />
          <div className="absolute right-[6%] top-1/2 -translate-y-1/2 rotate-[2deg] rounded-[1.7cqw] bg-white/95 p-[2cqw] shadow-[0_7px_16px_rgba(90,60,20,.24)]">
            <div className="flex gap-[1.3cqw]">
              {(art.swatches ?? ["#1f6f8b", "#e3a72f", "#d95f4b", "#f4ead4"]).map(
                (colour) => (
                  <span
                    key={colour}
                    className="block h-[12cqw] w-[7cqw] rounded-[.8cqw] border border-black/5 shadow-[inset_0_1px_0_rgba(255,255,255,.4)]"
                    style={{ background: colour }}
                  />
                ),
              )}
            </div>
            <div className="mt-[1.4cqw] flex items-center gap-[1cqw]">
              <span className="h-[.7cqw] w-[62%] rounded-full bg-[#e6dccb]" />
              <span className="ml-auto h-[1.4cqw] w-[1.4cqw] rounded-full bg-[#dbe5e7]" />
            </div>
          </div>
          <div className="absolute bottom-[8%] left-[6%] rotate-[-1.5deg] rounded-[1.1cqw] bg-white/95 px-[2.4cqw] py-[1.2cqw] shadow-[0_3px_8px_rgba(90,60,20,.2)]">
            <p className="text-[clamp(11px,4.5cqw,21px)] font-extrabold leading-none text-[#3e626c]">
              {art.title}
            </p>
            <p className="mt-[.8cqw] text-[clamp(4.5px,1.95cqw,8px)] font-extrabold uppercase tracking-[0.18em] text-[#8ba0a0]">
              {art.caption}
            </p>
          </div>
          <IconWatermark
            icon={Icon}
            className="bottom-[6%] right-[7%] h-[17%] w-[17%] opacity-50"
            color="#2b6a78"
            strokeWidth={1.5}
          />
        </>
      ) : null}

      {!compact && art.style === "cork" ? (
        <>
          <div className="art-pattern pattern-cork opacity-90" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.16),rgba(80,45,10,.08))]" />
          <div className="absolute left-[8%] top-[11%] w-[31%] -rotate-[7deg] bg-[#fffdf8] p-[1.2%] shadow-[0_8px_14px_rgba(70,40,10,.32)]">
            <div className="grid aspect-square place-items-center bg-[#f1e6d2]">
              <Icon
                className="h-[55%] w-[55%]"
                strokeWidth={1.4}
                style={{ color: art.accent }}
              />
            </div>
            <div className="px-[6%] py-[5%]">
              <div className="h-[.7cqw] w-[72%] rounded-full bg-[#d9cbb2]" />
            </div>
          </div>
          <div className="absolute left-[40%] top-[5%] w-[29%] rotate-[5deg] bg-[#fffdf8] p-[1.2%] shadow-[0_8px_14px_rgba(70,40,10,.28)]">
            <div className="grid aspect-square place-items-center bg-[#e7f0e2]">
              {PhotoIcon ? (
                <PhotoIcon
                  className="h-[55%] w-[55%]"
                  strokeWidth={1.4}
                  style={{ color: "#5d8452" }}
                />
              ) : null}
            </div>
            <div className="px-[6%] py-[5%]">
              <div className="h-[.7cqw] w-[58%] rounded-full bg-[#d9cbb2]" />
            </div>
          </div>
          <div className="absolute bottom-[9%] right-[6%] rotate-[1.5deg]">
            <span className="absolute -top-[1.6cqw] left-1/2 h-[3cqw] w-[9cqw] -translate-x-1/2 -rotate-[3deg] bg-[#efe2c6]/90 shadow-sm" />
            <div className="rounded-[.5cqw] bg-[#fffdf8] px-[2.6cqw] py-[1.2cqw] shadow-[0_3px_7px_rgba(70,40,10,.22)]">
              <p className="text-[clamp(11px,4.3cqw,20px)] font-extrabold leading-none text-[#6d4c2b]">
                {art.title}
              </p>
              <p className="mt-[.8cqw] text-[clamp(4.5px,1.9cqw,8px)] font-extrabold uppercase tracking-[0.18em] text-[#a98f6e]">
                {art.caption}
              </p>
            </div>
          </div>
          {SecondaryPhotoIcon ? (
            <IconWatermark
              icon={SecondaryPhotoIcon}
              className="bottom-[12%] left-[9%] h-[16%] w-[16%] opacity-70"
              color="#73502f"
              strokeWidth={1.5}
            />
          ) : null}
        </>
      ) : null}

      {!compact && art.style === "metal" ? (
        <>
          <Pattern art={art} />
          <div className="absolute inset-0 bg-[radial-gradient(75%_100%_at_50%_0%,rgba(255,255,255,.8),transparent_65%)]" />
          <div className="relative flex h-full flex-col items-center justify-center text-center">
            <span className="grid h-[18cqw] w-[18cqw] place-items-center rounded-[3.4cqw] border border-white bg-[linear-gradient(180deg,#ffffff,#e8eef1)] shadow-[0_3px_7px_rgba(50,75,85,.18),inset_0_1px_0_#fff]">
              <Icon
                className="h-[53%] w-[53%]"
                strokeWidth={1.5}
                style={{ color: art.accent }}
              />
            </span>
            <p
              className="mt-[2cqw] text-[clamp(11px,5.4cqw,24px)] font-extrabold leading-none tracking-[-0.01em]"
              style={{ color: "#42525a" }}
            >
              {art.title}
            </p>
            <p className="mt-[1.1cqw] text-[clamp(5px,2.1cqw,8.5px)] font-extrabold uppercase tracking-[0.22em] text-[#87979e]">
              {art.caption}
            </p>
          </div>
        </>
      ) : null}

      {overlayImage ? (
        <img
          src={overlayImage}
          alt=""
          draggable={false}
          decoding="async"
          className="pointer-events-none absolute inset-0 z-[2] h-full w-full select-none object-contain"
        />
      ) : null}

      <div
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          boxShadow:
            "inset 0 0 0 1px rgba(255,255,255,.12), inset 0 -26px 36px -28px rgba(12,30,42,.38)",
        }}
      />
    </div>
  );
}
