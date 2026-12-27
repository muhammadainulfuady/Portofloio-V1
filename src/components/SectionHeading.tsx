import { Reveal } from "./MotionPrimitives";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

/**
 * Reusable section heading with display typography and a blue-violet-pink gradient accent rule.
 */
function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mb-8" y={12}>
      <div
        aria-hidden="true"
        className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899]"
      />
      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export default SectionHeading;
