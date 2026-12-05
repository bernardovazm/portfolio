import { Award, ExternalLink as ExternalLinkIcon, GraduationCap } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import ExternalLink from "@/components/ExternalLink";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { certifications, education, parseMonth } from "@/content/profile";

const MONTH_YEAR = { month: "short", year: "numeric", timeZone: "UTC" } as const;
const CARD = "flex items-start gap-3 rounded-lg bg-zinc-800 p-6 shadow-lg";

function CardBody({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <span className="min-w-0 flex-1">
      <span className="block text-lg font-semibold text-teal-400">{title}</span>
      <span className="block text-white opacity-90">{subtitle}</span>
      <span className="mt-1 block text-sm opacity-70">{children}</span>
    </span>
  );
}

export default function Education() {
  const t = useTranslations("education");
  const format = useFormatter();

  return (
    <section id="education" aria-labelledby="education-title" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading id="education-title" title={t("title")} />
      <div className="mx-auto max-w-3xl">
        <h3 className="mb-4 text-xl font-semibold text-teal-400">{t("academic")}</h3>
        <ul className="space-y-6">
          {education.map(({ id, start, end }) => (
            <li key={id}>
              <Reveal className={CARD}>
                <GraduationCap aria-hidden="true" size={20} className="mt-1 shrink-0 text-teal-400" />
                <CardBody title={t(`${id}.title`)} subtitle={t(`${id}.institution`)}>
                  <time dateTime={start}>{start}</time> – <time dateTime={end}>{end}</time>
                </CardBody>
              </Reveal>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 mb-4 text-xl font-semibold text-teal-400">{t("certifications.title")}</h3>
        <ul className="space-y-6">
          {certifications.map(({ id, issuer, date, url }) => (
            <li key={id}>
              <Reveal>
                <ExternalLink href={url} className={`${CARD} group transition-colors hover:bg-zinc-700/70`}>
                  <Award aria-hidden="true" size={20} className="mt-1 shrink-0 text-teal-400" />
                  <CardBody title={t(`certifications.items.${id}`)} subtitle={issuer}>
                    <time dateTime={date}>{format.dateTime(parseMonth(date), MONTH_YEAR)}</time>
                  </CardBody>
                  <ExternalLinkIcon
                    aria-hidden="true"
                    size={16}
                    className="mt-1.5 shrink-0 text-teal-400 opacity-60 transition-opacity group-hover:opacity-100"
                  />
                </ExternalLink>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 rounded-lg bg-zinc-800 p-6">
          <h3 className="mb-2 font-semibold text-teal-400">{t("languages.title")}</h3>
          <ul className="flex flex-col gap-x-4 gap-y-1 text-sm sm:flex-row">
            <li>{t("languages.portuguese")}</li>
            <li>{t("languages.english")}</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
