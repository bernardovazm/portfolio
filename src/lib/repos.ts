export interface Repo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  /** ISO timestamp of the last push. */
  pushedAt: string;
  image: string;
}

export interface RepoFilter {
  query: string;
  /** Exact language name, or null for every language. */
  language: string | null;
}

/** Number of cards shown before "show all" when no filter is active. */
export const INITIAL_VISIBLE_REPOS = 6;

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/** Every whitespace-separated term must appear in the name, description, topics or language. */
export function filterRepos(repos: readonly Repo[], { query, language }: RepoFilter): Repo[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return repos.filter((repo) => {
    if (language && repo.language !== language) return false;
    if (terms.length === 0) return true;
    const haystack = normalize([repo.name, repo.description ?? "", repo.language ?? "", ...repo.topics].join(" "));
    return terms.every((term) => haystack.includes(term));
  });
}

/** Languages present in the list, most frequent first, ties alphabetical. */
export function listLanguages(repos: readonly Repo[]): string[] {
  const counts = new Map<string, number>();
  for (const { language } of repos) {
    if (language) counts.set(language, (counts.get(language) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name]) => name);
}

export function isFilterActive({ query, language }: RepoFilter) {
  return query.trim() !== "" || language !== null;
}
