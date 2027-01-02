import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import {
  enrichProjectsWithGitHub,
  fetchGitHubActivity,
  fetchGitHubRepos,
} from "@/lib/github";
import { fetchLeetCodeActivity } from "@/lib/leetcode";
import { PlaceholderBadge } from "@/components/placeholder-badge";
import { CodingActivity } from "@/components/home/coding-activity";
import { HeroAtom } from "@/components/home/hero-atom";
import { ProfessionalExperience } from "@/components/home/professional-experience";
import { ProfileSidebar } from "@/components/home/profile-sidebar";
import { SkillsetAndTools } from "@/components/home/skillset-and-tools";

export default async function HomePage() {
  const hasLinkedRepos = PROJECTS.some((project) => Boolean(project.githubRepo));
  const [repos, githubActivity, leetcodeActivity] = await Promise.all([
    hasLinkedRepos
      ? fetchGitHubRepos(PROFILE.githubUsername)
      : Promise.resolve([]),
    fetchGitHubActivity(PROFILE.githubUsername),
    fetchLeetCodeActivity(PROFILE.leetcodeUsername),
  ]);
  const allProjects = enrichProjectsWithGitHub(PROJECTS, repos);
  const featuredOrder = ["luma", "summerizer", "bnbloom"];
  const featuredList = featuredOrder
    .map((id) => allProjects.find((project) => project.id === id))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));
  const featuredProjects = (
    featuredList.length >= 3 ? featuredList : allProjects
  ).slice(0, 3);
  const latestBlogs = BLOG_POSTS.slice(0, 3);

  const github = SOCIAL_LINKS.find((link) => link.label === "GitHub");
  const linkedin = SOCIAL_LINKS.find((link) => link.label === "LinkedIn");

  return (
    <div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 items-start gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-10">
      {/* Persistent Left Profile Sidebar */}
      <ProfileSidebar />

      {/* Spacious Main Content Column */}
      <div className="flex flex-col gap-14 lg:col-span-8 xl:col-span-9">
        {/* 1. Hero Section */}
        <section
          id="home"
          className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 items-center gap-8 xl:grid-cols-12">
            <div className="relative z-10 flex flex-col gap-6 xl:col-span-8">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium uppercase tracking-widest text-accent dark:text-lavender">
                  {PROFILE.title}
                </span>
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                  Hi, I’m Siddhant.
                </h1>
                <p className="text-xl font-semibold text-muted dark:text-lavender sm:text-2xl">
                  Building intelligent applications.
                </p>
              </div>

              <div className="flex max-w-prose flex-col gap-4">
                <p className="text-base leading-relaxed text-muted sm:text-[17px]">
                  {PROFILE.introParagraphs[0]}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity duration-200 hover:opacity-90"
                >
                  Explore Projects
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center xl:col-span-4">
              <HeroAtom />
            </div>
          </div>
        </section>

        {/* 2. Professional Experience */}
        <ProfessionalExperience />

        {/* 3. Featured Projects */}
        <section id="projects" className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Featured Projects
              </h2>
              <p className="text-[15px] text-muted">
                AI systems, agentic workflows, and full-stack developer tools.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              View all projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
              >
                <div className="flex flex-col gap-4">
                  {project.image && (
                    <div className="aspect-[16/9] overflow-hidden rounded-xl border border-border bg-surface-elevated">
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  <header className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold leading-snug text-foreground">
                      {project.isPlaceholder
                        ? `[Placeholder] ${project.title}`
                        : project.title}
                    </h3>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} on GitHub`}
                        className="shrink-0 text-muted transition-colors hover:text-accent dark:hover:text-lavender"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </header>

                  <p className="text-[13px] leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-border bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-soft-fg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <footer className="flex items-center justify-between gap-2 border-t border-border pt-3">
                  {project.isPlaceholder ? (
                    <PlaceholderBadge />
                  ) : (
                    <span className="font-mono text-xs text-accent dark:text-lavender">
                      {project.language ?? "Project"}
                    </span>
                  )}
                  {typeof project.stars === "number" ? (
                    <span className="font-mono text-xs text-muted tabular-nums">
                      ★ {project.stars}
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-muted capitalize">
                      {project.category}
                    </span>
                  )}
                </footer>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Professional Skillset & Tools */}
        <SkillsetAndTools />

        {/* 5. Coding Activity */}
        <CodingActivity
          initialGitHub={githubActivity}
          initialLeetCode={leetcodeActivity}
        />

        {/* 4. Latest Blogs */}
        <section id="blogs" className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Latest Blogs
              </h2>
              <p className="text-[15px] text-muted">
                Writing on AI engineering, agentic workflows, and building
                end-to-end applications.
              </p>
            </div>

            <Link
              href="/blogs"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              View all blogs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {latestBlogs.map((post) => (
              <article
                key={post.slug}
                className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
              >
                <div className="flex flex-col gap-4">
                  <header className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-border bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-soft-fg">
                      {post.topic}
                    </span>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {post.readingTime}
                    </span>
                  </header>

                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg font-semibold leading-snug text-foreground">
                      {post.isPlaceholder
                        ? `[Placeholder] ${post.title}`
                        : post.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-muted">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <footer className="flex items-center justify-between gap-2 border-t border-border pt-3">
                  <span className="font-mono text-xs text-muted">
                    {post.dateLabel}
                  </span>
                  <Link
                    href="/blogs"
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-opacity hover:opacity-80 dark:text-lavender"
                  >
                    Read article
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Contact / Let's Connect */}
        <section
          id="contact"
          className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 md:flex-row md:items-center"
        >
          <div className="flex max-w-prose flex-col gap-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Let’s Connect
            </h2>
            <p className="text-[15px] leading-relaxed text-muted">
              Interested in collaborating on AI agents, intelligent products, or
              engineering roles? Reach out anytime.
            </p>
            <span className="font-mono text-xs text-accent dark:text-lavender">
              {PROFILE.email}
            </span>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity duration-200 hover:opacity-90"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Send an Email
            </a>

            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                LinkedIn
              </a>
            )}

            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                GitHub
              </a>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

