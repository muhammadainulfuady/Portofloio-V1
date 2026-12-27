import { ArrowUp } from "@boxicons/react/ArrowUp";

interface FooterProps {
  ownerName: string;
}

/**
 * Minimal single-row dark footer with stack credit and back-to-top anchor.
 */
function Footer({ ownerName }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#242A3B] bg-[#0B0E16]/90 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <p className="font-mono text-xs text-slate-400">
          © {year} {ownerName} · Dibangun dengan React, TypeScript &amp; Tailwind
          CSS
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-md font-mono text-xs font-medium text-slate-300 transition-colors hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          <span>Kembali ke atas</span>
          <ArrowUp width={15} height={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
