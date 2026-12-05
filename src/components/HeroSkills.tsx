"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { MAIN_SKILLS_COUNT, skills } from "@/content/profile";

/** Icon row with names revealed on hover; "⋯" expands from the main skills to the full list. */
export default function HeroSkills({ label, showAllLabel }: { readonly label: string; readonly showAllLabel: string }) {
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const visible = expanded ? skills : skills.slice(0, MAIN_SKILLS_COUNT);

  return (
    // tabIndex lets focus land on the list when the expand button unmounts.
    <ul ref={listRef} tabIndex={-1} aria-label={label} className="mt-4 flex max-w-md flex-wrap justify-center gap-4">
      <AnimatePresence initial={false}>
        {visible.map(({ name, icon: Icon }, index) => (
          <motion.li
            key={name}
            layout
            initial={{ opacity: 0, scale: 0.6, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, delay: Math.max(0, index - MAIN_SKILLS_COUNT) * 0.05 }}
            className="group flex w-16 flex-col items-center gap-1"
          >
            <Icon aria-hidden="true" size={24} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span className="text-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100">{name}</span>
          </motion.li>
        ))}
      </AnimatePresence>
      {!expanded && (
        <motion.li layout className="flex w-16 flex-col items-center gap-1">
          <button
            type="button"
            aria-label={showAllLabel}
            aria-expanded={false}
            onClick={() => {
              setExpanded(true);
              listRef.current?.focus({ preventScroll: true });
            }}
            className="-mt-2 flex size-10 cursor-pointer items-center justify-center rounded-md text-white/60 transition-colors duration-200 hover:text-white/90"
          >
            <span aria-hidden="true" className="text-lg leading-none font-bold">
              ⋯
            </span>
          </button>
        </motion.li>
      )}
    </ul>
  );
}
