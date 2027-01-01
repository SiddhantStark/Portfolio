export type BlogTopic = "AI & Agents" | "Engineering" | "Tutorials" | "Notes";

export type BlogCoverVariant =
  | "orbital"
  | "nodes"
  | "window"
  | "code"
  | "rings"
  | "flow"
  | "lines";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  topic: BlogTopic;
  secondaryTopics?: BlogTopic[];
  readingTime: string;
  dateLabel: string;
  isPlaceholder?: boolean;
  featured?: boolean;
  coverVariant?: BlogCoverVariant;
};

export const BLOG_TOPICS: readonly ("All" | BlogTopic)[] = [
  "All",
  "AI & Agents",
  "Engineering",
  "Tutorials",
  "Notes",
] as const;

export const FEATURED_BLOG_POST: BlogPost = {
  slug: "designing-deterministic-loops-for-tool-using-agents",
  title: "Designing Deterministic Loops for Tool-Using Agents",
  excerpt:
    "Sample placeholder excerpt exploring how explicit state machines, typed tool contracts, and replayable checkpoints make agentic workflows predictable in production.",
  topic: "AI & Agents",
  secondaryTopics: ["Engineering"],
  readingTime: "8 min read",
  dateLabel: "Date Placeholder",
  isPlaceholder: true,
  featured: true,
  coverVariant: "orbital",
};

/**
 * Placeholder blog posts matching the Stitch design.
 * Replace with real published articles when supplied.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "tool-use-guardrails",
    title: "Tool-Use Guardrails",
    excerpt:
      "Placeholder excerpt on schema validation, retries, and safe fallbacks when agents invoke external APIs.",
    topic: "AI & Agents",
    readingTime: "6 min read",
    dateLabel: "Date Placeholder",
    isPlaceholder: true,
    coverVariant: "nodes",
  },
  {
    slug: "streaming-ui-patterns",
    title: "Streaming UI Patterns",
    excerpt:
      "Placeholder excerpt on rendering partial tokens, intermediate tool states, and cancellation cleanly in React.",
    topic: "Engineering",
    readingTime: "5 min read",
    dateLabel: "Date Placeholder",
    isPlaceholder: true,
    coverVariant: "window",
  },
  {
    slug: "hybrid-rag-with-pgvector",
    title: "Hybrid RAG with pgvector",
    excerpt:
      "Placeholder walkthrough combining dense embeddings, BM25 keyword scoring, and reciprocal rank fusion.",
    topic: "Tutorials",
    readingTime: "10 min read",
    dateLabel: "Date Placeholder",
    isPlaceholder: true,
    coverVariant: "code",
  },
  {
    slug: "reading-papers-faster",
    title: "Reading Papers Faster",
    excerpt:
      "Placeholder note on a three-pass method for skimming ML papers and turning findings into small prototypes.",
    topic: "Notes",
    readingTime: "4 min read",
    dateLabel: "Date Placeholder",
    isPlaceholder: true,
    coverVariant: "rings",
  },
  {
    slug: "agent-eval-datasets",
    title: "Agent Eval Datasets",
    excerpt:
      "Placeholder excerpt on building small, high-signal regression suites before scaling multi-step workflows.",
    topic: "AI & Agents",
    readingTime: "7 min read",
    dateLabel: "Date Placeholder",
    isPlaceholder: true,
    coverVariant: "flow",
  },
  {
    slug: "fastapi-background-queues",
    title: "FastAPI Background Queues",
    excerpt:
      "Placeholder excerpt on structuring long-running inference jobs with idempotency keys and status polling.",
    topic: "Engineering",
    readingTime: "6 min read",
    dateLabel: "Date Placeholder",
    isPlaceholder: true,
    coverVariant: "lines",
  },
  {
    slug: "local-inference-in-browser",
    title: "Local Inference in Browser",
    excerpt:
      "Placeholder tutorial on caching quantized model weights and running embeddings client-side with WebGPU.",
    topic: "Tutorials",
    readingTime: "9 min read",
    dateLabel: "Date Placeholder",
    isPlaceholder: true,
  },
  {
    slug: "why-simple-prompts-win",
    title: "Why Simple Prompts Win",
    excerpt:
      "Placeholder reflection on trimming overly clever system instructions in favor of clear examples and constraints.",
    topic: "Notes",
    readingTime: "3 min read",
    dateLabel: "Date Placeholder",
    isPlaceholder: true,
  },
];

export function getAllBlogPosts(): BlogPost[] {
  return [FEATURED_BLOG_POST, ...BLOG_POSTS];
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((post) => post.slug === slug);
}
