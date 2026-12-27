import { useRef } from "react";
import { ArrowDown } from "@boxicons/react/ArrowDown";
import { FileDetail } from "@boxicons/react/FileDetail";
import { Github } from "@boxicons/react/Github";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { GlassButton } from "@/components/liquid-glass";
import type { ProfileInfo } from "../../types/portfolio";
import { SMOOTH_EASE } from "../ui/MotionPrimitives";

interface HeroSectionProps {
  profile: ProfileInfo;
}

interface OrbitTechItem {
  name: string;
  iconSrc: string;
  brighten?: boolean;
}

const OUTER_ORBIT_TECH: OrbitTechItem[] = [
  { name: "PHP", iconSrc: "/icons/tech/php.svg" },
  { name: "Golang", iconSrc: "/icons/tech/golang.svg" },
  { name: "Laravel", iconSrc: "/icons/tech/laravel.svg" },
  { name: "React.js", iconSrc: "/icons/tech/react.svg" },
  { name: "TypeScript", iconSrc: "/icons/tech/typescript.svg" },
  { name: "Python", iconSrc: "/icons/tech/python.svg" },
  { name: "Node.js", iconSrc: "/icons/tech/nodejs.svg" },
];

const INNER_ORBIT_TECH: OrbitTechItem[] = [
  { name: "JavaScript", iconSrc: "/icons/tech/javascript.svg" },
  { name: "Gin", iconSrc: "/icons/tech/gin.svg", brighten: true },
  { name: "Tailwind CSS", iconSrc: "/icons/tech/tailwindcss.svg" },
  { name: "MySQL", iconSrc: "/icons/tech/mysql.svg", brighten: true },
];

function getOrbitPosition(
  index: number,
  total: number,
  startAngleDeg: number,
): { left: string; top: string } {
  const angleRad = ((startAngleDeg + (360 / total) * index) * Math.PI) / 180;
  const x = 50 + 50 * Math.cos(angleRad);
  const y = 50 + 50 * Math.sin(angleRad);
  return {
    left: `${x.toFixed(2)}%`,
    top: `${y.toFixed(2)}%`,
  };
}

const heroItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, delay, ease: SMOOTH_EASE },
  }),
};

/**
 * Hero section with Liquid Glass CTA controls, scroll-linked depth parallax,
 * and a cardless portrait backed by 11 orbiting tech stack icons.
 */
function HeroSection({ profile }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const textY = useTransform(smoothProgress, [0, 1], [0, -32]);
  const stageY = useTransform(smoothProgress, [0, 1], [0, -58]);
  const stageScale = useTransform(smoothProgress, [0, 1], [1, 0.96]);

  return (
    <section ref={sectionRef} className="overflow-x-clip py-10 sm:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <motion.div style={{ y: textY }} className="min-w-0 lg:col-span-7">
          <motion.p
            custom={0.05}
            initial="hidden"
            animate="visible"
            variants={heroItemVariants}
            className="inline-flex items-center gap-2 font-mono text-xs font-medium text-sky-400"
          >
            <span
              className="h-2 w-2 rounded-full bg-amber-400"
              aria-hidden="true"
            />
            <span>Tersedia untuk proyek &amp; kolaborasi</span>
          </motion.p>

          <motion.h1
            custom={0.14}
            initial="hidden"
            animate="visible"
            variants={heroItemVariants}
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl lg:text-[46px] lg:leading-[1.1]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            custom={0.22}
            initial="hidden"
            animate="visible"
            variants={heroItemVariants}
            className="mt-2 inline-block bg-gradient-to-r from-sky-400 via-blue-400 to-amber-300 bg-clip-text font-display text-lg font-bold text-transparent sm:text-xl"
          >
            {profile.role}
          </motion.p>

          <motion.p
            custom={0.3}
            initial="hidden"
            animate="visible"
            variants={heroItemVariants}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-300"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            custom={0.38}
            initial="hidden"
            animate="visible"
            variants={heroItemVariants}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <GlassButton
              material="tinted"
              size="lg"
              icon={<ArrowDown width={17} height={17} aria-hidden="true" />}
              className="bg-blue-600 text-white"
              asChild
            >
              <a href="#proyek">Lihat Proyek</a>
            </GlassButton>

            <GlassButton
              material="clear"
              size="lg"
              icon={<FileDetail width={17} height={17} aria-hidden="true" />}
              iconPosition="start"
              asChild
            >
              <a href={profile.cvUrl} target="_blank" rel="noreferrer">
                Lihat CV
              </a>
            </GlassButton>

            <GlassButton
              material="clear"
              size="lg"
              icon={<Github width={17} height={17} aria-hidden="true" />}
              iconPosition="start"
              asChild
            >
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </GlassButton>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: stageY, scale: stageScale }}
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.66, delay: 0.16, ease: SMOOTH_EASE }}
          className="relative flex min-w-0 justify-center will-change-transform lg:col-span-5 lg:justify-end"
        >
          <div className="relative flex aspect-square w-full max-w-[304px] items-center justify-center sm:max-w-[400px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_48%_45%,rgba(37,99,235,0.32)_0%,rgba(56,189,248,0.12)_34%,transparent_66%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_68%_70%,rgba(245,158,11,0.16)_0%,transparent_46%)]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[7%] rounded-full border border-dashed border-sky-400/30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[17.5%] rounded-full border border-amber-400/24"
            />

            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 36, ease: "linear" }}
              className="pointer-events-none absolute inset-[7%] z-10 rounded-full will-change-transform"
            >
              {OUTER_ORBIT_TECH.map((item, idx) => (
                <div
                  key={item.name}
                  style={getOrbitPosition(idx, OUTER_ORBIT_TECH.length, -90)}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 36,
                      ease: "linear",
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#2F3952] bg-[#121828]/95 shadow-lg backdrop-blur-xs sm:h-11 sm:w-11"
                  >
                    <img
                      src={item.iconSrc}
                      alt=""
                      width={22}
                      height={22}
                      className="h-4.5 w-4.5 object-contain sm:h-5.5 sm:w-5.5"
                    />
                  </motion.div>
                </div>
              ))}
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
              className="pointer-events-none absolute inset-[17.5%] z-10 rounded-full will-change-transform"
            >
              {INNER_ORBIT_TECH.map((item, idx) => (
                <div
                  key={item.name}
                  style={getOrbitPosition(idx, INNER_ORBIT_TECH.length, -45)}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 24,
                      ease: "linear",
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#34405C] bg-[#141B2D]/95 shadow-md backdrop-blur-xs sm:h-9.5 sm:w-9.5"
                  >
                    <img
                      src={item.iconSrc}
                      alt=""
                      width={20}
                      height={20}
                      className={`h-4 w-4 object-contain sm:h-5 sm:w-5 ${item.brighten ? "brightness-150 saturate-125" : ""}`}
                    />
                  </motion.div>
                </div>
              ))}
            </motion.div>

            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="relative z-20 w-[56%] sm:w-[60%]"
            >
              <img
                src={profile.photoUrl}
                alt={`Foto profil ${profile.name}`}
                width={800}
                height={845}
                fetchPriority="high"
                className="aspect-[800/845] h-auto w-full object-contain drop-shadow-[0_18px_32px_rgba(9,11,16,0.82)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
