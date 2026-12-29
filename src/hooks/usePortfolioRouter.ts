import { useCallback, useEffect, useRef, useState } from "react";
import type { ExperienceItem, ProjectItem } from "../types/portfolio";
import { smoothScrollTo } from "./useSmoothScroll";

const SITE_ORIGIN = "https://ainulfuady404.vercel.app";
const DEFAULT_TITLE = "Muhammad Ainul Fuady - Backend Developer";
const DEFAULT_DESCRIPTION =
  "Portofolio Muhammad Ainul Fuady, Backend Developer dan mahasiswa Teknik Informatika Universitas Trunojoyo Madura. Membangun REST API dengan Go dan Laravel, aplikasi web React, serta klasifikasi data dengan Python.";
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-preview.png`;

function setMetaContent(
  attr: "name" | "property",
  key: string,
  content: string,
) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonicalHref(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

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
    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESCRIPTION;
    let canonical = `${SITE_ORIGIN}/`;
    let ogImage = DEFAULT_OG_IMAGE;
    let robots = "index, follow";

    if (routeType === "project") {
      if (activeProject) {
        title = `${activeProject.title} - ${ownerName}`;
        description = activeProject.description;
        canonical = `${SITE_ORIGIN}/proyek/${encodeURIComponent(activeProject.id)}`;
        if (activeProject.previews?.desktop) {
          ogImage = `${SITE_ORIGIN}${activeProject.previews.desktop}`;
        }
      } else {
        title = `Proyek Tidak Ditemukan - ${ownerName}`;
        description =
          "Halaman detail proyek yang diminta tidak tersedia pada portofolio ini.";
        canonical = `${SITE_ORIGIN}/`;
        robots = "noindex, follow";
      }
    } else if (routeType === "experience") {
      if (activeExperience) {
        title = `${activeExperience.role} - ${ownerName}`;
        description =
          activeExperience.summary ??
          `${activeExperience.role} di ${activeExperience.organization} (${activeExperience.period}).`;
        canonical = `${SITE_ORIGIN}/pengalaman/${encodeURIComponent(activeExperience.id)}`;
        if (activeExperience.photos?.[0]?.src) {
          ogImage = `${SITE_ORIGIN}${activeExperience.photos[0].src}`;
        }
      } else {
        title = `Pengalaman Tidak Ditemukan - ${ownerName}`;
        description =
          "Halaman detail pengalaman yang diminta tidak tersedia pada portofolio ini.";
        canonical = `${SITE_ORIGIN}/`;
        robots = "noindex, follow";
      }
    }

    document.title = title;
    setCanonicalHref(canonical);
    setMetaContent("name", "description", description);
    setMetaContent("name", "robots", robots);
    setMetaContent("property", "og:title", title);
    setMetaContent("property", "og:description", description);
    setMetaContent("property", "og:url", canonical);
    setMetaContent("property", "og:image", ogImage);
    setMetaContent("name", "twitter:title", title);
    setMetaContent("name", "twitter:description", description);
    setMetaContent("name", "twitter:image", ogImage);
  }, [activeExperience, activeProject, ownerName, routeType]);

  const openProject = useCallback((projectId: string) => {
    pendingHashRef.current = null;
    const targetPath = `/proyek/${projectId}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
      setPathname(targetPath);
    }
    smoothScrollTo(0, { immediate: true });
  }, []);

  const openExperience = useCallback((experienceId: string) => {
    pendingHashRef.current = null;
    const targetPath = `/pengalaman/${experienceId}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
      setPathname(targetPath);
    }
    smoothScrollTo(0, { immediate: true });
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
        smoothScrollTo(element, { immediate: true });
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
          smoothScrollTo(element, { immediate: false });
          return;
        }
      }
      smoothScrollTo(0, { immediate: false });
      return;
    }

    // Leaving a detail page: defer scrolling until AnimatePresence finishes exit and mounts HomePage.
    pendingHashRef.current = targetId;
    setPathname("/");

    if (!targetId) {
      smoothScrollTo(0, { immediate: true });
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
