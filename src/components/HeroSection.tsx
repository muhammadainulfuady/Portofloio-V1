import { ArrowDown, FileText } from "lucide-react";
import type { ProfileInfo } from "../types/portfolio";
import GitHubIcon from "./icons/GitHubIcon";

interface HeroSectionProps {
  profile: ProfileInfo;
}

/**
 * Hero section with primary actions and a developer profile/terminal card.
 */
function HeroSection({ profile }: HeroSectionProps) {
  const terminalRows = [
    { key: "domisili", value: profile.terminalSummary.domisili },
    { key: "fokus", value: profile.terminalSummary.fokus },
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Kolom kiri: Identitas & CTA */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            <span>$ status --{profile.terminalSummary.status}</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15] dark:text-zinc-100">
            {profile.name}
          </h1>

          <p className="mt-2 font-mono text-base font-medium text-emerald-600 sm:text-lg dark:text-emerald-400">
            {profile.role}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {profile.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#proyek"
              className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
            >
              <span>Lihat Proyek</span>
              <ArrowDown size={15} strokeWidth={2} aria-hidden="true" />
            </a>

            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
            >
              <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Lihat CV</span>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Kolom kanan: Foto + System Info Card */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#111114]">
            <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              </div>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                whoami.json
              </span>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-4">
                <img
                  src={profile.photoUrl}
                  alt={`Foto profil ${profile.name}`}
                  className="aspect-square h-24 w-24 shrink-0 rounded-md border border-zinc-200 bg-zinc-100 object-cover object-top sm:h-28 sm:w-28 dark:border-zinc-800 dark:bg-zinc-900"
                />
                <div className="min-w-0">
                  <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    {profile.handle}
                  </p>
                  <p className="mt-1 truncate text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {profile.availability}
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-2 border-t border-zinc-200 pt-4 font-mono text-xs dark:border-zinc-800">
                {terminalRows.map((row) => (
                  <div
                    key={row.key}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <dt className="shrink-0 text-zinc-500">{row.key}:</dt>
                    <dd className="text-right text-zinc-800 dark:text-zinc-200">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
