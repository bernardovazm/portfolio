import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Fully static site: GitHub data is fetched at build time, so every deploy is a snapshot.
  output: "export",
  images: { unoptimized: true },
};

export default withNextIntl(nextConfig);
