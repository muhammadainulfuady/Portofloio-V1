import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

interface MainLayoutProps {
  handle: string;
  ownerName: string;
  githubUrl: string;
  email: string;
  isDetailPage?: boolean;
  onNavigateHome?: (hash?: string) => void;
  children: ReactNode;
}

/**
 * Primary page shell pairing the sticky Navbar, horizontally clipped main container, and Footer.
 */
function MainLayout({
  handle,
  ownerName,
  githubUrl,
  email,
  isDetailPage = false,
  onNavigateHome,
  children,
}: MainLayoutProps) {
  return (
    <div id="top" className="relative min-h-screen w-full overflow-x-clip text-slate-100">
      <div aria-hidden="true" className="portfolio-ambient-bg" />
      <Navbar
        handle={handle}
        isDetailPage={isDetailPage}
        onNavigateHome={onNavigateHome}
      />

      <main className="mx-auto w-full max-w-5xl overflow-x-clip px-5 sm:px-8">
        {children}
      </main>

      <Footer ownerName={ownerName} githubUrl={githubUrl} email={email} />
    </div>
  );
}

export default MainLayout;
