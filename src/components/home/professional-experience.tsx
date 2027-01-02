import { PROFESSIONAL_EXPERIENCE } from "@/data/experience";
import { PlaceholderBadge } from "@/components/placeholder-badge";

export function ProfessionalExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1">
        <h2
          id="experience-heading"
          className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          Professional Experience
        </h2>
        <p className="text-[15px] text-muted">
          Roles, engineering focus areas, and systems I’ve worked on.
        </p>
      </div>

      {/* Vertical Timeline Rail + Stacked Company Cards */}
      <div className="relative flex flex-col gap-6 pl-7 sm:pl-9">
        {/* Continuous vertical accent rail */}
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-3 w-0.5 rounded-full bg-accent opacity-45"
        />

        {PROFESSIONAL_EXPERIENCE.map((item) => (
          <div key={item.id} className="relative">
            {/* Hollow circular timeline marker */}
            <span
              aria-hidden="true"
              className="absolute -left-7 top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-background sm:-left-9"
            />

            <article className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent sm:p-7">
              {/* Company Header */}
              <header className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-bold tracking-tight text-accent dark:text-lavender">
                    {item.company}
                  </h3>
                  <p className="text-base font-medium text-foreground">
                    {item.role}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    {item.period} · {item.location}
                  </p>
                </div>
                {item.isPlaceholder && (
                  <PlaceholderBadge label="Details placeholder" />
                )}
              </header>

              <hr className="border-border" />

              {/* Structured Impact Areas */}
              <div className="flex flex-col gap-5">
                {item.areas.map((area, areaIdx) => (
                  <div
                    key={area.heading}
                    className={
                      areaIdx > 0
                        ? "flex flex-col gap-2.5 border-t border-border pt-5"
                        : "flex flex-col gap-2.5"
                    }
                  >
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground">
                      {area.heading}
                    </h4>
                    <ul className="flex flex-col gap-2 text-sm leading-relaxed text-muted">
                      {area.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent opacity-80"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Tech Stack Pills */}
              <footer className="flex flex-wrap gap-2 pt-1">
                {item.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-full border border-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-fg"
                  >
                    {tech}
                  </span>
                ))}
              </footer>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
