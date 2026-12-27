import type { ComponentType } from "react";
import type { BoxIconProps } from "@boxicons/react";
import { BookContent } from "@boxicons/react/BookContent";
import { Cloud } from "@boxicons/react/Cloud";
import { Database } from "@boxicons/react/Database";
import { Docker } from "@boxicons/react/Docker";
import { Github } from "@boxicons/react/Github";
import { Terminal } from "@boxicons/react/Terminal";
import { motion } from "motion/react";
import type { SkillGroup, SkillItem } from "../../types/portfolio";
import { Card } from "../ui/card";
import { Reveal, SMOOTH_EASE } from "../ui/MotionPrimitives";
import SectionHeading from "../ui/SectionHeading";

interface TechStackSectionProps {
  skillGroups: SkillGroup[];
}

const BOXICON_OVERRIDES: Record<string, ComponentType<BoxIconProps>> = {
  GitHub: Github,
  Railway: Cloud,
  Docker: Docker,
  TiDB: Database,
  "Jupyter Notebook": BookContent,
};

function SkillBadge({ skill, index }: { skill: SkillItem; index: number }) {
  const OverrideIcon = BOXICON_OVERRIDES[skill.name];
  const FallbackIcon = OverrideIcon ?? Terminal;

  return (
    <motion.li
      initial={{ opacity: 0, y: 12, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -2, scale: 1.03 }}
      transition={{
        duration: 0.32,
        delay: index * 0.035,
        ease: SMOOTH_EASE,
      }}
      className="inline-flex items-center gap-2 rounded-md border border-[#2A3142] bg-[#161B28] px-2.5 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-200"
    >
      {OverrideIcon ? (
        <OverrideIcon
          width={15}
          height={15}
          aria-hidden="true"
          className="shrink-0 text-sky-400"
        />
      ) : skill.icon ? (
        <img
          src={skill.icon}
          alt=""
          width={16}
          height={16}
          loading="lazy"
          aria-hidden="true"
          className="h-4 w-4 shrink-0 object-contain"
        />
      ) : (
        <FallbackIcon
          width={15}
          height={15}
          aria-hidden="true"
          className="shrink-0 text-sky-400"
        />
      )}
      <span>{skill.name}</span>
    </motion.li>
  );
}

/**
 * Dedicated section grouping skills into Bahasa Pemrograman, Framework & Library, Database, DevOps, and Tools.
 */
function TechStackSection({ skillGroups }: TechStackSectionProps) {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-20 border-t border-[#242A3B] py-16 sm:py-20"
    >
      <SectionHeading
        title="Tech Stack"
        subtitle="Bahasa pemrograman, framework, database, DevOps, dan tools yang biasa saya pakai saat membangun proyek."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, idx) => {
          const spanClass =
            idx < 2
              ? "lg:col-span-3"
              : idx === 4
                ? "sm:col-span-2 lg:col-span-2"
                : "lg:col-span-2";

          return (
            <Reveal
              key={group.title}
              delay={idx * 0.07}
              className={`min-w-0 ${spanClass}`}
            >
              <Card className="h-full p-5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                  {group.title}
                </h3>

                <ul className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((skill, skillIdx) => (
                    <SkillBadge
                      key={skill.name}
                      skill={skill}
                      index={skillIdx}
                    />
                  ))}
                </ul>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default TechStackSection;
