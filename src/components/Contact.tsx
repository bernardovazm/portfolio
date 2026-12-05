import { FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiInstagram } from "react-icons/si";
import ContactForm from "@/components/ContactForm";
import ExternalLink from "@/components/ExternalLink";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig, type SocialKey } from "@/config/site";

const ICONS: Record<SocialKey, IconType | typeof FileText> = {
  github: SiGithub,
  linkedin: FaLinkedin,
  lattes: FileText,
  instagram: SiInstagram,
};

export default function Contact() {
  const t = useTranslations("contact");
  const socials = Object.entries(siteConfig.socials) as [SocialKey, string][];

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
      <SectionHeading id="contact-title" title={t("title")} subtitle={t("subtitle")} />
      <ul className="flex flex-wrap justify-center gap-3">
        {socials.map(([key, url]) => {
          const Icon = ICONS[key];
          return (
            <li key={key}>
              <ExternalLink
                href={url}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-800"
              >
                <Icon aria-hidden="true" size={18} />
                {t(`links.${key}`)}
              </ExternalLink>
            </li>
          );
        })}
      </ul>
      {siteConfig.contactEmail && <ContactForm email={siteConfig.contactEmail} />}
    </section>
  );
}
