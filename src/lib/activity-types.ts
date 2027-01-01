export type HeatmapLevel = 0 | 1 | 2 | 3 | 4;

export type HeatmapDay = {
  /** ISO calendar date: YYYY-MM-DD */
  date: string;
  count: number;
  level: HeatmapLevel;
};

export type GitHubActivityData = {
  username: string;
  totalContributions: number;
  days: HeatmapDay[];
  fetchedAt: string;
  source: "graphql" | "public-calendar" | "fallback-api";
};

export type LeetCodeSolvedBreakdown = {
  all: number;
  easy: number;
  medium: number;
  hard: number;
};

export type LeetCodeActivityData = {
  username: string;
  ranking: number | null;
  streak: number;
  totalActiveDays: number;
  solved: LeetCodeSolvedBreakdown | null;
  days: HeatmapDay[];
  fetchedAt: string;
};

export type CodingActivityPayload = {
  github: GitHubActivityData | null;
  leetcode: LeetCodeActivityData | null;
};

