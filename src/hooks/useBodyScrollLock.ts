import { useEffect } from "react";

/**
 * Locks background page scrolling while an overlay is open and dismisses it on Escape.
 */
export function useBodyScrollLock(isLocked: boolean, onEscape?: () => void) {
  useEffect(() => {
    if (!isLocked) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && onEscape) {
        onEscape();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLocked, onEscape]);
}
