"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, FileText, Search } from "lucide-react";
import { BLOG_TOPICS, type BlogPost, type BlogTopic } from "@/data/blogs";
import { BlogCover } from "@/components/blogs/blog-cover";
import { cn } from "@/lib/utils";

type TopicFilter = "All" | BlogTopic;

const INITIAL_VISIBLE_COUNT = 6;

interface BlogsBrowserProps {
  posts: BlogPost[];
}

export function BlogsBrowser({ posts }: BlogsBrowserProps) {
  const [query, setQuery] = React.useState("");
  const [activeTopic, setActiveTopic] = React.useState<TopicFilter>("All");
  const [showAll, setShowAll] = React.useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPosts = React.useMemo(() => {
    return posts.filter((post) => {
      const matchesTopic =
        activeTopic === "All" ||
        post.topic === activeTopic ||
        post.secondaryTopics?.includes(activeTopic);

      if (!matchesTopic) return false;
      if (!normalizedQuery) return true;

      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.topic.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [posts, activeTopic, normalizedQuery]);

  const isFiltered = activeTopic !== "All" || normalizedQuery.length > 0;
  const visiblePosts =
    showAll || isFiltered
      ? filteredPosts
      : filteredPosts.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMore = !showAll && !isFiltered && filteredPosts.length > INITIAL_VISIBLE_COUNT;

  const placeholderCount = posts.filter((p) => p.isPlaceholder).length;
  const postNoun =
    placeholderCount === posts.length ? "placeholder posts" : "posts";

  return (
    <div className="flex flex-col gap-10">
      {/* Search and Topic Filters */}
      <section aria-label="Search and filter articles">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles…"
              className="w-full rounded-full border border-border bg-surface py-2.5 pl-10 pr-4 text-[15px] text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div
            role="group"
            aria-label="Article topic filters"
            className="no-scrollbar flex max-w-full items-center gap-2 overflow-x-auto pb-1"
          >
            {BLOG_TOPICS.map((topic) => {
              const selected = activeTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setActiveTopic(topic)}
                  aria-pressed={selected}
                  className={cn(
                    "whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200",
                    selected
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border bg-surface text-muted hover:border-accent hover:text-foreground"
                  )}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Article List */}
      <section aria-labelledby="all-posts-heading" className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="all-posts-heading"
              className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              All Posts
            </h2>
            <p className="text-[15px] text-muted">
              Placeholder drafts ready to be replaced as new articles are
              written.
            </p>
          </div>
          <span
            aria-live="polite"
            className="font-mono text-xs text-muted tabular-nums"
          >
            Showing {visiblePosts.length} of {filteredPosts.length} {postNoun}
          </span>
        </div>

        {visiblePosts.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <article
                key={post.slug}
                className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
              >
                <div className="flex flex-col gap-4">
                  {post.coverVariant && <BlogCover variant={post.coverVariant} />}

                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-fg">
                      {post.topic}
                    </span>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {post.readingTime}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg font-semibold leading-snug text-foreground">
                      {post.isPlaceholder
                        ? `[Placeholder] ${post.title}`
                        : post.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-muted">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <footer className="flex items-center justify-between gap-2 border-t border-border pt-4">
                  <span className="font-mono text-xs text-muted">
                    {post.dateLabel}
                  </span>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1 rounded-sm text-xs font-medium text-accent hover:underline dark:text-lavender"
                  >
                    Read article
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface p-10 text-center">
            <FileText
              className="h-7 w-7 text-accent dark:text-lavender"
              aria-hidden="true"
            />
            <p className="text-base font-semibold text-foreground">
              No matching posts
            </p>
            <p className="text-[15px] text-muted">
              Try clearing your search query or switching back to All topics.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveTopic("All");
              }}
              className="mt-1 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Reset filters
            </button>
          </div>
        )}

        {hasMore && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Load more
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

