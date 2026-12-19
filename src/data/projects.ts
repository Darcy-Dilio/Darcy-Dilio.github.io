import { Bomb, GraduationCap, Hexagon, Swords } from "lucide-react";

import type { Project } from "@/types/portfolio";

/**
 * Project content lives here. Each entry becomes its own Wii channel; the
 * remaining slots in the menu stay empty, grey and unclickable.
 *
 * To use a screenshot or animated GIF as the channel thumbnail, drop the file
 * in `public/projects/` and add `image: "/projects/your-file.gif"` to that
 * project's `channel` art. It replaces the drawn art at every size (the
 * `chat` and `portrait` layouts place the image themselves instead).
 *
 * For a transparent (or animated) GIF that should sit on top of the channel
 * art instead, add `imageLayer: "overlay"` next to it.
 */
export const projects: Project[] = [
  {
    id: "tutormatch",
    title: "TutorMatch",
    category: "AI tool · Hackathon",
    tagline:
      "A hackathon-built tutor finder with a Gemini assistant that explains every match.",
    description: [
      "TutorMatch started as a weekend hackathon brief: help students find the right tutor without scrolling through a directory. The result pairs a focused search flow with a chat assistant that can reason about what a student actually needs.",
      "When the Gemini API is available, the assistant ranks tutors and explains its reasoning. When it isn't, a local recommendation strategy takes over, so the demo never turns into an error screen.",
    ],
    year: "2026",
    role: "Team developer",
    tech: ["TypeScript", "React", "Node.js", "Gemini API"],
    features: [
      "A chat assistant that matches students by subject, availability and learning style.",
      "A local fallback recommender that keeps the flow working without an API key.",
      "Tutor profiles and filters that read like a conversation, not a spreadsheet.",
    ],
    github: "https://github.com/Darcy-Dilio/Hackathon2026",
    accent: "#4a63d8",
    preview: "chat",
    screenshots: [
      {
        src: "/projects/Darcy-mii-tutor.gif",
        caption: "Key art",
      },
      {
        src: "/projects/tutormatch-home.webp",
        caption: "Home · available slots",
      },
      {
        src: "/projects/tutormatch-find.webp",
        caption: "Find a Tutor · browse tutors",
      },
      {
        src: "/projects/tutormatch-chat.webp",
        caption: "Recommender chat · AI picks",
      },
      {
        src: "/projects/tutormatch-signup.webp",
        caption: "Create account · student or tutor",
      },
    ],
    channel: {
      style: "chat",
      bg: "linear-gradient(155deg,#f3f5ff 0%,#e5e9ff 52%,#d3ddff 100%)",
      accent: "#4a63d8",
      ink: "dark",
      icon: GraduationCap,
      title: "TutorMatch",
      caption: "AI Tutor Finder",
      pattern: "dots",
      image: "/projects/Darcy-mii-tutor.gif",
      lines: [
        "Need a calc tutor for finals week.",
        "Found 3 matches — Priya is free tonight.",
      ],
    },
  },
  {
    id: "minesweeper",
    title: "Minesweeper",
    category: "Game · Godot",
    tagline:
      "A hand-built Godot remake of Minesweeper, made to learn the engine properly.",
    description: [
      "A small, deliberate project: rebuild a game everyone knows and use it to learn Godot's scene system, signals and input handling. No generated code, no autopilot — just a board that has to feel right.",
      "The rules are classic, the details are not. First click is always safe, chording works the way you expect, and the board scales cleanly from a quick coffee break to an expert grid.",
    ],
    year: "2026",
    role: "Solo developer",
    tech: ["Godot 4", "GDScript"],
    features: [
      "First-click safety, flags and chording that behave exactly as they should.",
      "A timer, a reset smiley and difficulty boards tuned for actual play.",
      "Built from scratch — the interesting parts are hand-written, not generated.",
    ],
    github: "https://github.com/Darcy-Dilio/Minesweeper",
    accent: "#1f6d7e",
    preview: "game",
    channel: {
      style: "mines",
      bg: "linear-gradient(155deg,#e7f4f7 0%,#cfe7ec 55%,#b1d6df 100%)",
      accent: "#1f6d7e",
      ink: "dark",
      icon: Bomb,
      title: "Minesweeper",
      caption: "Godot Remake",
      pattern: "none",
      image: "/projects/Darcy_Mii_Bomb_v2.gif",
    },
  },
  {
    id: "kotlins-keep",
    title: "Stack n' Slash: Kotlin's Keep",
    category: "Game · Android / Kotlin",
    tagline:
      "A card-based dungeon crawler for Android, built with Kotlin and Jetpack Compose from the classic Scoundrel rules.",
    description: [
      "Kotlin's Keep turns the card game Scoundrel into a mobile roguelite. Each room deals four cards — monsters, weapons, potions and shields — and every choice changes your health, gear and run.",
      "The app pairs the game loop with Firebase Authentication and Cloud Firestore, so accounts, relics and shop upgrades stay in sync. An interactive tutorial and a settings/about screen help new players get started.",
    ],
    year: "2026",
    role: "Team developer",
    tech: ["Kotlin", "Jetpack Compose", "Firebase Auth", "Cloud Firestore"],
    features: [
      "Turn-based dungeon rooms where monsters, weapons, potions and shields share the same hand.",
      "Relics with passive effects, an in-game shop and characters like the Ranger with unique abilities.",
      "Firebase Authentication and Cloud Firestore keep accounts and game data in sync.",
      "An interactive tutorial plus a settings and about screen for new players.",
    ],
    github: "https://github.com/MatthewBuzzetti/Fulleringer-Co",
    accent: "#c9892b",
    preview: "dungeon",
    screenshots: [
      {
        src: "/projects/kotlins-keep-logo.webp",
        caption: "Key art",
      },
      {
        src: "/projects/kotlins-keep-adventure.webp",
        caption: "Adventure · pick relics",
      },
      {
        src: "/projects/kotlins-keep-gameplay.webp",
        caption: "Gameplay · dungeon room",
      },
      {
        src: "/projects/kotlins-keep-shop.webp",
        caption: "Shop · relics and upgrades",
      },
      {
        src: "/projects/kotlins-keep-about.webp",
        caption: "About Us · the team",
      },
    ],
    channel: {
      style: "party",
      bg: "linear-gradient(160deg,#30221a 0%,#1b1310 55%,#0b0807 100%)",
      accent: "#d99a2b",
      ink: "light",
      icon: Swords,
      title: "Stack n' Slash",
      caption: "Kotlin's Keep",
      pattern: "none",
      sprites: [
        "/projects/Matthew_kotlin.gif",
        "/projects/Darcy_kotlin.gif",
        "/projects/Alex_kotlin.gif",
        "/projects/Sean_kotlin.gif",
        "/projects/Islam_kotlin.gif",
      ],
    },
  },
  {
    id: "hex-and-hoards",
    title: "Hex & Hoards",
    category: "Game · Godot",
    tagline:
      "A turn-based hex strategy game where stacked tokens and pattern cards decide each fight.",
    description: [
      "Hex & Hoards is a turn-based strategy game built in Godot 4.7 with Dylan Massouras. Both sides share one hex board, one token bag and one deck, and take turns placing tokens to build patterns.",
      "Only the top token on each hex counts. Match the colours and shapes on a scoring card to deal damage before the CPU uses the same board against you. Each creature token also has an ability, from moving neighbours to swapping tokens across the board.",
    ],
    year: "2026",
    role: "Team developer",
    tech: ["Godot 4.7", "GDScript"],
    features: [
      "A shared hex board where up to three tokens stack on each tile and only the top token counts.",
      "Creature tokens with abilities: move close, move far, swap, extra token and activate adjacent.",
      "Pattern cards that score matching colours and shapes, including rotations and reflections.",
      "A CPU opponent plus turn management, creature portraits, dialogue and combat.",
    ],
    github: "https://github.com/DylanMassouras/Hex-and-Hoards",
    accent: "#c99a3a",
    preview: "game",
    screenshots: [
      {
        src: "/projects/hex-and-hoards-title.webp",
        caption: "Title screen · Hex & Hoards",
      },
      {
        src: "/projects/hex-and-hoards-how-to-play.webp",
        caption: "How to play · rules and token abilities",
      },
      {
        src: "/projects/hex-and-hoards-gameplay.webp",
        caption: "Gameplay · tokens on the hex board",
      },
      {
        src: "/projects/hex-and-hoards-match.webp",
        caption: "Mid-match · CPU reply and damaged rival",
      },
    ],
    channel: {
      style: "hexes",
      bg: "linear-gradient(160deg,#254a2c 0%,#183320 52%,#0c1b11 100%)",
      accent: "#e0b24a",
      ink: "light",
      icon: Hexagon,
      title: "Hex & Hoards",
      caption: "",
      pattern: "none",
      sprites: [
        "/projects/dylan-hex&hoard.gif",
        "/projects/darcy-hex-and-hoards.gif",
      ],
    },
  },
];
