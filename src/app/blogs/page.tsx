import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { BLOG_POSTS, FEATURED_BLOG_POST } from "@/data/blogs";
import { PROFILE } from "@/data/profile";
import { BlogCover } from "@/components/blogs/blog-cover";
import { BlogsBrowser } from "@/components/blogs/blogs-browser";

export const metadata: Metadata = {
  title: `Blog — ${PROFILE.name}`,
  description:
    "Thoughts on AI, agentic systems, software engineering, and what Siddhant Prasad is learning along the way.",
};

export default function BlogsPage() {
  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-12 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
      {/* Page Introduction */}
      <section
        aria-labelledby="blog-page-heading"
        className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="relative z-10 flex flex-col gap-4 lg:col-span-9">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-medium uppercase tracking-widest text-accent dark:text-lavender">
                Notes &amp; Ideas
              </span>
              <span className="rounded-full border border-border bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-medium text-accent-soft-fg">
                Placeholder Archive
              </span>
            </div>

            <h1
              id="blog-page-heading"
              className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
            >
              The Blog
            </h1>

            <p className="max-w-prose text-base leading-relaxed text-muted sm:text-[17px]">
              Thoughts on AI, agentic systems, software, and the things I’m
              learning along the way.
            </p>
          </div>

          {/* Understated Violet Writing / Ideas Illustration */}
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
                <radialGradient id="blogHeaderGlow" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    stopColor="currentColor"
                    stopOpacity="0.16"
                  />
                  <stop
                    offset="70%"
                    stopColor="currentColor"
                    stopOpacity="0.04"
                  />
                  <stop
                    offset="100%"
                    stopColor="currentColor"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>
              <circle cx="90" cy="90" r="80" fill="url(#blogHeaderGlow)" />
              <rect
                x="44"
                y="34"
                width="92"
                height="112"
                rx="14"
                stroke="currentColor"
                strokeOpacity="0.28"
                strokeWidth="1.25"
              />
              <line
                x1="62"
                y1="62"
                x2="118"
                y2="62"
                stroke="currentColor"
                strokeOpacity="0.38"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="62"
                y1="80"
                x2="110"
                y2="80"
                stroke="currentColor"
                strokeOpacity="0.28"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="62"
                y1="98"
                x2="96"
                y2="98"
                stroke="currentColor"
                strokeOpacity="0.24"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M114 102L134 122L120 132L106 118L114 102Z"
                stroke="currentColor"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <circle
                cx="136"
                cy="46"
                r="3.5"
                fill="currentColor"
                fillOpacity="0.8"
              />
              <circle
                cx="42"
                cy="134"
                r="3"
                fill="currentColor"
                fillOpacity="0.6"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section
        aria-labelledby="featured-article-heading"
        className="flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-4">
          <h2
            id="featured-article-heading"
            className="text-xl font-semibold text-foreground"
          >
            Featured Article
          </h2>
          {FEATURED_BLOG_POST.isPlaceholder && (
            <span className="font-mono text-xs text-muted">
              Sample Placeholder
            </span>
          )}
        </div>

        <article className="rounded-2xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent lg:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <BlogCover variant="orbital" featured />
            </div>

            <div className="flex flex-col gap-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-medium text-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-accent dark:text-lavender" aria-hidden="true" />
                  Featured
                </span>
                <span className="inline-flex items-center rounded-full border border-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-fg">
                  {FEATURED_BLOG_POST.topic}
                </span>
                {FEATURED_BLOG_POST.secondaryTopics?.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center rounded-full border border-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-fg"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                  {FEATURED_BLOG_POST.isPlaceholder
                    ? `[Placeholder] ${FEATURED_BLOG_POST.title}`
                    : FEATURED_BLOG_POST.title}
                </h3>
                <p className="max-w-prose text-base leading-relaxed text-muted sm:text-[17px]">
                  {FEATURED_BLOG_POST.excerpt}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <div className="flex items-center gap-3 font-mono text-xs text-muted tabular-nums">
                  <span>{FEATURED_BLOG_POST.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{FEATURED_BLOG_POST.readingTime}</span>
                </div>

                <Link
                  href={`/blogs/${FEATURED_BLOG_POST.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-opacity duration-200 hover:opacity-90"
                >
                  Read article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Search, Topic Filters, Grid, and Load More */}
      <BlogsBrowser posts={BLOG_POSTS} />
    </div>
  );
}

