import { type MouseEvent, useCallback, useState } from "react";
import { Menu } from "@boxicons/react/Menu";
import { X } from "@boxicons/react/X";
import { AnimatePresence, motion } from "motion/react";
import { IosGlassSurface } from "../components/ui/IosLiquidGlass";
import { SMOOTH_EASE } from "../components/ui/MotionPrimitives";
import WibClock from "../components/ui/WibClock";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";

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

/**
 * Sticky floating GPU-native iOS Liquid Glossy navigation bar with isolated realtime WIB clock
 * and an instant frosted-glass right-side mobile drawer.
 */
function Navbar({ handle, isDetailPage = false, onNavigateHome }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  useBodyScrollLock(isMenuOpen, closeMenu);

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
      <header className="sticky top-0 z-40 w-full py-3">
        <div className="mx-auto max-w-5xl px-3 sm:px-8">
          <IosGlassSurface className="rounded-full">
            <nav
              aria-label="Navigasi utama"
              className="flex h-14 items-center justify-between gap-2 px-3 sm:h-16 sm:px-6"
            >
              <a
                href={isDetailPage ? "/" : "#top"}
                onClick={(event) => handleLinkClick(event)}
                className="min-w-0 truncate rounded-md font-mono text-xs font-semibold tracking-tight text-slate-100 transition-colors hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-sky-400 sm:text-sm"
              >
                <span className="text-amber-400">&gt;</span> {handle}
              </a>

              {/* Menu desktop + jam realtime terisolasi */}
              <div className="hidden items-center gap-6 md:flex">
                <ul className="flex items-center gap-5">
                  {NAV_LINKS.map((item) => (
                    <li key={item.hash}>
                      <a
                        href={isDetailPage ? `/${item.hash}` : item.hash}
                        onClick={(event) => handleLinkClick(event, item.hash)}
                        className="rounded-md px-1.5 py-1 text-sm font-medium text-slate-200 transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-sky-400"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <WibClock />
              </div>

              {/* Kontrol mobile: jam realtime + tombol menu pas di dalam kapsul */}
              <div className="flex shrink-0 items-center gap-1.5 md:hidden">
                <WibClock compact />

                <button
                  type="button"
                  aria-expanded={isMenuOpen}
                  aria-controls="mobile-nav-drawer"
                  aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
                  onClick={() => setIsMenuOpen((open) => !open)}
                  className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/12 text-slate-100 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.4)] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  {isMenuOpen ? (
                    <X width={18} height={18} aria-hidden="true" />
                  ) : (
                    <Menu width={18} height={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </nav>
          </IosGlassSurface>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.button
              type="button"
              aria-label="Tutup menu navigasi"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className="absolute inset-0 cursor-pointer bg-[#05070D]/45 backdrop-blur-xs"
            />

            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: SMOOTH_EASE }}
              className="ios-glass-surface absolute inset-y-2 right-0 flex w-[min(82vw,312px)] flex-col overflow-hidden rounded-l-[28px] border-r-0"
            >
              <div className="relative z-10 flex h-16 shrink-0 items-center justify-between border-b border-white/14 px-4">
                <a
                  href={isDetailPage ? "/" : "#top"}
                  onClick={(event) => handleLinkClick(event)}
                  className="font-mono text-sm font-semibold tracking-tight text-slate-100"
                >
                  <span className="text-amber-400">&gt;</span> {handle}
                </a>

                <button
                  type="button"
                  aria-label="Tutup menu"
                  onClick={closeMenu}
                  className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/12 text-slate-100 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.4)] transition-colors hover:bg-white/22 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <X width={20} height={20} aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Tautan navigasi mobile"
                data-lenis-prevent
                className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <ul className="flex flex-col gap-1.5">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.li
                      key={item.hash}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: 0.05 + idx * 0.035,
                        ease: SMOOTH_EASE,
                      }}
                    >
                      <a
                        href={isDetailPage ? `/${item.hash}` : item.hash}
                        onClick={(event) => handleLinkClick(event, item.hash)}
                        className="flex min-h-[48px] items-center rounded-xl border border-transparent px-3.5 py-2.5 text-[15px] font-medium tracking-tight text-slate-100 transition-colors hover:border-white/20 hover:bg-white/12 hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-sky-400"
                      >
                        {item.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="relative z-10 shrink-0 border-t border-white/14 px-4 py-4">
                <WibClock bare />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
