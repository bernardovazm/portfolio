import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "pt-BR"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

/** Open Graph locale codes for each route locale. */
export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  "pt-BR": "pt_BR",
};
