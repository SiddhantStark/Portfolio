import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Music,
  Sparkles,
  Star,
  Terminal,
} from "lucide-react";
import type { Project, ProjectIconName } from "@/data/projects";
import { PlaceholderBadge } from "@/components/placeholder-badge";

interface ProjectCardProps {
  project: Project;
}

function TechChip({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <span
      className={
        compact
          ? "inline-flex items-center rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium text-accent-soft-fg"
          : "inline-flex items-center rounded-full border border-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-fg"
      }
    >
      {label}
    </span>
  );
}

function FunIcon({ name }: { name?: ProjectIconName }) {
  switch (name) {
    case "terminal":
      return <Terminal className="h-4 w-4" aria-hidden="true" />;
    case "music":
      return <Music className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Sparkles className="h-4 w-4" aria-hidden="true" />;
  }
}

function LivePreviewWireframe({
  variant = "workflow",
}: {
  variant?: "workflow" | "graph";
}) {
  return (
    <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-border bg-surface-elevated">
      {variant === "workflow" ? (
        <svg
          className="h-full w-full text-accent"
          viewBox="0 0 400 225"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <rect
            x="24"
            y="24"
            width="352"
            height="177"
            rx="10"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.25"
          />
          <line
            x1="24"
            y1="54"
            x2="376"
            y2="54"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <circle cx="44" cy="39" r="4" fill="currentColor" fillOpacity="0.45" />
          <circle cx="58" cy="39" r="4" fill="currentColor" fillOpacity="0.3" />
          <rect
            x="44"
            y="76"
            width="120"
            height="52"
            rx="8"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.25"
          />
          <rect
            x="190"
            y="76"
            width="166"
            height="22"
            rx="6"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <rect
            x="190"
            y="108"
            width="126"
            height="16"
            rx="5"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <path
            d="M164 102 H190"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <rect
            x="44"
            y="146"
            width="312"
            height="34"
            rx="8"
            fill="currentColor"
            fillOpacity="0.08"
          />
        </svg>
      ) : (
        <svg
          className="h-full w-full text-accent"
          viewBox="0 0 400 225"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <rect
            x="24"
            y="24"
            width="352"
            height="177"
            rx="10"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.25"
          />
          <circle
            cx="140"
            cy="112"
            r="42"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="1.25"
          />
          <circle cx="140" cy="112" r="14" fill="currentColor" fillOpacity="0.2" />
          <circle
            cx="244"
            cy="84"
            r="12"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.25"
          />
          <circle
            cx="268"
            cy="142"
            r="12"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.25"
          />
          <line
            x1="176"
            y1="98"
            x2="232"
            y2="86"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="1.25"
          />
          <line
            x1="176"
            y1="126"
            x2="256"
            y2="140"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="1.25"
          />
        </svg>
      )}
      <span className="absolute left-3 top-3 rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted">
        Screenshot Placeholder
      </span>
    </div>
  );
}

function GitHubMeta({ project }: { project: Project }) {
  if (!project.language && typeof project.stars !== "number") {
    return null;
  }

  return (
    <div className="flex items-center gap-3 font-mono text-xs text-muted tabular-nums">
      {project.language && <span>{project.language}</span>}
      {typeof project.stars === "number" && (
        <span className="inline-flex items-center gap-1">
          <Star className="h-3.5 w-3.5" aria-hidden="true" />
          {project.stars}
        </span>
      )}
    </div>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  if (project.category === "live") {
    return (
      <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent">
        <div className="flex flex-col gap-4">
          {project.image ? (
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-surface-elevated">
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <LivePreviewWireframe variant={project.previewVariant} />
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-medium text-foreground">
                <span
                  className="h-2 w-2 rounded-full bg-success"
                  aria-hidden="true"
                />
                Live
              </span>
              {project.featured && (
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-soft-fg">
                  Featured
                </span>
              )}
            </div>
            {project.isPlaceholder ? (
              <PlaceholderBadge />
            ) : (
              <GitHubMeta project={project} />
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <h3 className="text-lg font-semibold leading-snug text-foreground">
              {project.isPlaceholder ? `[Placeholder] ${project.title}` : project.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-muted">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechChip key={tag} label={tag} />
            ))}
          </div>
        </div>

        <footer className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-opacity duration-200 hover:opacity-90"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground opacity-75"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </span>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          )}
        </footer>
      </article>
    );
  }

  if (project.category === "ongoing") {
    const progress =
      typeof project.progress === "number"
        ? Math.max(0, Math.min(100, project.progress))
        : null;

    return (
      <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent">
        <div className="flex flex-col gap-4">
          {project.image ? (
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-surface-elevated">
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <LivePreviewWireframe variant={project.previewVariant} />
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-fg">
              In Progress
            </span>
            <span className="font-mono text-xs text-muted tabular-nums">
              {project.isPlaceholder
                ? `Placeholder${progress !== null ? ` · ${progress}%` : ""}`
                : progress !== null
                  ? `${progress}%`
                  : project.language ?? ""}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <h3 className="text-lg font-semibold leading-snug text-foreground">
              {project.isPlaceholder ? `[Placeholder] ${project.title}` : project.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-muted">
              {project.description}
            </p>
          </div>

          {progress !== null && (
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-surface-elevated"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={
                project.isPlaceholder
                  ? `Illustrative placeholder progress for ${project.title}`
                  : `Progress for ${project.title}`
              }
            >
              <div
                className="h-full rounded-full bg-accent transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechChip key={tag} label={tag} />
            ))}
          </div>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-sm text-xs font-medium text-accent hover:underline"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </footer>
      </article>
    );
  }

  if (project.category === "fun") {
    return (
      <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent dark:text-lavender">
              <FunIcon name={project.icon} />
            </span>
            {project.kindLabel && (
              <span className="font-mono text-xs text-muted">
                {project.kindLabel}
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold leading-snug text-foreground">
            {project.isPlaceholder ? `[Placeholder] ${project.title}` : project.title}
          </h3>
          <p className="text-[15px] leading-relaxed text-muted">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <TechChip key={tag} label={tag} />
            ))}
          </div>
        </div>

        <footer className="flex items-center justify-between gap-4 border-t border-border pt-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-sm text-xs font-medium text-accent hover:underline"
            >
              GitHub
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span />
          )}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm text-xs font-medium text-muted transition-colors hover:text-foreground"
            >
              Demo
            </a>
          ) : project.isPlaceholder ? (
            <span className="font-mono text-xs text-muted">Placeholder</span>
          ) : (
            <GitHubMeta project={project} />
          )}
        </footer>
      </article>
    );
  }

  // College Projects (compact layout at end)
  return (
    <article className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-border bg-surface p-4 transition-colors duration-200 hover:border-accent">
      <div className="flex flex-col gap-1.5">
        <header className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug text-foreground">
            {project.isPlaceholder ? `[Placeholder] ${project.title}` : project.title}
          </h3>
          {project.yearLabel && (
            <span className="shrink-0 font-mono text-xs text-muted tabular-nums">
              {project.yearLabel}
            </span>
          )}
        </header>
        <p className="text-[13px] leading-relaxed text-muted">
          {project.description}
        </p>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <TechChip key={tag} label={tag} compact />
          ))}
        </div>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-sm text-xs font-medium text-accent hover:underline"
          >
            Repository
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </footer>
    </article>
  );
}

