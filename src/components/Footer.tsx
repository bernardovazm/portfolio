import { useTranslations } from "next-intl";
import BackToTop from "@/components/BackToTop";
import ExternalLink from "@/components/ExternalLink";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("navigation");
  // Evaluated at build time; the page is static.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-900 px-4 pt-10 pb-24 text-center text-sm text-zinc-400 sm:pb-12">
      <p>
        © {year} {siteConfig.name} · {t("builtWith")} ·{" "}
        <ExternalLink href={siteConfig.sourceUrl} className="underline decoration-zinc-600 underline-offset-4 hover:text-zinc-200 hover:decoration-zinc-400">
          {t("source")}
        </ExternalLink>
      </p>
      <BackToTop label={tNav("backToTop")} />
    </footer>
  );
}
