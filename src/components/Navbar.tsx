import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { ThemeMode } from "../types/portfolio";

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  handle: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS: NavLink[] = [
  { label: "Tentang", href: "#tentang" },
  { label: "Proyek", href: "#proyek" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Sertifikat", href: "#sertifikat" },
  { label: "Kontak", href: "#kontak" },
];

/**
 * Sticky top navigation bar with mobile drawer and dark/light theme toggle.
 */
function Navbar({ handle, theme, onToggleTheme }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const nextThemeLabel =
    theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap";

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-zinc-50/90 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/90">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          className="rounded-md font-mono text-sm font-semibold tracking-tight text-zinc-900 transition-colors hover:text-emerald-600 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:text-zinc-100 dark:hover:text-emerald-400"
        >
          <span className="text-emerald-600 dark:text-emerald-400">&gt;</span>{" "}
          {handle}
        </a>

        {/* Menu desktop */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={nextThemeLabel}
            title={nextThemeLabel}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            <ThemeIcon theme={theme} />
          </button>
        </div>

        {/* Kontrol mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={nextThemeLabel}
            title={nextThemeLabel}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-zinc-700"
          >
            <ThemeIcon theme={theme} />
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={isMenuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-zinc-700"
          >
            {isMenuOpen ? (
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Dropdown mobile */}
      {isMenuOpen && (
        <div className="border-t border-zinc-200 bg-zinc-50 px-5 py-3 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

function ThemeIcon({ theme }: { theme: ThemeMode }) {
  if (theme === "dark") {
    return <Sun size={17} strokeWidth={1.75} aria-hidden="true" />;
  }

  return <Moon size={17} strokeWidth={1.75} aria-hidden="true" />;
}

export default Navbar;
