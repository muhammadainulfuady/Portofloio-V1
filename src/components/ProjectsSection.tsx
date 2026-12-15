import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Clock,
  FolderGit2,
  GitFork,
  Globe,
  Star,
} from "lucide-react";
import { useGitHubTracking } from "../hooks/useGitHubTracking";
import type { ProjectCategory, ProjectItem } from "../types/portfolio";
import { extractRepoName, formatRelativeTimeId } from "../utils/githubHelpers";
import GitHubIcon from "./icons/GitHubIcon";
import SectionHeading from "./SectionHeading";

type ProjectFilter = "Semua" | ProjectCategory;

interface ProjectsSectionProps {
  projects: ProjectItem[];
  githubUsername: string;
}

const FILTER_OPTIONS: ProjectFilter[] = [
  "Semua",
  "Backend",
  "Fullstack",
  "ML / Data",
];

/**
 * Filterable 2-column grid of curated projects enriched with live public GitHub tracking.
 */
function ProjectsSection({ projects, githubUsername }: ProjectsSectionProps) {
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

      {/* Status live GitHub REST API */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-3 font-mono text-xs dark:border-zinc-800 dark:bg-[#111114]">
        {isGitHubLoading && !githubData ? (
          <span className="text-zinc-500">
            Menghubungkan ke GitHub REST API...
          </span>
        ) : githubData ? (
          <>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-zinc-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
                GitHub Live
              </span>
              <span>{githubData.publicRepos} repositori publik</span>
              <span className="text-zinc-400 dark:text-zinc-600">/</span>
              <span>{githubData.followers} followers</span>
            </div>

            {latestPush && (
              <a
                href={latestPush.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400"
              >
                <Activity size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  Push terbaru: {latestPush.name} (
                  {formatRelativeTimeId(latestPush.pushedAt)})
                </span>
              </a>
            )}
          </>
        ) : (
          <span className="text-zinc-500">
            {isGitHubError
              ? "Statistik live GitHub belum tersedia, menampilkan data proyek lokal."
              : "Data proyek tersinkron."}
          </span>
        )}
      </div>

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
          {filteredProjects.map((project) => {
            const repoSlug = extractRepoName(project.githubUrl)?.toLowerCase();
            const liveRepo =
              repoSlug && githubData
                ? githubData.reposByName[repoSlug]
                : undefined;

            return (
              <article
                key={project.id}
                className="flex h-full flex-col justify-between rounded-lg border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111114] dark:hover:border-zinc-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded border border-emerald-600/20 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400">
                      <FolderGit2
                        size={12}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      {project.category}
                    </span>

                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Buka live demo ${project.title}`}
                          className="inline-flex items-center gap-1 rounded font-mono text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          <Globe
                            size={13}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Live</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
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
                        !project.liveUrl &&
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

                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 text-justify">
                    {project.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                  {liveRepo && (
                    <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <Star size={12} strokeWidth={1.75} aria-hidden="true" />
                        {liveRepo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork
                          size={12}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        {liveRepo.forks}
                      </span>
                      {liveRepo.language && <span>{liveRepo.language}</span>}
                      <span className="inline-flex items-center gap-1">
                        <Clock
                          size={12}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        Update {formatRelativeTimeId(liveRepo.pushedAt)}
                      </span>
                    </div>
                  )}

                  <ul className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Ringkasan aktivitas push terbaru di GitHub */}
      {githubData && githubData.latestRepos.length > 0 && (
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#111114]">
          <div className="mb-3.5 flex items-center justify-between gap-2">
            <p className="font-mono text-xs text-zinc-500">
              // aktivitas push terbaru di github
            </p>
            <a
              href={`https://github.com/${githubUsername}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              <span>Semua Repo</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {githubData.latestRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-md border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 transition-colors hover:border-emerald-600/40 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-500/40"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {repo.name}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-zinc-500">
                    {repo.language ?? "Repository"} - Update{" "}
                    {formatRelativeTimeId(repo.pushedAt)}
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-zinc-500">
                  <Star size={12} strokeWidth={1.75} aria-hidden="true" />
                  {repo.stars}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default ProjectsSection;
