import { siteConfig } from "@/config/site";
import type { Repo } from "@/lib/repos";

/** Subset of the GitHub REST "repository" object this site reads. */
export interface GithubRepoResponse {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  private: boolean;
  pushed_at: string | null;
  updated_at: string;
  owner: { login: string };
}

const API = "https://api.github.com";
const MAX_ATTEMPTS = 3;
const TIMEOUT_MS = 10_000;

function normalizeHomepage(homepage: string | null): string | null {
  const value = homepage?.trim();
  if (!value) return null;
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withScheme);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Maps the GitHub payload to the compact shape rendered by the client. Only these
 * fields reach the RSC payload; spreading the raw objects added ~100 KB per locale.
 */
export function toRepos(
  data: readonly GithubRepoResponse[],
  hidden: readonly string[] = siteConfig.hiddenRepos,
): Repo[] {
  const hiddenNames = new Set(hidden.map((name) => name.toLowerCase()));
  return data
    .filter((r) => !r.fork && !r.archived && !r.private && !hiddenNames.has(r.name.toLowerCase()))
    .map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description?.trim() || null,
      url: r.html_url,
      homepage: normalizeHomepage(r.homepage),
      language: r.language,
      topics: r.topics ?? [],
      stars: r.stargazers_count,
      pushedAt: r.pushed_at ?? r.updated_at,
      // The first path segment is GitHub's cache key; tying it to the last push refreshes stale previews.
      image: `https://opengraph.githubassets.com/${Date.parse(r.pushed_at ?? r.updated_at) || 1}/${r.owner.login}/${r.name}`,
    }))
    .sort((a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt));
}

function shouldFailBuild() {
  return Boolean(process.env.CI || process.env.VERCEL);
}

/**
 * Fetches public repositories at build time. On CI/Vercel a failure aborts the build so
 * the previous deployment stays live instead of shipping an empty projects section;
 * locally it degrades to an empty list. GH_TOKEN (any token, no scopes needed) raises the
 * unauthenticated limit of 60 requests/hour, which shared build IPs exhaust easily.
 */
export async function fetchRepos(username: string = siteConfig.githubUsername): Promise<Repo[]> {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  const url = `${API}/users/${encodeURIComponent(username)}/repos?per_page=100&type=owner&sort=pushed`;
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        // Short-lived: shared by both locale renders of one build (and dev reloads) without
        // carrying a stale list into the next deploy, since Vercel restores .next/cache.
        next: { revalidate: 300 },
      });
      if (!res.ok) {
        const remaining = res.headers.get("x-ratelimit-remaining");
        throw new Error(
          `GitHub API responded ${res.status} ${res.statusText}` +
            (remaining === "0" ? " (rate limit exhausted; set GH_TOKEN)" : ""),
        );
      }
      return toRepos((await res.json()) as GithubRepoResponse[]);
    } catch (error) {
      lastError = error;
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** (attempt - 1)));
      }
    }
  }

  const message = `Failed to fetch repositories for "${username}": ${String(lastError)}`;
  if (shouldFailBuild()) throw new Error(message, { cause: lastError });
  console.warn(`[github] ${message}. Rendering without projects.`);
  return [];
}
