import { useCallback, useEffect, useState } from "react";
import { ArrowLeft } from "@boxicons/react/ArrowLeft";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import AboutSection from "./components/AboutSection";
import CertificatesSection from "./components/CertificatesSection";
import ContactSection from "./components/ContactSection";
import ExperienceSection from "./components/ExperienceSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import { SMOOTH_EASE } from "./components/MotionPrimitives";
import Navbar from "./components/Navbar";
import ProjectDetailPage from "./components/ProjectDetailPage";
import ProjectsSection from "./components/ProjectsSection";
import TechStackSection from "./components/TechStackSection";
import { Button } from "./components/ui/button";
import {
  certificatesData,
  experiencesData,
  profileData,
  projectsData,
  skillGroups,
} from "./data/portfolioData";
import { extractRepoName } from "./utils/githubHelpers";

const DEFAULT_TITLE = "Muhammad Ainul Fuady - Backend Developer";

function parseProjectSlug(pathname: string): string | null {
  const normalized = pathname.replace(/\/+$/, "");
  const match = normalized.match(/^\/proyek\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function App() {
  const [pathname, setPathname] = useState<string>(
    () => window.location.pathname,
  );

  const githubUsername =
    extractRepoName(profileData.githubUrl) ?? "muhammadainulfuady";
  const projectSlug = parseProjectSlug(pathname);
  const activeProject = projectSlug
    ? projectsData.find((item) => item.id === projectSlug)
    : undefined;
  const isDetailRoute = projectSlug !== null;

  useEffect(() => {
    document.documentElement.classList.remove("dark");
    try {
      localStorage.removeItem("portfolio-theme");
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.title} - ${profileData.name}`;
    } else if (isDetailRoute) {
      document.title = `Proyek Tidak Ditemukan - ${profileData.name}`;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [activeProject, isDetailRoute]);

  const handleOpenProject = useCallback((projectId: string) => {
    const targetPath = `/proyek/${projectId}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
      setPathname(targetPath);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleNavigateHome = useCallback((hash?: string) => {
    const targetUrl = hash ? `/${hash}` : "/";
    window.history.pushState({}, "", targetUrl);
    setPathname("/");

    if (hash) {
      const targetId = hash.replace(/^#/, "");
      requestAnimationFrame(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen text-slate-100">
        <Navbar
          handle={profileData.handle}
          isDetailPage={isDetailRoute}
          onNavigateHome={handleNavigateHome}
        />

        <main className="mx-auto max-w-5xl px-5 sm:px-8">
          <AnimatePresence mode="wait">
            {isDetailRoute ? (
              <motion.div
                key={`detail-${projectSlug}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: SMOOTH_EASE }}
              >
                {activeProject ? (
                  <ProjectDetailPage
                    project={activeProject}
                    githubUsername={githubUsername}
                    onNavigateHome={handleNavigateHome}
                  />
                ) : (
                  <section className="py-20 text-center">
                    <p className="font-mono text-xs font-semibold text-amber-400">
                      404
                    </p>
                    <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-100">
                      Proyek tidak ditemukan
                    </h1>
                    <p className="mt-2 text-sm text-slate-300">
                      Halaman proyek yang diminta tidak tersedia di portofolio
                      ini.
                    </p>
                    <div className="mt-6">
                      <Button variant="gradient" asChild>
                        <a
                          href="/#proyek"
                          onClick={(event) => {
                            event.preventDefault();
                            handleNavigateHome("#proyek");
                          }}
                        >
                          <ArrowLeft
                            width={16}
                            height={16}
                            aria-hidden="true"
                          />
                          <span>Kembali ke Daftar Proyek</span>
                        </a>
                      </Button>
                    </div>
                  </section>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <HeroSection profile={profileData} />

                <AboutSection profile={profileData} />

                <TechStackSection skillGroups={skillGroups} />

                <ProjectsSection
                  projects={projectsData}
                  githubUsername={githubUsername}
                  onOpenProject={handleOpenProject}
                />

                <ExperienceSection experiences={experiencesData} />

                <CertificatesSection certificates={certificatesData} />

                <ContactSection profile={profileData} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer ownerName={profileData.name} />
      </div>
    </MotionConfig>
  );
}

export default App;
