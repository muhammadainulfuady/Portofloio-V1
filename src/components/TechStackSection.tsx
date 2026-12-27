import type { ComponentType } from "react";
import type { BoxIconProps } from "@boxicons/react";
import { BarChartSquare } from "@boxicons/react/BarChartSquare";
import { BrainCircuit } from "@boxicons/react/BrainCircuit";
import { Cog } from "@boxicons/react/Cog";
import { Cube } from "@boxicons/react/Cube";
import { Key } from "@boxicons/react/Key";
import { Layers } from "@boxicons/react/Layers";
import { Server } from "@boxicons/react/Server";
import { Terminal } from "@boxicons/react/Terminal";
import type { SkillGroup, SkillItem } from "../types/portfolio";
import { Reveal } from "./MotionPrimitives";
import SectionHeading from "./SectionHeading";
import { Card } from "./ui/card";

interface TechStackSectionProps {
  skillGroups: SkillGroup[];
}

const CONCEPT_ICONS: Record<string, ComponentType<BoxIconProps>> = {
  "RESTful API": Server,
  "JWT & OTP Auth": Key,
  MVC: Layers,
  "Clean Architecture": Cube,
  "Dasar Machine Learning": BrainCircuit,
  "CRISP-DM": BarChartSquare,
  "IT Support & TKJ": Cog,
};

function SkillBadge({ skill }: { skill: SkillItem }) {
  const FallbackIcon = CONCEPT_ICONS[skill.name] ?? Terminal;

  return (
    <li className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-gradient-to-r from-[#3B82F6]/10 via-white/90 to-[#EC4899]/10 px-2.5 py-1.5 font-mono text-xs text-slate-800 transition-colors hover:border-violet-600/50">
      {skill.icon ? (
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
          className="shrink-0 text-violet-700"
        />
      )}
      <span>{skill.name}</span>
    </li>
  );
}

/**
 * Dedicated section displaying categorized technical skills with brand logos and Boxicons concept icons.
 */
function TechStackSection({ skillGroups }: TechStackSectionProps) {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-20 border-t border-slate-300/90 py-16 sm:py-20"
    >
      <SectionHeading
        title="Tech Stack"
        subtitle="Bahasa, framework, dan perangkat yang biasa saya pakai saat membangun proyek."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skillGroups.map((group, idx) => (
          <Reveal key={group.title} delay={idx * 0.06}>
            <Card className="h-full p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-700">
                {group.title}
              </h3>

              <ul className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <SkillBadge key={skill.name} skill={skill} />
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default TechStackSection;
