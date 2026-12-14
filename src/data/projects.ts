export type ProjectCategory = "All" | "Full-Stack & AI" | "Apps & Extensions" | "ML";

export interface ProjectScreenshot {
  id: string;
  label: string;
  caption: string;
  /**
   * Drop an optimized screenshot into `public/images/projects/...` and set `src`
   * to its public path (e.g. `"/images/projects/dayarc-today.webp"`).
   * Leave `null` to render a styled device-frame placeholder.
   */
  src: string | null;
  suggestedPath: string;
  frame: "browser" | "desktop" | "mobile";
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "store" | "live" | "releases";
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  categories: Exclude<ProjectCategory, "All">[];
  featured?: boolean;
  flagship?: boolean;
  statusBadge?: string;
  metricBadge?: string;
  highlights: string[];
  tech: string[];
  links: ProjectLink[];
  youtubeEmbedUrl?: string;
  screenshots?: ProjectScreenshot[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack & AI",
  "Apps & Extensions",
  "ML",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "dayarc",
    title: "DayArc",
    tagline: "Personal AI-assisted journaling & long-term memory-graph web app.",
    summary:
      "A private full-stack personal workspace combining structured daily journaling, customizable templates, goal tracking, and a model-maintained long-term memory graph with streaming multi-model AI tool calls.",
    categories: ["Full-Stack & AI"],
    featured: true,
    flagship: true,
    statusBadge: "Agentic AI Web App",
    highlights: [
      "Daily journaling workspace with customizable entry templates, goal tracking, and full-text search.",
      "Multi-model AI streaming over NDJSON with structured tool calls that maintain a long-term personal memory graph.",
      "Image gallery backed by AWS S3 and installable PWA support for seamless desktop and mobile capture.",
    ],
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Jotai",
      "Tailwind CSS",
      "AWS S3",
      "OpenRouter / Gemini",
    ],
    links: [],
    screenshots: [
      {
        id: "dayarc-landing",
        label: "Landing Page",
        caption: "Conversational journaling overview and product workflow.",
        src: "/images/projects/dayarc-landing.webp",
        suggestedPath: "public/images/projects/dayarc-landing.webp",
        frame: "browser",
      },
      {
        id: "dayarc-workspace",
        label: "Daily Workspace",
        caption: "Live AI chat alongside structured mood tracking, reflection sections, and photo uploads.",
        src: "/images/projects/dayarc-workspace.webp",
        suggestedPath: "public/images/projects/dayarc-workspace.webp",
        frame: "browser",
      },
    ],
  },
  {
    id: "poe-com-resizer",
    title: "Poe.com Resizer",
    tagline: "Chrome extension for interactively resizing the desktop chat workspace on Poe.com.",
    summary:
      "Built to solve cramped, fixed-width desktop chat columns on Poe.com. Adopted organically on the Chrome Web Store by over 1,000 active users, alongside a sibling extension for Gemini.",
    categories: ["Apps & Extensions"],
    featured: true,
    statusBadge: "Browser Extension",
    metricBadge: "1,000+ active users",
    highlights: [
      "Adds smooth, persistent interactive width controls to the Poe.com desktop conversation pane.",
      "Organic adoption by 1,000+ active users on the Chrome Web Store with Manifest V3 architecture.",
      "Extended the same ergonomic pattern to build sibling extension gemini-resizer.",
    ],
    tech: ["JavaScript", "Chrome Extension (MV3)", "CSS"],
    links: [
      {
        label: "Chrome Web Store",
        href: "https://chrome.google.com/webstore/detail/poecom-resizer/pkkdjnobfambcickbmbmpgejnelalmjo",
        kind: "store",
      },
      {
        label: "GitHub",
        href: "https://github.com/Hayden2018/poe-com-resizer",
        kind: "github",
      },
      {
        label: "gemini-resizer",
        href: "https://github.com/Hayden2018/gemini-resizer",
        kind: "github",
      },
    ],
    youtubeEmbedUrl: "https://www.youtube.com/embed/Kub4ABrePYs",
  },
  {
    id: "split-with-claim",
    title: "Split With Claim",
    tagline: "Multi-currency group expense and receipt-claiming web app.",
    summary:
      "Simplifies group travel and dining splits by letting participants claim individual line items from shared receipts, handling multi-currency conversion, rounding settlements, and budgets cleanly.",
    categories: ["Full-Stack & AI"],
    featured: true,
    statusBadge: "Web App",
    highlights: [
      "Item-level receipt claiming so group members only pay for what they actually ordered.",
      "Multi-currency conversion, deterministic settlement rounding, and per-trip budget tracking.",
      "S3-backed receipt storage with end-to-end Zod-validated Next.js API routes and PostgreSQL.",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "AWS S3", "Zod"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hayden2018/split-with-claim",
        kind: "github",
      },
    ],
  },
  {
    id: "dialogcraft",
    title: "Dialogcraft",
    tagline: "Cross-platform Electron desktop client for OpenAI-compatible APIs.",
    summary:
      "A desktop power-user chat workbench giving full control over model hyperparameters, message history editing, and streaming across any OpenAI-compatible endpoint.",
    categories: ["Apps & Extensions", "Full-Stack & AI"],
    statusBadge: "Desktop App",
    highlights: [
      "Fine-grained per-conversation model parameter controls (temperature, system prompts, and tokens).",
      "Full message-history editing and branching with live streaming responses.",
      "Automatic conversation naming and cross-platform desktop packaging via Electron.",
    ],
    tech: ["Electron", "TypeScript", "React", "OpenAI API"],
    links: [
      {
        label: "Live Site",
        href: "https://dialogcraft.hayden.life",
        kind: "live",
      },
      {
        label: "GitHub",
        href: "https://github.com/Hayden2018/dialogcraft",
        kind: "github",
      },
      {
        label: "Releases",
        href: "https://github.com/Hayden2018/dialogcraft/releases",
        kind: "releases",
      },
    ],
  },
  {
    id: "toy-captcha-solver",
    title: "Toy Captcha Solver",
    tagline: "Hand-built PyTorch CNN with autoencoder regularization and synthetic-to-real transfer learning.",
    summary:
      "An end-to-end deep learning pipeline built from scratch to crack 5-character CAPTCHAs under extreme data scarcity (~700 manually labeled real samples), combining synthetic pretraining with autoencoder regularization.",
    categories: ["ML"],
    statusBadge: "Computer Vision",
    highlights: [
      "Custom preprocessing pipeline for background and interfering line reduction.",
      "On-the-fly synthetic CAPTCHA generator paired with autoencoder reconstruction regularization.",
      "Synthetic-to-real transfer fine-tuning lifted full 5-character exact-match accuracy from <20% (naive) to 58.0% (88.6% per character).",
    ],
    tech: ["Python", "PyTorch", "NumPy", "Pillow"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hayden2018/toy-captcha-solver",
        kind: "github",
      },
    ],
  },
  {
    id: "music-flip",
    title: "Music Flip",
    tagline: "Hands-free Android sheet-music PDF page turner controlled by facial gestures.",
    summary:
      "Built for pianists who need to turn sheet-music pages mid-performance without lifting their hands from the keys—using real-time facial landmark tracking and lightweight on-device classification.",
    categories: ["ML", "Apps & Extensions"],
    statusBadge: "Android + Computer Vision",
    highlights: [
      "Real-time facial geometry extraction via MediaPipe 3D face-mesh landmarks on Android.",
      "Custom Linear SVM blink/nod gesture classifier tuned for low false positives during performance.",
      "Native Android PDF renderer delivering crisp, low-latency page turns.",
    ],
    tech: ["Android", "Java", "MediaPipe", "SVM", "PDF Renderer"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hayden2018/music-flip",
        kind: "github",
      },
    ],
  },
  {
    id: "dsh-plugins",
    title: "DSH Plugins",
    tagline: "Personal collections of plugins for DeepSeek Harness (DSH).",
    summary:
      "A suite of seven DeepSeek Harness (DSH) plugins designed to give AI agents persistent structured memory and reliable browser automation. As well as other practical utility functions on the harness itself.",
    categories: ["Full-Stack & AI"],
    statusBadge: "Agent Tooling",
    highlights: [
      "Knowledge graph tools with an interactive Cytoscape.js graph viewer backend by SQLite.",
      "Playwright browser automation plugin with compact ARIA snapshot targeting and session hygiene.",
      "Designed for clean, token-efficient agent integration for local agentic workflows.",
    ],
    tech: ["TypeScript", "Deep", "SQLite", "Cytoscape.js", "Playwright"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hayden2018/dsh-plugins",
        kind: "github",
      },
    ],
  },
];
