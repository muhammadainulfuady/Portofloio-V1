import type { ProfileInfo } from "../../types/portfolio";
import { Card } from "../ui/card";
import { Reveal } from "../ui/MotionPrimitives";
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
      className="scroll-mt-20 border-t border-[#242A3B] py-16 sm:py-20"
    >
      <SectionHeading
        title="Tentang"
        subtitle="Latar belakang kuliah, fokus pengembangan, dan aktivitas teknis di kampus."
      />

      <Reveal>
        <Card className="overflow-hidden">
          <div
            aria-hidden="true"
            className="h-1 w-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#FBBF24]"
          />
          <div className="space-y-4 p-6 sm:p-8">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-[15px] leading-relaxed text-slate-300 sm:text-justify"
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
