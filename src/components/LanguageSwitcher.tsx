import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";

const LABELS = {
  en: { short: "EN", name: "English" },
  "pt-BR": { short: "PT", name: "Português" },
} as const;

/**
 * Plain links: each locale is a separate static page. The current section is kept as the
 * hash so switching language does not lose the reader's place.
 */
export default function LanguageSwitcher({ section }: { readonly section?: string | null }) {
  const locale = useLocale();
  const t = useTranslations("navigation");

  return (
    <div role="group" aria-label={t("language")} className="flex rounded-lg border border-zinc-800 p-0.5 text-xs font-bold">
      {routing.locales.map((code) => {
        const current = code === locale;
        return (
          <a
            key={code}
            href={`/${code}${section ? `#${section}` : ""}`}
            hrefLang={code}
            lang={code}
            aria-current={current ? "true" : undefined}
            className={`inline-flex h-8 min-w-9 items-center justify-center rounded-md px-2 transition-colors ${
              current ? "bg-zinc-800 text-teal-300" : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            <abbr title={LABELS[code].name} className="no-underline">
              {LABELS[code].short}
            </abbr>
            <span className="sr-only"> {LABELS[code].name}</span>
          </a>
        );
      })}
    </div>
  );
}
