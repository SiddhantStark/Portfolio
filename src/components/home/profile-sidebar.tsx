import Image from "next/image";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LeetCodeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ProfileSidebar() {
  const github = SOCIAL_LINKS.find((link) => link.label === "GitHub");
  const leetcode = SOCIAL_LINKS.find((link) => link.label === "LeetCode");
  const linkedin = SOCIAL_LINKS.find((link) => link.label === "LinkedIn");
  const instagram = SOCIAL_LINKS.find((link) => link.label === "Instagram");
  const x = SOCIAL_LINKS.find((link) => link.label === "X");

  return (
    <aside className="flex flex-col gap-6 rounded-2xl border border-border bg-surface-elevated p-6 lg:sticky lg:top-24 lg:col-span-4 xl:col-span-3">
      {/* Identity Block */}
      <div className="flex flex-col items-start gap-4">
        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-accent bg-surface">
          <Image
            src="/images/siddhant_avatar.jpg"
            alt={`${PROFILE.name} profile photo`}
            width={96}
            height={96}
            priority
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {PROFILE.name}
          </h2>
          <p className="text-base font-semibold text-accent dark:text-lavender">
            {PROFILE.title}
          </p>
          <div className="flex items-center gap-1.5 pt-1 text-muted">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="text-[13px]">{PROFILE.location}</span>
          </div>
        </div>

        <span
          role="status"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground"
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-success"
            aria-hidden="true"
          />
          <span>Open to AI &amp; Agentic builds</span>
        </span>
      </div>

      <hr className="border-border" />

      {/* Coding Profiles */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted">
          Coding
        </span>
        <div className="flex flex-col gap-1">
          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={github.ariaLabel}
              className="group flex items-center justify-between rounded-xl px-3 py-2 text-foreground transition-colors duration-200 hover:bg-surface"
            >
              <span className="flex items-center gap-2.5 text-sm font-medium">
                <GitHubIcon className="h-4 w-4 shrink-0 text-foreground" />
                GitHub
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-muted transition-colors group-hover:text-accent dark:group-hover:text-lavender"
                aria-hidden="true"
              />
            </a>
          )}

          {leetcode && (
            <a
              href={leetcode.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={leetcode.ariaLabel}
              className="group flex items-center justify-between rounded-xl px-3 py-2 text-foreground transition-colors duration-200 hover:bg-surface"
            >
              <span className="flex items-center gap-2.5 text-sm font-medium">
                <LeetCodeIcon className="h-4 w-4 shrink-0 text-accent dark:text-lavender" />
                LeetCode
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-muted transition-colors group-hover:text-accent dark:group-hover:text-lavender"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>

      <hr className="border-border" />

      {/* Social Links */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted">
          Social
        </span>
        <div className="flex items-center gap-2">
          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={linkedin.ariaLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors duration-200 hover:border-accent hover:text-accent dark:hover:text-lavender"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          )}
          {instagram && (
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={instagram.ariaLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors duration-200 hover:border-accent hover:text-accent dark:hover:text-lavender"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          )}
          {x && (
            <a
              href={x.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={x.ariaLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors duration-200 hover:border-accent hover:text-accent dark:hover:text-lavender"
            >
              <XIcon className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <hr className="border-border" />

      {/* Contact CTA */}
      <a
        href="#contact"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-opacity duration-200 hover:opacity-90"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        Contact Me
      </a>
    </aside>
  );
}

