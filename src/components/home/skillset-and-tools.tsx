import {
  Activity,
  Bot,
  Box,
  Cloud,
  Code2,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Layers,
  Leaf,
  Link2,
  Network,
  Send,
  Sparkles,
  Terminal,
  Triangle,
  Workflow,
  Zap,
} from "lucide-react";
import {
  SKILLSET_GROUPS,
  TOOLS_I_USE,
  type SkillItem,
} from "@/data/experience";

function SkillIcon({ iconKey }: { iconKey: string }) {
  const cls = "h-7 w-7 transition-transform duration-200 group-hover:scale-110";

  switch (iconKey) {
    case "python":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3c-3.5 0-4 1.5-4 3.2V8h4v1H6.5C4.6 9 3 10.3 3 12.5S4.6 16 6.5 16H8v-2.2C8 12 9.4 11 11.2 11h3.6c1.5 0 2.7-1.1 2.7-2.6V6.2C17.5 4.3 15.5 3 12 3Z" />
          <path d="M12 21c3.5 0 4-1.5 4-3.2V16h-4v-1h5.5c1.9 0 3.5-1.3 3.5-3.5S19.4 8 17.5 8H16v2.2c0 1.8-1.4 2.8-3.2 2.8H9.2c-1.5 0-2.7 1.1-2.7 2.6v2.2C6.5 19.7 8.5 21 12 21Z" />
          <circle cx="9.8" cy="5.8" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.2" cy="18.2" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "typescript":
      return (
        <span className="font-mono text-xl font-bold tracking-tight transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
          TS
        </span>
      );
    case "javascript":
      return (
        <span className="font-mono text-xl font-bold tracking-tight transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
          JS
        </span>
      );
    case "cpp":
      return (
        <span className="font-mono text-xl font-bold tracking-tight transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
          C++
        </span>
      );
    case "java":
      return (
        <span className="font-mono text-lg font-bold tracking-tight transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
          Java
        </span>
      );
    case "react":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 16V8l7.5 9.5" />
          <path d="M15 8v5" />
        </svg>
      );
    case "nodejs":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2L12 2.5Z" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </svg>
      );
    case "springboot":
      return <Leaf className={cls} aria-hidden="true" />;
    case "fastapi":
      return <Zap className={cls} aria-hidden="true" />;
    case "langchain":
      return <Link2 className={cls} aria-hidden="true" />;
    case "langgraph":
      return <Network className={cls} aria-hidden="true" />;
    case "postgresql":
      return <Database className={cls} aria-hidden="true" />;
    case "mongodb":
      return <Leaf className={cls} aria-hidden="true" />;
    case "qdrant":
      return <Layers className={cls} aria-hidden="true" />;
    case "redis":
      return <Zap className={cls} aria-hidden="true" />;
    case "firebase":
      return <Flame className={cls} aria-hidden="true" />;
    case "pinecone":
      return <Database className={cls} aria-hidden="true" />;
    case "vscode":
      return <Code2 className={cls} aria-hidden="true" />;
    case "git":
      return <GitBranch className={cls} aria-hidden="true" />;
    case "github":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case "gitlab":
      return <Flame className={cls} aria-hidden="true" />;
    case "azure-devops":
      return <Workflow className={cls} aria-hidden="true" />;
    case "docker":
      return <Box className={cls} aria-hidden="true" />;
    case "postman":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.453-.307-.307-.643-.643c4.389-4.376 5.18-4.418 5.996-3.753zm-4.863 4.861l4.44-4.44a.62.62 0 1 1 .847.903l-4.699 4.125-.588-.588zm.33.694l-1.1.238a.06.06 0 0 1-.067-.032.06.06 0 0 1 .01-.073l.645-.645.512.512zm-2.803-.459l1.172-1.172.879.878-1.979.426a.074.074 0 0 1-.085-.039.072.072 0 0 1 .013-.093zm-3.646 6.058a.076.076 0 0 1-.069-.083.077.077 0 0 1 .022-.046h.002l.946-.946 1.222 1.222-2.123-.147zm2.425-1.256a.228.228 0 0 0-.117.256l.203.865a.125.125 0 0 1-.211.117h-.003l-.934-.934-.294-.295 3.762-3.758 1.82-.393.874.874c-1.255 1.102-2.971 2.201-5.1 3.268zm5.279-3.428h-.002l-.839-.839 4.699-4.125a.952.952 0 0 0 .119-.127c-.148 1.345-2.029 3.245-3.977 5.091zm3.657-6.46l-.003-.002a1.822 1.822 0 0 1 2.459-2.684l-1.61 1.613a.119.119 0 0 0 0 .169l1.247 1.247a1.817 1.817 0 0 1-2.093-.343zm2.578 0a1.714 1.714 0 0 1-.271.218h-.001l-1.207-1.207 1.533-1.533c.661.72.637 1.832-.054 2.522zM18.855 6.05a.143.143 0 0 0-.053.157.416.416 0 0 1-.053.45.14.14 0 0 0 .023.197.141.141 0 0 0 .084.03.14.14 0 0 0 .106-.05.691.691 0 0 0 .087-.751.138.138 0 0 0-.194-.033z" />
        </svg>
      );
    case "aws":
      return <Cloud className={cls} aria-hidden="true" />;
    case "gcp":
      return <Cloud className={cls} aria-hidden="true" />;
    case "mlflow":
      return <Activity className={cls} aria-hidden="true" />;
    case "langfuse":
      return <Cpu className={cls} aria-hidden="true" />;
    case "claude":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" />
        </svg>
      );
    case "codex":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5a4.6 4.6 0 0 1 3.7 1.9 4.7 4.7 0 0 1 4.6 4.7c0 .6-.1 1.2-.3 1.7a4.6 4.6 0 0 1-1.9 8 4.6 4.6 0 0 1-7.4 1.3 4.6 4.6 0 0 1-6.5-4.2c0-.4.1-.9.2-1.3A4.6 4.6 0 0 1 6.7 6.3 4.6 4.6 0 0 1 12 2.5Z"
            fill="currentColor"
          />
          <path
            d="M8.4 9.6 10.6 12l-2.2 2.4M12.4 14.4h3.2"
            stroke="var(--surface)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "copilot-studio":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {/* Back-right panel */}
          <path
            d="M11 3.2c0-1.1 1-1.8 2-1.4l7.6 2.8c.9.3 1.4 1.2 1.4 2.1v8.8c0 1.1-1 1.8-2 1.4l-7.6-2.8c-.9-.3-1.4-1.2-1.4-2.1V3.2Z"
            fill="currentColor"
            fillOpacity="0.35"
          />
          {/* Middle panel */}
          <path
            d="M6.8 6c0-1.1 1-1.8 2-1.4l7.6 2.8c.9.3 1.4 1.2 1.4 2.1v8.8c0 1.1-1 1.8-2 1.4l-7.6-2.8c-.9-.3-1.4-1.2-1.4-2.1V6Z"
            fill="currentColor"
            fillOpacity="0.62"
          />
          {/* Front-left panel */}
          <path
            d="M2.6 8.8c0-1.1 1-1.8 2-1.4l7.6 2.8c.9.3 1.4 1.2 1.4 2.1v8.8c0 1.1-1 1.8-2 1.4L4 19.7c-.9-.3-1.4-1.2-1.4-2.1V8.8Z"
            fill="currentColor"
            fillOpacity="0.92"
          />
        </svg>
      );
    case "vercel":
      return <Triangle className={cls} aria-hidden="true" />;
    case "netlify":
      return <Terminal className={cls} aria-hidden="true" />;
    default:
      return <Code2 className={cls} aria-hidden="true" />;
  }
}

function SkillTile({ item }: { item: SkillItem }) {
  return (
    <div className="group flex flex-col items-center justify-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-accent">
      <div className="flex h-9 w-9 items-center justify-center text-foreground transition-colors duration-200 group-hover:text-accent dark:group-hover:text-lavender">
        <SkillIcon iconKey={item.iconKey} />
      </div>
      <span className="text-xs font-medium tracking-tight text-muted transition-colors duration-200 group-hover:text-foreground">
        {item.name}
      </span>
    </div>
  );
}

export function SkillsetAndTools() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="flex flex-col gap-10"
    >
      {/* Part 1: Professional Skillset (3 Subsections) */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2
            id="skills-heading"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Professional{" "}
            <span className="text-accent dark:text-lavender">Skillset</span>
          </h2>
          <p className="text-[15px] text-muted">
            Languages, frameworks, and databases I build with.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {SKILLSET_GROUPS.map((group) => (
            <div key={group.id} className="flex flex-col gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">
                {group.title}
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {group.items.map((item) => (
                  <SkillTile key={item.name} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part 2: Tools I Use */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            <span className="text-accent dark:text-lavender">Tools</span> I Use
          </h2>
          <p className="text-[15px] text-muted">
            Cloud, MLOps, AI coding assistants, and deployment platforms in my
            daily workflow.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {TOOLS_I_USE.map((tool) => (
            <SkillTile key={tool.name} item={tool} />
          ))}
        </div>
      </div>
    </section>
  );
}

