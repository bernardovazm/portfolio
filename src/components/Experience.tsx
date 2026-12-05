import { useFormatter, useTranslations } from "next-intl";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experience, parseMonth } from "@/content/profile";

const MONTH_YEAR = { month: "short", year: "numeric", timeZone: "UTC" } as const;

export default function Experience() {
  const t = useTranslations("experience");
  const format = useFormatter();

  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading id="experience-title" title={t("title")} />
      <ol className="mx-auto max-w-3xl space-y-8">
        {experience.map(({ id, company, start, end }) => {
          const skills = t.raw(`jobs.${id}.skills`) as string[];
          return (
            <li key={id}>
              <Reveal>
                <article className="rounded-lg bg-zinc-800 p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-teal-400">{t(`jobs.${id}.title`)}</h3>
                  <p className="text-lg text-white opacity-90">{company}</p>
                  <p className="text-sm opacity-70">
                    {t(`jobs.${id}.location`)} ·{" "}
                    <time dateTime={start}>{format.dateTime(parseMonth(start), MONTH_YEAR)}</time>
                    {" – "}
                    {end ? <time dateTime={end}>{format.dateTime(parseMonth(end), MONTH_YEAR)}</time> : t("present")}
                  </p>
                  <p className="mt-4 text-pretty opacity-80">{t(`jobs.${id}.description`)}</p>
                  <ul aria-label={t("skillsLabel")} className="mt-6 flex flex-wrap gap-2 text-sm">
                    {skills.map((skill) => (
                      <li key={skill} className="rounded-full bg-zinc-700 px-3 py-1 text-zinc-300">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
