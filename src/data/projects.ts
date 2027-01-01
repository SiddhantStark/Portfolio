export type ProjectCategory = "live" | "ongoing" | "fun" | "college";

export type ProjectIconName = "sparkles" | "terminal" | "music";

export type Project = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  featured?: boolean;
  isPlaceholder?: boolean;
  /** GitHub repo name under PROFILE.githubUsername for live enrichment. */
  githubRepo?: string;
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  /** Optional wireframe style for live project screenshot placeholders. */
  previewVariant?: "workflow" | "graph";
  /** Optional progress percentage (0-100) for ongoing projects. */
  progress?: number;
  /** Short category eyebrow for Made for Fun cards. */
  kindLabel?: string;
  icon?: ProjectIconName;
  /** Optional year or academic term label for College projects. */
  yearLabel?: string;
  /** Populated dynamically from GitHub API when available. */
  language?: string | null;
  stars?: number | null;
};

export type ProjectCategoryMeta = {
  id: ProjectCategory;
  filterLabel: string;
  heading: string;
  description: string;
};

/**
 * Required category order from REQUIREMENTS.md:
 * 1. Live Projects
 * 2. Ongoing Projects
 * 3. Made for Fun
 * 4. College Projects (always final)
 */
export const PROJECT_CATEGORIES: ProjectCategoryMeta[] = [
  {
    id: "live",
    filterLabel: "Live",
    heading: "Live Projects",
    description: "Projects you can explore and use today.",
  },
  {
    id: "ongoing",
    filterLabel: "Ongoing",
    heading: "Ongoing Projects",
    description: "Things I’m actively building and improving.",
  },
  {
    id: "fun",
    filterLabel: "For Fun",
    heading: "Made for Fun",
    description: "Experiments, side quests, and ideas built out of curiosity.",
  },
  {
    id: "college",
    filterLabel: "College",
    heading: "College Projects",
    description: "Projects and experiments from my time in college.",
  },
];

/**
 * Curated projects backed by Siddhant's real GitHub repositories (@SiddhantStark).
 * Live metadata (language, stars, URLs) is enriched dynamically via fetchGitHubRepos.
 */
export const PROJECTS: Project[] = [
  // 1. Live Projects
  {
    id: "bnbloom",
    title: "BnBloom",
    description:
      "Full-stack hotel booking platform built with React 19, TypeScript, and shadcn/ui, paired with a Spring Boot backend.",
    category: "live",
    tags: ["TypeScript", "React 19", "shadcn/ui", "Spring Boot"],
    featured: true,
    image: "/images/projects/Bnbloom.webp",
    previewVariant: "workflow",
    githubRepo: "BnBloom",
    githubUrl: "https://github.com/SiddhantStark/BnBloom",
    liveUrl: "https://bnbloom.netlify.app/",
  },
  {
    id: "summerizer",
    title: "Summerizer",
    description:
      "AI article summarizer powered by OpenAI's GPT model, built with React, Redux Toolkit, Tailwind CSS, and Vite.",
    category: "live",
    tags: ["React", "Redux Toolkit", "Tailwind CSS", "OpenAI"],
    featured: true,
    image: "/images/projects/Summarizer.webp",
    previewVariant: "graph",
    githubRepo: "Summerizer",
    githubUrl: "https://github.com/SiddhantStark/Summerizer",
    liveUrl: "https://summerizer2001.netlify.app/",
  },

  // 2. Ongoing Projects
  {
    id: "luma",
    title: "Luma",
    description: "An AI-powered education platform currently in active development.",
    category: "ongoing",
    tags: ["AI", "EdTech"],
    featured: true,
    image: "/images/projects/Luma.webp",
    previewVariant: "workflow",
    githubRepo: "Luma",
    githubUrl: "https://github.com/SiddhantStark/Luma",
  },
  {
    id: "ultron",
    title: "U.L.T.R.O.N",
    description:
      "Universal Language, Task, and Resource Orchestration Node.",
    category: "ongoing",
    tags: ["AI", "Orchestration"],
    previewVariant: "graph",
    githubRepo: "U.L.T.R.O.N",
    githubUrl: "https://github.com/SiddhantStark/U.L.T.R.O.N",
  },

  // 3. Made for Fun
  {
    id: "doomsday",
    title: "Doomsday",
    description: "Doomsday Ticket Monitor bot on Telegram built with Python.",
    category: "fun",
    tags: ["Python", "Telegram Bot"],
    kindLabel: "Automation Bot",
    icon: "terminal",
    githubRepo: "Doomsday",
    githubUrl: "https://github.com/SiddhantStark/Doomsday",
  },
  {
    id: "echo-ensemble",
    title: "EchoEnsemble",
    description:
      "Personal web music player crafted with vanilla HTML, CSS, and JavaScript.",
    category: "fun",
    tags: ["HTML", "CSS", "JavaScript"],
    kindLabel: "Audio Player",
    icon: "music",
    githubRepo: "EchoEnsemble",
    githubUrl: "https://github.com/SiddhantStark/EchoEnsemble",
    liveUrl: "https://echoensemble.netlify.app/",
  },
  {
    id: "snapgram",
    title: "SnapGram",
    description:
      "Social media application experiment built with TypeScript, React, Appwrite, and Tailwind CSS.",
    category: "fun",
    tags: ["TypeScript", "React", "Appwrite", "Tailwind CSS"],
    kindLabel: "Side Quest",
    icon: "sparkles",
    githubRepo: "SnapGram",
    githubUrl: "https://github.com/SiddhantStark/SnapGram",
  },

  // 4. College Projects (always last)
  {
    id: "promptify",
    title: "Promptify",
    description:
      "A platform to discover and share high-impact AI prompts designed to boost everyday productivity.",
    category: "college",
    tags: ["Next.js", "React", "JavaScript"],
    yearLabel: "2023",
    githubRepo: "Promptify",
    githubUrl: "https://github.com/SiddhantStark/Promptify",
    liveUrl: "https://promptify3000.vercel.app/",
  },
  {
    id: "easy-task-tracker",
    title: "Easy Task Tracker",
    description:
      "A clean front-end task tracking application built with Angular and TypeScript.",
    category: "college",
    tags: ["Angular", "TypeScript"],
    yearLabel: "2024",
    githubRepo: "Easy-Task-Tracker",
    githubUrl: "https://github.com/SiddhantStark/Easy-Task-Tracker",
    liveUrl: "https://easytasktracker.netlify.app/",
  },
  {
    id: "stack-overflow-clone",
    title: "Stack Overflow Clone",
    description:
      "Full-stack MERN Q&A application with authentication, Redux state management, and RESTful Express/MongoDB backend.",
    category: "college",
    tags: ["MongoDB", "Express", "React", "Node.js", "Redux"],
    yearLabel: "2023",
    githubRepo: "Stack-Overflow-Clone",
    githubUrl: "https://github.com/SiddhantStark/Stack-Overflow-Clone",
    liveUrl: "https://stack-overflow-clone3000.netlify.app/",
  },
  {
    id: "meetups-planner",
    title: "Meetups Planner",
    description:
      "Full-stack meetups planning web application built with Next.js, React, and MongoDB.",
    category: "college",
    tags: ["Next.js", "React", "MongoDB"],
    yearLabel: "2023",
    githubRepo: "Meetups-Planner",
    githubUrl: "https://github.com/SiddhantStark/Meetups-Planner",
    liveUrl: "https://meetups-planner.vercel.app/",
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    description:
      "React application for tracking and visualizing annual and monthly personal expenses.",
    category: "college",
    tags: ["React", "JavaScript"],
    yearLabel: "2023",
    githubRepo: "Expense_Tracker",
    githubUrl: "https://github.com/SiddhantStark/Expense_Tracker",
    liveUrl: "https://expense-tracker-3000.netlify.app/",
  },
];
