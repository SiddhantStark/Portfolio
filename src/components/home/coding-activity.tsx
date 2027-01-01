"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/profile";
import { PlaceholderBadge } from "@/components/placeholder-badge";
import { cn } from "@/lib/utils";

type RangeOption = "3m" | "6m" | "1y";

const RANGE_OPTIONS: { value: RangeOption; label: string }[] = [
  { value: "3m", label: "3M" },
  { value: "6m", label: "6M" },
  { value: "1y", label: "1Y" },
];

function PlaceholderHeatmap() {
  const cols = 16;
  const rows = 5;
  return (
    <div
      className="grid gap-1.5 overflow-hidden rounded-xl border border-dashed border-border bg-surface-elevated/60 p-3"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {Array.from({ length: cols * rows }).map((_, idx) => (
        <span
          key={idx}
          className="aspect-square rounded-[3px] bg-accent/10 dark:bg-accent/15"
        />
      ))}
    </div>
  );
}

export function CodingActivity() {
  const [range, setRange] = React.useState<RangeOption>("6m");
  const github = SOCIAL_LINKS.find((link) => link.label === "GitHub");
  const leetcode = SOCIAL_LINKS.find((link) => link.label === "LeetCode");

  return (
    <section
      id="coding-activity"
      aria-labelledby="coding-activity-heading"
      className="flex flex-col gap-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2
            id="coding-activity-heading"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Coding Activity
          </h2>
          <p className="text-[15px] text-muted">
            A look at what I’ve been building and solving lately.
          </p>
        </div>

        <div
          role="group"
          aria-label="Coding activity time range"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1"
        >
          {RANGE_OPTIONS.map((option) => {
            const active = range === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setRange(option.value)}
                aria-pressed={active}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted hover:text-foreground"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* GitHub Activity Card */}
        <article className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <h3 className="text-base font-semibold text-foreground">
                GitHub Contributions
              </h3>
              <span className="font-mono text-xs text-muted">
                @{github?.handle.replace("@", "") ?? "SiddhantStark"} · {range.toUpperCase()}
              </span>
            </div>
            <PlaceholderBadge label="Live feed pending" />
          </div>

          <PlaceholderHeatmap />

          <div className="flex items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted">
            <span>Connect live GitHub contributions API to populate.</span>
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-medium text-accent hover:underline dark:text-lavender"
              >
                Profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </article>

        {/* LeetCode Activity Card */}
        <article className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <h3 className="text-base font-semibold text-foreground">
                LeetCode Activity
              </h3>
              <span className="font-mono text-xs text-muted">
                {leetcode?.handle ?? "The_Batman_Who_Codes"} · {range.toUpperCase()}
              </span>
            </div>
            <PlaceholderBadge label="Live feed pending" />
          </div>

          <PlaceholderHeatmap />

          <div className="flex items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted">
            <span>Connect live LeetCode stats endpoint to populate.</span>
            {leetcode && (
              <a
                href={leetcode.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-medium text-accent hover:underline dark:text-lavender"
              >
                Profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

