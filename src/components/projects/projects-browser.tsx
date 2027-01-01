"use client";

import * as React from "react";
import {
  PROJECT_CATEGORIES,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { cn } from "@/lib/utils";

type FilterValue = "all" | ProjectCategory;

interface ProjectsBrowserProps {
  projects: Project[];
}

export function ProjectsBrowser({ projects }: ProjectsBrowserProps) {
  const [activeFilter, setActiveFilter] = React.useState<FilterValue>("all");

  const visibleCategories =
    activeFilter === "all"
      ? PROJECT_CATEGORIES
      : PROJECT_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const visibleCount =
    activeFilter === "all"
      ? projects.length
      : projects.filter((p) => p.category === activeFilter).length;

  const activeCategoryMeta = PROJECT_CATEGORIES.find(
    (cat) => cat.id === activeFilter
  );

  const statusText =
    activeFilter === "all"
      ? `Showing all ${PROJECT_CATEGORIES.length} categories`
      : `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"} in ${activeCategoryMeta?.heading ?? ""}`;

  const filters: { value: FilterValue; label: string }[] = [
    { value: "all", label: "All" },
    ...PROJECT_CATEGORIES.map((cat) => ({
      value: cat.id as FilterValue,
      label: cat.filterLabel,
    })),
  ];

  return (
    <div className="flex flex-col gap-12 sm:gap-14">
      {/* Category Filters */}
      <section aria-label="Filter projects by category">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Project category filters"
            className="no-scrollbar flex max-w-full items-center gap-2 overflow-x-auto pb-1"
          >
            {filters.map((filter) => {
              const isSelected = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  aria-pressed={isSelected}
                  className={cn(
                    "whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200",
                    isSelected
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border bg-surface text-muted hover:border-accent hover:text-foreground"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <span
            aria-live="polite"
            className="font-mono text-xs text-muted tabular-nums"
          >
            {statusText}
          </span>
        </div>
      </section>

      {/* Ordered Project Sections */}
      <div className="flex flex-col gap-14">
        {visibleCategories.map((category) => {
          const sectionProjects = projects.filter(
            (project) => project.category === category.id
          );

          const gridClass =
            category.id === "fun"
              ? "grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch"
              : category.id === "college"
                ? "grid grid-cols-1 gap-4 md:grid-cols-2 items-stretch"
                : "grid grid-cols-1 gap-6 md:grid-cols-2 items-stretch";

          return (
            <section
              key={category.id}
              id={`${category.id}-projects`}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {category.heading}
                </h2>
                <p className="text-[15px] text-muted">{category.description}</p>
              </div>

              {sectionProjects.length > 0 ? (
                <div className={gridClass}>
                  {sectionProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-border bg-surface/60 p-6 text-sm text-muted">
                  No projects listed in {category.heading} yet.
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

