import type { ReactNode } from "react";
import { motion } from "motion/react";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}

/**
 * Scroll-triggered entrance animation with crisp slide and focus transition.
 */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  x = 0,
  className,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.58, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export { SMOOTH_EASE };
