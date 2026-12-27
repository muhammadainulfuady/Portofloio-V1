import { type MouseEvent, useCallback, useState } from "react";
import { Clock } from "@boxicons/react/Clock";
import { Menu } from "@boxicons/react/Menu";
import { X } from "@boxicons/react/X";
import { AnimatePresence, motion } from "motion/react";
import { GlassCard } from "@/components/liquid-glass";
import { SMOOTH_EASE } from "../components/ui/MotionPrimitives";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";
import { useWibClock } from "../hooks/useWibClock";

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
 * Sticky floating Liquid Glass navigation bar with realtime WIB clock
 * and a translucent Liquid Glass right-side mobile drawer.
 */
function Navbar({ handle, isDetailPage = false, onNavigateHome }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentTime = useWibClock();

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
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <GlassCard
            surface="frosted"
            tintAmount="default"
            className="rounded-full"
          >
            <nav
              aria-label="Navigasi utama"
              className="flex h-15 items-center justify-between gap-2 px-4 sm:h-16 sm:px-6"
            >
              <a
                href={isDetailPage ? "/" : "#top"}
                onClick={(event) => handleLinkClick(event)}
                className="min-w-0 shrink-0 rounded-md font-mono text-sm font-semibold tracking-tight text-slate-100 transition-colors hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <span className="text-amber-400">&gt;</span> {handle}
              </a>

              {/* Menu desktop + jam realtime */}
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

                <div
                  aria-label="Waktu saat ini"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 font-mono text-xs font-medium tabular-nums text-slate-100"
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
              <div className="flex shrink-0 items-center gap-2 md:hidden">
                <div
                  aria-label="Waktu saat ini"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-2.5 py-1.5 font-mono text-[11px] font-medium tabular-nums text-slate-100"
                >
                  <Clock
                    width={13}
                    height={13}
                    aria-hidden="true"
                    className="text-sky-400"
                  />
                  <time>{currentTime}</time>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(true)}
                  aria-label="Buka menu navigasi"
                  aria-expanded={isMenuOpen}
                  aria-controls="mobile-nav-drawer"
                  className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-100 transition-colors hover:bg-white/18 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <Menu width={20} height={20} aria-hidden="true" />
                </button>
              </div>
            </nav>
          </GlassCard>
        </div>
      </header>

      {/* Panel navigasi mobile dari kanan bergaya Liquid Glass transparan */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden overscroll-none md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={closeMenu}
              aria-hidden="true"
              className="fixed inset-0 touch-none bg-black/45 backdrop-blur-[2px]"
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
              className="fixed inset-y-2 right-0 flex w-[min(80vw,296px)] max-w-full overscroll-none"
            >
              <GlassCard
                surface="frosted"
                tintAmount={0.28}
                className="flex h-full w-full flex-col rounded-l-[28px] rounded-r-none border-l border-white/20 bg-[#0F131D]/52 shadow-2xl backdrop-blur-2xl"
              >
                <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-white/12 px-4">
                  <span className="truncate font-mono text-sm font-semibold tracking-tight text-slate-100">
                    <span className="text-amber-400">&gt;</span> {handle}
                  </span>

                  <button
                    type="button"
                    onClick={closeMenu}
                    aria-label="Tutup menu navigasi"
                    className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-white/12 text-slate-100 transition-colors hover:bg-white/22 focus-visible:outline-2 focus-visible:outline-sky-400"
                  >
                    <X width={20} height={20} aria-hidden="true" />
                  </button>
                </div>

                <nav
                  aria-label="Tautan navigasi mobile"
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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

                <div className="shrink-0 border-t border-white/12 px-4 py-4">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tabular-nums text-slate-100">
                    <Clock
                      width={14}
                      height={14}
                      aria-hidden="true"
                      className="text-sky-400"
                    />
                    <time>{currentTime}</time>
                  </div>
                </div>
              </GlassCard>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
