import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import ExternalLink from "@/components/ExternalLink";
import RepoExplorer from "@/components/RepoExplorer";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";
import type { Repo } from "@/lib/repos";

export default function Projects({ repos }: { readonly repos: readonly Repo[] }) {
  const t = useTranslations("projects");

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
      <SectionHeading id="projects-title" title={t("title")} subtitle={repos.length > 0 ? t("subtitle") : undefined} />
      {repos.length > 0 ? (
        <RepoExplorer repos={repos} />
      ) : (
        <p className="text-center text-zinc-400">{t("unavailable")}</p>
      )}
      <p className="mt-10 text-center">
        <ExternalLink
          href={`${siteConfig.socials.github}?tab=repositories`}
          className="inline-flex items-center gap-1.5 font-semibold text-teal-400 underline-offset-4 hover:underline"
        >
          {t("viewOnGitHub")}
          <ArrowRight aria-hidden="true" size={16} />
        </ExternalLink>
      </p>
    </section>
  );
}
