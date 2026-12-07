import { useEffect, useState } from "react";
import { Check, Copy, MapPin } from "lucide-react";
import type { ProfileInfo } from "../types/portfolio";
import GitHubIcon from "./icons/GitHubIcon";
import SectionHeading from "./SectionHeading";

interface ContactSectionProps {
  profile: ProfileInfo;
}

/**
 * Contact section featuring email copy action and GitHub profile link.
 */
function ContactSection({ profile }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="kontak"
      className="scroll-mt-20 border-t border-zinc-200 py-16 sm:py-20 dark:border-zinc-800"
    >
      <SectionHeading
        number="06."
        title="Kontak"
        subtitle="Tertarik berkolaborasi, berdiskusi soal pengembangan backend, atau ada peluang proyek? Silakan hubungi lewat jalur di bawah ini."
      />

      <div className="rounded-lg border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#111114]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
              <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{profile.location}</span>
            </p>

            <h3 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Mari terhubung
            </h3>

            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {profile.availability}
            </p>

            <p className="pt-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">
              <span className="text-zinc-400 dark:text-zinc-500">email: </span>
              <span className="text-zinc-800 dark:text-zinc-200">
                {profile.email}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-emerald-600 px-4 py-2.5 font-mono text-xs font-medium text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
            >
              {copied ? (
                <>
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                  <span>Email tersalin</span>
                </>
              ) : (
                <>
                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Salin Email</span>
                </>
              )}
            </button>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-zinc-50 px-4 py-2.5 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <GitHubIcon size={14} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
