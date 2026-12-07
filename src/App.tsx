import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection";
import CertificatesSection from "./components/CertificatesSection";
import ContactSection from "./components/ContactSection";
import ExperienceSection from "./components/ExperienceSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";
import TechStackSection from "./components/TechStackSection";
import {
  certificatesData,
  educationData,
  experiencesData,
  profileData,
  projectsData,
  skillGroups,
} from "./data/portfolioData";
import type { ThemeMode } from "./types/portfolio";
import { extractRepoName } from "./utils/githubHelpers";

const THEME_STORAGE_KEY = "portfolio-theme";

function getInitialTheme(): ThemeMode {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "dark" || saved === "light") {
    return saved;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-150 dark:bg-zinc-950 dark:text-zinc-100"
    >
      <Navbar
        handle={profileData.handle}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <HeroSection profile={profileData} />

        <AboutSection profile={profileData} />

        <TechStackSection skillGroups={skillGroups} />

        <ProjectsSection
          projects={projectsData}
          githubUsername={
            extractRepoName(profileData.githubUrl) ?? "muhammadainulfuady"
          }
        />

        <ExperienceSection
          experiences={experiencesData}
          education={educationData}
        />

        <CertificatesSection certificates={certificatesData} />

        <ContactSection profile={profileData} />
      </main>

      <Footer ownerName={profileData.name} />
    </div>
  );
}

export default App;
