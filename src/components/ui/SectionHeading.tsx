import { motion } from "motion/react";
import { SMOOTH_EASE } from "./MotionPrimitives";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

/**
 * Reusable section heading with choreographed accent bar sweep and staggered typography entrance.
 */
function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: SMOOTH_EASE }}
        className="mb-3 h-1 w-10 origin-left rounded-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#FBBF24]"
      />
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.56, delay: 0.08, ease: SMOOTH_EASE }}
        className="font-display text-2xl font-bold tracking-tight text-slate-100 sm:text-[28px]"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.54, delay: 0.16, ease: SMOOTH_EASE }}
          className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

export default SectionHeading;
