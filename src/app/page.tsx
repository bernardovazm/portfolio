import type { Metadata } from "next";
import Link from "next/link";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { nunito } from "./fonts";

/**
 * Locale-less entry point. On Vercel, vercel.json redirects "/" by Accept-Language before
 * this file is served; elsewhere (static hosts, `next dev`) the inline script picks the
 * locale from navigator.languages and the meta refresh covers clients without JS.
 */

export const metadata: Metadata = {
  title: siteConfig.name,
  robots: { index: false, follow: true },
  alternates: { canonical: `${siteConfig.url}/${routing.defaultLocale}` },
};

const detectLocale = `(function(){var l=(navigator.languages&&navigator.languages[0])||navigator.language||"";location.replace((/^pt\\b/i.test(l)?"/pt-BR":"/${routing.defaultLocale}")+location.search+location.hash)})();`;

export default function RootPage() {
  return (
    <html lang={routing.defaultLocale} className={nunito.variable}>
      <body className="grid min-h-svh place-items-center">
        <meta httpEquiv="refresh" content={`0; url=/${routing.defaultLocale}`} />
        <script dangerouslySetInnerHTML={{ __html: detectLocale }} />
        <nav className="flex gap-4 text-sm">
          <Link href="/en" hrefLang="en" className="text-teal-400 underline-offset-4 hover:underline">
            English
          </Link>
          <Link href="/pt-BR" hrefLang="pt-BR" lang="pt-BR" className="text-teal-400 underline-offset-4 hover:underline">
            Português
          </Link>
        </nav>
      </body>
    </html>
  );
}
