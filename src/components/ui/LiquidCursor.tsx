import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, textarea, select, summary';

/**
 * Ultra-lightweight, zero-rerender iOS Liquid Glass trailing halo cursor for desktop pointers.
 * Keeps the native OS cursor intact for zero-latency clicking, sleeps at 0% CPU when idle,
 * and disables itself automatically on touch devices or prefers-reduced-motion.
 */
function LiquidCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canUseFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (!canUseFinePointer.matches || prefersReducedMotion.matches) {
      return;
    }

    const ring = ringRef.current;
    if (!ring) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let rafId: number | null = null;

    const LERP = 0.18;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * LERP;
      currentY += dy * LERP;

      ring.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        ring.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        ring.dataset.visible = "true";
      }

      const target = event.target as Element | null;
      const isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      ring.dataset.interactive = isInteractive ? "true" : "false";

      scheduleTick();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      ring.dataset.pressed = "true";
    };

    const handlePointerUp = () => {
      ring.dataset.pressed = "false";
    };

    const handleWindowLeave = () => {
      visible = false;
      ring.dataset.visible = "false";
      ring.dataset.pressed = "false";
      ring.dataset.interactive = "false";
    };

    const handlePreferenceChange = () => {
      if (!canUseFinePointer.matches || prefersReducedMotion.matches) {
        handleWindowLeave();
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleWindowLeave);
    window.addEventListener("blur", handleWindowLeave);
    prefersReducedMotion.addEventListener("change", handlePreferenceChange);
    canUseFinePointer.addEventListener("change", handlePreferenceChange);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleWindowLeave,
      );
      window.removeEventListener("blur", handleWindowLeave);
      prefersReducedMotion.removeEventListener(
        "change",
        handlePreferenceChange,
      );
      canUseFinePointer.removeEventListener("change", handlePreferenceChange);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      data-visible="false"
      data-interactive="false"
      data-pressed="false"
      className="liquid-cursor-ring"
    >
      <span className="liquid-cursor-orb" />
    </div>
  );
}

export default LiquidCursor;
