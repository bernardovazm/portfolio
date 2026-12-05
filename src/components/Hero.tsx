import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import ExternalLink from "@/components/ExternalLink";
import { siteConfig } from "@/config/site";
import { skills } from "@/content/profile";

export default function Hero() {
  const t = useTranslations("hero");
  const tLinks = useTranslations("contact.links");

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col items-center justify-center px-4 pt-24 pb-28 text-center"
    >
      <h1 id="hero-title" className="text-4xl font-extrabold tracking-tight text-balance text-zinc-50 sm:text-6xl">
        {siteConfig.name}
      </h1>
      <p className="mt-3 text-xl font-semibold text-teal-400 sm:text-2xl">{t("role")}</p>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-zinc-300 motion-safe:animate-fade-up">
        {t("description")}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:100ms]">
        <a
          href="#projects"
          className="inline-flex h-11 items-center rounded-lg bg-teal-400 px-5 font-semibold text-zinc-950 transition-colors hover:bg-teal-300"
        >
          {t("viewProjects")}
        </a>
        <a
          href="#contact"
          className="inline-flex h-11 items-center rounded-lg border border-zinc-700 px-5 font-semibold text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
        >
          {t("getInTouch")}
        </a>
        <ExternalLink
          href={siteConfig.socials.github}
          className="inline-flex size-11 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
        >
          <SiGithub aria-hidden="true" size={20} />
          <span className="sr-only">{tLinks("github")}</span>
        </ExternalLink>
        <ExternalLink
          href={siteConfig.socials.linkedin}
          className="inline-flex size-11 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
        >
          <FaLinkedin aria-hidden="true" size={20} />
          <span className="sr-only">{tLinks("linkedin")}</span>
        </ExternalLink>
      </div>

      <ul
        aria-label={t("skillsLabel")}
        className="mt-12 flex max-w-2xl flex-wrap justify-center gap-2 motion-safe:animate-fade-up motion-safe:[animation-delay:200ms]"
      >
        {skills.map(({ name, icon: Icon }) => (
          <li
            key={name}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1.5 text-sm text-zinc-300"
          >
            <Icon aria-hidden="true" size={16} className="text-zinc-400" />
            {name}
          </li>
        ))}
      </ul>

      <a
        href="#experience"
        aria-label={t("scrollHint")}
        className="absolute bottom-6 inline-flex size-11 items-center justify-center rounded-full text-zinc-500 transition-colors hover:text-zinc-200"
      >
        <ChevronDown aria-hidden="true" size={28} className="motion-safe:animate-bounce motion-safe:[animation-iteration-count:3]" />
      </a>
    </section>
  );
}
