import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Film, Sparkles, Tv } from "lucide-react";
import { CURRENTLY_DATA } from "@/data/about";
import { PROFILE } from "@/data/profile";
import { PlaceholderBadge } from "@/components/placeholder-badge";

export const metadata: Metadata = {
  title: `Currently — ${PROFILE.name}`,
  description:
    "A live snapshot of what Siddhant Prasad is currently learning, watching, and focusing on.",
};

export default function CurrentlyPage() {
  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-12 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
      {/* Page Introduction */}
      <section
        aria-labelledby="currently-page-heading"
        className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium uppercase tracking-widest text-accent dark:text-lavender">
              Right Now
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-accent-soft/80 px-3 py-1 text-xs font-medium text-accent dark:text-lavender">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Live snapshot
            </span>
          </div>

          <h1
            id="currently-page-heading"
            className="lavender-shine-text w-fit text-3xl font-bold tracking-tight sm:text-5xl"
          >
            Currently
          </h1>

          <p className="max-w-prose text-base leading-relaxed text-muted sm:text-[17px]">
            A snapshot of what I’m learning, watching, and focusing on lately.
          </p>
        </div>
      </section>

      {/* Learning + Watching */}
      <section
        aria-label="Currently learning and watching"
        className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
      >
        {/* Learning */}
        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-semibold text-foreground">Learning</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-fg">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent dark:bg-lavender"
                aria-hidden="true"
              />
              In progress
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {CURRENTLY_DATA.learning.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-dashed border-border-strong bg-surface-elevated px-3.5 py-1.5 font-mono text-xs text-foreground"
              >
                {topic}
              </span>
            ))}
          </div>

          <p className="text-xs text-muted">
            Editable in <code className="font-mono">src/data/about.ts</code>.
          </p>
        </div>

        {/* Watching */}
        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-semibold text-foreground">Watching</h2>
            <Tv
              className="h-5 w-5 text-accent dark:text-lavender"
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* TV Series */}
            <article className="flex flex-col gap-3 rounded-xl border border-border bg-surface-elevated p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-soft-fg">
                  TV Series
                </span>
                <PlaceholderBadge />
              </div>
              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-border-strong bg-surface p-4 text-center">
                <Film
                  className="h-5 w-5 text-accent dark:text-lavender"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-muted">
                  Poster Placeholder
                </span>
              </div>
              <h3 className="text-base font-semibold text-foreground">
                {CURRENTLY_DATA.watching.tvSeries.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted">
                {CURRENTLY_DATA.watching.tvSeries.note}
              </p>
            </article>

            {/* Anime */}
            <article className="flex flex-col gap-3 rounded-xl border border-border bg-surface-elevated p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-soft-fg">
                  Anime
                </span>
                <PlaceholderBadge />
              </div>
              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-border-strong bg-surface p-4 text-center">
                <Sparkles
                  className="h-5 w-5 text-accent dark:text-lavender"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-muted">
                  Poster Placeholder
                </span>
              </div>
              <h3 className="text-base font-semibold text-foreground">
                {CURRENTLY_DATA.watching.anime.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted">
                {CURRENTLY_DATA.watching.anime.note}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Life Lately */}
      <section
        aria-labelledby="life-lately-heading"
        className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="life-lately-heading"
            className="font-about-gym text-2xl font-bold text-foreground sm:text-3xl"
          >
            Life lately
          </h2>
          <PlaceholderBadge label="Editable Note" />
        </div>
        <p className="font-about-gym max-w-prose text-lg leading-relaxed text-muted sm:text-xl">
          {CURRENTLY_DATA.lifeLately}
        </p>
      </section>

      {/* Quick Links */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface-elevated/60 p-6">
        <p className="text-sm text-muted">
          Want the full story, journey timeline, and contact links?
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            About Me
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Explore Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

