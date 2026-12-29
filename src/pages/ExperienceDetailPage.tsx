import { useRef, useState, type MouseEvent } from "react";
import { ArrowLeft } from "@boxicons/react/ArrowLeft";
import { Briefcase } from "@boxicons/react/Briefcase";
import { Clock } from "@boxicons/react/Clock";
import { motion } from "motion/react";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import ImageModal from "../components/ui/ImageModal";
import { IosGlassButton } from "../components/ui/IosLiquidGlass";
import {
  Reveal,
  SMOOTH_EASE,
  ScrollTimelineTrack,
} from "../components/ui/MotionPrimitives";
import SmartImage from "../components/ui/SmartImage";
import type {
  ExperienceItem,
  ExperiencePhoto,
  ExperienceRoadmapStatus,
} from "../types/portfolio";

interface ExperienceDetailPageProps {
  experience: ExperienceItem;
  onNavigateHome: (hash?: string) => void;
}

const STATUS_STYLE: Record<ExperienceRoadmapStatus, string> = {
  Selesai: "border-emerald-400/35 bg-emerald-400/12 text-emerald-300",
  Berjalan: "border-amber-400/40 bg-amber-400/12 text-amber-300",
  Rencana: "border-sky-400/35 bg-sky-400/12 text-sky-300",
};

/**
 * Dedicated experience detail page rendered on /pengalaman/:id with extended summary,
 * structured activity roadmap, role metadata, and photo documentation gallery.
 */
function ExperienceDetailPage({
  experience,
  onNavigateHome,
}: ExperienceDetailPageProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<ExperiencePhoto | null>(
    null,
  );
  const roadmapRef = useRef<HTMLOListElement>(null);

  const roadmapSteps = experience.roadmap ?? [];
  const photos = experience.photos ?? [];

  const handleBackClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      onNavigateHome("#pengalaman");
    }
  };

  return (
    <article className="py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <IosGlassButton
          material="clear"
          size="md"
          icon={<ArrowLeft width={16} height={16} aria-hidden="true" />}
          iconPosition="start"
          asChild
        >
          <a href="/#pengalaman" onClick={handleBackClick}>
            Kembali ke Pengalaman
          </a>
        </IosGlassButton>

        <p className="font-mono text-xs text-slate-400">
          ~/pengalaman/{experience.id}
        </p>
      </div>

      <header className="border-b border-[#242A3B] pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge>
            <Briefcase width={14} height={14} aria-hidden="true" />
            <span>{experience.type}</span>
          </Badge>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
            <Clock width={14} height={14} aria-hidden="true" />
            <span>{experience.period}</span>
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-100 sm:text-3xl">
          {experience.role}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-slate-300 sm:text-base">
          {experience.organization}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <Card className="p-5 sm:p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Penjelasan Lebih Lanjut
            </h2>

            {experience.summary && (
              <p className="mt-3 text-justify text-[15px] leading-relaxed text-slate-300">
                {experience.summary}
              </p>
            )}

            <div className="mt-5 border-t border-[#242A3B] pt-4">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Kontribusi &amp; Tanggung Jawab
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                {experience.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                    />
                    <span className="text-justify">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                Roadmap &amp; Linimasa Kegiatan
              </h2>
              {roadmapSteps.length > 0 && (
                <span className="font-mono text-[11px] text-slate-400">
                  {roadmapSteps.length} tahapan
                </span>
              )}
            </div>

            {roadmapSteps.length > 0 ? (
              <ol
                ref={roadmapRef}
                className="relative mt-5 space-y-5 border-l border-[#2B3550] pl-5 sm:pl-6"
              >
                <ScrollTimelineTrack targetRef={roadmapRef} />
                {roadmapSteps.map((step, idx) => (
                  <motion.li
                    key={`${step.phase}-${idx}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.08,
                      ease: SMOOTH_EASE,
                    }}
                    className="relative min-w-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-1.5 z-10 h-2.5 w-2.5 rounded-full border-2 bg-[#0E1320] sm:-left-[29px] ${
                        step.status === "Berjalan"
                          ? "border-amber-400"
                          : step.status === "Rencana"
                            ? "border-sky-400"
                            : "border-emerald-400"
                      }`}
                    />

                    <div className="flex items-center justify-between gap-3">
                      <span className="min-w-0 font-mono text-xs font-medium text-sky-400">
                        {step.phase}
                      </span>
                      {step.status && (
                        <span
                          className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${STATUS_STYLE[step.status]}`}
                        >
                          {step.status}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1.5 text-[15px] font-bold text-slate-100 sm:text-base">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-justify text-sm leading-relaxed text-slate-300">
                      {step.description}
                    </p>
                  </motion.li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 text-sm text-slate-400">
                Tahapan roadmap untuk pengalaman ini belum ditambahkan. Anda
                bisa mengisinya di array{" "}
                <code className="font-mono text-xs text-slate-200">
                  roadmap
                </code>{" "}
                pada{" "}
                <code className="font-mono text-xs text-slate-200">
                  portfolioData.ts
                </code>
                .
              </p>
            )}
          </Card>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <Card className="space-y-5 p-5 sm:p-6">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                Ringkasan Peran
              </h2>
              <dl className="mt-3 space-y-3 font-mono text-xs text-slate-300">
                <div>
                  <dt className="text-slate-400">Kategori</dt>
                  <dd className="mt-0.5 font-semibold text-slate-100">
                    {experience.type}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Instansi / Organisasi</dt>
                  <dd className="mt-0.5 font-semibold text-slate-100">
                    {experience.organization}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Periode</dt>
                  <dd className="mt-0.5 font-semibold text-slate-100">
                    {experience.period}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Tahapan Roadmap</dt>
                  <dd className="mt-0.5 font-semibold text-slate-100">
                    {roadmapSteps.length} tahap tercatat
                  </dd>
                </div>
              </dl>
            </div>

            {experience.tools && experience.tools.length > 0 && (
              <div className="border-t border-[#242A3B] pt-4">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Teknologi &amp; Fokus
                </h2>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {experience.tools.map((tool) => (
                    <li key={tool}>
                      <Badge variant="subtle">{tool}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </aside>
      </div>

      {photos.length > 0 && (
        <section
          aria-label="Dokumentasi kegiatan"
          className="mt-8 border-t border-[#242A3B] pt-8"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {photos.map((photo, idx) => (
              <Reveal key={photo.src} delay={(idx % 3) * 0.07} y={24}>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className="group block h-full w-full cursor-pointer overflow-hidden rounded-xl border border-[#2A3142] bg-[#141926] text-left transition-colors hover:border-sky-400/50 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#0E111A]">
                    <SmartImage
                      src={photo.src}
                      alt={photo.caption}
                      loading={idx < 3 ? "eager" : "lazy"}
                      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                        photo.focus === "top" ? "object-top" : "object-center"
                      }`}
                    />
                  </div>
                  <p className="px-3 py-2.5 font-mono text-xs leading-snug text-slate-300">
                    {photo.caption}
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <ImageModal
        open={Boolean(selectedPhoto)}
        src={selectedPhoto?.src ?? ""}
        alt={selectedPhoto?.caption ?? ""}
        title={selectedPhoto?.caption ?? ""}
        subtitle={`${experience.organization} · ${experience.period}`}
        footerText="Dokumentasi Kegiatan"
        onClose={() => setSelectedPhoto(null)}
      />
    </article>
  );
}

export default ExperienceDetailPage;
