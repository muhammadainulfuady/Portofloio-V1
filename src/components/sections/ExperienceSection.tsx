import { useState } from "react";
import { Briefcase } from "@boxicons/react/Briefcase";
import { Camera } from "@boxicons/react/Camera";
import { AnimatePresence } from "motion/react";
import type { ExperienceItem, ExperiencePhoto } from "../../types/portfolio";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import ImageModal from "../ui/ImageModal";
import { Reveal } from "../ui/MotionPrimitives";
import SectionHeading from "../ui/SectionHeading";

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
}

interface SelectedDocState {
  photo: ExperiencePhoto;
  organization: string;
  period: string;
}

/**
 * Experience timeline covering teaching, industry internship, and organization roles with documentation photos.
 */
function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const [selectedDoc, setSelectedDoc] = useState<SelectedDocState | null>(null);

  return (
    <section
      id="pengalaman"
      className="scroll-mt-20 border-t border-[#242A3B] py-16 sm:py-20"
    >
      <SectionHeading
        title="Pengalaman"
        subtitle="Pengalaman mengajar praktikum, kerja praktik IT Support, dan kepengurusan organisasi kampus."
      />

      <div>
        <div className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
          <Briefcase width={16} height={16} aria-hidden="true" />
          <span>Pengalaman Kerja, Mengajar &amp; Organisasi</span>
        </div>

        <ol className="relative space-y-6 border-l border-[#2B3550] pl-6">
          {experiences.map((exp, idx) => (
            <li key={exp.id} className="relative min-w-0">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-xs border-2 border-amber-400 bg-[#090B10]"
              />

              <Reveal delay={idx * 0.07} y={18}>
                <Card className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge>{exp.type}</Badge>
                    <span className="font-mono text-xs text-slate-400">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-slate-100 sm:text-lg">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-slate-300">
                    {exp.organization}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-300">
                    {exp.highlights.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.photos && exp.photos.length > 0 && (
                    <div className="mt-4 border-t border-[#242A3B] pt-4">
                      <p className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                        <Camera width={14} height={14} aria-hidden="true" />
                        <span>Dokumentasi Kegiatan (klik untuk perbesar)</span>
                      </p>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {exp.photos.map((photo) => (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={() =>
                              setSelectedDoc({
                                photo,
                                organization: exp.organization,
                                period: exp.period,
                              })
                            }
                            className="group cursor-pointer overflow-hidden rounded-lg border border-[#2A3142] bg-[#161B28] text-left transition-colors hover:border-sky-400/50 focus-visible:outline-2 focus-visible:outline-sky-400"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden bg-[#0E111A]">
                              <img
                                src={photo.src}
                                alt={photo.caption}
                                loading="lazy"
                                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                                  photo.focus === "top"
                                    ? "object-top"
                                    : "object-center"
                                }`}
                              />
                            </div>
                            <p className="line-clamp-2 px-2.5 py-2 font-mono text-[11px] leading-snug text-slate-300">
                              {photo.caption}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <AnimatePresence>
        {selectedDoc && (
          <ImageModal
            src={selectedDoc.photo.src}
            alt={selectedDoc.photo.caption}
            title={selectedDoc.photo.caption}
            subtitle={`${selectedDoc.organization} · ${selectedDoc.period}`}
            footerText="Dokumentasi Organisasi"
            onClose={() => setSelectedDoc(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default ExperienceSection;
