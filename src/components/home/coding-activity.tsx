"use client";

import * as React from "react";
import { ArrowUpRight, Code2, RefreshCw, Terminal } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";
import type {
  GitHubActivityData,
  HeatmapDay,
  HeatmapLevel,
  LeetCodeActivityData,
} from "@/lib/activity-types";
import { cn } from "@/lib/utils";

type RangeOption = "3m" | "6m" | "1y";

const RANGE_OPTIONS: { value: RangeOption; label: string; days: number }[] = [
  { value: "3m", label: "3M", days: 91 },
  { value: "6m", label: "6M", days: 182 },
  { value: "1y", label: "1Y", days: 365 },
];

const HEAT_COLORS: Record<HeatmapLevel, string> = {
  0: "var(--heat-0)",
  1: "var(--heat-1)",
  2: "var(--heat-2)",
  3: "var(--heat-3)",
  4: "var(--heat-4)",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatCalendarDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getDayOfWeekUtc(isoDate: string): number {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

type WeekColumn = Array<HeatmapDay | null>;

function buildWeekColumns(days: HeatmapDay[]): {
  weeks: WeekColumn[];
  monthLabels: Array<{ colIndex: number; label: string }>;
} {
  if (days.length === 0) return { weeks: [], monthLabels: [] };

  const firstDow = getDayOfWeekUtc(days[0].date);
  const padded: Array<HeatmapDay | null> = [
    ...Array.from({ length: firstDow }, () => null),
    ...days,
  ];

  const weeks: WeekColumn[] = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push(slice);
  }

  const monthLabels: Array<{ colIndex: number; label: string }> = [];
  let lastMonth = -1;
  weeks.forEach((week, colIndex) => {
    const firstValid = week.find((d): d is HeatmapDay => d !== null);
    if (!firstValid) return;
    const monthIdx = Number(firstValid.date.slice(5, 7)) - 1;
    if (monthIdx !== lastMonth) {
      // Avoid crowding labels on adjacent columns
      const prev = monthLabels[monthLabels.length - 1];
      if (!prev || colIndex - prev.colIndex >= 2) {
        monthLabels.push({ colIndex, label: MONTH_NAMES[monthIdx] ?? "" });
      }
      lastMonth = monthIdx;
    }
  });

  return { weeks, monthLabels };
}

function computeStats(days: HeatmapDay[]) {
  let total = 0;
  let activeDays = 0;
  let longestStreak = 0;
  let running = 0;

  for (const day of days) {
    total += day.count;
    if (day.count > 0) {
      activeDays += 1;
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  return { total, activeDays, longestStreak };
}

type ActivityHeatmapProps = {
  days: HeatmapDay[];
  unitSingular: string;
  unitPlural: string;
  ariaLabel: string;
};

function ActivityHeatmap({
  days,
  unitSingular,
  unitPlural,
  ariaLabel,
}: ActivityHeatmapProps) {
  const [selectedDay, setSelectedDay] = React.useState<HeatmapDay | null>(null);
  const { weeks, monthLabels } = React.useMemo(
    () => buildWeekColumns(days),
    [days]
  );

  // Reset selected day if range changes
  React.useEffect(() => {
    setSelectedDay(null);
  }, [days.length]);

  const monthMap = React.useMemo(
    () => new Map(monthLabels.map((m) => [m.colIndex, m.label])),
    [monthLabels]
  );

  const detailText = selectedDay
    ? selectedDay.count === 0
      ? `No ${unitPlural} on ${formatCalendarDate(selectedDay.date)}`
      : `${selectedDay.count} ${
          selectedDay.count === 1 ? unitSingular : unitPlural
        } on ${formatCalendarDate(selectedDay.date)}`
    : `Hover or focus any day cell to inspect ${unitPlural}.`;

  return (
    <div className="flex flex-col gap-3">
      <div className="no-scrollbar overflow-x-auto rounded-xl border border-border bg-surface-elevated p-3">
        <div className="inline-flex min-w-full flex-col gap-1.5">
          {/* Month labels row */}
          <div className="flex items-center gap-2">
            <span className="w-7 shrink-0" aria-hidden="true" />
            <div
              className="grid gap-[3px]"
              style={{
                gridTemplateColumns: `repeat(${weeks.length}, minmax(11px, 16px))`,
              }}
            >
              {weeks.map((_, colIdx) => (
                <span
                  key={colIdx}
                  className="overflow-visible whitespace-nowrap font-mono text-[10px] leading-none text-muted"
                >
                  {monthMap.get(colIdx) ?? ""}
                </span>
              ))}
            </div>
          </div>

          {/* Day labels + heatmap grid */}
          <div className="flex items-stretch gap-2">
            <div
              className="grid w-7 shrink-0 grid-rows-7 items-center gap-[3px] font-mono text-[10px] leading-none text-muted"
              aria-hidden="true"
            >
              <span />
              <span>Mon</span>
              <span />
              <span>Wed</span>
              <span />
              <span>Fri</span>
              <span />
            </div>

            <div
              role="grid"
              aria-label={ariaLabel}
              className="grid gap-[3px]"
              style={{
                gridTemplateColumns: `repeat(${weeks.length}, minmax(11px, 16px))`,
              }}
            >
              {weeks.map((week, colIdx) => (
                <div
                  key={colIdx}
                  role="row"
                  className="grid grid-rows-7 gap-[3px]"
                >
                  {week.map((day, rowIdx) =>
                    day ? (
                      <button
                        key={day.date}
                        type="button"
                        role="gridcell"
                        aria-label={`${day.count} ${
                          day.count === 1 ? unitSingular : unitPlural
                        } on ${formatCalendarDate(day.date)}`}
                        onMouseEnter={() => setSelectedDay(day)}
                        onFocus={() => setSelectedDay(day)}
                        style={{ backgroundColor: HEAT_COLORS[day.level] }}
                        className="aspect-square w-full min-w-[10px] rounded-[2.5px] border border-border/50 transition-transform duration-150 hover:scale-125 focus-visible:scale-125"
                      />
                    ) : (
                      <span
                        key={`empty-${colIdx}-${rowIdx}`}
                        aria-hidden="true"
                        className="aspect-square w-full min-w-[10px]"
                      />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cell detail & legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <p aria-live="polite" className="min-h-[1rem] text-xs text-muted">
          {detailText}
        </p>
        <div
          className="flex shrink-0 items-center gap-1"
          aria-label="Activity intensity legend"
        >
          <span className="text-[11px] text-muted">Less</span>
          {([0, 1, 2, 3, 4] as HeatmapLevel[]).map((lvl) => (
            <span
              key={lvl}
              style={{ backgroundColor: HEAT_COLORS[lvl] }}
              className="h-2.5 w-2.5 rounded-[2px] border border-border/60"
            />
          ))}
          <span className="text-[11px] text-muted">More</span>
        </div>
      </div>
    </div>
  );
}

function HeatmapSkeleton({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col gap-3 rounded-xl border border-border bg-surface-elevated p-4"
    >
      <div className="h-[108px] w-full rounded-lg border border-dashed border-border-strong bg-surface motion-safe:animate-pulse" />
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}

function UnavailableBox({
  title,
  message,
  onRetry,
  retrying,
}: {
  title: string;
  message: string;
  onRetry: () => void;
  retrying: boolean;
}) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-elevated p-4"
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-foreground">{title}</span>
        <p className="text-xs text-muted">{message}</p>
      </div>
      <button
        type="button"
        onClick={onRetry}
        disabled={retrying}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:border-accent disabled:opacity-60 dark:text-lavender"
      >
        <RefreshCw
          className={cn("h-3.5 w-3.5", retrying && "animate-spin")}
          aria-hidden="true"
        />
        {retrying ? "Retrying…" : "Retry"}
      </button>
    </div>
  );
}

type CodingActivityProps = {
  initialGitHub: GitHubActivityData | null;
  initialLeetCode: LeetCodeActivityData | null;
};

export function CodingActivity({
  initialGitHub,
  initialLeetCode,
}: CodingActivityProps) {
  const [range, setRange] = React.useState<RangeOption>("1y");

  const [githubData, setGithubData] = React.useState<GitHubActivityData | null>(
    initialGitHub
  );
  const [githubLoading, setGithubLoading] = React.useState(false);

  const [leetcodeData, setLeetcodeData] =
    React.useState<LeetCodeActivityData | null>(initialLeetCode);
  const [leetcodeLoading, setLeetcodeLoading] = React.useState(false);

  const githubLink = SOCIAL_LINKS.find((link) => link.label === "GitHub");
  const leetcodeLink = SOCIAL_LINKS.find((link) => link.label === "LeetCode");

  const rangeMeta =
    RANGE_OPTIONS.find((opt) => opt.value === range) ?? RANGE_OPTIONS[1];

  const retryGitHub = React.useCallback(async () => {
    setGithubLoading(true);
    try {
      const res = await fetch("/api/activity/github");
      if (res.ok) {
        const data = (await res.json()) as GitHubActivityData;
        setGithubData(data);
      }
    } finally {
      setGithubLoading(false);
    }
  }, []);

  const retryLeetCode = React.useCallback(async () => {
    setLeetcodeLoading(true);
    try {
      const res = await fetch("/api/activity/leetcode");
      if (res.ok) {
        const data = (await res.json()) as LeetCodeActivityData;
        setLeetcodeData(data);
      }
    } finally {
      setLeetcodeLoading(false);
    }
  }, []);

  const visibleGitHubDays = React.useMemo(() => {
    if (!githubData) return [];
    return githubData.days.slice(-rangeMeta.days);
  }, [githubData, rangeMeta.days]);

  const visibleLeetCodeDays = React.useMemo(() => {
    if (!leetcodeData) return [];
    return leetcodeData.days.slice(-rangeMeta.days);
  }, [leetcodeData, rangeMeta.days]);

  const githubStats = React.useMemo(
    () => computeStats(visibleGitHubDays),
    [visibleGitHubDays]
  );

  const leetcodeStats = React.useMemo(
    () => computeStats(visibleLeetCodeDays),
    [visibleLeetCodeDays]
  );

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

      <div className="flex flex-col gap-6">
        {/* GitHub Activity Card */}
        <article className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6">
          <div className="flex flex-col gap-4">
            <header className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-accent-soft text-accent dark:text-lavender">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <h3 className="text-base font-semibold text-foreground">
                    GitHub Contributions
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    @{PROFILE.githubUsername} · {rangeMeta.label}
                  </span>
                </div>
              </div>

              {githubData && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium text-accent-soft-fg tabular-nums">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-success"
                    aria-hidden="true"
                  />
                  {githubStats.total.toLocaleString()} contributions
                </span>
              )}
            </header>

            {githubLoading ? (
              <HeatmapSkeleton label="Loading GitHub contribution calendar…" />
            ) : githubData ? (
              <>
                <ActivityHeatmap
                  days={visibleGitHubDays}
                  unitSingular="contribution"
                  unitPlural="contributions"
                  ariaLabel={`GitHub contributions over the last ${rangeMeta.label}`}
                />
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-border bg-surface-elevated px-3 py-2">
                    <div className="text-[11px] text-muted">Last Year</div>
                    <div className="font-mono text-sm font-semibold text-foreground tabular-nums">
                      {githubData.totalContributions.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-xl border border-border bg-surface-elevated px-3 py-2">
                    <div className="text-[11px] text-muted">Active Days</div>
                    <div className="font-mono text-sm font-semibold text-foreground tabular-nums">
                      {githubStats.activeDays}
                    </div>
                  </div>
                  <div className="rounded-xl border border-border bg-surface-elevated px-3 py-2">
                    <div className="text-[11px] text-muted">Best Streak</div>
                    <div className="font-mono text-sm font-semibold text-foreground tabular-nums">
                      {githubStats.longestStreak}d
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <UnavailableBox
                title="GitHub activity unavailable"
                message="Could not reach GitHub right now. Try again or visit the profile directly."
                onRetry={retryGitHub}
                retrying={githubLoading}
              />
            )}
          </div>

          <footer className="flex items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted">
            <span>
              {githubData
                ? "Live from GitHub"
                : "Live feed temporarily unavailable"}
            </span>
            {githubLink && (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-medium text-accent hover:underline dark:text-lavender"
              >
                View Profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </footer>
        </article>

        {/* LeetCode Activity Card */}
        <article className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6">
          <div className="flex flex-col gap-4">
            <header className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-accent-soft text-accent dark:text-lavender">
                  <Terminal className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <h3 className="text-base font-semibold text-foreground">
                    LeetCode Activity
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    @{PROFILE.leetcodeUsername} · {rangeMeta.label}
                  </span>
                </div>
              </div>

              {leetcodeData?.solved && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium text-accent-soft-fg tabular-nums">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-success"
                    aria-hidden="true"
                  />
                  {leetcodeData.solved.all.toLocaleString()} solved
                </span>
              )}
            </header>

            {leetcodeLoading ? (
              <HeatmapSkeleton label="Loading LeetCode submission calendar…" />
            ) : leetcodeData ? (
              <>
                <ActivityHeatmap
                  days={visibleLeetCodeDays}
                  unitSingular="submission"
                  unitPlural="submissions"
                  ariaLabel={`LeetCode submissions over the last ${rangeMeta.label}`}
                />
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-border bg-surface-elevated px-3 py-2">
                    <div className="text-[11px] text-muted">
                      Easy / Med / Hard
                    </div>
                    <div className="font-mono text-sm font-semibold text-foreground tabular-nums">
                      {leetcodeData.solved
                        ? `${leetcodeData.solved.easy} / ${leetcodeData.solved.medium} / ${leetcodeData.solved.hard}`
                        : "—"}
                    </div>
                  </div>
                  <div className="rounded-xl border border-border bg-surface-elevated px-3 py-2">
                    <div className="text-[11px] text-muted">
                      Submissions ({rangeMeta.label})
                    </div>
                    <div className="font-mono text-sm font-semibold text-foreground tabular-nums">
                      {leetcodeStats.total.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-xl border border-border bg-surface-elevated px-3 py-2">
                    <div className="text-[11px] text-muted">Max Streak</div>
                    <div className="font-mono text-sm font-semibold text-foreground tabular-nums">
                      {leetcodeData.streak}d
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <UnavailableBox
                title="LeetCode activity unavailable"
                message="Could not reach LeetCode right now. Try again or visit the profile directly."
                onRetry={retryLeetCode}
                retrying={leetcodeLoading}
              />
            )}
          </div>

          <footer className="flex items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted">
            <span>
              {leetcodeData
                ? leetcodeData.ranking
                  ? `Live from LeetCode · Rank #${leetcodeData.ranking.toLocaleString()}`
                  : "Live from LeetCode"
                : "Live feed temporarily unavailable"}
            </span>
            {leetcodeLink && (
              <a
                href={leetcodeLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-medium text-accent hover:underline dark:text-lavender"
              >
                View Profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </footer>
        </article>
      </div>
    </section>
  );
}
