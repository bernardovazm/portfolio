import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // The site is dark by design. Dark Reader's dynamic theme cannot resolve Tailwind's
  // variable-based gradients and drops them, which leaves the transparent hero title invisible.
  other: { "darkreader-lock": "true" },
};

/**
 * Pass-through root layout: `<html>` is rendered by app/[locale]/layout.tsx so its `lang`
 * attribute follows the route, and by the locale-less root page and 404 page.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
