import { useRef } from "react";
import { Check } from "@boxicons/react/Check";
import { Copy } from "@boxicons/react/Copy";
import { Github } from "@boxicons/react/Github";
import { LocationPin } from "@boxicons/react/LocationPin";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { GlassButton, GlassCard } from "@/components/liquid-glass";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import type { ProfileInfo } from "../../types/portfolio";
import { Reveal } from "../ui/MotionPrimitives";
import SectionHeading from "../ui/SectionHeading";

interface ContactSectionProps {
  profile: ProfileInfo;
}

/**
 * Contact section placing a Liquid Glass info card alongside Liquid Glass
 * action controls over a scroll-responsive sapphire-amber gradient stage.
 */
function ContactSection({ profile }: ContactSectionProps) {
  const { copied, copy } = useCopyToClipboard();
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });
  const topGlowY = useTransform(smoothProgress, [0, 1], [-28, 32]);
  const bottomGlowY = useTransform(smoothProgress, [0, 1], [32, -28]);

  return (
    <section
      id="kontak"
      className="scroll-mt-24 border-t border-[#242A3B] py-16 sm:py-20"
    >
      <SectionHeading
        title="Kontak"
        subtitle="Untuk diskusi proyek, kerja sama, atau pertanyaan teknis, silakan hubungi lewat email atau GitHub di bawah."
      />

      <Reveal y={28}>
        <div
          ref={stageRef}
          className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-blue-600/24 via-[#111521]/90 to-amber-500/20 p-5 sm:p-7"
        >
          <motion.div
            aria-hidden="true"
            style={{ y: topGlowY }}
            className="pointer-events-none absolute -top-14 -left-10 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.42)_0%,transparent_70%)] will-change-transform"
          />
          <motion.div
            aria-hidden="true"
            style={{ y: bottomGlowY }}
            className="pointer-events-none absolute -right-10 -bottom-14 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.34)_0%,transparent_70%)] will-change-transform"
          />

          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <GlassCard
              surface="frosted"
              tintAmount="default"
              className="min-w-0 rounded-[22px] p-5 sm:p-6 lg:col-span-7"
            >
              <div className="space-y-3">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-amber-300">
                  <LocationPin width={15} height={15} aria-hidden="true" />
                  <span>{profile.location}</span>
                </p>

                <h3 className="text-xl font-bold tracking-tight text-slate-100">
                  Hubungi saya
                </h3>

                <p className="text-sm leading-relaxed text-slate-200">
                  {profile.availability}
                </p>

                <p className="break-all pt-1 font-mono text-xs text-slate-200">
                  <span className="text-slate-300">email: </span>
                  <span className="font-medium text-sky-300">
                    {profile.email}
                  </span>
                </p>
              </div>
            </GlassCard>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <GlassButton
                type="button"
                material="tinted"
                size="lg"
                icon={
                  copied ? (
                    <Check width={16} height={16} aria-hidden="true" />
                  ) : (
                    <Copy width={16} height={16} aria-hidden="true" />
                  )
                }
                iconPosition="start"
                onClick={() => copy(profile.email)}
                className="bg-blue-600 text-white"
              >
                {copied ? "Email tersalin" : "Salin Email"}
              </GlassButton>

              <GlassButton
                material="clear"
                size="lg"
                icon={<Github width={16} height={16} aria-hidden="true" />}
                iconPosition="start"
                asChild
              >
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </GlassButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default ContactSection;
