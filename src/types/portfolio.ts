import type { LucideIcon } from "lucide-react";

export type ArtStyle =
  | "miis"
  | "portrait"
  | "wordmark"
  | "broadcast"
  | "chat"
  | "glow"
  | "mines"
  | "diamonds"
  | "cork"
  | "metal"
  | "party"
  | "hexes";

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
  /**
   * Optional thumbnail (PNG, WebP or animated GIF) served from `public/`,
   * e.g. `/projects/tutormatch.gif`.
   */
  image?: string;
  /**
   * `"replace"` (default) swaps the drawn art for the image.
   * `"overlay"` keeps the drawn art and layers the image on top, so a
   * transparent or animated GIF can sit over the channel background.
   */
  imageLayer?: "replace" | "overlay";
  /**
   * Image sprites: animated characters for the "party" style (left to right)
   * or token icons for the "hexes" style (otter, dragon, hippo, fish, frog).
   */
  sprites?: string[];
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
  | "chat"
  | "dungeon";

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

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
  /** Optional gallery shown in place of the drawn preview. */
  screenshots?: ProjectScreenshot[];
  channel: ChannelArtConfig;
}

export type ChannelKind = "about" | "project" | "skills" | "contact" | "empty";

export interface Channel {
  id: string;
  kind: ChannelKind;
  title: string;
  subtitle: string;
  number: string;
  /** Empty channels have no art and cannot be opened. */
  art: ChannelArtConfig | null;
  project?: Project;
}

/** A channel with content: it renders art and can be launched. */
export type OpenableChannel = Channel & { art: ChannelArtConfig };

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
