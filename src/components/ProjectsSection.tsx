import { useState } from "react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "../types/portfolio";
import GitHubIcon from "./icons/GitHubIcon";
import SectionHeading from "./SectionHeading";

type ProjectFilter = "Semua" | ProjectCategory;

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const FILTER_OPTIONS: ProjectFilter[] = [
  "Semua",
  "Backend",
  "Fullstack",
  "ML / Data",
];

/**
 * Filterable 2-column grid of curated projects.
 */
function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Semua");

  const filteredProjects =
    activeFilter === "Semua"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="proyek"
      className="scroll-mt-20 border-t border-zinc-200 py-16 sm:py-20 dark:border-zinc-800"
    >
      <SectionHeading
        number="03."
        title="Proyek Pilihan"
        subtitle="Beberapa proyek pengembangan backend, aplikasi web fullstack, serta pengolahan data dan machine learning."
      />

      {/* Tab filter kategori */}
      <div
        role="tablist"
        aria-label="Filter kategori proyek"
        className="mb-8 flex flex-wrap gap-2"
      >
        {FILTER_OPTIONS.map((category) => {
          const isActive = activeFilter === category;
          const count =
            category === "Semua"
              ? projects.length
              : projects.filter((item) => item.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(category)}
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

      {/* Daftar kartu proyek */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:bg-[#111114]">
          Belum ada proyek pada kategori ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex h-full flex-col justify-between rounded-lg border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111114] dark:hover:border-zinc-700"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded border border-emerald-600/20 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <FolderGit2 size={12} strokeWidth={1.75} aria-hidden="true" />
                    {project.category}
                  </span>

                  <div className="flex items-center gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Lihat repositori GitHub ${project.title}`}
                        className="inline-flex items-center gap-1 rounded font-mono text-xs text-zinc-600 transition-colors hover:text-emerald-600 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:text-zinc-400 dark:hover:text-emerald-400"
                      >
                        <GitHubIcon size={14} />
                        <span>Repo</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ) : (
                      project.note && (
                        <span className="font-mono text-[11px] text-zinc-500">
                          {project.note}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <h3 className="mt-3.5 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>
              </div>

              <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProjectsSection;
