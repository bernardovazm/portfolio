import { describe, expect, it } from "vitest";
import { filterRepos, isFilterActive, listLanguages, type Repo } from "./repos";

const repo = (overrides: Partial<Repo>): Repo => ({
  id: Math.random(),
  name: "repo",
  description: null,
  url: "https://github.com/u/repo",
  homepage: null,
  language: null,
  topics: [],
  stars: 0,
  pushedAt: "2026-01-01T00:00:00Z",
  image: "https://opengraph.githubassets.com/1/u/repo",
  ...overrides,
});

const repos = [
  repo({ name: "ecommerce-app", description: "Full stack virtual ecommerce", language: "C#", topics: ["react", "dotnet"] }),
  repo({ name: "desafio-comandas", description: "Solução para um desafio", language: "HTML" }),
  repo({ name: "image-clicker", language: "Python", topics: ["automation"] }),
  repo({ name: "urletc", language: "TypeScript" }),
  repo({ name: "reminders-app", language: "JavaScript", topics: ["react"] }),
  repo({ name: "lol-rank", language: "Python" }),
];

const names = (list: Repo[]) => list.map((r) => r.name);

describe("filterRepos", () => {
  it("returns everything for an empty filter", () => {
    expect(filterRepos(repos, { query: "  ", language: null })).toHaveLength(repos.length);
  });

  it("matches name, description, topics and language case-insensitively", () => {
    expect(names(filterRepos(repos, { query: "ECOMMERCE", language: null }))).toEqual(["ecommerce-app"]);
    expect(names(filterRepos(repos, { query: "react", language: null }))).toEqual(["ecommerce-app", "reminders-app"]);
    expect(names(filterRepos(repos, { query: "python", language: null }))).toEqual(["image-clicker", "lol-rank"]);
  });

  it("ignores diacritics", () => {
    expect(names(filterRepos(repos, { query: "solucao", language: null }))).toEqual(["desafio-comandas"]);
  });

  it("requires every term to match", () => {
    expect(names(filterRepos(repos, { query: "image clicker", language: null }))).toEqual(["image-clicker"]);
    expect(filterRepos(repos, { query: "image react", language: null })).toEqual([]);
  });

  it("combines language and query", () => {
    expect(names(filterRepos(repos, { query: "", language: "Python" }))).toEqual(["image-clicker", "lol-rank"]);
    expect(names(filterRepos(repos, { query: "automation", language: "Python" }))).toEqual(["image-clicker"]);
    expect(filterRepos(repos, { query: "", language: "Go" })).toEqual([]);
  });
});

describe("listLanguages", () => {
  it("orders by frequency, then name, skipping null", () => {
    expect(listLanguages([...repos, repo({ language: null })])).toEqual([
      "Python",
      "C#",
      "HTML",
      "JavaScript",
      "TypeScript",
    ]);
  });
});

describe("isFilterActive", () => {
  it("treats whitespace-only queries as inactive", () => {
    expect(isFilterActive({ query: "   ", language: null })).toBe(false);
    expect(isFilterActive({ query: "x", language: null })).toBe(true);
    expect(isFilterActive({ query: "", language: "Go" })).toBe(true);
  });
});
