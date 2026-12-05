import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchRepos, toRepos, type GithubRepoResponse } from "./github";

const gh = (overrides: Partial<GithubRepoResponse>): GithubRepoResponse => ({
  id: 1,
  name: "repo",
  html_url: "https://github.com/bernardovazm/repo",
  description: "desc",
  homepage: null,
  language: "TypeScript",
  topics: ["a"],
  stargazers_count: 2,
  fork: false,
  archived: false,
  private: false,
  pushed_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-02T00:00:00Z",
  owner: { login: "bernardovazm" },
  ...overrides,
});

describe("toRepos", () => {
  it("drops forks, archived, private and hidden repositories", () => {
    const result = toRepos(
      [
        gh({ id: 1, name: "keep" }),
        gh({ id: 2, name: "fork", fork: true }),
        gh({ id: 3, name: "old", archived: true }),
        gh({ id: 4, name: "secret", private: true }),
        gh({ id: 5, name: "BernardoVazM" }),
      ],
      ["bernardovazm"],
    );
    expect(result.map((r) => r.name)).toEqual(["keep"]);
  });

  it("maps to the compact client shape", () => {
    const [repo] = toRepos([gh({ description: "  spaced  ", topics: undefined })], []);
    expect(Object.keys(repo).sort()).toEqual(
      ["description", "homepage", "id", "image", "language", "name", "pushedAt", "stars", "topics", "url"].sort(),
    );
    expect(repo).toMatchObject({
      description: "spaced",
      topics: [],
      stars: 2,
      image: `https://opengraph.githubassets.com/${Date.parse("2026-01-01T00:00:00Z")}/bernardovazm/repo`,
    });
  });

  it("normalizes homepages and rejects non-http schemes", () => {
    const homepage = (value: string | null) => toRepos([gh({ homepage: value })], [])[0].homepage;
    expect(homepage("https://urletc.vercel.app")).toBe("https://urletc.vercel.app/");
    expect(homepage("example.dev/app")).toBe("https://example.dev/app");
    expect(homepage("   ")).toBeNull();
    expect(homepage(null)).toBeNull();
    expect(homepage("javascript:alert(1)")).toBeNull();
  });

  it("sorts by last push, falling back to updated_at", () => {
    const result = toRepos(
      [
        gh({ id: 1, name: "older", pushed_at: "2025-01-01T00:00:00Z" }),
        gh({ id: 2, name: "newer", pushed_at: "2026-06-01T00:00:00Z" }),
        gh({ id: 3, name: "never-pushed", pushed_at: null, updated_at: "2025-06-01T00:00:00Z" }),
      ],
      [],
    );
    expect(result.map((r) => r.name)).toEqual(["newer", "never-pushed", "older"]);
  });
});

describe("fetchRepos", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubEnv("GH_TOKEN", "");
    vi.stubEnv("GITHUB_TOKEN", "");
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("sends a bearer token when GH_TOKEN is set", async () => {
    vi.stubEnv("GH_TOKEN", "abc");
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify([gh({})]), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(fetchRepos("bernardovazm")).resolves.toHaveLength(1);
    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBe("Bearer abc");
  });

  it("retries, then returns an empty list outside CI", async () => {
    vi.stubEnv("CI", "");
    vi.stubEnv("VERCEL", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 503, statusText: "Unavailable" }));
    vi.stubGlobal("fetch", fetchMock);
    const result = fetchRepos("bernardovazm");
    await vi.runAllTimersAsync();
    await expect(result).resolves.toEqual([]);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("fails the build on CI and mentions an exhausted rate limit", async () => {
    vi.stubEnv("CI", "true");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("{}", { status: 403, statusText: "Forbidden", headers: { "x-ratelimit-remaining": "0" } }),
      ),
    );
    const result = fetchRepos("bernardovazm");
    const assertion = expect(result).rejects.toThrow(/rate limit exhausted; set GH_TOKEN/);
    await vi.runAllTimersAsync();
    await assertion;
  });
});
