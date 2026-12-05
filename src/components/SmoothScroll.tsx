"use client";

import { useEffect } from "react";

const DURATION_MS = 1000;
/** Clearance for the fixed header. */
const HEADER_OFFSET = 80;

const easeInOutQuad = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * Eased scrolling for same-page anchor links. Each frame uses behavior "instant": with CSS
 * `scroll-behavior: smooth` every scrollTo would start a native smooth scroll that the next
 * frame cancels, which stalls the animation. User input (wheel, touch, keys) interrupts it.
 */
export default function SmoothScroll() {
  useEffect(() => {
    let frame = 0;
    const cancel = () => cancelAnimationFrame(frame);

    const animateTo = (target: number) => {
      cancel();
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const start = window.scrollY;
      const distance = Math.max(0, Math.min(target, max)) - start;
      if (Math.abs(distance) < 1) return;
      let startTime: number | null = null;
      const step = (now: number) => {
        startTime ??= now;
        const progress = Math.min(1, (now - startTime) / DURATION_MS);
        window.scrollTo({ top: start + distance * easeInOutQuad(progress), behavior: "instant" });
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(decodeURIComponent(id)) : null;
      if (!target) return;

      event.preventDefault();
      animateTo(id === "top" ? 0 : target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
      // Keep keyboard and screen-reader position in sync with the scroll (skip link, nav).
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    document.addEventListener("click", onClick);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", cancel);
    return () => {
      cancel();
      document.removeEventListener("click", onClick);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, []);

  return null;
}
