import { ArrowUp } from "@boxicons/react/ArrowUp";

interface FooterProps {
  ownerName: string;
  githubUrl: string;
  email: string;
}

/**
 * Minimal single-row dark footer with copyright and quick links (GitHub, Email, back to top).
 */
function Footer({ ownerName, githubUrl, email }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#242A3B] bg-[#0B0E16]/90 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <p className="font-mono text-xs text-slate-400">
          © {year} {ownerName}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-slate-300">
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md transition-colors hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            GitHub
          </a>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <a
            href={`mailto:${email}`}
            className="rounded-md transition-colors hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            Email
          </a>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-md font-medium transition-colors hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <span>Kembali ke atas</span>
            <ArrowUp width={14} height={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
