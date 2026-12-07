import type { LucideIcon } from "lucide-react";

export type ArtStyle =
  | "miis"
  | "wordmark"
  | "broadcast"
  | "chat"
  | "glow"
  | "mines"
  | "diamonds"
  | "cork"
  | "metal";

export type ArtPattern = "none" | "stars" | "grid" | "dots" | "rays" | "pinstripe";

export interface ChannelArtConfig {
  style: ArtStyle;
  /** Background CSS value for the channel art. */
  bg: string;
  accent: string;
  ink: "light" | "dark";
  icon: LucideIcon;
  title: string;
  caption: string;
  wordmark?: string;
  pattern?: ArtPattern;
  swatches?: string[];
  /** Two short lines for the chat-style channel art. */
  lines?: string[];
  /** Supporting icons for collage-style channel art. */
  media?: LucideIcon[];
}

export type PreviewKind =
  | "showcase"
  | "canvas"
  | "mobile"
  | "monitor"
  | "swatches"
  | "terminal"
  | "gallery"
  | "game"
  | "chat";

export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string[];
  year: string;
  role: string;
  tech: string[];
  features: string[];
  github?: string;
  demo?: string;
  accent: string;
  preview: PreviewKind;
  channel: ChannelArtConfig;
}

export type ChannelKind = "about" | "project" | "skills" | "contact";

export interface Channel {
  id: string;
  kind: ChannelKind;
  title: string;
  subtitle: string;
  number: string;
  art: ChannelArtConfig;
  project?: Project;
}

export interface Skill {
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: LucideIcon;
  blurb: string;
  skills: Skill[];
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: LucideIcon;
}

export interface EducationEntry {
  school: string;
  degree: string;
  period: string;
  note: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  points: string[];
}
