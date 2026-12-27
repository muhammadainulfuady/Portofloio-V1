import { motion } from "motion/react";
import type { ProfileInfo } from "../../types/portfolio";
import { Card } from "../ui/card";
import { Reveal, SMOOTH_EASE } from "../ui/MotionPrimitives";
import SectionHeading from "../ui/SectionHeading";

interface AboutSectionProps {
  profile: ProfileInfo;
}

/**
 * About section introducing background narrative inside a balanced full-width bordered dark card.
 */
function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="tentang"
      className="scroll-mt-24 border-t border-[#242A3B] py-16 sm:py-20"
    >
      <SectionHeading
        title="Tentang"
        subtitle="Latar belakang kuliah, fokus pengembangan, dan aktivitas teknis di kampus."
      />

      <Reveal y={28}>
        <Card className="overflow-hidden">
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.72, ease: SMOOTH_EASE }}
            className="h-1 w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#FBBF24]"
          />
          <div className="space-y-4 p-6 sm:p-8">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.54,
                  delay: 0.08 + index * 0.09,
                  ease: SMOOTH_EASE,
                }}
                className="text-justify text-[15px] leading-relaxed text-slate-300"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </Card>
      </Reveal>
    </section>
  );
}

export default AboutSection;
