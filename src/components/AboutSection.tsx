import type { ProfileInfo } from "../types/portfolio";
import { Reveal } from "./MotionPrimitives";
import SectionHeading from "./SectionHeading";
import { Card } from "./ui/card";

interface AboutSectionProps {
  profile: ProfileInfo;
}

/**
 * About section introducing background narrative inside a balanced full-width gradient-accented card.
 */
function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="tentang"
      className="scroll-mt-20 border-t border-slate-300/90 py-16 sm:py-20"
    >
      <SectionHeading
        title="Tentang"
        subtitle="Latar belakang kuliah, fokus pengembangan, dan aktivitas teknis di kampus."
      />

      <Reveal>
        <Card className="overflow-hidden bg-gradient-to-br from-white/90 via-white/85 to-[#EC4899]/10">
          <div
            aria-hidden="true"
            className="h-1 w-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899]"
          />
          <div className="space-y-4 p-6 sm:p-8">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-[15px] leading-relaxed text-slate-700 sm:text-justify"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Card>
      </Reveal>
    </section>
  );
}

export default AboutSection;
