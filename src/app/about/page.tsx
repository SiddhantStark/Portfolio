import type { Metadata } from "next";
import {
  ArrowUpRight,
  Camera,
  Compass,
  Dumbbell,
  Film,
  Mail,
  Sparkles,
  Tv,
} from "lucide-react";
import {
  CURRENTLY_DATA,
  GYM_RECORDS,
  JOURNEY_CHAPTERS,
  OFF_THE_CLOCK_ITEMS,
  PLACES_ON_MAP,
  POP_CULTURE_ITEMS,
} from "@/data/about";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";
import { PlaceholderBadge } from "@/components/placeholder-badge";
import { AboutIntro } from "@/components/about/about-intro";

export const metadata: Metadata = {
  title: `About Me — ${PROFILE.name}`,
  description:
    "Personal story, journey timeline, interests, gym records, pop culture favourites, travel map, and what Siddhant Prasad is currently up to.",
};

const CHAPTER_FONT_CLASSES = {
  "font-about-school": "font-about-school",
  "font-about-college": "font-about-college",
  "font-about-career": "font-about-career",
} as const;

function PhotoSlot({ label, caption }: { label: string; caption: string }) {
  return (
    <figure className="flex flex-col gap-2 rounded-xl border border-border bg-surface-elevated p-3">
      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-border-strong bg-surface p-4 text-center">
        <Camera
          className="h-5 w-5 text-accent dark:text-lavender"
          aria-hidden="true"
        />
        <span className="font-mono text-xs text-muted">{label}</span>
      </div>
      <figcaption className="text-center text-xs text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-16 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
      {/* 1. Page Introduction (Open Sans) */}
      <AboutIntro />

      {/* 2. The Journey So Far (Caveat, Source Code Pro, Bitter) */}
      <section aria-labelledby="journey-heading" className="flex flex-col gap-8">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-widest text-accent dark:text-lavender">
            Chapters &amp; Milestones
          </span>
          <h2
            id="journey-heading"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            The Journey So Far
          </h2>
          <p className="max-w-prose text-[15px] text-muted">
            From school classrooms to engineering teams—a chronological timeline
            with photo frames and editable notes.
          </p>
        </div>

        <div className="relative ml-2 flex flex-col gap-8 border-l-2 border-accent/40 pl-6 sm:ml-3 sm:pl-8">
          {JOURNEY_CHAPTERS.map((chapter) => (
            <article
              key={chapter.id}
              className={`${CHAPTER_FONT_CLASSES[chapter.fontClass]} relative rounded-2xl border border-border bg-surface p-6 sm:p-8`}
            >
              {/* Timeline dot */}
              <span
                className="absolute -left-[33px] top-8 h-4 w-4 rounded-full border-4 border-background bg-accent sm:-left-[41px]"
                aria-hidden="true"
              />

              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-2xl font-semibold text-foreground sm:text-3xl">
                      {chapter.title}
                    </h3>
                    <p className="text-base text-accent dark:text-lavender">
                      {chapter.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-xs text-muted">
                      {chapter.periodLabel}
                    </span>
                    {chapter.isPlaceholderDetails && (
                      <PlaceholderBadge label="Editable details" />
                    )}
                  </div>
                </div>

                <p className="max-w-prose text-base leading-relaxed text-muted sm:text-lg">
                  {chapter.summary}
                </p>

                <div
                  className={
                    chapter.photos.length > 1
                      ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
                      : "grid grid-cols-1 gap-4 sm:max-w-md"
                  }
                >
                  {chapter.photos.map((photo) => (
                    <PhotoSlot
                      key={`${chapter.id}-${photo.label}-${photo.caption}`}
                      label={photo.label}
                      caption={photo.caption}
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Off the Clock (Indie Flower) + Gym Records (Handlee) */}
      <section
        aria-labelledby="off-the-clock-heading"
        className="flex flex-col gap-10"
      >
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-widest text-accent dark:text-lavender">
            Personal Interests
          </span>
          <h2
            id="off-the-clock-heading"
            className="font-about-interests text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
          >
            Off the Clock
          </h2>
          <p className="font-about-interests max-w-prose text-lg text-muted sm:text-xl">
            Sports, beaches, cinema, and staying active outside the screen.
          </p>
        </div>

        {/* 6 Polaroid Photo Collage Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OFF_THE_CLOCK_ITEMS.map((item) => (
            <article
              key={item.id}
              className={`font-about-interests ${item.tiltClass} flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 pb-5 transition-transform duration-300 hover:rotate-0 hover:border-accent`}
            >
              {item.image ? (
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface-elevated">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.caption}`}
                    className={`h-full w-full object-cover ${item.imagePosition ?? "object-center"}`}
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-border-strong bg-surface-elevated p-4 text-center">
                  <Camera
                    className="h-5 w-5 text-accent dark:text-lavender"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-muted">
                    {item.title} Photo Placeholder
                  </span>
                </div>
              )}
              <div className="flex flex-col gap-0.5 px-1">
                <h3 className="text-2xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-base text-muted">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Distinct Gym Records Area (Handlee) */}
        <div className="font-about-gym rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent dark:text-lavender">
                <Dumbbell className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
                  Gym Records
                </h3>
                <p className="text-base text-muted">
                  Personal strength milestones I’m proud of.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {GYM_RECORDS.map((record) => (
              <div
                key={record.label}
                className="flex flex-col justify-between gap-2 rounded-2xl border border-border bg-surface-elevated p-5"
              >
                <span className="text-base text-muted">{record.label}</span>
                <span className="text-2xl font-bold text-accent tabular-nums dark:text-lavender sm:text-3xl">
                  {record.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. My Pop Culture Universe (Playpen Sans) */}
      <section
        aria-labelledby="pop-culture-heading"
        className="font-about-pop flex flex-col gap-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-sans text-xs font-medium uppercase tracking-widest text-accent dark:text-lavender">
              Stories &amp; Characters
            </span>
            <h2
              id="pop-culture-heading"
              className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              My Pop Culture Universe
            </h2>
            <p className="max-w-prose text-[15px] text-muted">
              Movies, series, anime, and comic-book icons that shaped my taste.
            </p>
          </div>
          <PlaceholderBadge label="Editable favourites" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {POP_CULTURE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
            >
              <div className="flex flex-col gap-3">
                <div className="flex aspect-[4/3] flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-border-strong bg-surface-elevated p-4 text-center">
                  <Film
                    className="h-5 w-5 text-accent dark:text-lavender"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-muted">
                    Poster Placeholder
                  </span>
                </div>

                <span className="w-fit rounded-full bg-accent-soft px-3 py-0.5 text-xs font-medium text-accent-soft-fg">
                  {item.category}
                </span>

                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted">
                  {item.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Places on My Map (Shantell Sans) */}
      <section
        aria-labelledby="places-heading"
        className="font-about-places flex flex-col gap-8"
      >
        <div className="flex flex-col gap-1.5">
          <span className="font-sans text-xs font-medium uppercase tracking-widest text-accent dark:text-lavender">
            Travel Bucket List
          </span>
          <h2
            id="places-heading"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Places on My Map
          </h2>
          <p className="max-w-prose text-[15px] text-muted">
            Three destinations I’m looking forward to exploring someday.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PLACES_ON_MAP.map((place) => (
            <article
              key={place.id}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
            >
              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-border-strong bg-surface-elevated p-4 text-center">
                <Compass
                  className="h-5 w-5 text-accent dark:text-lavender"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-muted">
                  Landscape Photo Placeholder
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    {place.name}
                  </h3>
                  {place.tag && (
                    <span className="rounded-full bg-accent-soft px-3 py-0.5 text-xs font-medium text-accent-soft-fg">
                      {place.tag}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  {place.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Currently (Anchor target for Top Nav "Currently") */}
      <section
        id="currently"
        aria-labelledby="currently-heading"
        className="scroll-mt-24 flex flex-col gap-6"
      >
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-widest text-accent dark:text-lavender">
            Right Now
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <h2
              id="currently-heading"
              className="lavender-shine-text text-2xl font-semibold tracking-tight sm:text-4xl"
            >
              Currently
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-accent-soft/80 px-3 py-1 text-xs font-medium text-accent dark:text-lavender">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Live snapshot
            </span>
          </div>
          <p className="max-w-prose text-[15px] text-muted">
            A little snapshot of what I’m learning, watching, and focusing on
            lately.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Learning */}
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-foreground">
                Learning
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-soft-fg">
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
              Update these topics anytime in{" "}
              <code className="font-mono">src/data/about.ts</code>.
            </p>
          </div>

          {/* Watching (TV Series + Anime) */}
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-foreground">
                Watching
              </h3>
              <Tv
                className="h-5 w-5 text-accent dark:text-lavender"
                aria-hidden="true"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* TV Series */}
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface-elevated p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-soft-fg">
                    TV Series
                  </span>
                  <PlaceholderBadge />
                </div>
                <div className="flex aspect-[16/10] flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border-strong bg-surface p-3 text-center">
                  <Film
                    className="h-5 w-5 text-accent dark:text-lavender"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-muted">
                    Poster Placeholder
                  </span>
                </div>
                <h4 className="text-base font-semibold text-foreground">
                  {CURRENTLY_DATA.watching.tvSeries.title}
                </h4>
                <p className="text-xs text-muted">
                  {CURRENTLY_DATA.watching.tvSeries.note}
                </p>
              </div>

              {/* Anime */}
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface-elevated p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-soft-fg">
                    Anime
                  </span>
                  <PlaceholderBadge />
                </div>
                <div className="flex aspect-[16/10] flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border-strong bg-surface p-3 text-center">
                  <Sparkles
                    className="h-5 w-5 text-accent dark:text-lavender"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-muted">
                    Poster Placeholder
                  </span>
                </div>
                <h4 className="text-base font-semibold text-foreground">
                  {CURRENTLY_DATA.watching.anime.title}
                </h4>
                <p className="text-xs text-muted">
                  {CURRENTLY_DATA.watching.anime.note}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Life Lately */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-about-gym text-2xl font-bold text-foreground">
              Life lately
            </h3>
            <PlaceholderBadge label="Editable Note" />
          </div>
          <p className="font-about-gym max-w-prose text-lg leading-relaxed text-muted">
            {CURRENTLY_DATA.lifeLately}
          </p>
        </div>

        {/* Subtle visual bridge into Connect with Me */}
        <div
          aria-hidden="true"
          className="pointer-events-none flex select-none flex-col items-center justify-center pt-2"
        >
          <span className="h-10 w-px bg-gradient-to-b from-accent/40 via-accent/15 to-transparent" />
          <span className="h-2 w-2 rounded-full bg-accent/40" />
        </div>
      </section>

      {/* 7. Connect with Me (Final main section on About Me) */}
      <section
        id="connect"
        aria-labelledby="connect-heading"
        className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-widest text-accent dark:text-lavender">
            Say Hello
          </span>
          <h2
            id="connect-heading"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Connect with Me
          </h2>
          <p className="max-w-prose text-[15px] text-muted">
            Whether it’s AI agents, full-stack engineering, gym PRs, or anime
            recommendations—I’m always happy to chat.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              aria-label={link.ariaLabel}
              className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-elevated p-4 transition-colors duration-200 hover:border-accent"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent dark:text-lavender">
                  {link.label === "Email" ? (
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <span className="text-xs font-bold">
                      {link.label.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="text-sm font-semibold text-foreground">
                    {link.label}
                  </span>
                  <span className="truncate font-mono text-xs text-muted">
                    {link.handle}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent dark:group-hover:text-lavender"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

