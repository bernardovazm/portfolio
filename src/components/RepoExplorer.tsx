"use client";

import { Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import RepoCard from "@/components/RepoCard";
import { filterRepos, INITIAL_VISIBLE_REPOS, isFilterActive, listLanguages, type Repo } from "@/lib/repos";

const ALL = "";

export default function RepoExplorer({ repos }: { readonly repos: readonly Repo[] }) {
  const t = useTranslations("projects");
  const id = useId();
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState(ALL);
  const [expanded, setExpanded] = useState(false);
  const deferredQuery = useDeferredValue(query);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const focusFirstRevealed = useRef(false);

  const languages = useMemo(() => listLanguages(repos), [repos]);
  const filtering = isFilterActive({ query: deferredQuery, language: language || null });
  const matches = useMemo(
    () => filterRepos(repos, { query: deferredQuery, language: language || null }),
    [repos, deferredQuery, language],
  );
  const visible = filtering || expanded ? matches : matches.slice(0, INITIAL_VISIBLE_REPOS);
  const canExpand = !filtering && matches.length > INITIAL_VISIBLE_REPOS;

  // After "show all", move focus to the first newly revealed card so keyboard users land on
  // the new content instead of a button that has jumped far below it.
  useEffect(() => {
    if (!expanded || !focusFirstRevealed.current) return;
    focusFirstRevealed.current = false;
    listRef.current?.querySelectorAll<HTMLElement>(".repo-link")[INITIAL_VISIBLE_REPOS]?.focus();
  }, [expanded]);

  const toggleExpanded = () => {
    focusFirstRevealed.current = !expanded;
    setExpanded(!expanded);
  };

  // The empty state (and this button) unmounts once results return; keep focus in the filters.
  const clear = () => {
    setQuery("");
    setLanguage(ALL);
    searchRef.current?.focus();
  };

  return (
    <div>
      <div role="search" className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor={`${id}-q`} className="sr-only">
            {t("searchLabel")}
          </label>
          <Search
            aria-hidden="true"
            size={18}
            className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-zinc-400"
          />
          <input
            ref={searchRef}
            id={`${id}-q`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            autoComplete="off"
            spellCheck={false}
            className="h-11 w-full rounded-lg border border-zinc-500 bg-zinc-900 ps-10 pe-3 text-zinc-100 transition-colors placeholder:text-zinc-400 hover:border-zinc-400"
          />
        </div>
        <label htmlFor={`${id}-lang`} className="sr-only">
          {t("languageLabel")}
        </label>
        <select
          id={`${id}-lang`}
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="h-11 rounded-lg border border-zinc-500 bg-zinc-900 px-3 text-zinc-100 transition-colors hover:border-zinc-400 sm:w-56"
        >
          <option value={ALL}>{t("allLanguages")}</option>
          {languages.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <p role="status" className="mb-6 text-sm text-zinc-400">
        {t("results", { count: matches.length })}
      </p>

      {matches.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 px-6 py-12 text-center">
          <p className="text-zinc-300">{t("empty")}</p>
          <button
            type="button"
            onClick={clear}
            className="mt-4 inline-flex h-10 items-center rounded-lg bg-teal-500/20 px-4 text-sm font-semibold text-zinc-100 transition-colors hover:bg-teal-500/30"
          >
            {t("clearFilters")}
          </button>
        </div>
      ) : (
        <ul ref={listRef} id={`${id}-list`} className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((repo, index) => (
              <motion.li
                key={repo.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, margin: "0px 0px -5% 0px" }}
                transition={{
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                  delay: (index % 3) * 0.08,
                  layout: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                }}
                data-reveal=""
              >
                <RepoCard repo={repo} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      {canExpand && (
        <div className="mt-8 text-center">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={`${id}-list`}
            onClick={toggleExpanded}
            className="inline-flex h-12 items-center rounded-lg bg-teal-500/20 px-6 font-semibold text-zinc-100 transition-colors hover:bg-teal-500/30"
          >
            {expanded ? t("showLess") : t("showAll", { count: matches.length })}
          </button>
        </div>
      )}
    </div>
  );
}
