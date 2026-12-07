interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
}

/**
 * Reusable numbered section heading with monospace prefix.
 */
function SectionHeading({ number, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <div className="flex items-baseline gap-2.5">
        <span className="font-mono text-sm font-medium text-emerald-600 dark:text-emerald-400">
          {number}
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-[26px] dark:text-zinc-100">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
