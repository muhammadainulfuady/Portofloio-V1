import type { ReactNode, RefObject } from "react";
import { motion, useScroll, useSpring } from "motion/react";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  scale?: number;
  className?: string;
}

/**
 * GPU-composited scroll-triggered vertical reveal (transform + opacity only, no blur)
 * designed to stay smooth at 60fps and prevent horizontal overflow on mobile.
 */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  scale = 0.975,
  className,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.62, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollTimelineTrackProps {
  targetRef: RefObject<HTMLElement | null>;
}

/**
 * Vertical timeline progress line drawn downward in sync with scroll position.
 */
export function ScrollTimelineTrack({ targetRef }: ScrollTimelineTrackProps) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 78%", "end 62%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.span
      aria-hidden="true"
      style={{ scaleY }}
      className="pointer-events-none absolute top-0 bottom-0 -left-px w-[2px] origin-top rounded-full bg-gradient-to-b from-sky-400 via-blue-500 to-amber-400 will-change-transform"
    />
  );
}

export { SMOOTH_EASE };
