import { ArrowLeft } from "@boxicons/react/ArrowLeft";
import { GlassButton } from "@/components/liquid-glass";

interface NotFoundPageProps {
  onNavigateHome: (hash?: string) => void;
}

/**
 * Fallback page displayed when a requested /proyek/:id slug does not exist.
 */
function NotFoundPage({ onNavigateHome }: NotFoundPageProps) {
  return (
    <section className="py-20 text-center">
      <p className="font-mono text-xs font-semibold text-amber-400">404</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-100">
        Proyek tidak ditemukan
      </h1>
      <p className="mt-2 text-sm text-slate-300">
        Halaman proyek yang diminta tidak tersedia di portofolio ini.
      </p>
      <div className="mt-6 flex justify-center">
        <GlassButton
          material="tinted"
          size="lg"
          icon={<ArrowLeft width={16} height={16} aria-hidden="true" />}
          iconPosition="start"
          className="bg-blue-600 text-white"
          asChild
        >
          <a
            href="/#proyek"
            onClick={(event) => {
              event.preventDefault();
              onNavigateHome("#proyek");
            }}
          >
            Kembali ke Daftar Proyek
          </a>
        </GlassButton>
      </div>
    </section>
  );
}

export default NotFoundPage;
