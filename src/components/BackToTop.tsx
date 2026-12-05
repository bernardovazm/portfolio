"use client";

import { ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const SHOW_AFTER_PX = 300;

/** A link to #top, so SmoothScroll animates it and it still works before hydration. */
export default function BackToTop({ label }: { readonly label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#top"
          aria-label={label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed right-6 bottom-6 z-40 rounded-full border border-teal-500/20 bg-teal-500/20 p-3 backdrop-blur-sm transition-colors hover:bg-teal-500/30 sm:right-8 sm:bottom-8"
        >
          <ChevronUp aria-hidden="true" size={24} className="text-teal-400" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
