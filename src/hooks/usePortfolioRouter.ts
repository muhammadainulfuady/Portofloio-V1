import { useCallback, useEffect, useState } from "react";
import type { ProjectItem } from "../types/portfolio";

const DEFAULT_TITLE = "Muhammad Ainul Fuady - Backend Developer";

function parseProjectSlug(pathname: string): string | null {
  const normalized = pathname.replace(/\/+$/, "");
  const match = normalized.match(/^\/proyek\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

interface UsePortfolioRouterResult {
  pathname: string;
  projectSlug: string | null;
  activeProject: ProjectItem | undefined;
  isDetailRoute: boolean;
  openProject: (projectId: string) => void;
  navigateHome: (hash?: string) => void;
}

/**
 * Manages client-side SPA routing between home (/) and project details (/proyek/:id),
 * keeping document title and browser history in sync.
 */
export function usePortfolioRouter(
  projects: ProjectItem[],
  ownerName: string,
): UsePortfolioRouterResult {
  const [pathname, setPathname] = useState<string>(
    () => window.location.pathname,
  );

  const projectSlug = parseProjectSlug(pathname);
  const activeProject = projectSlug
    ? projects.find((item) => item.id === projectSlug)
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
      document.title = `${activeProject.title} - ${ownerName}`;
    } else if (isDetailRoute) {
      document.title = `Proyek Tidak Ditemukan - ${ownerName}`;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [activeProject, isDetailRoute, ownerName]);

  const openProject = useCallback((projectId: string) => {
    const targetPath = `/proyek/${projectId}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
      setPathname(targetPath);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const navigateHome = useCallback((hash?: string) => {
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

  return {
    pathname,
    projectSlug,
    activeProject,
    isDetailRoute,
    openProject,
    navigateHome,
  };
}
