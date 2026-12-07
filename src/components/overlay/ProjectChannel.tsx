"use client";

import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Info,
  Link2,
} from "lucide-react";

import { ChannelArt } from "@/components/channels/ChannelArt";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { ProjectPreview } from "@/components/overlay/ProjectPreview";
import { TechTag } from "@/components/ui/TechTag";
import { WiiButton } from "@/components/ui/WiiButton";
import { WiiPanel } from "@/components/ui/WiiPanel";
import { projectChannels } from "@/data/channels";
import { useSound } from "@/lib/sound";
import type { Channel, Project } from "@/types/portfolio";

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#9aa6ac]">
        {label}
      </dt>
      <dd className="mt-0.5 text-[11px] font-extrabold leading-tight text-[#5d6c74]">
        {value}
      </dd>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-[#edf1f3] pb-2 last:border-0 last:pb-0">
      <dt className="text-[10px] font-bold text-[#94a0a6]">{label}</dt>
      <dd className="text-right text-[10.5px] font-extrabold text-[#5d6c74]">
        {value}
      </dd>
    </div>
  );
}

interface ProjectChannelProps {
  channel: Channel;
  project: Project;
  onClose: () => void;
  onOpenChannel: (id: string) => void;
}

export function ProjectChannel({
  channel,
  project,
  onClose,
  onOpenChannel,
}: ProjectChannelProps) {
  const { play } = useSound();
  const total = projectChannels.length;
  const index = projectChannels.findIndex((item) => item.id === channel.id);
  const previous = total > 1 ? projectChannels[(index - 1 + total) % total] : null;
  const next = total > 1 ? projectChannels[(index + 1) % total] : null;
  // With a single other project, previous and next are the same channel.
  const neighbors = previous && next && previous.id === next.id ? [previous] : [previous, next];

  return (
    <article className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-9 lg:py-11">
      <div className="grid gap-6 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-9">
        <ProjectPreview project={project} />

        <div className="min-w-0">
          <p className="channel-eyebrow">
            Channel {channel.number} · {project.category}
          </p>
          <h2 className="mt-2 text-[clamp(30px,4.2vw,46px)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#3b4950]">
            {project.title}
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#61717a]">
            {project.tagline}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <TechTag key={tech}>{tech}</TechTag>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.github ? (
              <WiiButton
                variant="primary"
                icon={GithubIcon}
                href={project.github}
              >
                View source
              </WiiButton>
            ) : null}
            {project.demo ? (
              <WiiButton
                variant="silver"
                icon={ExternalLink}
                href={project.demo}
              >
                Live demo
              </WiiButton>
            ) : null}
            <WiiButton variant="ghost" icon={ArrowLeft} onClick={onClose}>
              Back to menu
            </WiiButton>
          </div>

          <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-[#d5dfe4] pt-4">
            <Meta label="Year" value={project.year} />
            <Meta label="Role" value={project.role} />
            <Meta
              label="Status"
              value={project.demo ? "Live" : "In the lab"}
            />
          </dl>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-[1.35fr_0.65fr]">
        <WiiPanel title="Overview" icon={FileText}>
          <div className="channel-prose text-[13px] leading-relaxed text-[#5a6870]">
            {project.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h4 className="mt-6 text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-[#8a979d]">
            What makes it tick
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.features.map((feature, featureIndex) => (
              <li key={feature} className="flex gap-2.5">
                <span className="mt-[2px] grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[#1c93bd] bg-[linear-gradient(180deg,#8edff3,#33b0da)] text-[9px] font-extrabold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.6)]">
                  {featureIndex + 1}
                </span>
                <span className="text-[12px] leading-relaxed text-[#5d6b73]">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </WiiPanel>

        <WiiPanel
          title="Channel details"
          icon={Info}
          className="h-fit lg:sticky lg:top-4"
        >
          <dl className="space-y-2.5">
            <DetailRow label="Released" value={project.year} />
            <DetailRow label="Role" value={project.role} />
            <DetailRow label="Category" value={project.category} />
            <DetailRow label="Stack" value={`${project.tech.length} tools`} />
            <DetailRow
              label="Live demo"
              value={project.demo ? "Public" : "Not public yet"}
            />
          </dl>

          <div className="mt-4 space-y-2">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer noopener"
                onPointerEnter={() => play("hover")}
                className="flex items-center gap-2 rounded-[7px] border border-[#c9d5da] bg-white px-2.5 py-2 text-[10.5px] font-extrabold text-[#5a6b74] shadow-[inset_0_1px_0_#fff] transition hover:border-[#7bcce5] hover:text-[#198db7]"
              >
                <GithubIcon size={13} aria-hidden />
                Repository
                <span className="ml-auto text-[9px] font-bold text-[#9aa6ab]">
                  GitHub
                </span>
                <ExternalLink size={11} aria-hidden />
              </a>
            ) : null}

            <div className="flex items-center gap-2 rounded-[7px] border border-[#d7e1e5] bg-[#f8fafb] px-2.5 py-2 text-[10.5px] font-bold text-[#849298]">
              <Link2 size={13} aria-hidden />
              {project.demo ? (
                <a href={project.demo} className="hover:text-[#198db7]">
                  Live demo
                </a>
              ) : (
                <>
                  Live demo
                  <span className="ml-auto text-[9px] text-[#a6b1b6]">
                    Not public yet
                  </span>
                </>
              )}
            </div>
          </div>
        </WiiPanel>
      </div>

      <nav
        aria-label="More project channels"
        className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:mt-8"
      >
        {neighbors.map((item, itemIndex) => {
          if (!item) return null;
          return (
          <button
            key={item.id}
            type="button"
            onPointerEnter={() => play("hover")}
            onClick={() => onOpenChannel(item.id)}
            className={`group flex items-center gap-2.5 rounded-[10px] border border-[#c8d4da] bg-white p-2 text-left shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(50,75,90,.07)] transition hover:-translate-y-[1px] hover:border-[#79cbe5] hover:shadow-[0_5px_12px_-6px_rgba(40,140,175,.4)] ${
              itemIndex === 1 ? "sm:flex-row-reverse sm:text-right" : ""
            }`}
          >
            <span className="relative h-10 w-[70px] shrink-0 overflow-hidden rounded-[4px] border border-[#b9c6cc]">
              <ChannelArt art={item.art} compact />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#9ba7ad]">
                {itemIndex === 0 ? "Previous channel" : "Next channel"}
              </span>
              <span className="block truncate text-[11.5px] font-extrabold text-[#5b6b73]">
                {item.title}
              </span>
            </span>
            {itemIndex === 0 ? (
              <ChevronLeft
                size={15}
                className="ml-auto shrink-0 text-[#9aacb4] transition group-hover:text-[#1f9ec9]"
                aria-hidden
              />
            ) : (
              <ChevronRight
                size={15}
                className="ml-auto shrink-0 text-[#9aacb4] transition group-hover:text-[#1f9ec9] sm:ml-0"
                aria-hidden
              />
            )}
          </button>
          );
        })}
      </nav>
    </article>
  );
}
