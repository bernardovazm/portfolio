import { ArrowUpRight, Star } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import ExternalLink from "@/components/ExternalLink";
import RepoCover from "@/components/RepoCover";
import type { Repo } from "@/lib/repos";

const MAX_TOPICS = 3;

export default function RepoCard({ repo }: { readonly repo: Repo }) {
  const t = useTranslations("projects");
  const format = useFormatter();
  const extraTopics = repo.topics.length - MAX_TOPICS;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm transition-all duration-300 hover:border-teal-500/50 hover:shadow-lg hover:shadow-teal-500/20 has-[.repo-link:focus-visible]:outline-2 has-[.repo-link:focus-visible]:outline-offset-2 has-[.repo-link:focus-visible]:outline-teal-400">
      <RepoCover src={repo.image} name={repo.name} language={repo.language} />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-xl font-semibold break-words text-white transition-colors duration-200 group-hover:text-teal-400">
            <ExternalLink href={repo.url} className="repo-link after:absolute after:inset-0 focus-visible:outline-none">
              {repo.name}
            </ExternalLink>
          </h3>
          {repo.language && (
            <span className="shrink-0 rounded-full border border-teal-500/30 bg-teal-500/20 px-3 py-1 text-xs font-medium whitespace-nowrap text-teal-400">
              {repo.language}
            </span>
          )}
        </div>

        {repo.description && (
          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-zinc-300">{repo.description}</p>
        )}

        {repo.topics.length > 0 && (
          <ul className="mb-4 flex flex-wrap gap-2">
            {repo.topics.slice(0, MAX_TOPICS).map((topic) => (
              <li
                key={topic}
                className="rounded-md border border-zinc-600/50 bg-zinc-700/50 px-2 py-1 text-xs text-zinc-300"
              >
                {topic}
              </li>
            ))}
            {extraTopics > 0 && <li className="px-2 py-1 text-xs text-zinc-400">+{extraTopics}</li>}
          </ul>
        )}

        <div className="mt-auto flex min-h-8 items-center justify-between gap-3 text-xs text-zinc-400">
          <p className="flex items-center gap-3">
            <time dateTime={repo.pushedAt}>
              {t("updated", {
                date: format.dateTime(new Date(repo.pushedAt), { month: "short", year: "numeric" }),
              })}
            </time>
            {repo.stars > 0 && (
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star aria-hidden="true" size={12} />
                <span className="sr-only">{t("stars", { count: repo.stars })}</span>
                <span aria-hidden="true">{repo.stars}</span>
              </span>
            )}
          </p>
          {repo.homepage && (
            <ExternalLink
              href={repo.homepage}
              className="relative z-10 -me-2 inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold text-teal-400 transition-colors hover:bg-teal-400/10 hover:text-teal-300"
            >
              {t("liveDemo")}
              <ArrowUpRight aria-hidden="true" size={16} />
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}
