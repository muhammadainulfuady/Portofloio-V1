import { ArrowUp } from "lucide-react";

interface FooterProps {
  ownerName: string;
}

/**
 * Minimal single-row footer with stack credit and back-to-top anchor.
 */
function Footer({ ownerName }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <p className="font-mono text-xs text-zinc-500">
          © {year} {ownerName} · Dibangun dengan React, TypeScript &amp; Tailwind
          CSS
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-md font-mono text-xs text-zinc-600 transition-colors hover:text-emerald-600 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:text-zinc-400 dark:hover:text-emerald-400"
        >
          <span>Kembali ke atas</span>
          <ArrowUp size={13} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
