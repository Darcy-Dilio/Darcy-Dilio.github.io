"use client";

import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  Layers,
  Mail,
  Sparkles,
  Wrench,
} from "lucide-react";

import { MiiFace } from "@/components/ui/MiiFace";
import { WiiButton } from "@/components/ui/WiiButton";
import { WiiMeter } from "@/components/ui/WiiMeter";
import { WiiPanel } from "@/components/ui/WiiPanel";
import { skillGroups, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { useSound } from "@/lib/sound";
import type { Channel, Skill } from "@/types/portfolio";

const quickSkillNames = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
];

const allSkills = skillGroups.flatMap((group) => group.skills);
const quickSkills = quickSkillNames
  .map((name) => allSkills.find((skill) => skill.name === name))
  .filter((skill): skill is Skill => Boolean(skill));

export function AboutChannel({
  channel,
  onOpenChannel,
}: {
  channel: Channel;
  onOpenChannel: (id: string) => void;
}) {
  const { play } = useSound();

  return (
    <article className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-9 lg:py-10">
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <aside className="overflow-hidden rounded-[14px] border border-[#c4d0d6] bg-white shadow-[inset_0_1px_0_#fff,0_8px_22px_-16px_rgba(35,80,100,.45)]">
          <div
            className="relative overflow-hidden p-5"
            style={{
              background:
                "linear-gradient(170deg,#f0faff 0%,#dff3fb 46%,#c9e8f4 100%)",
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 30%, rgba(255,255,255,.9) 0 1px, transparent 1.4px)",
                backgroundSize: "17px 17px",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full border-[10px] border-white/50"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-8 -left-10 h-28 w-28 rounded-full border-[8px] border-white/40"
            />

            <div className="relative mx-auto h-32 w-32 rounded-full border-[5px] border-white bg-white shadow-[0_10px_24px_-10px_rgba(30,100,130,.5)] md:h-36 md:w-36">
              <div className="h-full w-full overflow-hidden rounded-full">
                <MiiFace variant={0} />
              </div>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-white/70 bg-[#2ba7d8] px-2 py-[2px] text-[7px] font-extrabold uppercase tracking-[0.16em] text-white shadow-sm">
                Mii
              </span>
            </div>

            <div className="relative mt-4 text-center">
              <h2 className="text-[23px] font-extrabold leading-none tracking-[-0.02em] text-[#3f5159]">
                {site.name}
              </h2>
              <p className="mt-1.5 text-[11px] font-bold text-[#698793]">
                {site.role}
              </p>
              <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#b9dfc9] bg-[#eefaf2] px-2.5 py-1 text-[8.5px] font-extrabold text-[#3c8a5d]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3fbb79] shadow-[0_0_0_2px_rgba(63,187,121,.15)]" />
                {site.availability}
              </span>
            </div>

            <div className="relative mt-4 flex justify-center gap-2">
              {site.socials.map((social) => {
                const SocialIcon = social.icon;
                const external = social.href.startsWith("http");
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer noopener" : undefined}
                    aria-label={social.label}
                    title={`${social.label} — ${social.handle}`}
                    onPointerEnter={() => play("hover")}
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/90 bg-white/85 text-[#67808a] shadow-[0_1px_2px_rgba(30,80,100,.16),inset_0_1px_0_#fff] transition hover:-translate-y-[1px] hover:text-[#1b9dcf]"
                  >
                    <SocialIcon size={14} strokeWidth={2.2} aria-hidden />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-[#e1e9ec] border-t border-[#d7e1e5] bg-[#fbfcfc] text-center">
            {site.quickFacts.map((fact) => (
              <div key={fact.label} className="px-2 py-2.5">
                <p className="text-[7px] font-extrabold uppercase tracking-[0.13em] text-[#a1adb2]">
                  {fact.label}
                </p>
                <p className="mt-0.5 text-[10.5px] font-extrabold text-[#63747c]">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </aside>

        <div className="min-w-0">
          <p className="channel-eyebrow">
            Channel {channel.number} · Profile
          </p>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#3c4a51]">
            Hey, I&apos;m {site.firstName}.
          </h2>
          <div className="mt-3 space-y-3 text-[13px] leading-relaxed text-[#5c6b73] md:text-[13.5px]">
            {site.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <WiiButton
              variant="primary"
              icon={Mail}
              href={`mailto:${site.email}`}
            >
              Say hello
            </WiiButton>
            <WiiButton
              variant="silver"
              icon={Wrench}
              onClick={() => onOpenChannel("skills")}
            >
              Open Skills
            </WiiButton>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-[0.95fr_1.05fr]">
            <WiiPanel
              title="Education"
              icon={GraduationCap}
              bodyClassName="p-4"
            >
              {site.education.map((entry) => (
                <div key={entry.degree}>
                  <p className="text-[12.5px] font-extrabold leading-snug text-[#506069]">
                    {entry.degree}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-bold text-[#839299]">
                    {entry.school}
                  </p>
                  <span className="mt-2 inline-flex rounded-full border border-[#d5e1e6] bg-[#f8fafb] px-2 py-0.5 text-[8.5px] font-extrabold text-[#8d9aa0]">
                    {entry.period}
                  </span>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-[#7a888f]">
                    {entry.note}
                  </p>
                </div>
              ))}
            </WiiPanel>

            <WiiPanel title="Quick skills" icon={Layers} bodyClassName="p-4">
              <div className="space-y-2.5">
                {quickSkills.map((skill) => (
                  <WiiMeter
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenChannel("skills")}
                onPointerEnter={() => play("hover")}
                className="mt-3 flex w-full items-center justify-between rounded-[6px] border border-[#d5e1e6] bg-[#f8fafb] px-2.5 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#7c8f98] transition hover:border-[#8fd2e7] hover:text-[#198db7]"
              >
                Full skill board
                <ArrowRight size={12} aria-hidden />
              </button>
            </WiiPanel>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
        <WiiPanel title="Experience" icon={Briefcase}>
          <ol className="relative space-y-5 border-l border-[#d8e2e7] pl-4">
            {site.experience.map((entry) => (
              <li key={`${entry.company}-${entry.period}`} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[21.5px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#44b9df] shadow-[0_0_0_1px_#b9dce8]"
                />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-[12.5px] font-extrabold leading-snug text-[#4a5a62]">
                      {entry.role}
                    </h4>
                    <p className="text-[10px] font-bold text-[#8b999f]">
                      {entry.company}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#d6e1e6] bg-white px-2 py-0.5 text-[8.5px] font-bold text-[#8c999f]">
                    {entry.period}
                  </span>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {entry.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-[11px] leading-relaxed text-[#65747c]"
                    >
                      <span
                        aria-hidden
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#8fd3e8]"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </WiiPanel>

        <div className="space-y-4">
          <WiiPanel title="Currently into" icon={Sparkles} bodyClassName="p-4">
            <div className="flex flex-wrap gap-1.5">
              {site.currentFocus.map((focus) => (
                <span
                  key={focus}
                  className="rounded-full border border-[#cfe0e7] bg-[#f4fafc] px-2.5 py-1 text-[9.5px] font-extrabold text-[#5f8392]"
                >
                  {focus}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#9aa7ad]">
              Learning next
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {site.learning.map((item) => (
                <span
                  key={item}
                  className={cn(
                    "rounded-full border border-[#e1d9ca] bg-[#fdf9f1] px-2.5 py-1 text-[9.5px] font-extrabold text-[#9b855f]",
                  )}
                >
                  {item}
                </span>
              ))}
            </div>
          </WiiPanel>

          <div className="rounded-[12px] border border-[#cbd7dd] bg-[linear-gradient(180deg,#fdfefe,#eff4f6)] p-4 shadow-[inset_0_1px_0_#fff]">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#8f9da3]">
              The short version
            </p>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#6b7a82]">
              A developer who likes the seams between design and engineering.
              Happiest with a small team, a real problem, and enough time to
              make the details feel right.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
