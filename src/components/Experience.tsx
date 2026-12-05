import { useFormatter, useTranslations } from "next-intl";
import SectionHeading from "@/components/SectionHeading";
import { experience, parseMonth } from "@/content/profile";

const MONTH_YEAR = { month: "short", year: "numeric", timeZone: "UTC" } as const;

export default function Experience() {
  const t = useTranslations("experience");
  const format = useFormatter();

  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
      <SectionHeading id="experience-title" title={t("title")} />
      <ol className="relative mx-auto max-w-3xl space-y-6 before:absolute before:inset-y-3 before:start-[5px] before:w-px before:bg-zinc-800">
        {experience.map(({ id, company, start, end }) => {
          const skills = t.raw(`jobs.${id}.skills`) as string[];
          return (
            <li key={id} className="relative ps-8">
              <span
                aria-hidden="true"
                className={`absolute start-0 top-7 size-[11px] rounded-full border-2 border-teal-400 ${end ? "bg-zinc-950" : "bg-teal-400"}`}
              />
              <article className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold text-zinc-50">{t(`jobs.${id}.title`)}</h3>
                  <p className="text-sm text-zinc-400 tabular-nums">
                    <time dateTime={start}>{format.dateTime(parseMonth(start), MONTH_YEAR)}</time>
                    {" – "}
                    {end ? <time dateTime={end}>{format.dateTime(parseMonth(end), MONTH_YEAR)}</time> : t("present")}
                  </p>
                </div>
                <p className="mt-1 font-medium text-teal-400">
                  {company} <span className="font-normal text-zinc-400">· {t(`jobs.${id}.location`)}</span>
                </p>
                <p className="mt-4 leading-relaxed text-pretty text-zinc-300">{t(`jobs.${id}.description`)}</p>
                <ul aria-label={t("skillsLabel")} className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li key={skill} className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
