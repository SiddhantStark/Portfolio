import type { Project } from "@/data/projects";
import type {
  GitHubActivityData,
  HeatmapDay,
  HeatmapLevel,
} from "@/lib/activity-types";

export type GitHubRepoSummary = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  topics?: string[];
};

function getGitHubAuthHeaders(): Record<string, string> {
  const token = process.env.GITHUB_TOKEN?.trim();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

/**
 * Fetches public repositories for a GitHub user on the server.
 * Uses GITHUB_TOKEN when configured to avoid unauthenticated rate limits.
 * Fails gracefully by returning an empty array when unavailable or rate-limited
 * so the portfolio never fabricates repository metadata.
 */
export async function fetchGitHubRepos(
  username: string
): Promise<GitHubRepoSummary[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "siddhant-portfolio",
          ...getGitHubAuthHeaders(),
        },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return [];
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      return [];
    }

    return data.filter(
      (repo): repo is GitHubRepoSummary =>
        typeof repo === "object" &&
        repo !== null &&
        typeof (repo as GitHubRepoSummary).name === "string" &&
        typeof (repo as GitHubRepoSummary).html_url === "string"
    );
  } catch {
    return [];
  }
}

/**
 * Merges verifiable GitHub repository metadata onto curated project entries
 * that declare a matching `githubRepo` name.
 */
export function enrichProjectsWithGitHub(
  projects: Project[],
  repos: GitHubRepoSummary[]
): Project[] {
  if (repos.length === 0) return projects;

  const repoMap = new Map(
    repos.map((repo) => [repo.name.toLowerCase(), repo])
  );

  return projects.map((project) => {
    if (!project.githubRepo) return project;
    const match = repoMap.get(project.githubRepo.toLowerCase());
    if (!match) return project;

    const repoTopics = Array.isArray(match.topics)
      ? match.topics
          .filter(
            (t): t is string => typeof t === "string" && t.trim().length > 0
          )
          .slice(0, 5)
      : [];

    return {
      ...project,
      description: project.isPlaceholder
        ? match.description ?? project.description
        : project.description,
      tags: repoTopics.length > 0 ? repoTopics : project.tags.slice(0, 5),
      githubUrl: match.html_url,
      liveUrl:
        project.liveUrl ??
        (match.homepage && match.homepage.startsWith("http")
          ? match.homepage
          : undefined),
      language: match.language,
      stars: match.stargazers_count,
    };
  });
}

function mapGraphQLLevel(level: string): HeatmapLevel {
  switch (level) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

function clampLevel(value: number): HeatmapLevel {
  if (value <= 0) return 0;
  if (value === 1) return 1;
  if (value === 2) return 2;
  if (value === 3) return 3;
  return 4;
}

/**
 * Strategy 1: Official GitHub GraphQL API (used when GITHUB_TOKEN is set).
 */
async function fetchGitHubActivityGraphQL(
  username: string,
  token: string
): Promise<GitHubActivityData | null> {
  const query = `
    query ($username: String!) {
      user(login: $username) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "siddhant-portfolio",
    },
    body: JSON.stringify({ query, variables: { username } }),
    next: { revalidate: 3600 },
  });

  if (!response.ok) return null;

  const json = (await response.json()) as {
    data?: {
      user?: {
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions?: number;
            weeks?: Array<{
              contributionDays?: Array<{
                date: string;
                contributionCount: number;
                contributionLevel: string;
              }>;
            }>;
          };
        };
      };
    };
  };

  const calendar =
    json.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar?.weeks) return null;

  const days: HeatmapDay[] = [];
  for (const week of calendar.weeks) {
    for (const day of week.contributionDays ?? []) {
      days.push({
        date: day.date,
        count: day.contributionCount,
        level: mapGraphQLLevel(day.contributionLevel),
      });
    }
  }

  days.sort((a, b) => a.date.localeCompare(b.date));

  return {
    username,
    totalContributions:
      typeof calendar.totalContributions === "number"
        ? calendar.totalContributions
        : days.reduce((sum, d) => sum + d.count, 0),
    days,
    fetchedAt: new Date().toISOString(),
    source: "graphql",
  };
}

/**
 * Strategy 2: GitHub's public contributions calendar HTML endpoint (no token required).
 */
async function fetchGitHubActivityPublicCalendar(
  username: string
): Promise<GitHubActivityData | null> {
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(username)}/contributions`,
    {
      headers: {
        Accept: "text/html",
        "X-Requested-With": "XMLHttpRequest",
        "User-Agent": "siddhant-portfolio",
      },
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) return null;
  const html = await response.text();

  // Extract tooltip counts keyed by cell id:
  // <tool-tip ... for="contribution-day-component-0-1">3 contributions on January 1st.</tool-tip>
  const countById = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let tooltipMatch: RegExpExecArray | null;
  while ((tooltipMatch = tooltipRegex.exec(html)) !== null) {
    const targetId = tooltipMatch[1];
    const text = tooltipMatch[2].replace(/<[^>]+>/g, "").trim();
    if (/^No contributions/i.test(text)) {
      countById.set(targetId, 0);
    } else {
      const numMatch = text.match(/^([\d,]+)\s+contribution/i);
      if (numMatch) {
        countById.set(targetId, Number(numMatch[1].replace(/,/g, "")));
      }
    }
  }

  // Extract day cells: <td ... data-date="YYYY-MM-DD" ... id="..." ... data-level="0..4" ...>
  const tdRegex = /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/gi;
  const days: HeatmapDay[] = [];
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const date = tdMatch[1];
    const levelMatch = tag.match(/\bdata-level="(\d+)"/i);
    const idMatch = tag.match(/\bid="([^"]+)"/i);
    const level = clampLevel(levelMatch ? Number(levelMatch[1]) : 0);
    const count = idMatch ? (countById.get(idMatch[1]) ?? 0) : 0;
    days.push({ date, count, level });
  }

  if (days.length === 0) return null;
  days.sort((a, b) => a.date.localeCompare(b.date));

  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const summed = days.reduce((sum, d) => sum + d.count, 0);
  const totalContributions = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ""))
    : summed;

  return {
    username,
    totalContributions,
    days,
    fetchedAt: new Date().toISOString(),
    source: "public-calendar",
  };
}

/**
 * Strategy 3: Public JSON fallback (github-contributions-api).
 */
async function fetchGitHubActivityFallbackApi(
  username: string
): Promise<GitHubActivityData | null> {
  const response = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) return null;

  const json = (await response.json()) as {
    total?: { lastYear?: number };
    contributions?: Array<{ date: string; count: number; level: number }>;
  };

  if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
    return null;
  }

  const days: HeatmapDay[] = json.contributions
    .filter(
      (item) =>
        typeof item.date === "string" && typeof item.count === "number"
    )
    .map((item) => ({
      date: item.date,
      count: item.count,
      level: clampLevel(item.level),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (days.length === 0) return null;

  return {
    username,
    totalContributions:
      typeof json.total?.lastYear === "number"
        ? json.total.lastYear
        : days.reduce((sum, d) => sum + d.count, 0),
    days,
    fetchedAt: new Date().toISOString(),
    source: "fallback-api",
  };
}

/**
 * Fetches live GitHub contribution calendar for a user on the server.
 * Never fabricates data: returns null if all upstream sources fail.
 */
export async function fetchGitHubActivity(
  username: string
): Promise<GitHubActivityData | null> {
  const token = process.env.GITHUB_TOKEN?.trim();

  if (token) {
    try {
      const graphqlData = await fetchGitHubActivityGraphQL(username, token);
      if (graphqlData) return graphqlData;
    } catch {
      // Fall through to public calendar
    }
  }

  try {
    const publicData = await fetchGitHubActivityPublicCalendar(username);
    if (publicData) return publicData;
  } catch {
    // Fall through to fallback API
  }

  try {
    return await fetchGitHubActivityFallbackApi(username);
  } catch {
    return null;
  }
}
