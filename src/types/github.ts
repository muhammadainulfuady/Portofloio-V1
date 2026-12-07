export interface GitHubUserApiResponse {
  public_repos: number;
  followers: number;
  html_url: string;
}

export interface GitHubRepoApiResponse {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

export interface GitHubTrackedRepo {
  name: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
}

export interface GitHubTrackingData {
  publicRepos: number;
  followers: number;
  reposByName: Record<string, GitHubTrackedRepo>;
  latestRepos: GitHubTrackedRepo[];
  fetchedAt: number;
}
