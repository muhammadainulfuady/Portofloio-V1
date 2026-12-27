import { useEffect, useState } from "react";
import { Check } from "@boxicons/react/Check";
import { Copy } from "@boxicons/react/Copy";
import { Github } from "@boxicons/react/Github";
import { LocationPin } from "@boxicons/react/LocationPin";
import type { ProfileInfo } from "../types/portfolio";
import { Reveal } from "./MotionPrimitives";
import SectionHeading from "./SectionHeading";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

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
      className="scroll-mt-20 border-t border-slate-300/90 py-16 sm:py-20"
    >
      <SectionHeading
        title="Kontak"
        subtitle="Untuk diskusi proyek, kerja sama, atau pertanyaan teknis, silakan hubungi lewat email atau GitHub di bawah."
      />

      <Reveal>
        <Card className="overflow-hidden bg-gradient-to-br from-[#3B82F6]/12 via-white/90 to-[#EC4899]/14">
          <div
            aria-hidden="true"
            className="h-1 w-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899]"
          />
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-pink-700">
                <LocationPin width={15} height={15} aria-hidden="true" />
                <span>{profile.location}</span>
              </p>

              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                Hubungi saya
              </h3>

              <p className="text-sm leading-relaxed text-slate-700">
                {profile.availability}
              </p>

              <p className="pt-1 font-mono text-xs text-slate-700">
                <span className="text-slate-500">email: </span>
                <span className="font-medium text-slate-900">
                  {profile.email}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Button
                type="button"
                variant="gradient"
                onClick={handleCopyEmail}
              >
                {copied ? (
                  <>
                    <Check width={16} height={16} aria-hidden="true" />
                    <span>Email tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy width={16} height={16} aria-hidden="true" />
                    <span>Salin Email</span>
                  </>
                )}
              </Button>

              <Button variant="outline" asChild>
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <Github width={16} height={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </Button>
            </div>
          </div>
        </Card>
      </Reveal>
    </section>
  );
}

export default ContactSection;
