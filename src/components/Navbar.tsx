import { type MouseEvent, useEffect, useState } from "react";
import { Clock } from "@boxicons/react/Clock";
import { Menu } from "@boxicons/react/Menu";
import { X } from "@boxicons/react/X";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { SMOOTH_EASE } from "./MotionPrimitives";
import { Button } from "./ui/button";

interface NavLink {
  label: string;
  hash: string;
}

interface NavbarProps {
  handle: string;
  isDetailPage?: boolean;
  onNavigateHome?: (hash?: string) => void;
}

const NAV_LINKS: NavLink[] = [
  { label: "Tentang", hash: "#tentang" },
  { label: "Proyek", hash: "#proyek" },
  { label: "Pengalaman", hash: "#pengalaman" },
  { label: "Sertifikat", hash: "#sertifikat" },
  { label: "Kontak", hash: "#kontak" },
];

function formatCurrentWibTime(date: Date): string {
  const formatted = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);

  return `${formatted.replace(/\./g, ":")} WIB`;
}

/**
 * Sticky dark top navigation bar with realtime WIB clock, scroll progress bar, and right-side mobile drawer.
 */
function Navbar({ handle, isDetailPage = false, onNavigateHome }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>(() =>
    formatCurrentWibTime(new Date()),
  );
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentTime(formatCurrentWibTime(new Date()));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    hash?: string,
  ) => {
    setIsMenuOpen(false);
    if (
      isDetailPage &&
      onNavigateHome &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault();
      onNavigateHome(hash);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#242A3B] bg-[#090B10]/88 backdrop-blur-md">
        <nav
          aria-label="Navigasi utama"
          className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-5 sm:px-8"
        >
          <a
            href={isDetailPage ? "/" : "#top"}
            onClick={(event) => handleLinkClick(event)}
            className="shrink-0 rounded-md font-mono text-sm font-semibold tracking-tight text-slate-100 transition-colors hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <span className="text-amber-400">&gt;</span> {handle}
          </a>

          {/* Menu desktop + jam realtime */}
          <div className="hidden items-center gap-6 md:flex">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((item) => (
                <li key={item.hash}>
                  <a
                    href={isDetailPage ? `/${item.hash}` : item.hash}
                    onClick={(event) => handleLinkClick(event, item.hash)}
                    className="rounded-md text-sm font-medium text-slate-300 transition-colors hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-sky-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div
              aria-label="Waktu saat ini"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#2A3142] bg-[#121622] px-2.5 py-1.5 font-mono text-xs font-medium tabular-nums text-slate-200"
            >
              <Clock
                width={14}
                height={14}
                aria-hidden="true"
                className="text-sky-400"
              />
              <time>{currentTime}</time>
            </div>
          </div>

          {/* Kontrol mobile: jam realtime + tombol menu */}
          <div className="flex items-center gap-2 md:hidden">
            <div
              aria-label="Waktu saat ini"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#2A3142] bg-[#121622] px-2 py-1.5 font-mono text-[11px] font-medium tabular-nums text-slate-200"
            >
              <Clock
                width={13}
                height={13}
                aria-hidden="true"
                className="text-sky-400"
              />
              <time>{currentTime}</time>
            </div>

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu width={20} height={20} aria-hidden="true" />
            </Button>
          </div>
        </nav>

        {/* Scroll progress indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[3px] w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#FBBF24]"
        />
      </header>

      {/* Panel navigasi mobile dari kanan */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              onClick={() => setIsMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
            />

            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="fixed top-0 right-0 bottom-0 flex w-[min(82vw,300px)] flex-col border-l border-[#262C3D] bg-[#0F131D] shadow-2xl"
            >
              <div
                aria-hidden="true"
                className="h-1 w-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#FBBF24]"
              />

              <div className="flex h-16 items-center justify-between border-b border-[#242A3B] px-5">
                <span className="font-mono text-sm font-semibold tracking-tight text-slate-100">
                  <span className="text-amber-400">&gt;</span> {handle}
                </span>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Tutup menu navigasi"
                >
                  <X width={20} height={20} aria-hidden="true" />
                </Button>
              </div>

              <nav aria-label="Tautan navigasi mobile" className="flex-1 p-4">
                <ul className="flex flex-col gap-1.5">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.li
                      key={item.hash}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.06 + idx * 0.04,
                        ease: SMOOTH_EASE,
                      }}
                    >
                      <a
                        href={isDetailPage ? `/${item.hash}` : item.hash}
                        onClick={(event) => handleLinkClick(event, item.hash)}
                        className="flex min-h-[48px] items-center rounded-lg border border-transparent px-3.5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/30 hover:bg-[#171D2C] hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-sky-400"
                      >
                        {item.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-[#242A3B] px-5 py-4">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tabular-nums text-slate-300">
                  <Clock
                    width={14}
                    height={14}
                    aria-hidden="true"
                    className="text-sky-400"
                  />
                  <time>{currentTime}</time>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
