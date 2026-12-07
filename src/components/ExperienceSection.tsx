import { useState } from "react";
import { Briefcase, Camera, GraduationCap } from "lucide-react";
import type {
  EducationItem,
  ExperienceItem,
  ExperiencePhoto,
} from "../types/portfolio";
import ImageModal from "./ImageModal";
import SectionHeading from "./SectionHeading";

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
  education: EducationItem[];
}

interface SelectedDocState {
  photo: ExperiencePhoto;
  organization: string;
  period: string;
}

/**
 * Experience timeline (work, teaching, organization with documentation photos) alongside formal education.
 */
function ExperienceSection({
  experiences,
  education,
}: ExperienceSectionProps) {
  const [selectedDoc, setSelectedDoc] = useState<SelectedDocState | null>(null);

  return (
    <section
      id="pengalaman"
      className="scroll-mt-20 border-t border-zinc-200 py-16 sm:py-20 dark:border-zinc-800"
    >
      <SectionHeading
        number="04."
        title="Pengalaman & Pendidikan"
        subtitle="Riwayat peran di laboratorium kampus, magang industri, organisasi, dan pendidikan formal."
      />

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Timeline Pengalaman */}
        <div className="lg:col-span-8">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <Briefcase size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Pengalaman Kerja, Mengajar &amp; Organisasi</span>
          </div>

          <ol className="relative space-y-6 border-l border-zinc-200 pl-6 dark:border-zinc-800">
            {experiences.map((exp) => (
              <li key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-xs border border-emerald-600 bg-zinc-50 dark:border-emerald-400 dark:bg-zinc-950"
                />

                <div className="rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#111114]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded border border-emerald-600/20 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400">
                      {exp.type}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-zinc-900 sm:text-lg dark:text-zinc-100">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    {exp.organization}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.photos && exp.photos.length > 0 && (
                    <div className="mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                      <p className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                        <Camera size={13} strokeWidth={1.75} aria-hidden="true" />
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
                            className="group overflow-hidden rounded-md border border-zinc-200 bg-zinc-50 text-left transition-colors hover:border-emerald-600/40 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-500/40 cursor-pointer"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                              <img
                                src={photo.src}
                                alt={photo.caption}
                                loading="lazy"
                                className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03] ${
                                  photo.focus === "top"
                                    ? "object-top"
                                    : "object-center"
                                }`}
                              />
                            </div>
                            <p className="line-clamp-2 px-2.5 py-2 font-mono text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                              {photo.caption}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Pendidikan */}
        <div className="lg:col-span-4">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <GraduationCap size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>Pendidikan</span>
          </div>

          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#111114]"
              >
                <p className="font-mono text-xs text-zinc-500">{edu.period}</p>
                <h3 className="mt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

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
    </section>
  );
}

export default ExperienceSection;
