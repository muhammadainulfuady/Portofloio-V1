import { useEffect, useState } from "react";
import type {
  GitHubRepoApiResponse,
  GitHubTrackedRepo,
  GitHubTrackingData,
  GitHubUserApiResponse,
} from "../types/github";

const CACHE_TTL_MS = 15 * 60 * 1000;

function getCacheKey(username: string): string {
  return `github-tracking:${username.toLowerCase()}`;
}

function readCachedData(username: string): {
  data: GitHubTrackingData | null;
  isFresh: boolean;
} {
  try {
    const raw = localStorage.getItem(getCacheKey(username));
    if (!raw) return { data: null, isFresh: false };

    const parsed = JSON.parse(raw) as GitHubTrackingData;
    const age = Date.now() - parsed.fetchedAt;
    return {
      data: parsed,
      isFresh: age >= 0 && age < CACHE_TTL_MS,
    };
  } catch {
    return { data: null, isFresh: false };
  }
}

function saveCachedData(username: string, data: GitHubTrackingData): void {
  try {
    localStorage.setItem(getCacheKey(username), JSON.stringify(data));
  } catch {
    // Abaikan jika penyimpanan localStorage penuh atau dibatasi
  }
}

function mapRepo(repo: GitHubRepoApiResponse): GitHubTrackedRepo {
  return {
    name: repo.name,
    htmlUrl: repo.html_url,
    description: repo.description,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    pushedAt: repo.pushed_at,
  };
}

export interface UseGitHubTrackingResult {
  data: GitHubTrackingData | null;
  isLoading: boolean;
  isError: boolean;
}

/**
 * Fetches public GitHub profile and repository stats without a token,
 * backed by a 15-minute localStorage cache and stale-data fallback.
 */
export function useGitHubTracking(username: string): UseGitHubTrackingResult {
  const [initialCache] = useState(() => readCachedData(username));
  const [data, setData] = useState<GitHubTrackingData | null>(
    initialCache.data,
  );
  const [isLoading, setIsLoading] = useState<boolean>(!initialCache.isFresh);
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    if (!username || initialCache.isFresh) return;

    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" },
          }),
          fetch(
            `https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`,
            {
              signal: controller.signal,
              headers: { Accept: "application/vnd.github+json" },
            },
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error(`GitHub API HTTP ${userRes.status}/${reposRes.status}`);
        }

        const userJson = (await userRes.json()) as GitHubUserApiResponse;
        const reposJson = (await reposRes.json()) as GitHubRepoApiResponse[];

        const ownRepos = reposJson.filter((repo) => !repo.fork).map(mapRepo);
        const reposByName: Record<string, GitHubTrackedRepo> = {};
        for (const repo of ownRepos) {
          reposByName[repo.name.toLowerCase()] = repo;
        }

        const payload: GitHubTrackingData = {
          publicRepos: userJson.public_repos,
          followers: userJson.followers,
          reposByName,
          latestRepos: ownRepos.slice(0, 4),
          fetchedAt: Date.now(),
        };

        saveCachedData(username, payload);
        setData(payload);
        setIsError(false);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setIsError(true);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void fetchGitHub();

    return () => {
      controller.abort();
    };
  }, [username, initialCache.isFresh]);

  return { data, isLoading, isError };
}
