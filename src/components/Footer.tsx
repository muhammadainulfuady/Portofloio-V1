import { ArrowUp } from "@boxicons/react/ArrowUp";

interface FooterProps {
  ownerName: string;
}

/**
 * Minimal single-row footer with stack credit and back-to-top anchor.
 */
function Footer({ ownerName }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-300/90 bg-gradient-to-r from-[#3B82F6]/12 via-white/85 to-[#EC4899]/12 py-8 backdrop-blur-xs">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <p className="font-mono text-xs text-slate-700">
          © {year} {ownerName} · Dibangun dengan React, TypeScript &amp; Tailwind
          CSS
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-md font-mono text-xs font-medium text-slate-700 transition-colors hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600"
        >
          <span>Kembali ke atas</span>
          <ArrowUp width={15} height={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
