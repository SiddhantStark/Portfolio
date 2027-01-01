import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllBlogPosts, getBlogPostBySlug } from "@/data/blogs";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";
import { CopyLinkButton } from "@/components/blogs/copy-link-button";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: `Article Not Found — ${PROFILE.name}` };
  }
  return {
    title: `${post.title} — ${PROFILE.name}`,
    description: post.excerpt,
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const allPosts = getAllBlogPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const post = allPosts[currentIndex];
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  const xLink = SOCIAL_LINKS.find((link) => link.label === "X");
  const linkedinLink = SOCIAL_LINKS.find((link) => link.label === "LinkedIn");

  const sections = [
    { id: "sec-state-boundaries", title: "1. Explicit State Boundaries" },
    { id: "sec-typed-contracts", title: "2. Typed Tool Contracts" },
    { id: "sec-evaluation", title: "3. Replayable Evaluation" },
  ];

  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
      {/* Breadcrumb + Placeholder Indicator */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2 text-xs font-medium text-muted">
          <Link
            href="/blogs"
            className="text-accent hover:underline dark:text-lavender"
          >
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-muted">{post.title}</span>
        </div>

        {post.isPlaceholder && (
          <span className="rounded-full border border-border bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent-soft-fg">
            Sample Content · Placeholder
          </span>
        )}
      </nav>

      <article className="flex flex-col gap-8">
        {/* Article Header */}
        <header className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-fg">
              {post.topic}
            </span>
            {post.secondaryTopics?.map((topic) => (
              <span
                key={topic}
                className="inline-flex items-center rounded-full border border-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-fg"
              >
                {topic}
              </span>
            ))}
            <span className="ml-auto font-mono text-xs text-muted tabular-nums">
              {post.dateLabel} · {post.readingTime}
            </span>
          </div>

          <div className="flex max-w-3xl flex-col gap-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {post.isPlaceholder ? `[Placeholder] ${post.title}` : post.title}
            </h1>
            <p className="text-base leading-relaxed text-muted sm:text-[17px]">
              {post.excerpt}
            </p>
          </div>

          {/* Wide Cover Art Placeholder */}
          <div className="relative flex aspect-[21/9] items-center justify-center overflow-hidden rounded-xl border border-border bg-surface-elevated">
            <svg
              className="h-full w-full text-accent"
              viewBox="0 0 840 360"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <circle
                cx="420"
                cy="180"
                r="110"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="5 7"
              />
              <ellipse
                cx="420"
                cy="180"
                rx="220"
                ry="72"
                transform="rotate(-14 420 180)"
                stroke="currentColor"
                strokeOpacity="0.34"
                strokeWidth="1.5"
              />
              <ellipse
                cx="420"
                cy="180"
                rx="220"
                ry="72"
                transform="rotate(18 420 180)"
                stroke="currentColor"
                strokeOpacity="0.26"
                strokeWidth="1.5"
              />
              <circle
                cx="420"
                cy="180"
                r="24"
                fill="currentColor"
                fillOpacity="0.18"
                stroke="currentColor"
                strokeOpacity="0.6"
                strokeWidth="1.75"
              />
              <circle cx="600" cy="134" r="6" fill="currentColor" fillOpacity="0.85" />
              <circle cx="240" cy="226" r="5" fill="currentColor" fillOpacity="0.65" />
            </svg>
            <span className="absolute left-3 top-3 rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted">
              Cover Art Placeholder
            </span>
          </div>
        </header>

        {/* Reading Column + Sticky Table of Contents */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Main Article Body */}
          <div className="flex flex-col gap-8 lg:col-span-8">
            <div className="flex flex-col gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <p className="max-w-prose text-base leading-relaxed text-foreground sm:text-[17px]">
                This is sample placeholder article content demonstrating the
                typography, spacing, code blocks, and reading rhythm for future
                posts. When an agent calls external tools in a loop, small
                ambiguities in state transitions quickly compound into
                hard-to-debug failures.
              </p>

              <section
                id="sec-state-boundaries"
                className="flex scroll-mt-24 flex-col gap-4"
              >
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  1. Explicit State Boundaries
                </h2>
                <p className="max-w-prose text-[15px] leading-relaxed text-muted">
                  Sample placeholder paragraph: treating every iteration as a
                  pure transition over a typed state object makes it
                  straightforward to inspect what changed between steps. Instead
                  of passing unstructured message arrays everywhere, keep tool
                  outputs separated from user-facing summaries.
                </p>
                <ul className="flex max-w-prose list-disc flex-col gap-2 pl-6 text-[15px] leading-relaxed text-muted">
                  <li>
                    Validate every tool input and output against a strict schema
                    before advancing state.
                  </li>
                  <li>
                    Cap retry budgets per step so transient network errors do
                    not trigger infinite loops.
                  </li>
                  <li>
                    Record lightweight checkpoints to replay failed runs locally
                    without re-calling models.
                  </li>
                </ul>
              </section>

              <section
                id="sec-typed-contracts"
                className="flex scroll-mt-24 flex-col gap-4"
              >
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  2. Typed Tool Contracts
                </h2>
                <p className="max-w-prose text-[15px] leading-relaxed text-muted">
                  Sample placeholder paragraph: returning structured errors back
                  to the model lets it recover gracefully—for example, narrowing
                  a date range or correcting a parameter name. You can explore
                  related builds in the{" "}
                  <Link
                    href="/projects"
                    className="text-accent hover:underline dark:text-lavender"
                  >
                    Projects archive
                  </Link>
                  .
                </p>

                <div className="overflow-hidden rounded-xl border border-border bg-surface-elevated">
                  <div className="flex items-center justify-between border-b border-border px-4 py-2">
                    <span className="font-mono text-xs text-muted">
                      sample_loop.py · Placeholder
                    </span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
                    <code>{`def step_agent(state: AgentState) -> AgentState:
    if state.steps >= MAX_STEPS:
        return state.halt(reason="budget_exhausted")
    action = planner.next_action(state.snapshot())
    result = tools.execute(action.name, action.args)
    return state.advance(action, result)`}</code>
                  </pre>
                </div>
              </section>

              <section
                id="sec-evaluation"
                className="flex scroll-mt-24 flex-col gap-4"
              >
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  3. Replayable Evaluation
                </h2>
                <p className="max-w-prose text-[15px] leading-relaxed text-muted">
                  Sample placeholder paragraph: once traces are deterministic,
                  turning real edge cases into regression tests takes minutes
                  rather than days. Pair automated assertions on tool selection
                  with a concise human review checklist.
                </p>
              </section>

              {/* Share & Back Footer */}
              <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-muted">Share:</span>
                  <CopyLinkButton />
                  {xLink && (
                    <a
                      href={xLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      X
                    </a>
                  )}
                  {linkedinLink && (
                    <a
                      href={linkedinLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>

                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline dark:text-lavender"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to all posts
                </Link>
              </footer>
            </div>

            {/* Previous / Next Article Pagination */}
            <nav
              aria-label="Article pagination"
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              {prevPost ? (
                <Link
                  href={`/blogs/${prevPost.slug}`}
                  className="flex flex-col gap-1 rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-accent"
                >
                  <span className="font-mono text-xs text-muted">
                    ← Previous Article
                  </span>
                  <span className="text-base font-semibold text-foreground">
                    {prevPost.isPlaceholder
                      ? `[Placeholder] ${prevPost.title}`
                      : prevPost.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextPost && (
                <Link
                  href={`/blogs/${nextPost.slug}`}
                  className="flex flex-col gap-1 rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-accent md:text-right"
                >
                  <span className="font-mono text-xs text-muted">
                    Next Article →
                  </span>
                  <span className="text-base font-semibold text-foreground">
                    {nextPost.isPlaceholder
                      ? `[Placeholder] ${nextPost.title}`
                      : nextPost.title}
                  </span>
                </Link>
              )}
            </nav>
          </div>

          {/* Sticky Table of Contents */}
          <aside
            aria-label="Table of contents"
            className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 lg:sticky lg:top-24 lg:col-span-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-foreground">
                On this page
              </h2>
              <span className="font-mono text-xs text-muted">TOC</span>
            </div>

            <nav className="flex flex-col gap-2.5 border-l border-border pl-4">
              {sections.map((section, idx) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={
                    idx === 0
                      ? "text-xs font-medium text-accent hover:underline dark:text-lavender"
                      : "text-xs font-medium text-muted transition-colors hover:text-foreground"
                  }
                >
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="border-t border-border pt-3">
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline dark:text-lavender"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                All posts
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}

