import {
  BarChart3,
  Boxes,
  BrainCircuit,
  KeyRound,
  Layers,
  Server,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { SkillGroup, SkillItem } from "../types/portfolio";
import SectionHeading from "./SectionHeading";

interface TechStackSectionProps {
  skillGroups: SkillGroup[];
}

const CONCEPT_ICONS: Record<string, LucideIcon> = {
  "RESTful API": Server,
  "JWT & OTP Auth": KeyRound,
  MVC: Layers,
  "Clean Architecture": Boxes,
  "Dasar Machine Learning": BrainCircuit,
  "CRISP-DM": BarChart3,
  "IT Support & TKJ": Wrench,
};

function SkillBadge({ skill }: { skill: SkillItem }) {
  const FallbackIcon = CONCEPT_ICONS[skill.name] ?? Terminal;

  return (
    <li className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700">
      {skill.icon ? (
        <img
          src={skill.icon}
          alt=""
          width={16}
          height={16}
          loading="lazy"
          aria-hidden="true"
          className={
            skill.invertDark
              ? "h-4 w-4 shrink-0 object-contain dark:invert"
              : "h-4 w-4 shrink-0 object-contain"
          }
        />
      ) : (
        <FallbackIcon
          size={14}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-emerald-600 dark:text-emerald-400"
        />
      )}
      <span>{skill.name}</span>
    </li>
  );
}

/**
 * Dedicated section displaying categorized technical skills with brand logos and concept icons.
 */
function TechStackSection({ skillGroups }: TechStackSectionProps) {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-20 border-t border-zinc-200 py-16 sm:py-20 dark:border-zinc-800"
    >
      <SectionHeading
        number="02."
        title="Tech Stack"
        subtitle="Bahasa pemrograman, framework, database, serta tools yang saya gunakan dalam pengembangan."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#111114]"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {group.title}
            </h3>

            <ul className="mt-3.5 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <SkillBadge key={skill.name} skill={skill} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechStackSection;
