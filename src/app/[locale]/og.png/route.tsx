import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { skills } from "@/content/profile";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";

/**
 * Open Graph card, exported as /<locale>/og.png. A route handler is used instead of the
 * opengraph-image convention because static export writes that file without an extension,
 * which static hosts serve as application/octet-stream.
 */

export const dynamic = "force-static";
const OG_IMAGE_SIZE = { width: 1200, height: 630 };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "hero" });
  const host = new URL(siteConfig.url).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#09090b",
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.07) 1px, transparent 0)",
          backgroundSize: "28px 28px",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#2dd4bf", fontSize: 34 }}>
          <span style={{ fontWeight: 700 }}>{"</>"}</span>
          <span style={{ color: "#a1a1aa" }}>{host}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2, lineHeight: 1 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 44, color: "#2dd4bf" }}>{t("role")}</div>
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {skills.slice(0, 6).map(({ name }) => (
            <div
              key={name}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "2px solid #27272a",
                background: "#18181b",
                color: "#d4d4d8",
                fontSize: 26,
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}
