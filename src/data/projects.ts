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
  /** Optional GitHub repo name under PROFILE.githubUsername for live enrichment. */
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
 * Curated placeholder projects matching the Stitch design.
 * Replace entries with real projects (and optional `githubRepo` slugs) when ready.
 */
export const PROJECTS: Project[] = [
  // 1. Live Projects
  {
    id: "agentflow-studio",
    title: "AgentFlow Studio",
    description:
      "Placeholder description for a live multi-agent workflow studio with visual state inspection and deterministic run replay.",
    category: "live",
    tags: ["LangGraph", "FastAPI", "React"],
    featured: true,
    isPlaceholder: true,
    previewVariant: "workflow",
    githubUrl: "https://github.com/SiddhantStark",
  },
  {
    id: "codegraph-rag",
    title: "CodeGraph RAG",
    description:
      "Placeholder description for an AST-aware semantic repository explorer combining dependency graphs and hybrid vector search.",
    category: "live",
    tags: ["TypeScript", "Next.js", "pgvector"],
    isPlaceholder: true,
    previewVariant: "graph",
    githubUrl: "https://github.com/SiddhantStark",
  },

  // 2. Ongoing Projects
  {
    id: "pulseeval-bench",
    title: "PulseEval Bench",
    description:
      "Placeholder description for an active evaluation harness tracking prompt regressions, latency percentiles, and tool-use accuracy.",
    category: "ongoing",
    tags: ["Python", "OpenTelemetry"],
    progress: 65,
    isPlaceholder: true,
    githubUrl: "https://github.com/SiddhantStark",
  },
  {
    id: "localvoice-note",
    title: "LocalVoice Note",
    description:
      "Placeholder description for an offline-first voice memo and structured summary companion built for local inference.",
    category: "ongoing",
    tags: ["Rust", "WebGPU"],
    progress: 40,
    isPlaceholder: true,
    githubUrl: "https://github.com/SiddhantStark",
  },

  // 3. Made for Fun
  {
    id: "anime-mood-matcher",
    title: "Anime Mood Matcher",
    description:
      "Placeholder weekend experiment pairing natural-language vibe prompts with curated watchlist suggestions.",
    category: "fun",
    tags: ["Embeddings", "Vite"],
    kindLabel: "Side Quest",
    icon: "sparkles",
    isPlaceholder: true,
    githubUrl: "https://github.com/SiddhantStark",
  },
  {
    id: "commit-haiku",
    title: "Commit Haiku",
    description:
      "Placeholder playful CLI hook that turns staged git diffs into concise three-line summaries for fun.",
    category: "fun",
    tags: ["Node.js", "CLI"],
    kindLabel: "CLI Toy",
    icon: "terminal",
    isPlaceholder: true,
    githubUrl: "https://github.com/SiddhantStark",
  },
  {
    id: "synth-orbit",
    title: "Synth Orbit",
    description:
      "Placeholder browser audio visualizer mapping ambient chords to calm concentric purple rings.",
    category: "fun",
    tags: ["Web Audio", "Canvas"],
    kindLabel: "Visual Sketch",
    icon: "music",
    isPlaceholder: true,
    githubUrl: "https://github.com/SiddhantStark",
  },

  // 4. College Projects (always last)
  {
    id: "campus-study-scheduler",
    title: "Campus Study Scheduler",
    description:
      "Placeholder summary for an academic coursework project exploring constraint-based timetable generation.",
    category: "college",
    tags: ["Python", "SQLite"],
    yearLabel: "Year Placeholder",
    isPlaceholder: true,
    githubUrl: "https://github.com/SiddhantStark",
  },
  {
    id: "vision-document-scanner",
    title: "Vision Document Scanner",
    description:
      "Placeholder summary for an undergraduate computer vision prototype for perspective correction and OCR.",
    category: "college",
    tags: ["OpenCV", "Python"],
    yearLabel: "Year Placeholder",
    isPlaceholder: true,
    githubUrl: "https://github.com/SiddhantStark",
  },
];

