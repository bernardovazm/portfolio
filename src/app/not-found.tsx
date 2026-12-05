import type { Metadata } from "next";
import en from "../../messages/en.json";
import ptBR from "../../messages/pt-BR.json";
import { nunito } from "./fonts";

/** Exported as 404.html; outside any locale, so it shows both languages. */

export const metadata: Metadata = {
  title: `404 · ${en.notFound.title}`,
  robots: { index: false },
};

const variants = [
  { locale: "en", messages: en.notFound },
  { locale: "pt-BR", messages: ptBR.notFound },
] as const;

export default function NotFound() {
  return (
    <html lang="en" className={nunito.variable}>
      <body>
        <main className="mx-auto flex min-h-svh max-w-xl flex-col justify-center gap-10 px-6 py-16">
          <p className="font-mono text-6xl font-bold text-teal-400" aria-hidden="true">
            404
          </p>
          {variants.map(({ locale, messages }) => (
            <section key={locale} lang={locale} className="space-y-3">
              <h1 className="text-2xl font-bold text-zinc-50">{messages.title}</h1>
              <p className="text-zinc-400">{messages.description}</p>
              <a
                href={`/${locale}`}
                hrefLang={locale}
                className="inline-flex items-center gap-1 font-semibold text-teal-400 underline-offset-4 hover:underline"
              >
                {messages.back} <span aria-hidden="true">→</span>
              </a>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
