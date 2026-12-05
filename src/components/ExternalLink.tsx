import { useTranslations } from "next-intl";

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> & {
  readonly href: string;
};

/**
 * Opens in a new tab and tells assistive technology so. `noreferrer` is omitted on purpose:
 * with Referrer-Policy strict-origin-when-cross-origin only the origin is sent, which lets
 * GitHub traffic insights credit the portfolio.
 */
export default function ExternalLink({ children, ...props }: Props) {
  const t = useTranslations("common");
  return (
    <a {...props} target="_blank" rel="noopener">
      {children}
      <span className="sr-only"> {t("opensInNewTab")}</span>
    </a>
  );
}
