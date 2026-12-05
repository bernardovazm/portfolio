import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import SmoothScroll from "@/components/SmoothScroll";
import ViewCounter from "@/components/ViewCounter";
import { siteConfig } from "@/config/site";
import { ogLocales, routing } from "@/i18n/routing";
import { nunito } from "../fonts";

type Props = {
  readonly children: React.ReactNode;
  readonly params: Promise<{ locale: string }>;
};

/** Namespaces read by client components; the rest of the catalog stays on the server. */
const CLIENT_NAMESPACES = ["common", "navigation", "projects", "contact"] as const;

/** Scroll reveals start hidden in the server HTML; without JavaScript nothing would show them. */
const NO_SCRIPT_CSS = "[data-reveal]{opacity:1!important;transform:none!important}";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t("title", { name: siteConfig.name });
  const description = t("description");
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `/${l}`]));

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    alternates: {
      canonical: `/${locale}`,
      languages: { ...languages, "x-default": `/${routing.defaultLocale}` },
    },
    openGraph: {
      type: "website",
      url: `/${locale}`,
      siteName: siteConfig.name,
      title,
      description,
      locale: ogLocales[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [{ url: `/${locale}/og.png`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`/${locale}/og.png`] },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const [messages, t] = await Promise.all([getMessages(), getTranslations("common")]);
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]));

  return (
    <html lang={locale} className={nunito.variable}>
      <body>
        <a
          href="#main"
          className="sr-only rounded-md bg-teal-400 px-4 py-2 font-semibold text-zinc-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider messages={clientMessages}>
          <NavBar />
          {children}
        </NextIntlClientProvider>
        <Footer />
        <SmoothScroll />
        <ViewCounter />
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
      </body>
    </html>
  );
}
