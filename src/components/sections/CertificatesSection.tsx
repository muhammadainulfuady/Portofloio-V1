import { useMemo, useState } from "react";
import { Eye } from "@boxicons/react/Eye";
import { Medal } from "@boxicons/react/Medal";
import { AnimatePresence, motion } from "motion/react";
import { useIsMobile } from "../../hooks/useIsMobile";
import type { CertificateCategory, CertificateItem } from "../../types/portfolio";
import { Button } from "../ui/button";
import ImageModal from "../ui/ImageModal";
import {
  IosGlassTabs,
  type IosGlassTabOption,
} from "../ui/IosLiquidGlass";
import { SMOOTH_EASE } from "../ui/MotionPrimitives";
import SectionHeading from "../ui/SectionHeading";
import SmartImage from "../ui/SmartImage";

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
 * Tabbed certificates showcase with Liquid Glass tabs and a GlassDialog lightbox.
 */
function CertificatesSection({ certificates }: CertificatesSectionProps) {
  const [activeTab, setActiveTab] =
    useState<CertificateCategory>("Teknis Utama");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null,
  );
  const isMobile = useIsMobile();

  const tabOptions = useMemo<readonly IosGlassTabOption<CertificateCategory>[]>(
    () =>
      CERTIFICATE_TABS.map((category) => {
        const count = certificates.filter(
          (item) => item.category === category,
        ).length;

        return {
          value: category,
          label: (
            <span className="inline-flex items-center gap-1.5">
              <span>{category}</span>
              <span className="font-mono text-[11px] opacity-75">{count}</span>
            </span>
          ),
        };
      }),
    [certificates],
  );

  const filteredCertificates = certificates.filter(
    (cert) => cert.category === activeTab,
  );

  return (
    <section
      id="sertifikat"
      className="scroll-mt-24 border-t border-[#242A3B] py-16 sm:py-20"
    >
      <SectionHeading
        title="Sertifikat & Pencapaian"
        subtitle="Daftar sertifikat pelatihan teknis, komunitas GDGoC, lomba, dan kegiatan kampus."
      />

      <div className="mb-8">
        {isMobile ? (
          <div
            role="tablist"
            aria-label="Kategori sertifikat"
            className="flex flex-wrap gap-2"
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
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    isActive
                      ? "border-blue-400/50 bg-blue-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_20px_rgba(37,99,235,0.35)]"
                      : "border-white/15 bg-white/8 text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md hover:border-white/25 hover:bg-white/12"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      isActive ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <IosGlassTabs
            aria-label="Kategori sertifikat"
            value={activeTab}
            onValueChange={setActiveTab}
            options={tabOptions}
          />
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredCertificates.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              viewport={{ once: true, amount: 0.12 }}
              whileHover={{ y: -5 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: SMOOTH_EASE,
              }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#262C3D] bg-[#11141D] shadow-sm transition-all hover:border-sky-400/50 hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Buka preview sertifikat ${cert.title}`}
                className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#262C3D] bg-[#0D1017] focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <SmartImage
                  src={cert.previewUrl}
                  alt={`Preview sertifikat ${cert.title}`}
                  loading={idx < 2 ? "eager" : "lazy"}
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
      </div>

      <ImageModal
        open={Boolean(selectedCert)}
        src={selectedCert?.previewUrl ?? ""}
        alt={selectedCert ? `Sertifikat ${selectedCert.title}` : ""}
        title={selectedCert?.title ?? ""}
        subtitle={
          selectedCert
            ? `${selectedCert.issuer} · ${selectedCert.date}`
            : undefined
        }
        footerText={
          selectedCert
            ? selectedCert.credentialId
              ? `Credential ID: ${selectedCert.credentialId}`
              : selectedCert.category
            : undefined
        }
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}

export default CertificatesSection;
