import AboutSection from "../components/sections/AboutSection";
import CertificatesSection from "../components/sections/CertificatesSection";
import ContactSection from "../components/sections/ContactSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import HeroSection from "../components/sections/HeroSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import TechStackSection from "../components/sections/TechStackSection";
import type {
  CertificateItem,
  ExperienceItem,
  ProfileInfo,
  ProjectItem,
  SkillGroup,
} from "../types/portfolio";

interface HomePageProps {
  profile: ProfileInfo;
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  certificates: CertificateItem[];
  githubUsername: string;
  onOpenProject: (projectId: string) => void;
}

/**
 * Main landing page composing the portfolio sections in narrative order.
 */
function HomePage({
  profile,
  skillGroups,
  projects,
  experiences,
  certificates,
  githubUsername,
  onOpenProject,
}: HomePageProps) {
  return (
    <>
      <HeroSection profile={profile} />
      <AboutSection profile={profile} />
      <TechStackSection skillGroups={skillGroups} />
      <ProjectsSection
        projects={projects}
        githubUsername={githubUsername}
        onOpenProject={onOpenProject}
      />
      <ExperienceSection experiences={experiences} />
      <CertificatesSection certificates={certificates} />
      <ContactSection profile={profile} />
    </>
  );
}

export default HomePage;
