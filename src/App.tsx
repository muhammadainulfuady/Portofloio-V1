import { lazy, Suspense } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import LiquidCursor from "./components/ui/LiquidCursor";
import { SMOOTH_EASE } from "./components/ui/MotionPrimitives";
import {
  certificatesData,
  experiencesData,
  profileData,
  projectsData,
  skillGroups,
} from "./data/portfolioData";
import { usePortfolioRouter } from "./hooks/usePortfolioRouter";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import { extractRepoName } from "./utils/githubHelpers";

const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const ExperienceDetailPage = lazy(() => import("./pages/ExperienceDetailPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function DetailRouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[45vh] items-center justify-center font-mono text-xs text-slate-400"
    >
      Memuat halaman detail...
    </div>
  );
}

/**
 * Root application shell delegating routing logic to hooks, chrome to MainLayout,
 * and lazy-loaded detail views to keep the initial home bundle lean and responsive.
 */
function App() {
  useSmoothScroll();

  const githubUsername =
    extractRepoName(profileData.githubUrl) ?? "muhammadainulfuady";

  const {
    routeType,
    projectSlug,
    experienceSlug,
    activeProject,
    activeExperience,
    isDetailRoute,
    openProject,
    openExperience,
    navigateHome,
    handleHomeMounted,
  } = usePortfolioRouter(projectsData, experiencesData, profileData.name);

  return (
    <MotionConfig reducedMotion="user">
      <LiquidCursor />
      <MainLayout
        handle={profileData.handle}
        ownerName={profileData.name}
        githubUrl={profileData.githubUrl}
        email={profileData.email}
        isDetailPage={isDetailRoute}
        onNavigateHome={navigateHome}
      >
        <AnimatePresence mode="wait">
          {routeType === "project" ? (
            <motion.div
              key={`project-${projectSlug}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: SMOOTH_EASE }}
            >
              <Suspense fallback={<DetailRouteFallback />}>
                {activeProject ? (
                  <ProjectDetailPage
                    project={activeProject}
                    githubUsername={githubUsername}
                    onNavigateHome={navigateHome}
                  />
                ) : (
                  <NotFoundPage
                    resource="project"
                    onNavigateHome={navigateHome}
                  />
                )}
              </Suspense>
            </motion.div>
          ) : routeType === "experience" ? (
            <motion.div
              key={`experience-${experienceSlug}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: SMOOTH_EASE }}
            >
              <Suspense fallback={<DetailRouteFallback />}>
                {activeExperience ? (
                  <ExperienceDetailPage
                    experience={activeExperience}
                    onNavigateHome={navigateHome}
                  />
                ) : (
                  <NotFoundPage
                    resource="experience"
                    onNavigateHome={navigateHome}
                  />
                )}
              </Suspense>
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <HomePage
                profile={profileData}
                skillGroups={skillGroups}
                projects={projectsData}
                experiences={experiencesData}
                certificates={certificatesData}
                githubUsername={githubUsername}
                onOpenProject={openProject}
                onOpenExperience={openExperience}
                onMounted={handleHomeMounted}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </MainLayout>
    </MotionConfig>
  );
}

export default App;
