import { useState } from "react";
import { Eye } from "@boxicons/react/Eye";
import { Medal } from "@boxicons/react/Medal";
import { AnimatePresence, motion } from "motion/react";
import type { CertificateCategory, CertificateItem } from "../types/portfolio";
import ImageModal from "./ImageModal";
import { SMOOTH_EASE } from "./MotionPrimitives";
import SectionHeading from "./SectionHeading";
import { Button } from "./ui/button";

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
 * Tabbed certificates showcase with animated tab pill, preview thumbnails, and a full-view modal.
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
      className="scroll-mt-20 border-t border-[#242A3B] py-16 sm:py-20"
    >
      <SectionHeading
        title="Sertifikat & Pencapaian"
        subtitle="Daftar sertifikat pelatihan teknis, komunitas GDGoC, lomba, dan kegiatan kampus."
      />

      {/* Tab kategori sertifikat dengan indikator geser Motion */}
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
              className={`relative inline-flex min-h-[44px] cursor-pointer items-center gap-2 overflow-hidden rounded-md border px-3.5 py-2 font-mono text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 sm:min-h-[38px] ${
                isActive
                  ? "border-transparent text-white"
                  : "border-[#2A3142] bg-[#141824] text-slate-300 hover:border-sky-400/50 hover:text-sky-300"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="cert-tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-gradient-to-r from-[#1D4ED8] to-[#0369A1]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{category}</span>
              <span
                className={`relative z-10 ${
                  isActive ? "text-sky-100" : "text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Daftar kartu sertifikat dengan preview */}
      <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredCertificates.map((cert, idx) => (
            <motion.article
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true, amount: 0.12 }}
              whileHover={{ y: -5 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.05,
                ease: SMOOTH_EASE,
              }}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#262C3D] bg-[#11141D] shadow-sm transition-all hover:border-sky-400/50 hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Buka preview sertifikat ${cert.title}`}
                className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#262C3D] bg-[#0D1017] focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <img
                  src={cert.previewUrl}
                  alt={`Preview sertifikat ${cert.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-amber-400/30 bg-amber-400/10 text-amber-400">
                      <Medal width={16} height={16} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-base font-bold leading-snug text-slate-100">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{cert.issuer}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#242A3B] pt-3.5">
                  <p className="truncate font-mono text-[11px] text-slate-400">
                    {cert.credentialId ? (
                      <span className="text-sky-400">
                        ID: {cert.credentialId}
                      </span>
                    ) : (
                      cert.category
                    )}
                  </p>

                  <Button
                    type="button"
                    variant="soft"
                    size="sm"
                    onClick={() => setSelectedCert(cert)}
                    className="shrink-0"
                  >
                    <Eye width={15} height={15} aria-hidden="true" />
                    <span>View</span>
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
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
      </AnimatePresence>
    </section>
  );
}

export default CertificatesSection;
