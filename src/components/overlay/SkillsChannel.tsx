"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Wrench } from "lucide-react";
import { useState } from "react";

import { TechTag } from "@/components/ui/TechTag";
import { WiiMeter } from "@/components/ui/WiiMeter";
import { WiiPanel } from "@/components/ui/WiiPanel";
import { skillGroups, site } from "@/data/site";
import { useSound } from "@/lib/sound";
import type { Channel } from "@/types/portfolio";

const totalSkills = skillGroups.reduce(
  (total, group) => total + group.skills.length,
  0,
);

const toolbox = Array.from(
  new Set(skillGroups.flatMap((group) => group.skills.map((skill) => skill.name))),
);

export function SkillsChannel({ channel }: { channel: Channel }) {
  const [activeId, setActiveId] = useState(skillGroups[0].id);
  const { play } = useSound();
  const reduceMotion = useReducedMotion();
  const activeGroup =
    skillGroups.find((group) => group.id === activeId) ?? skillGroups[0];
  const ActiveIcon = activeGroup.icon;

  return (
    <article className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-9 lg:py-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="channel-eyebrow">Channel {channel.number} · Toolbox</p>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#3c4a51]">
            Built over time.
          </h2>
          <p className="mt-2 max-w-[56ch] text-[13px] leading-relaxed text-[#5f6e76]">
            A working map of what I reach for, how deep I have gone, and what is
            next on the bench. No percentages — just an honest five-step scale.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3 rounded-[10px] border border-[#cbd7dd] bg-white px-3 py-2 shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(50,75,90,.06)]">
          <span className="grid h-8 w-8 place-items-center rounded-[7px] border border-[#d4e3e9] bg-[#f0f8fb] text-[#3b9dc4]">
            <Wrench size={14} strokeWidth={2.2} aria-hidden />
          </span>
          <div>
            <p className="text-[7.5px] font-extrabold uppercase tracking-[0.16em] text-[#98a5ab]">
              Skill board
            </p>
            <p className="text-[10.5px] font-extrabold text-[#60717a]">
              {totalSkills} tools · {skillGroups.length} areas
            </p>
          </div>
        </div>
      </header>

      <div className="mt-5 grid gap-4 lg:grid-cols-[0.72fr_1.28fr]">
        <div>
          <div
            role="group"
            className="grid gap-1.5 sm:grid-cols-3 lg:grid-cols-1"
            aria-label="Skill areas"
          >
            {skillGroups.map((group) => {
              const GroupIcon = group.icon;
              const active = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveId(group.id);
                    play("select");
                  }}
                  onPointerEnter={() => play("hover")}
                  className={`flex items-center gap-2.5 rounded-[10px] border p-2.5 text-left shadow-[inset_0_1px_0_#fff] transition ${
                    active
                      ? "border-[#74c4df] bg-[linear-gradient(180deg,#f6fdff,#e6f6fb)] shadow-[inset_0_1px_0_#fff,0_0_0_2px_rgba(85,196,229,.18)]"
                      : "border-[#cbd7dd] bg-white hover:border-[#a9d8e6]"
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-[8px] border ${
                      active
                        ? "border-[#a9d9e9] bg-white text-[#1e98c4]"
                        : "border-[#dbe5e9] bg-[#f5f8f9] text-[#82939b]"
                    }`}
                  >
                    <GroupIcon size={15} strokeWidth={2.2} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11.5px] font-extrabold text-[#57676f]">
                      {group.title}
                    </span>
                    <span className="block text-[8.5px] font-bold text-[#99a5ab]">
                      {group.skills.length} skills
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      active ? "bg-[#3cb6df]" : "bg-[#d4dfe4]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <WiiPanel
              title="Currently learning"
              icon={Sparkles}
              bodyClassName="p-4"
            >
              <div className="flex flex-wrap gap-1.5">
                {site.learning.map((item) => (
                  <TechTag key={item}>{item}</TechTag>
                ))}
              </div>
              <p className="mt-2.5 text-[10px] leading-relaxed text-[#849299]">
                Kept deliberately small. One thing at a time, built into
                something real.
              </p>
            </WiiPanel>
          </div>
        </div>

        <div className="min-w-0">
          <motion.div
            key={activeGroup.id}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <WiiPanel
              title={activeGroup.title}
              icon={ActiveIcon}
              action={
                <span className="rounded-full border border-[#d2e1e7] bg-white px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.12em] text-[#8b9ba2]">
                  {activeGroup.skills.length} skills
                </span>
              }
            >
              <p className="text-[11.5px] leading-relaxed text-[#708087]">
                {activeGroup.blurb}
              </p>
              <div className="mt-4 grid gap-x-5 gap-y-3.5 sm:grid-cols-2">
                {activeGroup.skills.map((skill) => (
                  <WiiMeter
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                  />
                ))}
              </div>
            </WiiPanel>
          </motion.div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <WiiPanel title="How I work" icon={Sparkles} bodyClassName="p-4">
              <p className="text-[11px] leading-relaxed text-[#6c7b83]">
                Start with the smallest version that can be real, then earn the
                complexity. I like short feedback loops, honest naming, and
                interfaces that explain themselves.
              </p>
            </WiiPanel>
            <WiiPanel title="The toolbox" icon={Wrench} bodyClassName="p-4">
              <div className="flex flex-wrap gap-1">
                {toolbox.map((tool) => (
                  <TechTag key={tool} className="text-[9.5px]">
                    {tool}
                  </TechTag>
                ))}
              </div>
            </WiiPanel>
          </div>
        </div>
      </div>
    </article>
  );
}
