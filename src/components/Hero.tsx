import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import HeroSkills from "@/components/HeroSkills";

/** Entrance animations are CSS keyframes so the hero shows without waiting for hydration. */
export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col items-center justify-center gap-6 px-4 text-center"
    >
      <div className="flex flex-col items-center gap-2">
        <h1
          id="hero-title"
          className="animate-rise bg-linear-to-br from-teal-400 to-indigo-500 bg-clip-text pb-1 text-4xl font-extrabold text-balance text-transparent [animation-delay:100ms] sm:text-5xl"
        >
          {t("role")}
        </h1>
        <p className="max-w-xl animate-fade-in text-lg text-pretty opacity-90 [animation-delay:300ms]">
          {t("description")}
        </p>
      </div>

      <div className="animate-fade-in [animation-delay:1000ms] [animation-duration:500ms]">
        <HeroSkills label={t("skillsLabel")} showAllLabel={t("showAllSkills")} />
      </div>

      <a
        href="#experience"
        aria-label={t("scrollHint")}
        className="group absolute bottom-6 inline-flex size-11 animate-fade-in items-center justify-center [animation-delay:1500ms] [animation-duration:800ms]"
      >
        <ChevronDown
          aria-hidden="true"
          size={32}
          className="animate-bob opacity-50 transition-[opacity,scale] duration-300 group-hover:scale-110 group-hover:opacity-80 group-active:scale-95"
        />
      </a>
    </section>
  );
}
