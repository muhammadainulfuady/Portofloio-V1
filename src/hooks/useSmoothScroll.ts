import { useEffect } from "react";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;
let lockCount = 0;

/**
 * Pauses Lenis smooth wheel scrolling while an overlay/drawer is open.
 */
export function pauseSmoothScroll() {
  lockCount += 1;
  activeLenis?.stop();
}

/**
 * Resumes Lenis smooth wheel scrolling once all overlays are dismissed.
 */
export function resumeSmoothScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    activeLenis?.start();
  }
}

/**
 * Scrolls to a DOM element or vertical position using Lenis when active,
 * falling back to native window scrolling under reduced motion or mobile touch.
 */
export function smoothScrollTo(
  target: HTMLElement | number,
  options?: { immediate?: boolean; offset?: number },
) {
  const immediate = options?.immediate ?? false;
  const offset = options?.offset ?? 0;

  if (activeLenis) {
    activeLenis.resize();
    activeLenis.scrollTo(target, {
      immediate,
      offset,
      force: true,
    });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({
      top: Math.max(0, target + offset),
      behavior: immediate ? "instant" : "smooth",
    });
    return;
  }

  if (offset === 0) {
    target.scrollIntoView({
      behavior: immediate ? "instant" : "smooth",
      block: "start",
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: immediate ? "instant" : "smooth",
  });
}

/**
 * Enables Lenis inertial smooth wheel scrolling across the application
 * while respecting prefers-reduced-motion and keeping native mobile touch inertia intact.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const hasFinePointer = window.matchMedia("(pointer: fine)");

    if (prefersReducedMotion.matches || !hasFinePointer.matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1,
      autoRaf: true,
    });

    activeLenis = lenis;
    if (lockCount > 0) {
      lenis.stop();
    }

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        lenis.destroy();
        if (activeLenis === lenis) {
          activeLenis = null;
        }
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as HTMLElement | null)?.closest(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.05 });
        return;
      }

      const targetEl = document.getElementById(href.slice(1));
      if (!targetEl) return;

      event.preventDefault();
      window.history.pushState({}, "", `/${href}`);
      lenis.resize();
      lenis.scrollTo(targetEl, { duration: 1.05 });
    };

    prefersReducedMotion.addEventListener(
      "change",
      handleMotionPreferenceChange,
    );
    document.addEventListener("click", handleAnchorClick);

    return () => {
      prefersReducedMotion.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);
}
