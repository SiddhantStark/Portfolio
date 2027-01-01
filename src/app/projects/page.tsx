import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { enrichProjectsWithGitHub, fetchGitHubRepos } from "@/lib/github";
import { ProjectsBrowser } from "@/components/projects/projects-browser";

export const metadata: Metadata = {
  title: `Projects — ${PROFILE.name}`,
  description:
    "Selected live projects, ongoing builds, side experiments, and college work by Siddhant Prasad.",
};

export default async function ProjectsPage() {
  const hasLinkedRepos = PROJECTS.some((project) => Boolean(project.githubRepo));
  const repos = hasLinkedRepos
    ? await fetchGitHubRepos(PROFILE.githubUsername)
    : [];
  const projects = enrichProjectsWithGitHub(PROJECTS, repos);

  const placeholderCount = projects.filter((p) => p.isPlaceholder).length;
  const countBadgeLabel =
    placeholderCount === projects.length
      ? `${projects.length} Placeholder Projects`
      : `${projects.length} Projects`;

  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-12 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
      {/* Page Introduction */}
      <section
        aria-labelledby="projects-page-heading"
        className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="relative z-10 flex flex-col gap-4 lg:col-span-9">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-medium uppercase tracking-widest text-accent dark:text-lavender">
                Selected Work
              </span>
              <span className="rounded-full border border-border bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-medium text-accent-soft-fg tabular-nums">
                {countBadgeLabel}
              </span>
            </div>

            <h1
              id="projects-page-heading"
              className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
            >
              Projects
            </h1>

            <p className="max-w-prose text-base leading-relaxed text-muted sm:text-[17px]">
              A collection of products, experiments, and ideas I’ve brought to
              life.
            </p>
          </div>

          {/* Subtle Decorative Violet Geometric Mark */}
          <div
            className="pointer-events-none hidden select-none items-center justify-end lg:col-span-3 lg:flex"
            aria-hidden="true"
          >
            <svg
              className="h-40 w-40 text-accent"
              viewBox="0 0 180 180"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <radialGradient
                  id="projectsHeaderGlow"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop
                    offset="0%"
                    stopColor="currentColor"
                    stopOpacity="0.18"
                  />
                  <stop
                    offset="70%"
                    stopColor="currentColor"
                    stopOpacity="0.05"
                  />
                  <stop
                    offset="100%"
                    stopColor="currentColor"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>
              <circle cx="90" cy="90" r="80" fill="url(#projectsHeaderGlow)" />
              <rect
                x="38"
                y="38"
                width="104"
                height="104"
                rx="20"
                stroke="currentColor"
                strokeOpacity="0.3"
                strokeWidth="1.25"
              />
              <rect
                x="56"
                y="56"
                width="68"
                height="68"
                rx="14"
                transform="rotate(15 90 90)"
                stroke="currentColor"
                strokeOpacity="0.4"
                strokeWidth="1.25"
              />
              <circle
                cx="90"
                cy="90"
                r="18"
                stroke="currentColor"
                strokeOpacity="0.42"
                strokeWidth="1.5"
              />
              <circle
                cx="90"
                cy="90"
                r="6"
                fill="currentColor"
                fillOpacity="0.9"
              />
              <circle
                cx="142"
                cy="48"
                r="3.5"
                fill="currentColor"
                fillOpacity="0.8"
              />
              <circle
                cx="38"
                cy="132"
                r="3"
                fill="currentColor"
                fillOpacity="0.65"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Interactive Filter & Ordered Project Sections */}
      <ProjectsBrowser projects={projects} />
    </div>
  );
}

