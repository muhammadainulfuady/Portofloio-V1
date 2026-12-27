import { Reveal } from "./MotionPrimitives";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

/**
 * Reusable section heading with display typography and a sapphire-sky-amber accent rule.
 */
function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mb-8" y={16}>
      <div
        aria-hidden="true"
        className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#FBBF24]"
      />
      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-100 sm:text-[28px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export default SectionHeading;
