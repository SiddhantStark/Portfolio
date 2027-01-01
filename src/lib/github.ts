import type { Project } from "@/data/projects";

export type GitHubRepoSummary = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
};

/**
 * Fetches public repositories for a GitHub user on the server.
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

    return {
      ...project,
      description: project.isPlaceholder
        ? match.description ?? project.description
        : project.description,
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

