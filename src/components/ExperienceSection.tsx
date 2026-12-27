import { useState } from "react";
import { Briefcase } from "@boxicons/react/Briefcase";
import { Camera } from "@boxicons/react/Camera";
import { AnimatePresence } from "motion/react";
import type { ExperienceItem, ExperiencePhoto } from "../types/portfolio";
import ImageModal from "./ImageModal";
import { Reveal } from "./MotionPrimitives";
import SectionHeading from "./SectionHeading";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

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
      className="scroll-mt-20 border-t border-slate-300/90 py-16 sm:py-20"
    >
      <SectionHeading
        title="Pengalaman"
        subtitle="Pengalaman mengajar praktikum, kerja praktik IT Support, dan kepengurusan organisasi kampus."
      />

      <div>
        <div className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-violet-700">
          <Briefcase width={16} height={16} aria-hidden="true" />
          <span>Pengalaman Kerja, Mengajar &amp; Organisasi</span>
        </div>

        <ol className="relative space-y-6 border-l border-[#8B5CF6]/55 pl-6">
          {experiences.map((exp, idx) => (
            <li key={exp.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-xs border-2 border-pink-700 bg-white"
              />

              <Reveal delay={idx * 0.06}>
                <Card className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge>{exp.type}</Badge>
                    <span className="font-mono text-xs text-slate-600">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-slate-900 sm:text-lg">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-slate-600">
                    {exp.organization}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-700">
                    {exp.highlights.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.photos && exp.photos.length > 0 && (
                    <div className="mt-4 border-t border-slate-300 pt-4">
                      <p className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-600">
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
                            className="group cursor-pointer overflow-hidden rounded-lg border border-slate-300 bg-white/90 text-left transition-colors hover:border-violet-600/50 focus-visible:outline-2 focus-visible:outline-violet-600"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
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
                            <p className="line-clamp-2 px-2.5 py-2 font-mono text-[11px] leading-snug text-slate-700">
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
