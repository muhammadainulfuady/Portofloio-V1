import { type MouseEvent, useState } from "react";
import { ArrowUpRight } from "@boxicons/react/ArrowUpRight";
import { Eye } from "@boxicons/react/Eye";
import { Pulse } from "@boxicons/react/Pulse";
import { Star } from "@boxicons/react/Star";
import { motion } from "motion/react";
import { useGitHubTracking } from "../hooks/useGitHubTracking";
import type { ProjectCategory, ProjectItem } from "../types/portfolio";
import { formatRelativeTimeId } from "../utils/githubHelpers";
import { Reveal, SMOOTH_EASE } from "./MotionPrimitives";
import SectionHeading from "./SectionHeading";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

type ProjectFilter = "Semua" | ProjectCategory;

interface ProjectsSectionProps {
  projects: ProjectItem[];
  githubUsername: string;
  onOpenProject: (projectId: string) => void;
}

const FILTER_OPTIONS: ProjectFilter[] = [
  "Semua",
  "Website",
  "Mobile",
  "Machine Learning",
];

/**
 * Filterable 2-column grid of animated project mockups linking to dedicated /proyek/:id detail pages.
 */
function ProjectsSection({
  projects,
  githubUsername,
  onOpenProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Semua");
  const {
    data: githubData,
    isLoading: isGitHubLoading,
    isError: isGitHubError,
  } = useGitHubTracking(githubUsername);

  const filteredProjects =
    activeFilter === "Semua"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const latestPush = githubData?.latestRepos[0];

  const handleProjectNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    projectId: string,
  ) => {
    if (
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault();
      onOpenProject(projectId);
    }
  };

  return (
    <section
      id="proyek"
      className="scroll-mt-20 border-t border-slate-300/90 py-16 sm:py-20"
    >
      <SectionHeading
        title="Proyek Pilihan"
        subtitle="Daftar proyek web dan machine learning yang sudah dikerjakan. Pilih kartu untuk melihat rincian dan tautan demonya."
      />

      {/* Status live GitHub REST API */}
      <Reveal y={10}>
        <Card className="mb-6 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#3B82F6]/10 via-white/85 to-[#EC4899]/10 px-4 py-3 font-mono text-xs">
          {isGitHubLoading && !githubData ? (
            <span className="text-slate-600">
              Menghubungkan ke GitHub REST API...
            </span>
          ) : githubData ? (
            <>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-700">
                <span className="inline-flex items-center gap-2 font-medium text-violet-700">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EC4899] opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-600"></span>
                  </span>
                  GitHub Live
                </span>
                <span>{githubData.publicRepos} repositori publik</span>
                <span className="text-slate-400">/</span>
                <span>{githubData.followers} followers</span>
              </div>

              {latestPush && (
                <a
                  href={latestPush.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-700 transition-colors hover:text-violet-700"
                >
                  <Pulse width={15} height={15} aria-hidden="true" />
                  <span>
                    Push terbaru: {latestPush.name} (
                    {formatRelativeTimeId(latestPush.pushedAt)})
                  </span>
                </a>
              )}
            </>
          ) : (
            <span className="text-slate-700">
              {isGitHubError
                ? "Statistik live GitHub belum tersedia, menampilkan data proyek lokal."
                : "Data proyek tersinkron."}
            </span>
          )}
        </Card>
      </Reveal>

      {/* Tab filter kategori dengan indikator geser Motion */}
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
              className={`relative inline-flex min-h-[44px] cursor-pointer items-center gap-2 overflow-hidden rounded-md border px-3.5 py-2 font-mono text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-violet-600 sm:min-h-[38px] ${
                isActive
                  ? "border-transparent text-white"
                  : "border-slate-300 bg-white/85 text-slate-700 hover:border-violet-600/50 hover:text-violet-700"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 via-violet-600 to-pink-600"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{category}</span>
              <span
                className={`relative z-10 ${
                  isActive ? "text-violet-100" : "text-slate-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid mockup kartu proyek */}
      {filteredProjects.length === 0 ? (
        <Card className="border-dashed border-slate-400 p-8 text-center font-mono text-xs text-slate-700">
          Belum ada proyek pada kategori ini.
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const detailPath = `/proyek/${project.id}`;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.05,
                  ease: SMOOTH_EASE,
                }}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-300/90 bg-white/90 shadow-xs backdrop-blur-xs transition-colors hover:border-violet-600/60 hover:shadow-md"
              >
                {/* Area mockup visual desktop atau monogram */}
                <a
                  href={detailPath}
                  onClick={(event) => handleProjectNavigation(event, project.id)}
                  aria-label={`Buka halaman detail proyek ${project.title}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-300 bg-gradient-to-br from-[#3B82F6]/20 via-[#8B5CF6]/15 to-[#EC4899]/22 focus-visible:outline-2 focus-visible:outline-violet-600"
                >
                  {project.previews ? (
                    <img
                      src={project.previews.desktop}
                      width={project.previews.desktopWidth}
                      height={project.previews.desktopHeight}
                      alt={project.previews.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-4">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-700">
                        <span className="truncate">~/{project.id}</span>
                        <span>{project.category}</span>
                      </div>

                      <div className="flex items-baseline justify-center">
                        <span className="select-none font-display text-5xl font-extrabold tracking-tight text-slate-900 transition-transform duration-300 group-hover:scale-[1.05] sm:text-6xl">
                          {project.monogram}
                          <span className="text-pink-700">.</span>
                        </span>
                      </div>

                      <div className="font-mono text-[11px] text-slate-700">
                        <span className="truncate">
                          {project.techStack.slice(0, 2).join(" / ")}
                        </span>
                      </div>
                    </div>
                  )}
                </a>

                {/* Bar ringkas: kategori, judul, dan tautan Lihat Detail */}
                <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium text-violet-700">
                      {project.category}
                    </p>
                    <h3 className="mt-0.5 truncate text-base font-bold tracking-tight text-slate-900">
                      {project.title}
                    </h3>
                  </div>

                  <Button variant="soft" size="sm" asChild className="shrink-0">
                    <a
                      href={detailPath}
                      onClick={(event) =>
                        handleProjectNavigation(event, project.id)
                      }
                    >
                      <Eye width={15} height={15} aria-hidden="true" />
                      <span>Lihat Detail</span>
                    </a>
                  </Button>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Ringkasan aktivitas push terbaru di GitHub */}
      {githubData && githubData.latestRepos.length > 0 && (
        <Reveal className="mt-8">
          <Card className="p-5">
            <div className="mb-3.5 flex items-center justify-between gap-2">
              <p className="font-mono text-xs font-medium text-slate-700">
                Aktivitas push terbaru di GitHub
              </p>
              <a
                href={`https://github.com/${githubUsername}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-violet-700 transition-colors hover:text-pink-700"
              >
                <span>Semua Repo</span>
                <ArrowUpRight width={14} height={14} aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {githubData.latestRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-300 bg-gradient-to-r from-[#3B82F6]/8 via-white/90 to-[#EC4899]/8 px-3.5 py-2.5 transition-colors hover:border-violet-600/50"
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs font-semibold text-slate-900">
                      {repo.name}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-slate-600">
                      {repo.language ?? "Repository"} - Update{" "}
                      {formatRelativeTimeId(repo.pushedAt)}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-slate-700">
                    <Star width={13} height={13} aria-hidden="true" />
                    {repo.stars}
                  </span>
                </a>
              ))}
            </div>
          </Card>
        </Reveal>
      )}
    </section>
  );
}

export default ProjectsSection;
