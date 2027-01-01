import type {
  HeatmapDay,
  HeatmapLevel,
  LeetCodeActivityData,
  LeetCodeSolvedBreakdown,
} from "@/lib/activity-types";

const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";

const LEETCODE_ACTIVITY_QUERY = `
  query userPortfolioActivity($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        ranking
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
  }
`;

type LeetCodeGraphQLResponse = {
  data?: {
    matchedUser?: {
      username?: string;
      profile?: {
        ranking?: number | null;
      };
      submitStatsGlobal?: {
        acSubmissionNum?: Array<{
          difficulty: string;
          count: number;
        }>;
      };
      userCalendar?: {
        streak?: number;
        totalActiveDays?: number;
        submissionCalendar?: string;
      };
    } | null;
  };
};

function toUtcDateKey(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function computeSubmissionLevel(count: number, maxCount: number): HeatmapLevel {
  if (count <= 0) return 0;
  if (maxCount <= 4) {
    if (count === 1) return 1;
    if (count === 2) return 2;
    if (count === 3) return 3;
    return 4;
  }
  const ratio = count / maxCount;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

function parseSolvedBreakdown(
  items?: Array<{ difficulty: string; count: number }>
): LeetCodeSolvedBreakdown | null {
  if (!Array.isArray(items) || items.length === 0) return null;

  const findCount = (diff: string) =>
    items.find((i) => i.difficulty.toLowerCase() === diff)?.count ?? 0;

  return {
    all: findCount("all"),
    easy: findCount("easy"),
    medium: findCount("medium"),
    hard: findCount("hard"),
  };
}

/**
 * Fetches live LeetCode stats and rolling 12-month submission calendar via
 * LeetCode's public GraphQL API. Returns null if unavailable so no data is fabricated.
 */
export async function fetchLeetCodeActivity(
  username: string
): Promise<LeetCodeActivityData | null> {
  try {
    const response = await fetch(LEETCODE_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        Origin: "https://leetcode.com",
        "User-Agent": "Mozilla/5.0 (compatible; PortfolioBot/1.0)",
      },
      body: JSON.stringify({
        query: LEETCODE_ACTIVITY_QUERY,
        variables: { username },
      }),
      next: { revalidate: 3600 },
    });

    if (!response.ok) return null;

    const json = (await response.json()) as LeetCodeGraphQLResponse;
    const matchedUser = json.data?.matchedUser;
    if (!matchedUser) return null;

    const calendarMap = new Map<string, number>();
    const rawCalendar = matchedUser.userCalendar?.submissionCalendar;
    if (typeof rawCalendar === "string" && rawCalendar.trim().length > 0) {
      try {
        const parsed = JSON.parse(rawCalendar) as Record<string, number>;
        for (const [tsSec, count] of Object.entries(parsed)) {
          const ms = Number(tsSec) * 1000;
          if (!Number.isFinite(ms) || typeof count !== "number") continue;
          const key = toUtcDateKey(new Date(ms));
          calendarMap.set(key, (calendarMap.get(key) ?? 0) + count);
        }
      } catch {
        // Keep empty calendarMap if JSON is malformed
      }
    }

    // Build rolling 365-day window ending today (UTC)
    const today = new Date();
    const endUtc = new Date(
      Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())
    );
    const totalDays = 365;

    let maxCount = 0;
    const rawDays: Array<{ date: string; count: number }> = [];
    for (let offset = totalDays - 1; offset >= 0; offset--) {
      const d = new Date(endUtc.getTime() - offset * 86_400_000);
      const date = toUtcDateKey(d);
      const count = calendarMap.get(date) ?? 0;
      if (count > maxCount) maxCount = count;
      rawDays.push({ date, count });
    }

    const days: HeatmapDay[] = rawDays.map((day) => ({
      date: day.date,
      count: day.count,
      level: computeSubmissionLevel(day.count, maxCount),
    }));

    return {
      username: matchedUser.username ?? username,
      ranking:
        typeof matchedUser.profile?.ranking === "number"
          ? matchedUser.profile.ranking
          : null,
      streak: matchedUser.userCalendar?.streak ?? 0,
      totalActiveDays: matchedUser.userCalendar?.totalActiveDays ?? 0,
      solved: parseSolvedBreakdown(matchedUser.submitStatsGlobal?.acSubmissionNum),
      days,
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

