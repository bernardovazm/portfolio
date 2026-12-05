import viewCounter from "./view-counter.json";

const DEFAULT_SITE_URL = "https://bernardovazm.vercel.app";

export const siteConfig = {
  name: "Bernardo Vaz",
  githubUsername: "bernardovazm",
  /** Canonical origin used for metadata, sitemap and the view counter host check. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, ""),
  sourceUrl: "https://github.com/bernardovazm/portfolio",
  location: "Belo Horizonte, MG, Brazil",
  /** Recipient for the contact form; the form is not rendered when unset. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  socials: {
    github: "https://github.com/bernardovazm",
    linkedin: "https://www.linkedin.com/in/bernardovazm",
    lattes: "https://lattes.cnpq.br/0822217141495921",
    instagram: "https://instagram.com/bernardovazmelo",
  },
  /** Repositories never listed in the projects grid, in addition to forks and archived repos. */
  hiddenRepos: ["bernardovazm"],
  viewCounter,
} as const;

export type SocialKey = keyof typeof siteConfig.socials;
