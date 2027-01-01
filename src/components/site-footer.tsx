import Link from "next/link";
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-screen-2xl px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="space-y-2">
            <p className="text-base font-semibold text-foreground">
              {PROFILE.name}
            </p>
            <p className="text-sm text-muted">
              {PROFILE.title} · {PROFILE.location}
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-block text-sm font-medium text-accent hover:underline"
            >
              {PROFILE.email}
            </a>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted">
                Pages
              </p>
              <ul className="space-y-1.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted">
                Connect
              </p>
              <ul className="space-y-1.5 text-sm">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      aria-label={link.ariaLabel}
                      className="text-muted transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/70 pt-6 text-xs text-muted">
          © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, TypeScript, and Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
