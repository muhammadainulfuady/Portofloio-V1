import { useCallback, useEffect, useRef, useState } from "react";
import type { ExperienceItem, ProjectItem } from "../types/portfolio";

const DEFAULT_TITLE = "Muhammad Ainul Fuady - Backend Developer";

export type RouteType = "home" | "project" | "experience";

function parseProjectSlug(pathname: string): string | null {
  const normalized = pathname.replace(/\/+$/, "");
  const match = normalized.match(/^\/proyek\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function parseExperienceSlug(pathname: string): string | null {
  const normalized = pathname.replace(/\/+$/, "");
  const match = normalized.match(/^\/pengalaman\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

interface UsePortfolioRouterResult {
  pathname: string;
  routeType: RouteType;
  projectSlug: string | null;
  experienceSlug: string | null;
  activeProject: ProjectItem | undefined;
  activeExperience: ExperienceItem | undefined;
  isDetailRoute: boolean;
  openProject: (projectId: string) => void;
  openExperience: (experienceId: string) => void;
  navigateHome: (hash?: string) => void;
  handleHomeMounted: () => void;
}

/**
 * Manages client-side SPA routing between home (/), project details (/proyek/:id),
 * and experience details (/pengalaman/:id), keeping document title, history,
 * and section hash scrolling in sync across AnimatePresence transitions.
 */
export function usePortfolioRouter(
  projects: ProjectItem[],
  experiences: ExperienceItem[],
  ownerName: string,
): UsePortfolioRouterResult {
  const [pathname, setPathname] = useState<string>(
    () => window.location.pathname,
  );
  const pendingHashRef = useRef<string | null>(
    window.location.hash ? window.location.hash.replace(/^#/, "") : null,
  );

  const projectSlug = parseProjectSlug(pathname);
  const experienceSlug = parseExperienceSlug(pathname);

  const routeType: RouteType =
    projectSlug !== null
      ? "project"
      : experienceSlug !== null
        ? "experience"
        : "home";

  const activeProject = projectSlug
    ? projects.find((item) => item.id === projectSlug)
    : undefined;
  const activeExperience = experienceSlug
    ? experiences.find((item) => item.id === experienceSlug)
    : undefined;
  const isDetailRoute = routeType !== "home";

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
      pendingHashRef.current = window.location.hash
        ? window.location.hash.replace(/^#/, "")
        : null;
      setPathname(window.location.pathname);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (routeType === "project") {
      document.title = activeProject
        ? `${activeProject.title} - ${ownerName}`
        : `Proyek Tidak Ditemukan - ${ownerName}`;
    } else if (routeType === "experience") {
      document.title = activeExperience
        ? `${activeExperience.role} - ${ownerName}`
        : `Pengalaman Tidak Ditemukan - ${ownerName}`;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [activeExperience, activeProject, ownerName, routeType]);

  const openProject = useCallback((projectId: string) => {
    pendingHashRef.current = null;
    const targetPath = `/proyek/${projectId}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
      setPathname(targetPath);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const openExperience = useCallback((experienceId: string) => {
    pendingHashRef.current = null;
    const targetPath = `/pengalaman/${experienceId}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
      setPathname(targetPath);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleHomeMounted = useCallback(() => {
    const targetId = pendingHashRef.current;
    pendingHashRef.current = null;

    if (!targetId) {
      return;
    }

    // Wait a single paint frame so newly mounted HomePage sections have final layout coordinates.
    requestAnimationFrame(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
  }, []);

  const navigateHome = useCallback((hash?: string) => {
    const targetId = hash ? hash.replace(/^#/, "") : null;
    const targetUrl = targetId ? `/#${targetId}` : "/";
    const alreadyHome = window.location.pathname === "/";

    window.history.pushState({}, "", targetUrl);

    if (alreadyHome) {
      pendingHashRef.current = null;
      if (targetId) {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Leaving a detail page: defer scrolling until AnimatePresence finishes exit and mounts HomePage.
    pendingHashRef.current = targetId;
    setPathname("/");

    if (!targetId) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  return {
    pathname,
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
  };
}
