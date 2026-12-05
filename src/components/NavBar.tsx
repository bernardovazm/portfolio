"use client";

import { Code, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { siteConfig } from "@/config/site";

const SECTIONS = ["experience", "education", "projects", "contact"] as const;
type Section = (typeof SECTIONS)[number];

function useActiveSection() {
  const [active, setActive] = useState<Section | null>(null);

  useEffect(() => {
    const visible = new Set<string>();
    // A thin band across the middle of the viewport: the section crossing it is "current".
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        update();
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    // The last section is shorter than the viewport, so it can never reach the band alone;
    // at the bottom of the page it is the current one.
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const update = () =>
      setActive(atBottom() ? SECTIONS[SECTIONS.length - 1] : (SECTIONS.find((id) => visible.has(id)) ?? null));

    for (const id of SECTIONS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return active;
}

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);
  return scrolled;
}

export default function NavBar() {
  const t = useTranslations("navigation");
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const scrolled = useScrolled();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Disclosure behavior: Escape (focus back to the toggle), outside pointer, focus leaving
  // the header, or growing to the desktop breakpoint all close the menu.
  useEffect(() => {
    if (!open) return;
    const header = headerRef.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      if (header?.contains(document.activeElement)) toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!header?.contains(event.target as Node)) setOpen(false);
    };
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (next && !header?.contains(next)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 640px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    header?.addEventListener("focusout", onFocusOut);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      header?.removeEventListener("focusout", onFocusOut);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <nav aria-label={t("label")} className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <a href="#top" className="flex items-center gap-2 rounded-md font-bold text-teal-400">
          <Code aria-hidden="true" size={22} />
          <span className="text-zinc-50">{siteConfig.name}</span>
        </a>

        <div className="hidden items-center gap-6 sm:flex">
          <ul className="flex gap-1 text-sm font-medium">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`relative inline-flex h-9 items-center rounded-md px-3 transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:rounded-full after:bg-teal-400 after:transition-transform after:duration-300 ${
                    active === id
                      ? "text-teal-300 after:scale-x-100"
                      : "text-zinc-300 after:scale-x-0 hover:text-zinc-50"
                  }`}
                >
                  {t(id)}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher section={active} />
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md text-zinc-200 sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("closeMenu") : t("openMenu")}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-zinc-800 bg-zinc-950 sm:hidden">
        <ul className="mx-auto max-w-6xl px-2 py-2">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={`flex h-12 items-center rounded-md px-3 font-medium ${
                  active === id ? "text-teal-300" : "text-zinc-200"
                }`}
              >
                {t(id)}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex justify-center border-t border-zinc-800 px-4 py-3">
          <LanguageSwitcher section={active} />
        </div>
      </div>
    </header>
  );
}
