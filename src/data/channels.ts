import { Mail, User, Wrench } from "lucide-react";

import type { Channel, OpenableChannel } from "@/types/portfolio";

import { projects } from "./projects";

const pad = (value: number) => String(value).padStart(2, "0");

/** The Wii Menu grid is 4 x 3; whatever is left over stays empty. */
const GRID_SLOTS = 12;

const aboutArt = {
  style: "portrait" as const,
  bg: "linear-gradient(160deg,#fdf7eb 0%,#f7e9d2 58%,#f0dcc0 100%)",
  accent: "#c47a3d",
  ink: "dark" as const,
  icon: User,
  title: "About Me",
  caption: "Mii Channel",
  pattern: "dots" as const,
  /** The waving Mii stands in for the drawn portraits inside the tile art. */
  image: "/projects/Darcy-mii-wave.gif",
};

const skillsArt = {
  style: "wordmark" as const,
  bg: "linear-gradient(180deg,#ffffff 0%,#eef8fc 55%,#dff2f9 100%)",
  accent: "#0d7fae",
  ink: "dark" as const,
  icon: Wrench,
  title: "Skills",
  caption: "Toolbox",
  wordmark: "skills",
  pattern: "dots" as const,
};

const contactArt = {
  style: "metal" as const,
  bg: "linear-gradient(180deg,#fbfcfd 0%,#e8edf0 52%,#d3dde1 100%)",
  accent: "#41545e",
  ink: "dark" as const,
  icon: Mail,
  title: "Contact",
  caption: "Message Board",
  pattern: "pinstripe" as const,
};

const filledChannels: Channel[] = [
  {
    id: "about",
    kind: "about",
    title: "About Me",
    subtitle: "Profile, education & experience",
    number: "01",
    art: aboutArt,
  },
  ...projects.map((project, index) => ({
    id: project.id,
    kind: "project" as const,
    title: project.title,
    subtitle: project.category,
    number: pad(index + 2),
    art: project.channel,
    project,
  })),
  {
    id: "skills",
    kind: "skills",
    title: "Skills",
    subtitle: "Tools of the trade",
    number: pad(projects.length + 2),
    art: skillsArt,
  },
  {
    id: "contact",
    kind: "contact",
    title: "Contact",
    subtitle: "Send a message",
    number: pad(projects.length + 3),
    art: contactArt,
  },
];

const emptyChannels: Channel[] = Array.from(
  { length: Math.max(0, GRID_SLOTS - filledChannels.length) },
  (_, index) => ({
    id: `empty-${index + 1}`,
    kind: "empty" as const,
    title: "Empty channel",
    subtitle: "",
    number: pad(filledChannels.length + index + 1),
    art: null,
  }),
);

export const channels: Channel[] = [...filledChannels, ...emptyChannels];

export function isOpenableChannel(
  channel: Channel,
): channel is OpenableChannel {
  return channel.art !== null;
}

export const projectChannels = channels.filter(
  (
    channel,
  ): channel is OpenableChannel & {
    project: NonNullable<Channel["project"]>;
  } =>
    channel.kind === "project" &&
    isOpenableChannel(channel) &&
    Boolean(channel.project),
);
