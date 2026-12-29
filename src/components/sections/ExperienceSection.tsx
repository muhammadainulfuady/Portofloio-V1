import { useRef, useState, type MouseEvent } from "react";
import { Briefcase } from "@boxicons/react/Briefcase";
import { Eye } from "@boxicons/react/Eye";
import { motion } from "motion/react";
import type { ExperienceItem, ExperiencePhoto } from "../../types/portfolio";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import ImageModal from "../ui/ImageModal";
import {
  Reveal,
  SMOOTH_EASE,
  ScrollTimelineTrack,
} from "../ui/MotionPrimitives";
import SectionHeading from "../ui/SectionHeading";
import SmartImage from "../ui/SmartImage";

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
  onOpenExperience: (experienceId: string) => void;
}

interface SelectedDocState {
  photo: ExperiencePhoto;
  organization: string;
  period: string;
}

/**
 * Experience timeline covering teaching, industry internship, and organization roles with documentation photos.
 */
function ExperienceSection({
  experiences,
  onOpenExperience,
}: ExperienceSectionProps) {
  const [selectedDoc, setSelectedDoc] = useState<SelectedDocState | null>(null);
  const timelineRef = useRef<HTMLOListElement>(null);

  const handleDetailNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    experienceId: string,
  ) => {
    if (
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault();
      onOpenExperience(experienceId);
    }
  };

  return (
    <section
      id="pengalaman"
      className="scroll-mt-24 border-t border-[#242A3B] py-16 sm:py-20"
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

        <ol
          ref={timelineRef}
          className="relative space-y-6 border-l border-[#2B3550] pl-6"
        >
          <ScrollTimelineTrack targetRef={timelineRef} />
          {experiences.map((exp, idx) => (
            <li key={exp.id} className="relative min-w-0">
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.4, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: SMOOTH_EASE,
                }}
                className="absolute -left-[29px] top-1.5 z-10 h-2.5 w-2.5 rounded-xs border-2 border-amber-400 bg-[#090B10]"
              />

              <Reveal delay={idx * 0.08} y={28}>
                <Card className="p-5 transition-colors hover:border-sky-400/35 sm:p-6">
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

                  {exp.photos && exp.photos.length > 0 && (() => {
                    const bannerPhoto = exp.photos[0];
                    const extraPhotoCount = exp.photos.length - 1;

                    return (
                      <div className="mt-4 border-t border-[#242A3B] pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedDoc({
                              photo: bannerPhoto,
                              organization: exp.organization,
                              period: exp.period,
                            })
                          }
                          className="group block w-full cursor-pointer overflow-hidden rounded-xl border border-[#2A3142] bg-[#161B28] text-left transition-colors hover:border-sky-400/50 focus-visible:outline-2 focus-visible:outline-sky-400"
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden bg-[#0E111A] sm:aspect-[2/1]">
                            <SmartImage
                              src={bannerPhoto.src}
                              alt={bannerPhoto.caption}
                              loading="eager"
                              className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                                bannerPhoto.focus === "top"
                                  ? "object-top"
                                  : "object-center"
                              }`}
                            />
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 font-mono text-xs">
                            <span className="text-slate-200">
                              {bannerPhoto.caption}
                            </span>
                            {extraPhotoCount > 0 && (
                              <span className="shrink-0 text-[11px] text-sky-400">
                                +{extraPhotoCount} foto lainnya di detail
                              </span>
                            )}
                          </div>
                        </button>
                      </div>
                    );
                  })()}

                  <div className="mt-5 flex justify-end border-t border-[#242A3B] pt-4">
                    <Button
                      variant="soft"
                      size="sm"
                      asChild
                      className="min-h-11 shrink-0 sm:min-h-9"
                    >
                      <a
                        href={`/pengalaman/${exp.id}`}
                        onClick={(event) =>
                          handleDetailNavigation(event, exp.id)
                        }
                      >
                        <Eye width={15} height={15} aria-hidden="true" />
                        <span>Lihat Detail</span>
                      </a>
                    </Button>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <ImageModal
        open={Boolean(selectedDoc)}
        src={selectedDoc?.photo.src ?? ""}
        alt={selectedDoc?.photo.caption ?? ""}
        title={selectedDoc?.photo.caption ?? ""}
        subtitle={
          selectedDoc
            ? `${selectedDoc.organization} · ${selectedDoc.period}`
            : undefined
        }
        footerText="Dokumentasi Organisasi"
        onClose={() => setSelectedDoc(null)}
      />
    </section>
  );
}

export default ExperienceSection;
