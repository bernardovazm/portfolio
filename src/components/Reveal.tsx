"use client";

import { motion } from "motion/react";

/**
 * Fades and lifts its content the first time it scrolls into view. `data-reveal` lets the
 * <noscript> rule in the locale layout show the content when JavaScript is unavailable.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  readonly children: React.ReactNode;
  readonly delay?: number;
  readonly className?: string;
}) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
