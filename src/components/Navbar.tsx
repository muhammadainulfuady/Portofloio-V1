import { type MouseEvent, useEffect, useState } from "react";
import { Clock } from "@boxicons/react/Clock";
import { Menu } from "@boxicons/react/Menu";
import { X } from "@boxicons/react/X";
import { AnimatePresence, motion } from "motion/react";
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
 * Sticky top navigation bar with blue-violet-pink gradient surface, realtime WIB clock, and animated mobile drawer.
 */
function Navbar({ handle, isDetailPage = false, onNavigateHome }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>(() =>
    formatCurrentWibTime(new Date()),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentTime(formatCurrentWibTime(new Date()));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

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
    <header className="sticky top-0 z-50 border-b border-slate-300/90 bg-gradient-to-r from-[#3B82F6]/15 via-white/90 to-[#EC4899]/15 backdrop-blur-md">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-5 sm:px-8"
      >
        <a
          href={isDetailPage ? "/" : "#top"}
          onClick={(event) => handleLinkClick(event)}
          className="shrink-0 rounded-md font-mono text-sm font-semibold tracking-tight text-slate-900 transition-colors hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600"
        >
          <span className="text-pink-700">&gt;</span> {handle}
        </a>

        {/* Menu desktop + jam realtime */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <li key={item.hash}>
                <a
                  href={isDetailPage ? `/${item.hash}` : item.hash}
                  onClick={(event) => handleLinkClick(event, item.hash)}
                  className="rounded-md text-sm font-medium text-slate-700 transition-colors hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div
            aria-label="Waktu saat ini"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white/85 px-2.5 py-1.5 font-mono text-xs font-medium tabular-nums text-slate-800"
          >
            <Clock
              width={14}
              height={14}
              aria-hidden="true"
              className="text-violet-700"
            />
            <time>{currentTime}</time>
          </div>
        </div>

        {/* Kontrol mobile: jam realtime + tombol menu */}
        <div className="flex items-center gap-2 md:hidden">
          <div
            aria-label="Waktu saat ini"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white/85 px-2 py-1.5 font-mono text-[11px] font-medium tabular-nums text-slate-800"
          >
            <Clock
              width={13}
              height={13}
              aria-hidden="true"
              className="text-violet-700"
            />
            <time>{currentTime}</time>
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={
              isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X width={20} height={20} aria-hidden="true" />
            ) : (
              <Menu width={20} height={20} aria-hidden="true" />
            )}
          </Button>
        </div>
      </nav>

      {/* Dropdown mobile */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-300 bg-white/95 md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-3">
              {NAV_LINKS.map((item) => (
                <li key={item.hash}>
                  <a
                    href={isDetailPage ? `/${item.hash}` : item.hash}
                    onClick={(event) => handleLinkClick(event, item.hash)}
                    className="flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
