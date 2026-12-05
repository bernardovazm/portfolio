import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { fetchRepos } from "@/lib/github";

type Props = { readonly params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const [repos, tMeta, tHero] = await Promise.all([
    fetchRepos(),
    getTranslations("metadata"),
    getTranslations("hero"),
  ]);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: `${siteConfig.url}/${locale}`,
    jobTitle: tHero("role"),
    description: tMeta("description"),
    address: { "@type": "PostalAddress", addressLocality: "Belo Horizonte", addressRegion: "MG", addressCountry: "BR" },
    sameAs: Object.values(siteConfig.socials),
  };

  return (
    <>
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Experience />
        <Education />
        <Projects repos={repos} />
        <Contact />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
