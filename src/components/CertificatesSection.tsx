import { useState } from "react";
import { Award, Eye } from "lucide-react";
import type { CertificateCategory, CertificateItem } from "../types/portfolio";
import ImageModal from "./ImageModal";
import SectionHeading from "./SectionHeading";

interface CertificatesSectionProps {
  certificates: CertificateItem[];
}

const CERTIFICATE_TABS: CertificateCategory[] = [
  "Teknis Utama",
  "Komunitas (GDGoC)",
  "Organisasi & Workshop",
  "Lomba & Kompetisi",
];

/**
 * Tabbed certificates showcase with visual preview thumbnails and a full-view modal.
 */
function CertificatesSection({ certificates }: CertificatesSectionProps) {
  const [activeTab, setActiveTab] =
    useState<CertificateCategory>("Teknis Utama");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null,
  );

  const filteredCertificates = certificates.filter(
    (cert) => cert.category === activeTab,
  );

  return (
    <section
      id="sertifikat"
      className="scroll-mt-20 border-t border-zinc-200 py-16 sm:py-20 dark:border-zinc-800"
    >
      <SectionHeading
        number="05."
        title="Sertifikat & Pencapaian"
        subtitle="Sertifikasi kompetensi teknis, keikutsertaan komunitas teknologi, serta kepanitiaan dan workshop kampus."
      />

      {/* Tab kategori sertifikat */}
      <div
        role="tablist"
        aria-label="Kategori sertifikat"
        className="mb-8 flex flex-wrap gap-2"
      >
        {CERTIFICATE_TABS.map((category) => {
          const isActive = activeTab === category;
          const count = certificates.filter(
            (item) => item.category === category,
          ).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(category)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2 font-mono text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-500 ${
                isActive
                  ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-zinc-950"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
              }`}
            >
              <span>{category}</span>
              <span
                className={
                  isActive
                    ? "text-emerald-100 dark:text-zinc-900"
                    : "text-zinc-400 dark:text-zinc-500"
                }
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Daftar kartu sertifikat dengan preview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filteredCertificates.map((cert) => (
          <article
            key={cert.id}
            className="group flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111114] dark:hover:border-zinc-700"
          >
            <button
              type="button"
              onClick={() => setSelectedCert(cert)}
              aria-label={`Buka preview sertifikat ${cert.title}`}
              className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-zinc-200 bg-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <img
                src={cert.previewUrl}
                alt={`Preview sertifikat ${cert.title}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </button>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-emerald-600/20 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <Award size={15} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-3.5 text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-zinc-200 pt-3.5 dark:border-zinc-800">
                <p className="truncate font-mono text-[11px] text-zinc-500">
                  {cert.credentialId ? (
                    <span className="text-emerald-600 dark:text-emerald-400">
                      ID: {cert.credentialId}
                    </span>
                  ) : (
                    cert.category
                  )}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-600/40 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-emerald-500/40 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400"
                >
                  <Eye size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>View</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedCert && (
        <ImageModal
          src={selectedCert.previewUrl}
          alt={`Sertifikat ${selectedCert.title}`}
          title={selectedCert.title}
          subtitle={`${selectedCert.issuer} · ${selectedCert.date}`}
          footerText={
            selectedCert.credentialId
              ? `Credential ID: ${selectedCert.credentialId}`
              : selectedCert.category
          }
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
}

export default CertificatesSection;
