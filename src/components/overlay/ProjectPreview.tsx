"use client";

import {
  Carrot,
  ChevronLeft,
  ChevronRight,
  Flag,
  FlaskConical,
  Heart,
  MousePointer2,
  Salad,
  Search,
  Shield,
  Skull,
  Smile,
  Soup,
  Sparkles,
  Star,
  Swords,
} from "lucide-react";

import { useState, type ReactNode } from "react";

import type { Project, ProjectScreenshot } from "@/types/portfolio";

const shellChip =
  "inline-flex items-center rounded-full border border-[#dfe7ea] bg-white px-1.5 py-[2px] text-[6.5px] font-bold text-[#71838c]";

function ChatPreview() {
  return (
    <div
      className="flex h-full"
      style={{ background: "linear-gradient(155deg,#f6f8ff,#e7edff)" }}
    >
      <aside className="hidden w-[31%] flex-col border-r border-[#dfe5f5] bg-white/55 p-2.5 sm:flex">
        <p className="text-[6.5px] font-extrabold uppercase tracking-[0.18em] text-[#8d98b9]">
          Matches
        </p>
        <div className="mt-2 space-y-1.5">
          {[
            { name: "Priya R.", subject: "Calculus II", tone: "#d7a56e" },
            { name: "Marcus L.", subject: "Calculus II", tone: "#7e98cf" },
            { name: "Elena V.", subject: "Physics", tone: "#8cba9b" },
          ].map((tutor) => (
            <div
              key={tutor.name}
              className="flex items-center gap-1.5 rounded-[5px] border border-[#e4e9f6] bg-white/85 p-1.5"
            >
              <span
                className="grid h-4 w-4 place-items-center rounded-full text-[6px] font-extrabold text-white"
                style={{ background: tutor.tone }}
              >
                {tutor.name[0]}
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block truncate text-[7px] font-extrabold text-[#4c5773]">
                  {tutor.name}
                </span>
                <span className="block truncate text-[5.5px] font-semibold text-[#9aa4bb]">
                  {tutor.subject}
                </span>
              </span>
              <span className="ml-auto flex items-center gap-[1px] text-[5.5px] font-bold text-[#b18a3e]">
                4.9 <Star size={5} fill="currentColor" aria-hidden />
              </span>
            </div>
          ))}
        </div>
        <div className="mt-auto rounded-[5px] bg-[#eef1ff] p-2 text-[5.5px] font-semibold leading-snug text-[#7c87a8]">
          Matches update as the conversation changes.
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col p-2.5">
        <div className="flex items-center gap-1.5">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#4a63d8] text-white shadow-sm">
            <Sparkles size={9} strokeWidth={2.4} aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[8px] font-extrabold text-[#3b4770]">
              TutorMatch Assistant
            </p>
            <p className="text-[6px] font-semibold text-[#98a2ba]">
              Gemini · local fallback ready
            </p>
          </div>
          <span className="ml-auto flex items-center gap-1 rounded-full bg-[#e5f8ec] px-1.5 py-[2px] text-[6px] font-bold text-[#2b8a58]">
            <span className="h-1 w-1 rounded-full bg-[#3cba74]" /> Online
          </span>
        </div>

        <div className="mt-2.5 space-y-1.5">
          <p className="ml-auto w-fit max-w-[84%] rounded-[7px] rounded-br-[2px] bg-[#4a63d8] px-2 py-1.5 text-[7.5px] font-semibold leading-snug text-white shadow-[0_2px_6px_rgba(70,90,190,.2)]">
            I need a calculus tutor before Friday.
          </p>
          <p className="w-fit max-w-[92%] rounded-[7px] rounded-bl-[2px] bg-white px-2 py-1.5 text-[7.5px] font-semibold leading-snug text-[#5b6480] shadow-[0_2px_6px_rgba(80,100,150,.1)]">
            Three tutors match. Priya knows integration by parts and is free
            tonight.
          </p>
          <div className="flex gap-1">
            <span className={shellChip}>Calculus II</span>
            <span className={shellChip}>Tonight</span>
            <span className={shellChip}>Online</span>
          </div>
        </div>

        <div className="mt-auto flex items-center gap-2 rounded-full border border-[#e0e5f2] bg-white px-2.5 py-1.5 text-[7px] font-semibold text-[#a3abc1]">
          Ask for a tutor…
          <span className="ml-auto grid h-4 w-4 place-items-center rounded-full bg-[#4a63d8] text-[8px] font-bold text-white">
            ↑
          </span>
        </div>
      </div>
    </div>
  );
}

function ShowcasePreview() {
  return (
    <div className="flex h-full bg-[#f4fafc]">
      <aside className="w-[27%] border-r border-[#dce9ee] bg-white/65 p-2.5">
        <div className="flex items-center gap-1">
          <span className="grid h-4 w-4 place-items-center rounded-[4px] bg-[#159dd3] text-[7px] font-extrabold text-white">
            p
          </span>
          <span className="text-[7.5px] font-extrabold text-[#2b8bb0]">
            prism/ui
          </span>
        </div>
        <nav className="mt-2.5 space-y-1 text-[6.5px] font-bold text-[#94a5ae]">
          <p className="text-[#2b8bb0]">● Buttons</p>
          <p>Foundations</p>
          <p>Tokens</p>
          <p>Patterns</p>
          <p>Accessibility</p>
        </nav>
        <div className="mt-3 rounded-[4px] border border-[#e0edf1] bg-[#f2fafc] p-1.5 text-[5.5px] font-semibold leading-snug text-[#89a1ab]">
          v2.4 · 29 components
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col p-3">
        <p className="text-[6px] font-extrabold uppercase tracking-[0.18em] text-[#99aab2]">
          Components / Button
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#159dd3] px-2.5 py-1 text-[7px] font-bold text-white shadow-[0_2px_5px_rgba(20,140,180,.25)]">
            Save changes
          </span>
          <span className="rounded-full border border-[#c7d8df] bg-white px-2.5 py-1 text-[7px] font-bold text-[#5d7885]">
            Cancel
          </span>
          <span className="rounded-full border border-[#c7d8df] bg-[#eef5f8] px-2.5 py-1 text-[7px] font-bold text-[#98a7ae]">
            Disabled
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {["#159dd3", "#86d3e8", "#f0b45c", "#eef4f7", "#2d4752", "#ffffff"].map(
            (colour) => (
              <div
                key={colour}
                className="rounded-[4px] border border-[#dce8ed] bg-white p-1 shadow-[0_1px_2px_rgba(50,100,120,.06)]"
              >
                <div
                  className="h-5 rounded-[2px] border border-black/[.03]"
                  style={{ background: colour }}
                />
                <div className="mt-1 h-[2px] w-2/3 rounded bg-[#d6e6ec]" />
              </div>
            ),
          )}
        </div>
        <div className="mt-2 flex items-center gap-1.5 rounded-[4px] border border-[#d6e6ec] bg-white px-2 py-1.5 text-[6px] font-semibold text-[#7c909b]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#43c08a]" />
          Every token is a CSS variable. Theme once, ship everywhere.
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-[#e3eef2] pt-2 text-[5.5px] font-bold uppercase tracking-[0.1em] text-[#9fb0b8]">
          <span>WCAG AA</span>
          <span>29 primitives</span>
          <span>12.4 kB</span>
        </div>
      </div>
    </div>
  );
}

function CanvasPreview() {
  return (
    <div className="relative h-full overflow-hidden bg-[#08192e]">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,.3) 1px, transparent 1.2px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="absolute inset-x-2.5 top-2 flex items-center justify-between rounded-[4px] border border-white/10 bg-[#0f2742]/95 px-2 py-1.5 shadow-lg">
        <span className="text-[7px] font-extrabold text-white/80">
          orbit / sprint 04
        </span>
        <div className="flex items-center gap-1.5">
          <span className="flex -space-x-1">
            {["#7de3ff", "#f8c56a", "#f4978e"].map((colour) => (
              <span
                key={colour}
                className="h-3 w-3 rounded-full border border-[#0f2742]"
                style={{ background: colour }}
              />
            ))}
          </span>
          <span className="rounded-[3px] bg-white/15 px-1.5 py-[2px] text-[6px] font-bold text-white/75">
            Share
          </span>
        </div>
      </div>

      <div className="absolute left-[15%] top-[31%] h-[46%] w-[52%] rounded-[2px] border border-[#7bdcff]/90">
        <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-[1px] border border-[#0a1a2e] bg-[#7bdcff]" />
        <span className="absolute -left-8 top-1/2 -translate-y-1/2 text-[5.5px] font-bold text-[#7bdcff]/80">
          144 × 96
        </span>
      </div>

      <div className="absolute left-[13%] top-[33%] w-[28%] -rotate-2 rounded-[4px] bg-[#f2f5ff] p-2 shadow-[0_8px_18px_rgba(0,0,0,.35)]">
        <p className="text-[5px] font-extrabold uppercase tracking-[0.13em] text-[#8b9cc9]">
          Direction A
        </p>
        <p className="mt-1 text-[7px] font-extrabold leading-tight text-[#2d3b59]">
          Make the first step feel obvious.
        </p>
        <div className="mt-1.5 space-y-[3px]">
          <div className="h-[2px] w-full rounded bg-[#c8d3eb]" />
          <div className="h-[2px] w-4/5 rounded bg-[#c8d3eb]" />
        </div>
        <div className="mt-2 flex gap-1">
          <span className="h-3 w-3 rounded-full bg-[#f4b860]" />
          <span className="h-3 w-3 rounded-full bg-[#7bd0c1]" />
          <span className="h-3 w-3 rounded-full bg-[#8d9fd4]" />
        </div>
      </div>

      <div className="absolute right-[10%] top-[43%] w-[30%] rotate-2 rounded-[4px] border border-white/10 bg-[#11304f] p-2 shadow-[0_8px_18px_rgba(0,0,0,.4)]">
        <p className="text-[5px] font-extrabold uppercase tracking-[0.13em] text-[#7b9cc4]">
          Week 2
        </p>
        <div className="mt-2 flex h-8 items-end gap-[3px]">
          {[35, 60, 45, 78, 52, 90, 68].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t-[1px] bg-[#67c9e8]"
              style={{ height: `${height}%`, opacity: 0.4 + index * 0.08 }}
            />
          ))}
        </div>
      </div>

      <div className="orbit-drift-a absolute left-[57%] top-[49%] flex items-start">
        <MousePointer2
          size={10}
          className="text-[#8be7ff]"
          fill="currentColor"
          aria-hidden
        />
        <span className="ml-[1px] rounded-[2px] bg-[#8be7ff] px-1 py-[1px] text-[5.5px] font-extrabold text-[#052a3d]">
          Andre
        </span>
      </div>
      <div className="orbit-drift-b absolute right-[20%] top-[24%] flex items-start">
        <MousePointer2
          size={10}
          className="text-[#ffd27a]"
          fill="currentColor"
          aria-hidden
        />
        <span className="ml-[1px] rounded-[2px] bg-[#ffd27a] px-1 py-[1px] text-[5.5px] font-extrabold text-[#3c2a05]">
          Mia
        </span>
      </div>

      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-[#0d2238]/95 px-2.5 py-1 text-[7px] text-white/55">
        <span className="h-2.5 w-2.5 rounded-[2px] border border-white/40" />
        <span className="h-2.5 w-2.5 rounded-full border border-white/40" />
        <span className="text-white/80">T</span>
        <span className="h-2.5 w-2.5 rounded-[2px] bg-white/25" />
      </div>
    </div>
  );
}

function MobilePreview() {
  return (
    <div
      className="relative flex h-full items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(160deg,#fff9ef,#ffe9c5)" }}
    >
      <div className="absolute left-3 top-2.5 text-[6px] font-extrabold uppercase tracking-[0.2em] text-[#b39a78]">
        Tempo · tonight
      </div>

      <div className="absolute right-[7%] top-[20%] w-[27%] rotate-[3deg] rounded-[5px] border border-white bg-white/85 p-2 shadow-[0_6px_14px_rgba(140,90,35,.16)]">
        <p className="text-[5.5px] font-extrabold uppercase tracking-[0.12em] text-[#b29a7c]">
          This week
        </p>
        <div className="mt-1.5 flex h-10 items-end gap-[3px]">
          {[30, 52, 22, 68, 44, 80, 38].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t-[1px] bg-[#e7924e]"
              style={{ height: `${height}%`, opacity: 0.45 + index * 0.07 }}
            />
          ))}
        </div>
        <p className="mt-1.5 text-[6px] font-bold text-[#a3865f]">
          18 min · scales
        </p>
      </div>

      <div className="relative flex h-[82%] aspect-[9/17] flex-col rounded-[14px] border-[3px] border-[#3a2e25] bg-[#fffdf8] px-2 py-1.5 shadow-[0_12px_24px_rgba(120,70,20,.26)]">
        <div className="mx-auto h-[2px] w-7 rounded-full bg-[#3a2e25]/25" />
        <div className="mt-1.5 flex items-center justify-between text-[5.5px] font-bold text-[#a1825d]">
          <span className="font-extrabold text-[#c06e2a]">tempo</span>
          <span>•••</span>
        </div>
        <p className="mt-1.5 text-[8px] font-extrabold leading-[1.15] text-[#4b3725]">
          Practice like it&apos;s a habit.
        </p>
        <div className="mt-2 grid place-items-center rounded-full border-[4px] border-[#ffe1b7] py-1.5">
          <span className="text-[16px] font-extrabold leading-none text-[#d86f22]">
            42
          </span>
          <span className="mt-[2px] text-[4.5px] font-bold uppercase tracking-[0.13em] text-[#a98660]">
            day streak
          </span>
        </div>
        <div className="mt-2 flex h-4 items-end justify-center gap-[2px]">
          {[22, 46, 68, 34, 82, 58, 92, 44, 74, 52, 88, 64].map(
            (height, index) => (
              <span
                key={index}
                className="w-[2px] rounded-full bg-[#e38a45]"
                style={{ height: `${height}%`, opacity: 0.4 + index * 0.04 }}
              />
            ),
          )}
        </div>
        <div className="mt-auto rounded-full bg-[#e7782a] py-1 text-center text-[5.5px] font-bold text-white">
          Start session
        </div>
      </div>
    </div>
  );
}

const GAME_CELLS: Array<{ n?: number; flag?: boolean }> = [
  { n: 1 },
  { n: 1 },
  {},
  { flag: true },
  { n: 1 },
  {},
  {},
  { n: 1 },
  { n: 2 },
  { n: 2 },
  { n: 2 },
  { flag: true },
  {},
  {},
  {},
  { n: 1 },
  { flag: true },
  { n: 3 },
  { n: 2 },
  { flag: true },
  { n: 2 },
  { n: 1 },
  { n: 1 },
  { flag: true },
  { n: 1 },
  { flag: true },
  { flag: true },
  { n: 1 },
];

function GamePreview() {
  return (
    <div
      className="grid h-full place-items-center"
      style={{ background: "linear-gradient(160deg,#e7f5f8,#bfdfe8)" }}
    >
      <div className="rounded-[6px] border border-[#8fb7c1] bg-[#d5eaf0] p-2 shadow-[0_12px_22px_-8px_rgba(30,80,95,.45)]">
        <div className="flex items-center justify-between rounded-[3px] border border-[#1d5663] bg-[#2b6878] px-2 py-1 text-[7px] font-extrabold leading-none text-white">
          <span className="tracking-[0.1em]">010</span>
          <span className="grid h-4 w-4 place-items-center rounded-full bg-[#f6e7a9]">
            <Smile size={9} className="text-[#6a5411]" aria-hidden />
          </span>
          <span className="tracking-[0.1em]">032</span>
        </div>
        <div className="mt-1.5 grid grid-cols-7 gap-[2px]">
          {GAME_CELLS.map((cell, index) => (
            <span
              key={index}
              className={
                cell.flag
                  ? "grid aspect-square w-[clamp(10px,2.6vw,17px)] place-items-center rounded-[2px] border border-[#7fa9b4] bg-[linear-gradient(180deg,#c3dfe6,#a8ccd5)] shadow-[inset_0_1px_0_rgba(255,255,255,.6)]"
                  : cell.n
                    ? "grid aspect-square w-[clamp(10px,2.6vw,17px)] place-items-center rounded-[1px] border border-[#c6dfe5] bg-[#f0f9fb] text-[7px] font-extrabold"
                    : "aspect-square w-[clamp(10px,2.6vw,17px)] rounded-[1px] border border-[#c6dfe5] bg-[#eef8fa]"
              }
              style={
                cell.n
                  ? {
                      color:
                        cell.n === 1
                          ? "#1c72a0"
                          : cell.n === 2
                            ? "#2c8a55"
                            : "#bf5b3e",
                    }
                  : undefined
              }
            >
              {cell.flag ? (
                <Flag
                  size={7}
                  strokeWidth={2.6}
                  className="text-[#bf5f45]"
                  fill="currentColor"
                  aria-hidden
                />
              ) : cell.n ? (
                cell.n
              ) : null}
            </span>
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[5.5px] font-bold uppercase tracking-[0.13em] text-[#5f8b97]">
          <span>Beginner · 7 × 4</span>
          <span>No guessing</span>
        </div>
      </div>
    </div>
  );
}

const DUNGEON_CARDS = [
  {
    name: "Goblin",
    kind: "Monster",
    value: "6",
    colour: "#c8513f",
    bg: "#f8e4de",
    icon: Skull,
  },
  {
    name: "Short Sword",
    kind: "Weapon",
    value: "4",
    colour: "#8a6b3f",
    bg: "#f3ead9",
    icon: Swords,
  },
  {
    name: "Health Potion",
    kind: "Potion",
    value: "+5",
    colour: "#b23a52",
    bg: "#f8e1e7",
    icon: FlaskConical,
  },
  {
    name: "Wooden Shield",
    kind: "Shield",
    value: "3",
    colour: "#3f7a8c",
    bg: "#e1f0f4",
    icon: Shield,
  },
];

function DungeonPreview() {
  return (
    <div
      className="relative flex h-full items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(160deg,#2c211b,#120d0b)" }}
    >
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
          backgroundSize: "34px 18px",
        }}
      />
      <div className="absolute left-3 top-2.5 text-[6px] font-extrabold uppercase tracking-[0.2em] text-[#c9a06a]/80">
        Stack n&apos; Slash
      </div>

      <div className="relative flex h-[88%] aspect-[9/17] flex-col rounded-[14px] border-[3px] border-[#0b0908] bg-[#1d1612] px-2 py-1.5 shadow-[0_12px_26px_rgba(0,0,0,.55)]">
        <div className="mx-auto h-[2px] w-7 rounded-full bg-white/15" />
        <div className="mt-1.5 flex items-center justify-between text-[5.5px] font-bold text-[#c9b28f]">
          <span className="font-extrabold tracking-[0.04em] text-[#e6b45a]">
            Kotlin&apos;s Keep
          </span>
          <span className="flex items-center gap-[3px] rounded-full bg-[#3a1f1c] px-1.5 py-[2px] text-[#f08b7a]">
            <Heart size={6} fill="currentColor" aria-hidden /> 14/20
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between text-[5px] font-bold uppercase tracking-[0.14em] text-[#9c8870]">
          <span>Room 03 · Dungeon</span>
          <span className="text-[#e6b45a]">$ 420</span>
        </div>

        <div className="mt-1.5 grid flex-1 grid-cols-2 gap-1.5">
          {DUNGEON_CARDS.map((card) => {
            const CardIcon = card.icon;
            return (
              <div
                key={card.name}
                className="flex flex-col rounded-[6px] border border-[#0f0b09]/60 p-1.5 shadow-[0_3px_6px_rgba(0,0,0,.35)]"
                style={{ background: card.bg }}
              >
                <span className="flex items-center justify-between text-[4.5px] font-extrabold uppercase tracking-[0.1em]">
                  <span style={{ color: card.colour }}>{card.kind}</span>
                  <span style={{ color: card.colour }}>{card.value}</span>
                </span>
                <span className="mt-1 grid flex-1 place-items-center">
                  <CardIcon
                    size={20}
                    strokeWidth={1.5}
                    style={{ color: card.colour }}
                    aria-hidden
                  />
                </span>
                <span className="text-center text-[5.5px] font-extrabold leading-tight text-[#3c2d22]">
                  {card.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-1.5 rounded-full bg-[#c9892b] py-1 text-center text-[5.5px] font-extrabold uppercase tracking-[0.12em] text-[#2a1b08]">
          End turn
        </div>
      </div>
    </div>
  );
}

function MonitorPreview() {
  return (
    <div className="h-full bg-[#f4f9f6] p-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="grid h-4 w-4 place-items-center rounded-[3px] bg-[#0b7a3a] text-[7px] font-extrabold text-white">
            s
          </span>
          <span className="text-[7.5px] font-extrabold text-[#1d5b45]">
            signal
          </span>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-[#e3f7eb] px-1.5 py-[2px] text-[6px] font-extrabold text-[#237a50]">
          <span className="h-1 w-1 rounded-full bg-[#35b874]" /> All systems
          operational
        </span>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5">
        <div className="col-span-2 rounded-[4px] border border-[#d6e6de] bg-white p-2 shadow-[0_1px_2px_rgba(30,80,55,.05)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[5.5px] font-extrabold uppercase tracking-[0.13em] text-[#96a9a0]">
                Uptime
              </p>
              <p className="text-[13px] font-extrabold leading-tight text-[#1f4537]">
                99.98%
                <span className="ml-1 text-[5.5px] font-bold text-[#88a096]">
                  90 days
                </span>
              </p>
            </div>
            <span className="rounded-[3px] border border-[#cfe5d9] bg-[#f2fbf6] px-1.5 py-[2px] text-[5.5px] font-bold text-[#4b8a6c]">
              4 regions
            </span>
          </div>
          <div className="mt-1.5 flex gap-[2px]">
            {Array.from({ length: 32 }).map((_, index) => (
              <span
                key={index}
                className="h-4 flex-1 rounded-[1px]"
                style={{
                  background:
                    index === 21
                      ? "#f0b45c"
                      : index === 11
                        ? "#d8c37b"
                        : "#61bb8a",
                  opacity: index === 21 ? 1 : 0.5 + (index % 4) * 0.12,
                }}
              />
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[5px] font-bold text-[#a0b0a8]">
            <span>Sep 08</span>
            <span>Oct 07</span>
            <span>Nov 05</span>
            <span>Dec 04</span>
          </div>
        </div>

        <div className="rounded-[4px] border border-[#d6e6de] bg-white p-2 shadow-[0_1px_2px_rgba(30,80,55,.05)]">
          <p className="text-[5.5px] font-extrabold uppercase tracking-[0.13em] text-[#96a9a0]">
            p95 latency
          </p>
          <p className="text-[13px] font-extrabold leading-tight text-[#1f4537]">
            182
            <span className="ml-[1px] text-[5.5px] font-bold text-[#88a096]">
              ms
            </span>
          </p>
          <svg viewBox="0 0 100 34" className="mt-1 h-9 w-full" aria-hidden>
            <polyline
              points="0,25 14,22 26,26 38,16 50,19 62,10 74,15 86,8 100,12"
              fill="none"
              stroke="#37a46c"
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <polyline
              points="0,25 14,22 26,26 38,16 50,19 62,10 74,15 86,8 100,12 100,34 0,34"
              fill="#37a46c"
              opacity="0.1"
            />
          </svg>
        </div>
      </div>

      <div className="mt-1.5 rounded-[4px] border border-[#d6e6de] bg-white px-2 py-1.5">
        {[
          { name: "api.acme.dev", status: "200 OK", latency: "84 ms" },
          { name: "checkout.acme.dev", status: "200 OK", latency: "112 ms" },
          { name: "worker · nightly-import", status: "Heartbeat", latency: "2m ago" },
        ].map((check) => (
          <div
            key={check.name}
            className="flex items-center gap-2 border-b border-[#eef4f0] py-[3px] text-[5.5px] last:border-0"
          >
            <span className="h-1 w-1 rounded-full bg-[#3fbd7c]" />
            <span className="font-bold text-[#466456]">{check.name}</span>
            <span className="ml-auto font-semibold text-[#8ba398]">
              {check.status}
            </span>
            <span className="w-8 text-right font-semibold text-[#a3b3ab]">
              {check.latency}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SwatchesPreview() {
  return (
    <div className="h-full bg-[#faf6ed] p-2.5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[5.5px] font-extrabold uppercase tracking-[0.16em] text-[#a7977f]">
            Palette / contrast
          </p>
          <p className="text-[10px] font-extrabold text-[#4b4234]">
            Colours that hold up
          </p>
        </div>
        <span className="rounded-full border border-[#d8cdb8] bg-white px-1.5 py-[2px] text-[5.5px] font-bold text-[#8b7b63]">
          WCAG 2.2
        </span>
      </div>

      <div className="mt-2 grid h-[calc(100%-38px)] grid-cols-[1.1fr_.9fr] gap-1.5">
        <div className="space-y-1">
          {[
            { colour: "#1f6f8b", label: "Deep water", ratio: "7.2:1" },
            { colour: "#e3a72f", label: "Marigold", ratio: "2.1:1" },
            { colour: "#d95f4b", label: "Terracotta", ratio: "4.8:1" },
            { colour: "#f4ead4", label: "Paper", ratio: "1.2:1" },
          ].map((row) => (
            <div
              key={row.colour}
              className="flex items-center gap-1.5 rounded-[4px] border border-[#e6ddcc] bg-white px-1.5 py-1"
            >
              <span
                className="h-4 w-4 rounded-[2px] border border-black/5"
                style={{ background: row.colour }}
              />
              <span className="min-w-0 leading-tight">
                <span className="block text-[6px] font-extrabold text-[#5e5546]">
                  {row.label}
                </span>
                <span className="block text-[5px] font-semibold text-[#a99b86]">
                  {row.colour}
                </span>
              </span>
              <span className="ml-auto text-[5.5px] font-extrabold text-[#8e7e67]">
                {row.ratio}
              </span>
            </div>
          ))}
          <div className="rounded-[4px] border border-[#d8cdb8] bg-white px-1.5 py-1 text-[5.5px] font-bold text-[#8d7d65]">
            Suggested fix: darken Marigold one step.
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <div
            className="flex flex-1 flex-col justify-between rounded-[5px] p-2 shadow-[0_4px_10px_rgba(60,50,30,.12)]"
            style={{ background: "#1f6f8b", color: "#ffffff" }}
          >
            <span className="text-[5.5px] font-bold uppercase tracking-[0.13em] text-white/60">
              Preview · AA
            </span>
            <div>
              <p className="text-[17px] font-extrabold leading-none">Aa</p>
              <p className="mt-1 text-[5.5px] font-semibold leading-snug text-white/70">
                Body copy on a deep water surface.
              </p>
            </div>
            <span className="w-fit rounded-full bg-white/15 px-1.5 py-[2px] text-[5.5px] font-extrabold text-white/90">
              7.2 : 1
            </span>
          </div>
          <div className="flex items-center gap-1">
            {["#1f6f8b", "#e3a72f", "#d95f4b", "#f4ead4"].map((colour) => (
              <span
                key={colour}
                className="h-4 flex-1 rounded-[2px] border border-black/5"
                style={{ background: colour }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TerminalPreview() {
  return (
    <div className="h-full overflow-hidden bg-[#101a20] p-2.5 font-mono text-[#9fb6c1]">
      <div className="flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#e58a82]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#e8c687]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#8bc99e]" />
        <span className="ml-1.5 text-[5.5px] font-bold uppercase tracking-[0.15em] text-white/25">
          relay — zsh
        </span>
      </div>
      <div className="mt-3 space-y-[5px] text-[6.5px] leading-snug">
        <p>
          <span className="text-[#6ee7a8]">➜</span>{" "}
          <span className="text-[#7bd8f4]">relay</span> send
          ./exports/figma-handoff.zip
        </p>
        <p className="text-[#7f97a3]">
          ✓ encrypted with a one-time key
        </p>
        <p>
          <span className="text-[#7f97a3]">→</span>{" "}
          <span className="text-[#f3d28d]">https://relay.local/d/8F2-KQ1</span>
        </p>
        <div className="my-2 h-[5px] overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[82%] rounded-full bg-[#6ee7a8] shadow-[0_0_8px_rgba(110,231,168,.45)]" />
        </div>
        <div className="flex justify-between text-[5.5px] text-[#6e8a97]">
          <span>82% · 24.1 MB / 29.4 MB</span>
          <span>11.2 MB/s</span>
        </div>
      </div>

      <div className="mt-2.5 rounded-[4px] border border-white/10 bg-[#0b1419] p-2">
        <div className="flex items-center gap-1.5 text-[6px]">
          <span className="grid h-5 w-5 place-items-center rounded-[3px] bg-[#1a2b33] text-[#7bd8f4]">
            ZIP
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[#c4d6de]">
              figma-handoff.zip
            </span>
            <span className="block text-[5px] text-[#5f7885]">
              29.4 MB · expires in 24h
            </span>
          </span>
          <span className="rounded-[2px] border border-[#6ee7a8]/30 px-1 py-[1px] text-[5px] font-bold text-[#6ee7a8]">
            E2E
          </span>
        </div>
      </div>

      <p className="mt-2 text-[5.5px] text-[#546d78]">
        No account. No cloud library. Just a link.
      </p>
    </div>
  );
}

function GalleryPreview() {
  return (
    <div className="h-full bg-[#fbf4e6] p-2.5">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-extrabold text-[#4e3b26]">
          What&apos;s in the kitchen?
        </p>
        <span className="rounded-full bg-[#6d9a61] px-1.5 py-[2px] text-[5.5px] font-bold text-white">
          3 ideas
        </span>
      </div>
      <div className="mt-1.5 flex items-center gap-1 rounded-full border border-[#e3d7c2] bg-white px-2 py-1 text-[6px] font-semibold text-[#b3a48f]">
        <Search size={8} aria-hidden />
        Search your pantry…
        <span className="ml-auto rounded-full bg-[#f4ecdd] px-1 py-[1px] text-[5px] font-bold text-[#a3937c]">
          carrot, miso, rice
        </span>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[
          {
            name: "Miso noodles",
            time: "20 min",
            bg: "#f6e6ce",
            icon: Soup,
            colour: "#c47a3b",
            tag: "2 missing",
          },
          {
            name: "Carrot ribbons",
            time: "15 min",
            bg: "#e9f1df",
            icon: Carrot,
            colour: "#7f9c4a",
            tag: "Ready",
          },
          {
            name: "Pantry salad",
            time: "10 min",
            bg: "#f6e8e1",
            icon: Salad,
            colour: "#a5664a",
            tag: "Ready",
          },
        ].map((recipe) => {
          const RecipeIcon = recipe.icon;
          return (
            <div
              key={recipe.name}
              className="overflow-hidden rounded-[4px] border border-[#e8ddca] bg-white shadow-[0_2px_5px_rgba(90,65,35,.08)]"
            >
              <div
                className="grid h-12 place-items-center"
                style={{ background: recipe.bg }}
              >
                <RecipeIcon
                  size={22}
                  strokeWidth={1.4}
                  style={{ color: recipe.colour }}
                  aria-hidden
                />
              </div>
              <div className="p-1.5">
                <p className="text-[6.5px] font-extrabold leading-tight text-[#50402c]">
                  {recipe.name}
                </p>
                <div className="mt-1 flex items-center justify-between text-[5px] font-bold text-[#a4947d]">
                  <span>{recipe.time}</span>
                  <span
                    className={
                      recipe.tag === "Ready"
                        ? "text-[#6d9a61]"
                        : "text-[#c08a53]"
                    }
                  >
                    {recipe.tag}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-2 flex items-center gap-1">
        {["carrot", "miso", "rice", "eggs"].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[#e3d7c2] bg-white px-1.5 py-[2px] text-[5px] font-bold text-[#99886f]"
          >
            {tag}
          </span>
        ))}
        <span className="ml-auto text-[5px] font-bold uppercase tracking-[0.12em] text-[#b3a48f]">
          6 pantry items
        </span>
      </div>
    </div>
  );
}

function ScreenshotGallery({
  shots,
  index,
  onSelect,
  title,
}: {
  shots: ProjectScreenshot[];
  index: number;
  onSelect: (index: number) => void;
  title: string;
}) {
  const current = shots[index];
  const hasMany = shots.length > 1;
  const go = (delta: number) =>
    onSelect((index + delta + shots.length) % shots.length);

  return (
    <div className="relative h-full overflow-hidden bg-[#120d0b]">
      <img
        src={current.src}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-2xl"
      />
      <div className="absolute inset-0 bg-[radial-gradient(75%_95%_at_50%_100%,rgba(201,137,43,.2),transparent_65%)]" />
      <div className="absolute inset-x-[7%] bottom-[13%] top-[3%] flex items-center justify-center">
        <img
          key={current.src}
          src={current.src}
          alt={`${title} — ${current.caption}`}
          draggable={false}
          className="max-h-full max-w-full rounded-[8px] border border-white/15 object-contain shadow-[0_18px_32px_-12px_rgba(0,0,0,.85)]"
        />
      </div>

      {hasMany ? (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous screenshot"
            className="absolute left-[2%] top-[43%] z-10 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/55 text-white shadow-lg backdrop-blur transition hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d99a2b]"
          >
            <ChevronLeft size={16} strokeWidth={2.6} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next screenshot"
            className="absolute right-[2%] top-[43%] z-10 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/55 text-white shadow-lg backdrop-blur transition hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d99a2b]"
          >
            <ChevronRight size={16} strokeWidth={2.6} aria-hidden />
          </button>
        </>
      ) : null}

      <div className="absolute inset-x-0 bottom-[3%] z-10 flex items-center justify-center gap-1.5">
        <span className="rounded-full border border-white/15 bg-black/65 px-2 py-1 text-[8.5px] font-bold leading-none text-white/90 backdrop-blur">
          {current.caption}
        </span>
        {hasMany ? (
          <div className="flex items-center gap-1">
            {shots.map((shot, shotIndex) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => onSelect(shotIndex)}
                aria-label={`Show screenshot ${shotIndex + 1}: ${shot.caption}`}
                aria-current={shotIndex === index ? "true" : undefined}
                className={
                  shotIndex === index
                    ? "h-1.5 w-4 rounded-full bg-[#e0a43c] transition-all"
                    : "h-1.5 w-1.5 rounded-full bg-white/40 transition-all hover:bg-white/70"
                }
              />
            ))}
          </div>
        ) : null}
        <span className="rounded-full border border-white/15 bg-black/65 px-2 py-1 text-[8.5px] font-extrabold leading-none text-white/75 backdrop-blur">
          {index + 1}/{shots.length}
        </span>
      </div>
    </div>
  );
}

export function ProjectPreview({ project }: { project: Project }) {
  const [shotIndex, setShotIndex] = useState(0);
  const shots = project.screenshots ?? [];
  const safeIndex = shots.length > 0 ? Math.min(shotIndex, shots.length - 1) : 0;
  let body: ReactNode = null;

  if (shots.length > 0) {
    body = (
      <ScreenshotGallery
        shots={shots}
        index={safeIndex}
        onSelect={setShotIndex}
        title={project.title}
      />
    );
  } else switch (project.preview) {
    case "chat":
      body = <ChatPreview />;
      break;
    case "showcase":
      body = <ShowcasePreview />;
      break;
    case "canvas":
      body = <CanvasPreview />;
      break;
    case "mobile":
      body = <MobilePreview />;
      break;
    case "game":
      body = <GamePreview />;
      break;
    case "dungeon":
      body = <DungeonPreview />;
      break;
    case "monitor":
      body = <MonitorPreview />;
      break;
    case "swatches":
      body = <SwatchesPreview />;
      break;
    case "terminal":
      body = <TerminalPreview />;
      break;
    case "gallery":
      body = <GalleryPreview />;
      break;
  }

  return (
    <div className="relative overflow-hidden rounded-[12px] border border-[#b9c6cc] bg-white shadow-[0_24px_46px_-30px_rgba(30,60,80,.6),0_2px_0_#fff]">
      <div className="flex items-center gap-1.5 border-b border-[#d9e2e6] bg-[linear-gradient(180deg,#f8fafb,#edf2f4)] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#e5a6a0]" />
        <span className="h-2 w-2 rounded-full bg-[#e8c687]" />
        <span className="h-2 w-2 rounded-full bg-[#95c9a2]" />
        <span className="ml-2 truncate text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#93a1a8]">
          {project.title} · Screen {String(safeIndex + 1).padStart(2, "0")}
        </span>
        <span className="ml-auto hidden rounded-[3px] border border-[#d7e1e5] bg-white px-1.5 py-0.5 text-[7.5px] font-bold text-[#a2aeb4] sm:block">
          PREVIEW
        </span>
      </div>
      {shots.length > 0 ? (
        <div className="relative aspect-[16/10] overflow-hidden">{body}</div>
      ) : (
        <div
          className="relative aspect-[16/10] overflow-hidden"
          role="img"
          aria-label={`Interface preview of ${project.title}`}
        >
          <div aria-hidden className="absolute inset-0">
            {body}
          </div>
        </div>
      )}
    </div>
  );
}
