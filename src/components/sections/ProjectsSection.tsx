import { type MouseEvent, useMemo, useState } from "react";
import { ArrowUpRight } from "@boxicons/react/ArrowUpRight";
import { Eye } from "@boxicons/react/Eye";
import { Pulse } from "@boxicons/react/Pulse";
import { Star } from "@boxicons/react/Star";
import { AnimatePresence, motion } from "motion/react";
import {
  GlassTabs,
  type GlassTabOption,
} from "@/components/liquid-glass";
import { useGitHubTracking } from "../../hooks/useGitHubTracking";
import { useIsMobile } from "../../hooks/useIsMobile";
import type { ProjectCategory, ProjectItem } from "../../types/portfolio";
import { formatRelativeTimeId } from "../../utils/githubHelpers";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Reveal, SMOOTH_EASE } from "../ui/MotionPrimitives";
import SectionHeading from "../ui/SectionHeading";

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
 * Filterable 2-column grid of project mockups with Liquid Glass filter tabs.
 */
function ProjectsSection({
  projects,
  githubUsername,
  onOpenProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Semua");
  const isMobile = useIsMobile();
  const {
    data: githubData,
    isLoading: isGitHubLoading,
    isError: isGitHubError,
  } = useGitHubTracking(githubUsername);

  const tabOptions = useMemo<readonly GlassTabOption<ProjectFilter>[]>(
    () =>
      FILTER_OPTIONS.map((category) => {
        const count =
          category === "Semua"
            ? projects.length
            : projects.filter((item) => item.category === category).length;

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
    [projects],
  );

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
      className="scroll-mt-24 border-t border-[#242A3B] py-16 sm:py-20"
    >
      <SectionHeading
        title="Proyek Pilihan"
        subtitle="Daftar proyek website, mobile dan machine learning yang sudah dikerjakan atau belum dikerjakan."
      />

      <Reveal y={14}>
        <Card className="mb-6 flex flex-wrap items-center justify-between gap-2 px-4 py-3 font-mono text-xs">
          {isGitHubLoading && !githubData ? (
            <span className="text-slate-300">
              Menghubungkan ke GitHub REST API...
            </span>
          ) : githubData ? (
            <>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-200">
                <span className="inline-flex items-center gap-2 font-medium text-sky-400">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400"></span>
                  </span>
                  GitHub Live
                </span>
                <span>{githubData.publicRepos} repositori publik</span>
                <span className="text-slate-500">/</span>
                <span>{githubData.followers} followers</span>
              </div>

              {latestPush && (
                <a
                  href={latestPush.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-sky-300"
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
            <span className="text-slate-200">
              {isGitHubError
                ? "Statistik live GitHub belum tersedia, menampilkan data proyek lokal."
                : "Data proyek tersinkron."}
            </span>
          )}
        </Card>
      </Reveal>

      <div className="mb-8">
        {isMobile ? (
          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeFilter === category;
              const count =
                category === "Semua"
                  ? projects.length
                  : projects.filter((item) => item.category === category)
                      .length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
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
          <GlassTabs
            aria-label="Filter kategori proyek"
            value={activeFilter}
            onValueChange={setActiveFilter}
            options={tabOptions}
            size="md"
          />
        )}
      </div>

      {filteredProjects.length === 0 ? (
        <motion.div
          key="empty-projects"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: SMOOTH_EASE }}
        >
          <Card className="border-dashed border-[#343C52] p-8 text-center font-mono text-xs text-slate-300">
            Belum ada proyek pada kategori ini.
          </Card>
        </motion.div>
      ) : (
        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const detailPath = `/proyek/${project.id}`;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  viewport={{ once: true, amount: 0.14 }}
                  whileHover={{ y: -6 }}
                  transition={{
                    duration: 0.44,
                    delay: idx * 0.05,
                    ease: SMOOTH_EASE,
                  }}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#262C3D] bg-[#11141D] shadow-sm transition-all hover:border-sky-400/50 hover:shadow-lg"
                >
                  <a
                    href={detailPath}
                    onClick={(event) =>
                      handleProjectNavigation(event, project.id)
                    }
                    aria-label={`Buka halaman detail proyek ${project.title}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#262C3D] bg-gradient-to-br from-[#182136] via-[#111521] to-[#0E121B] focus-visible:outline-2 focus-visible:outline-sky-400"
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
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
                          <span className="truncate">~/{project.id}</span>
                          <span>{project.category}</span>
                        </div>

                        <div className="flex items-baseline justify-center">
                          <span className="select-none font-display text-5xl font-extrabold tracking-tight text-slate-100 transition-transform duration-300 group-hover:scale-[1.05] sm:text-6xl">
                            {project.monogram}
                            <span className="text-amber-400">.</span>
                          </span>
                        </div>

                        <div className="font-mono text-[11px] text-slate-400">
                          <span className="truncate">
                            {project.techStack.slice(0, 2).join(" / ")}
                          </span>
                        </div>
                      </div>
                    )}
                  </a>

                  <div className="flex items-center justify-between gap-3 px-4 py-3">
                    <span className="font-mono text-xs font-medium text-sky-400">
                      {project.category}
                    </span>

                    <Button
                      variant="soft"
                      size="sm"
                      asChild
                      className="shrink-0"
                    >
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
          </AnimatePresence>
        </motion.div>
      )}

      {githubData && githubData.latestRepos.length > 0 && (
        <Reveal className="mt-8">
          <Card className="p-5">
            <div className="mb-3.5 flex items-center justify-between gap-2">
              <p className="font-mono text-xs font-medium text-slate-300">
                Aktivitas push terbaru di GitHub
              </p>
              <a
                href={`https://github.com/${githubUsername}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-sky-400 transition-colors hover:text-amber-400"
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
                  className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[#2A3142] bg-[#161B28] px-3.5 py-2.5 transition-colors hover:border-sky-400/50"
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs font-semibold text-slate-100">
                      {repo.name}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-slate-400">
                      {repo.language ?? "Repository"} - Update{" "}
                      {formatRelativeTimeId(repo.pushedAt)}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-slate-300">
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
