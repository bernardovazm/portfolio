"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop({ label }: { readonly label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href="#top"
      aria-label={label}
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : true}
      className={`fixed right-5 bottom-5 z-40 inline-flex size-12 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-teal-300 shadow-lg backdrop-blur transition-[opacity,translate] duration-300 hover:border-teal-500/60 hover:text-teal-200 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp aria-hidden="true" size={22} />
    </a>
  );
}
