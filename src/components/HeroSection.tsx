import { ArrowDown } from "@boxicons/react/ArrowDown";
import { FileDetail } from "@boxicons/react/FileDetail";
import { Github } from "@boxicons/react/Github";
import { motion } from "motion/react";
import type { ProfileInfo } from "../types/portfolio";
import { SMOOTH_EASE } from "./MotionPrimitives";
import { Button } from "./ui/button";

interface HeroSectionProps {
  profile: ProfileInfo;
}

/**
 * Hero section with animated editorial intro on the left and a clean standalone portrait photo on the right.
 */
function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section className="py-12 sm:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Kolom kiri: Identitas & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: SMOOTH_EASE }}
          className="lg:col-span-7"
        >
          <p className="inline-flex items-center gap-2 font-mono text-xs font-medium text-violet-700">
            <span
              className="h-2 w-2 rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899]"
              aria-hidden="true"
            />
            <span>Tersedia untuk proyek &amp; kolaborasi</span>
          </p>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            {profile.name}
          </h1>

          <p className="mt-2 inline-block bg-gradient-to-r from-blue-700 via-violet-700 to-pink-700 bg-clip-text font-display text-lg font-bold text-transparent sm:text-xl">
            {profile.role}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-700">
            {profile.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="gradient" size="lg" asChild>
              <a href="#proyek">
                <span>Lihat Proyek</span>
                <ArrowDown width={17} height={17} aria-hidden="true" />
              </a>
            </Button>

            <Button variant="outline" size="lg" asChild>
              <a href={profile.cvUrl} target="_blank" rel="noreferrer">
                <FileDetail width={17} height={17} aria-hidden="true" />
                <span>Lihat CV</span>
              </a>
            </Button>

            <Button variant="outline" size="lg" asChild>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                <Github width={17} height={17} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Kolom kanan: Foto profil bersih tanpa kotak kartu teks */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: SMOOTH_EASE }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[300px] sm:max-w-[330px]">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[22px] bg-gradient-to-br from-[#3B82F6]/35 via-[#8B5CF6]/30 to-[#EC4899]/35 blur-md"
            />
            <div className="relative overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md ring-1 ring-slate-300/80">
              <img
                src={profile.photoUrl}
                alt={`Foto profil ${profile.name}`}
                width={1221}
                height={1289}
                fetchPriority="high"
                className="aspect-[1221/1289] h-auto w-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
