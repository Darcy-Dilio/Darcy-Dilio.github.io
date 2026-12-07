import { Code2, Database, Layers, Mail } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";

import type {
  EducationEntry,
  ExperienceEntry,
  SkillGroup,
  SocialLink,
} from "@/types/portfolio";

/**
 * Profile copy lives here. Everything below is sample portfolio content —
 * swap in your own details before shipping this site.
 */
export const site = {
  name: "Darcy Dilio",
  firstName: "Darcy",
  role: "Developer & design engineer",
  availability: "Open to new projects",
  email: "darcy.dilio@gmail.com",
  bio: [
    "I'm a developer who likes the part where a rough idea turns into something people can actually use. Most of my work sits between design and engineering: interface systems, realtime tools, and the small interaction details that make software feel considered.",
    "I studied computer science, learned most of the web by shipping things, and keep a running list of ideas I want to build for the fun of it. When I'm not at a keyboard, I'm probably making music or losing at my own Minesweeper clone.",
  ],
  quickFacts: [
    { label: "Focus", value: "Game Dev" },
    { label: "Based", value: "Remote" },
    { label: "Status", value: "Building" },
  ],
  education: [
    {
      school: "John Abbott College",
      degree: "Computer Science and Technologies",
      period: "2024 — 2026",
      note: "Coursework in software engineering, databases, and human–computer interaction. Most of what stuck came from building outside the syllabus.",
    },
  ] satisfies EducationEntry[],
  experience: [
    {
      company: "Independent",
      role: "Developer & designer",
      period: "2024 — Present",
      points: [
        "Design and build small web apps end to end, from the first sketch to the deploy.",
        "Maintain a handful of open-source utilities for interface work and local-first data.",
        "Work directly with people using the software, which is usually where the best bugs come from.",
      ],
    },
    {
      company: "Hackathon 2026",
      role: "Team developer",
      period: "2026",
      points: [
        "Built the Gemini-powered tutor assistant and the profile search flow behind it.",
        "Added a local recommendation fallback so the demo kept working without an API key.",
      ],
    },
    {
      company: "Minesweeper",
      role: "Solo game developer",
      period: "2026",
      points: [
        "Rebuilt Minesweeper in Godot to learn scene composition, signals and input handling properly.",
        "Kept the interesting parts hand-written — no generated code in the game logic.",
      ],
    },
  ] satisfies ExperienceEntry[],
  socials: [
    {
      label: "GitHub",
      handle: "@Darcy-Dilio",
      href: "https://github.com/Darcy-Dilio",
      icon: GithubIcon,
    },
    {
      label: "LinkedIn",
      handle: "in/darcy-dilio",
      href: "https://www.linkedin.com/in/darcy-dilio-b198a22b6/",
      icon: LinkedinIcon,
    },
    {
      label: "Email",
      handle: "hello@darcydilio.dev",
      href: "mailto:hello@darcydilio.dev",
      icon: Mail,
    },
  ] satisfies SocialLink[],
  currentFocus: [
    "Design systems",
    "Local-first software",
    "Realtime interfaces",
    "Game feel",
  ],
  learning: ["Rust", "WebGPU", "Distributed sync"],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    icon: Code2,
    blurb:
      "Interfaces that feel quick, read clearly, and survive a real design review.",
    skills: [
      { name: "React", level: 5 },
      { name: "TypeScript", level: 5 },
      { name: "Next.js", level: 4 },
      { name: "Tailwind CSS", level: 5 },
      { name: "Framer Motion", level: 4 },
      { name: "Accessibility", level: 4 },
    ],
  },
  {
    id: "backend",
    title: "Backend & data",
    icon: Database,
    blurb:
      "The unglamorous parts: schemas, sync, queues, and APIs that stay predictable.",
    skills: [
      { name: "Node.js", level: 4 },
      { name: "PostgreSQL", level: 3 },
      { name: "Prisma", level: 3 },
      { name: "REST & tRPC", level: 4 },
      { name: "Redis", level: 2 },
      { name: "Go", level: 2 },
    ],
  },
  {
    id: "craft",
    title: "Tools & craft",
    icon: Layers,
    blurb:
      "The toolkit around the code — where a project gets its shape and its polish.",
    skills: [
      { name: "Git", level: 5 },
      { name: "Figma", level: 4 },
      { name: "Playwright", level: 3 },
      { name: "Docker", level: 3 },
      { name: "Godot / GDScript", level: 3 },
      { name: "Web Audio", level: 3 },
    ],
  },
];

export const levelLabels = [
  "Curious",
  "Learning",
  "Comfortable",
  "Confident",
  "Deep",
] as const;

