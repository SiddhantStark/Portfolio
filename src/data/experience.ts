export type ExperienceArea = {
  heading: string;
  bullets: string[];
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  isPlaceholder?: boolean;
  areas: ExperienceArea[];
  techStack: string[];
};

export type SkillItem = {
  name: string;
  iconKey: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  items: SkillItem[];
};

/**
 * Professional Experience timeline data for the Home page.
 * Replace placeholder roles, dates, and impact bullets with verified details when ready.
 */
export const PROFESSIONAL_EXPERIENCE: ExperienceItem[] = [
  {
    id: "fortive-india",
    company: "Fortive India",
    role: "[Role Placeholder]",
    period: "[Dates Placeholder]",
    location: "Bengaluru, India",
    isPlaceholder: true,
    areas: [
      {
        heading: "AI & AGENTIC SYSTEMS",
        bullets: [
          "[Placeholder] Design and ship AI-powered products, agentic workflows, and LLM evaluation pipelines.",
          "[Placeholder] Collaborate across engineering teams to turn emerging AI research into reliable production features.",
        ],
      },
      {
        heading: "PLATFORM ENGINEERING",
        bullets: [
          "[Placeholder] Build scalable full-stack services, APIs, and observability tooling supporting core workflows.",
        ],
      },
    ],
    techStack: ["Python", "LangChain", "LangGraph", "FastAPI", "TypeScript", "AWS"],
  },
  {
    id: "ascendion",
    company: "Ascendion",
    role: "Associate Engineer",
    period: "Nov 2024 – Oct 2026",
    location: "Bengaluru, India",
    areas: [
      {
        heading: "AI AGENTS & AGENTIC WORKFLOWS",
        bullets: [
          "Developed AI agents and automated workflows using the company's internal Agentic AI platform and Claude Code, reducing manual engineering tasks from 4 hours to 1 hour and improving task execution efficiency by 75%.",
          "Built AI-assisted workflows for generating unit tests, reusable Angular components, and automated code reviews, improving code quality, maintainability, and adherence to the DRY principle.",
          "Utilized AI agents and Claude Code to refactor UI code by replacing hardcoded color values with centralized theme tokens, enabling scalable dark mode support and consistent design system adoption.",
          "Developed an AI agent integrated with the Azure DevOps MCP server to trigger CI/CD pipelines through natural language, streamlining deployment workflows and reducing manual effort.",
          "Built a retrieval-augmented generation (RAG) agent using Microsoft Copilot Studio, integrating SharePoint as knowledge sources and deploying it to Microsoft Teams for team-wide use.",
          "Developed and deployed features such as MCP Server integration, artifact approval workflows, and agent/workflow execution pipelines through Azure DevOps CI/CD.",
        ],
      },
    ],
    techStack: [
      "Angular",
      "Spring Boot",
      "Azure DevOps",
      "Docker",
      "AI Agents",
      "Copilot Studio",
    ],
  },
];

export const SKILLSET_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: [
      { name: "Python", iconKey: "python" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "Java", iconKey: "java" },
      { name: "C++", iconKey: "cpp" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    items: [
      { name: "React", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Spring Boot", iconKey: "springboot" },
      { name: "FastAPI", iconKey: "fastapi" },
      { name: "LangChain", iconKey: "langchain" },
      { name: "LangGraph", iconKey: "langgraph" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    items: [
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Qdrant", iconKey: "qdrant" },
      { name: "Redis", iconKey: "redis" },
      { name: "Firebase", iconKey: "firebase" },
      { name: "Pinecone", iconKey: "pinecone" },
    ],
  },
];

export const TOOLS_I_USE: SkillItem[] = [
  { name: "VS Code", iconKey: "vscode" },
  { name: "Git", iconKey: "git" },
  { name: "GitHub", iconKey: "github" },
  { name: "GitLab", iconKey: "gitlab" },
  { name: "Azure DevOps", iconKey: "azure-devops" },
  { name: "Docker", iconKey: "docker" },
  { name: "Postman", iconKey: "postman" },
  { name: "AWS", iconKey: "aws" },
  { name: "GCP", iconKey: "gcp" },
  { name: "MLflow", iconKey: "mlflow" },
  { name: "Langfuse", iconKey: "langfuse" },
  { name: "Claude", iconKey: "claude" },
  { name: "Codex", iconKey: "codex" },
  { name: "Microsoft Copilot Studio", iconKey: "copilot-studio" },
  { name: "Vercel", iconKey: "vercel" },
  { name: "Netlify", iconKey: "netlify" },
];

