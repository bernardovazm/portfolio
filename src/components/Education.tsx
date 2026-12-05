import { Award, ExternalLink as ExternalLinkIcon, GraduationCap, Languages } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import ExternalLink from "@/components/ExternalLink";
import SectionHeading from "@/components/SectionHeading";
import { certifications, education, parseMonth } from "@/content/profile";

const MONTH_YEAR = { month: "short", year: "numeric", timeZone: "UTC" } as const;

function SubHeading({ icon: Icon, children }: { icon: typeof Award; children: React.ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-teal-400">
      <Icon aria-hidden="true" size={18} />
      {children}
    </h3>
  );
}

export default function Education() {
  const t = useTranslations("education");
  const format = useFormatter();

  return (
    <section id="education" aria-labelledby="education-title" className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
      <SectionHeading id="education-title" title={t("title")} />
      <div className="mx-auto max-w-3xl space-y-10">
        <div>
          <SubHeading icon={GraduationCap}>{t("academic")}</SubHeading>
          <ul className="space-y-4">
            {education.map(({ id, start, end }) => (
              <li key={id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
                <p className="text-lg font-semibold text-zinc-50">{t(`${id}.title`)}</p>
                <p className="mt-1 text-zinc-300">{t(`${id}.institution`)}</p>
                <p className="mt-1 text-sm text-zinc-400 tabular-nums">
                  <time dateTime={start}>{start}</time> – <time dateTime={end}>{end}</time>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SubHeading icon={Award}>{t("certifications.title")}</SubHeading>
          <ul className="space-y-4">
            {certifications.map(({ id, issuer, date, url }) => (
              <li key={id}>
                <ExternalLink
                  href={url}
                  className="group flex items-start justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 transition-colors hover:border-teal-500/50 hover:bg-zinc-900"
                >
                  <span>
                    <span className="block text-lg font-semibold text-zinc-50 group-hover:text-teal-300">
                      {t(`certifications.items.${id}`)}
                    </span>
                    <span className="mt-1 block text-sm text-zinc-400">
                      {issuer} · <time dateTime={date}>{format.dateTime(parseMonth(date), MONTH_YEAR)}</time>
                    </span>
                  </span>
                  <ExternalLinkIcon
                    aria-hidden="true"
                    size={18}
                    className="mt-1 shrink-0 text-zinc-500 transition-colors group-hover:text-teal-300"
                  />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SubHeading icon={Languages}>{t("languages.title")}</SubHeading>
          <ul className="flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 text-zinc-300 sm:flex-row sm:gap-8">
            <li>{t("languages.portuguese")}</li>
            <li>{t("languages.english")}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
