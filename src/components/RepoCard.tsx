import { ArrowUpRight, Star } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import ExternalLink from "@/components/ExternalLink";
import RepoCover from "@/components/RepoCover";
import { languageColor } from "@/lib/languages";
import type { Repo } from "@/lib/repos";

const MAX_TOPICS = 3;

export default function RepoCard({ repo }: { readonly repo: Repo }) {
  const t = useTranslations("projects");
  const format = useFormatter();
  const extraTopics = repo.topics.length - MAX_TOPICS;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition-colors hover:border-teal-500/50 has-[.repo-link:focus-visible]:outline-2 has-[.repo-link:focus-visible]:outline-offset-2 has-[.repo-link:focus-visible]:outline-teal-400">
      <RepoCover src={repo.image} name={repo.name} language={repo.language} />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-lg font-semibold break-words text-zinc-50 transition-colors group-hover:text-teal-300">
            <ExternalLink href={repo.url} className="repo-link after:absolute after:inset-0 focus-visible:outline-none">
              {repo.name}
            </ExternalLink>
          </h3>
          {repo.stars > 0 && (
            <span className="inline-flex shrink-0 items-center gap-1 text-sm text-zinc-400 tabular-nums">
              <Star aria-hidden="true" size={14} />
              <span className="sr-only">{t("stars", { count: repo.stars })}</span>
              <span aria-hidden="true">{repo.stars}</span>
            </span>
          )}
        </div>

        {repo.description && <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">{repo.description}</p>}

        {repo.topics.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {repo.topics.slice(0, MAX_TOPICS).map((topic) => (
              <li key={topic} className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300">
                {topic}
              </li>
            ))}
            {extraTopics > 0 && <li className="px-1 py-0.5 text-xs text-zinc-400">+{extraTopics}</li>}
          </ul>
        )}

        <div className="mt-auto space-y-1 pt-2 text-sm text-zinc-400">
          <div className="flex min-h-8 items-center justify-between gap-3">
            {repo.language ? (
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: languageColor(repo.language) }}
                />
                <span className="truncate">{repo.language}</span>
              </span>
            ) : (
              <span />
            )}
            {repo.homepage && (
              <ExternalLink
                href={repo.homepage}
                className="relative z-10 -me-2 inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 font-semibold text-teal-400 transition-colors hover:bg-teal-400/10 hover:text-teal-300"
              >
                {t("liveDemo")}
                <ArrowUpRight aria-hidden="true" size={16} />
              </ExternalLink>
            )}
          </div>
          <p className="text-xs">
            <time dateTime={repo.pushedAt}>
              {t("updated", {
                date: format.dateTime(new Date(repo.pushedAt), { month: "short", year: "numeric" }),
              })}
            </time>
          </p>
        </div>
      </div>
    </article>
  );
}
