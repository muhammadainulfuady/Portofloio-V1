import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { GlassSurfaceProvider } from "@/components/liquid-glass";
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
import ExperienceDetailPage from "./pages/ExperienceDetailPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import { extractRepoName } from "./utils/githubHelpers";

/**
 * Root application shell delegating routing logic to hooks, chrome to MainLayout, and views to pages.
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
      <GlassSurfaceProvider surface="hybrid">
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
                transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              >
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
              </motion.div>
            ) : routeType === "experience" ? (
              <motion.div
                key={`experience-${experienceSlug}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              >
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
              </motion.div>
            ) : (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24 }}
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
      </GlassSurfaceProvider>
    </MotionConfig>
  );
}

export default App;
