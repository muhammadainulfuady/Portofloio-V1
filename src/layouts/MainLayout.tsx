import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

interface MainLayoutProps {
  handle: string;
  ownerName: string;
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
  isDetailPage = false,
  onNavigateHome,
  children,
}: MainLayoutProps) {
  return (
    <div id="top" className="min-h-screen w-full overflow-x-clip text-slate-100">
      <Navbar
        handle={handle}
        isDetailPage={isDetailPage}
        onNavigateHome={onNavigateHome}
      />

      <main className="mx-auto w-full max-w-5xl overflow-x-clip px-5 sm:px-8">
        {children}
      </main>

      <Footer ownerName={ownerName} />
    </div>
  );
}

export default MainLayout;
