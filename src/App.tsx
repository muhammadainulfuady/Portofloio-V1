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
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import { extractRepoName } from "./utils/githubHelpers";

/**
 * Root application shell delegating routing logic to hooks, chrome to MainLayout, and views to pages.
 */
function App() {
  const githubUsername =
    extractRepoName(profileData.githubUrl) ?? "muhammadainulfuady";

  const {
    projectSlug,
    activeProject,
    isDetailRoute,
    openProject,
    navigateHome,
  } = usePortfolioRouter(projectsData, profileData.name);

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
            {isDetailRoute ? (
              <motion.div
                key={`detail-${projectSlug}`}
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
                  <NotFoundPage onNavigateHome={navigateHome} />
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
