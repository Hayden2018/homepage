export interface NavSection {
  id: string;
  index: string;
  label: string;
  shortLabel: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  current?: boolean;
  kind: "work" | "education";
  highlights: string[];
  tech: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface HobbyItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: "music" | "grid" | "camera";
}

export const NAV_SECTIONS: NavSection[] = [
  { id: "about", index: "00", label: "About", shortLabel: "About" },
  { id: "experience", index: "01", label: "Experience", shortLabel: "Work" },
  { id: "projects", index: "02", label: "Projects", shortLabel: "Projects" },
  { id: "skills", index: "03", label: "Skills", shortLabel: "Skills" },
  { id: "beyond-code", index: "04", label: "Beyond Code", shortLabel: "Photos" },
  { id: "contact", index: "05", label: "Contact", shortLabel: "Contact" },
];

export const PROFILE = {
  name: "Hayden Chiu",
  headline: "Senior Full-Stack & Applied AI Software Engineer",
  location: "Hong Kong",
  domain: "https://www.hayden.life",
  email: "yikhei123@gmail.com",
  linkedin: "https://www.linkedin.com/in/hayden-chiu-163626172/",
  github: "https://github.com/Hayden2018",
  educationShort: "MSc in Big Data Technology & BSc in Computer Science, HKUST",
  portraitWebp: "/images/portrait.webp",
  portraitJpg: "/images/portrait.jpg",
  bioParagraphs: [
    "I'm a software engineer in Hong Kong with 5+ years of full-stack experience across Robert Bosch, YOHO Hong Kong, and Deloitte Digital, backed by an MSc in Big Data Technology and a BSc in Computer Science from HKUST.",
    "I focus on production web applications with complex business logic—built with React, Next.js, TypeScript, Node.js, FastAPI, and PostgreSQL—alongside practical applied AI and MCP integrations that eliminate real manual work.",
  ],
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "bosch",
    role: "Senior Software Developer",
    organization: "Robert Bosch",
    period: "February 2025 – Present",
    current: true,
    kind: "work",
    highlights: [
      "Developing internal full-stack web applications streamlining mobility purchasing processes.",
      "Drove adoption of MCP Apps architecture to unify existing purchasing applications into a cohesive interface, replacing brittle custom JSON UI proposals.",
      "Applying practical AI workflow automation to reduce repetitive manual purchasing tasks.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Python", "FastAPI", "MCP Apps", "SQL"],
  },
  {
    id: "yoho",
    role: "Senior Web Developer",
    organization: "YOHO Hong Kong",
    period: "April 2023 – February 2025",
    kind: "work",
    highlights: [
      "Led maintenance and feature development of the merchant console powering third-party sellers on one of Hong Kong's leading e-commerce platforms.",
      "Spearheaded the integration of Generative AI capabilities into the YOHO platform.",
    ],
    tech: ["React", "Node.js", "Express", "MySQL", "Generative AI"],
  },
  {
    id: "deloitte",
    role: "Analyst",
    organization: "Deloitte Digital",
    period: "July 2021 – April 2023",
    kind: "work",
    highlights: [
      "Served as technical consultant on enterprise ServiceNow implementations centered on HR service delivery workflows.",
      "Collaborated across client and technical stakeholders to deliver streamlined end-to-end enterprise workflows.",
    ],
    tech: ["ServiceNow", "JavaScript", "Enterprise Workflows"],
  },
  {
    id: "hkust",
    role: "MSc in Big Data Technology · BSc in Computer Science",
    organization: "The Hong Kong University of Science and Technology (HKUST)",
    period: "Education",
    kind: "education",
    highlights: [
      "Undergraduate computer science foundation and postgraduate specialization in big data technology, machine learning, data mining, and computer vision.",
      "Completed UROP research on satellite road segmentation and deep image super-resolution.",
    ],
    tech: ["Computer Science", "Big Data Technology", "Machine Learning", "Computer Vision"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend & Web",
    description: "Responsive interfaces, component systems, and state architecture.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS", "Redux / Jotai"],
  },
  {
    id: "backend",
    title: "Backend & Data",
    description: "Typed APIs, relational data modeling, and cloud static/media delivery.",
    items: [
      "Node.js",
      "Express",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "MySQL",
      "Prisma",
      "Docker",
      "AWS (S3 / CloudFront)",
    ],
  },
  {
    id: "applied-ai",
    title: "Applied AI & Agentic Systems",
    description: "Practical LLM interfaces, tool calling, and structured protocol apps.",
    items: [
      "MCP / MCP Apps",
      "LLM Streaming & Tool Calling",
      "OpenAI / Gemini APIs",
      "Applied Workflow Automation",
    ],
  },
  {
    id: "ml-platforms",
    title: "ML & Other Platforms",
    description: "Deep learning experiments, desktop tools, extensions, and mobile.",
    items: [
      "PyTorch",
      "scikit-learn",
      "MediaPipe",
      "Electron",
      "Chrome Extensions",
      "Android (Java)",
      "ServiceNow",
    ],
  },
];

export const HOBBIES: HobbyItem[] = [
  {
    id: "piano",
    title: "Piano",
    subtitle: "Classical Repertoire",
    description: "Playing classical repertoire at the keyboard, with Mozart as a favorite composer.",
    icon: "music",
  },
  {
    id: "go",
    title: "Go · 圍棋",
    subtitle: "Amateur 1-dan",
    description: "Amateur 1-dan player—AlphaGo originally sparked my interest in machine learning.",
    icon: "grid",
  },
  {
    id: "photography",
    title: "Photography & Birding",
    subtitle: "Sony A7V",
    description: "Shooting street, landscape, and wildlife/bird photography with a Sony A7V.",
    icon: "camera",
  },
];
