import { type MouseEvent } from "react";
import { ArrowLeft } from "@boxicons/react/ArrowLeft";
import { ArrowUpRight } from "@boxicons/react/ArrowUpRight";
import { Clock } from "@boxicons/react/Clock";
import { FolderCode } from "@boxicons/react/FolderCode";
import { Github } from "@boxicons/react/Github";
import { GitRepoForked } from "@boxicons/react/GitRepoForked";
import { Globe } from "@boxicons/react/Globe";
import { Star } from "@boxicons/react/Star";
import { useGitHubTracking } from "../hooks/useGitHubTracking";
import type { ProjectItem } from "../types/portfolio";
import { extractRepoName, formatRelativeTimeId } from "../utils/githubHelpers";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface ProjectDetailPageProps {
  project: ProjectItem;
  githubUsername: string;
  onNavigateHome: (hash?: string) => void;
}

/**
 * Dedicated project detail page rendered on /proyek/:id with desktop preview, specs, and GitHub stats.
 */
function ProjectDetailPage({
  project,
  githubUsername,
  onNavigateHome,
}: ProjectDetailPageProps) {
  const { data: githubData } = useGitHubTracking(githubUsername);

  const repoSlug = extractRepoName(project.githubUrl)?.toLowerCase();
  const liveRepo =
    repoSlug && githubData ? githubData.reposByName[repoSlug] : undefined;

  const previews = project.previews;

  const handleBackClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault();
      onNavigateHome("#proyek");
    }
  };

  return (
    <article className="py-10 sm:py-14">
      {/* Bar navigasi kembali */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" asChild>
          <a href="/#proyek" onClick={handleBackClick}>
            <ArrowLeft width={16} height={16} aria-hidden="true" />
            <span>Kembali ke Proyek</span>
          </a>
        </Button>

        <p className="font-mono text-xs text-slate-700">
          ~/proyek/{project.id}
        </p>
      </div>

      {/* Header proyek */}
      <header className="flex flex-col gap-5 border-b border-slate-300/90 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <Badge>
            <FolderCode width={14} height={14} aria-hidden="true" />
            <span>{project.category}</span>
          </Badge>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {project.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {project.liveUrl && (
            <Button variant="gradient" asChild>
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <Globe width={16} height={16} aria-hidden="true" />
                <span>Live Demo</span>
                <ArrowUpRight width={15} height={15} aria-hidden="true" />
              </a>
            </Button>
          )}

          {project.githubUrl && (
            <Button variant="outline" asChild>
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <Github width={16} height={16} aria-hidden="true" />
                <span>Repositori GitHub</span>
                <ArrowUpRight width={15} height={15} aria-hidden="true" />
              </a>
            </Button>
          )}
        </div>
      </header>

      {/* Area visual utama: screenshot desktop atau monogram */}
      <section aria-label="Preview tampilan proyek" className="mt-8">
        {previews ? (
          <Card className="overflow-hidden bg-gradient-to-br from-[#3B82F6]/20 via-[#8B5CF6]/15 to-[#EC4899]/20 p-3 sm:p-5">
            <img
              src={previews.desktop}
              width={previews.desktopWidth}
              height={previews.desktopHeight}
              alt={previews.alt}
              className="h-auto w-full rounded-lg border border-slate-300 bg-white object-contain"
            />
          </Card>
        ) : (
          <Card
            aria-hidden="true"
            className="flex aspect-[21/9] min-h-[200px] w-full flex-col justify-between bg-gradient-to-br from-[#3B82F6]/20 via-[#8B5CF6]/15 to-[#EC4899]/22 p-5 sm:p-7"
          >
            <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-700">
              <span>~/{project.id}</span>
              <span>{project.category}</span>
            </div>

            <div className="flex items-baseline justify-center py-4">
              <span className="select-none font-display text-6xl font-extrabold tracking-tight text-slate-900 sm:text-7xl">
                {project.monogram}
                <span className="text-pink-700">.</span>
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-700">
              <span>{project.techStack.slice(0, 3).join(" / ")}</span>
              <span>Preview visual tersedia di Live Demo</span>
            </div>
          </Card>
        )}
      </section>

      {/* Grid detail proyek */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
            Deskripsi Proyek
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
            {project.description}
          </p>
        </Card>

        <Card className="space-y-5 p-6 lg:col-span-4">
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-pink-700">
              Tech Stack
            </h2>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <li key={tech}>
                  <Badge variant="subtle">{tech}</Badge>
                </li>
              ))}
            </ul>
          </div>

          {liveRepo && (
            <div className="border-t border-slate-300 pt-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-700">
                Status Repositori
              </h2>
              <dl className="mt-3 space-y-2 font-mono text-xs text-slate-700">
                <div className="flex items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-1.5 text-slate-600">
                    <Star width={14} height={14} aria-hidden="true" />
                    Stars
                  </dt>
                  <dd className="font-semibold text-slate-900">
                    {liveRepo.stars}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-1.5 text-slate-600">
                    <GitRepoForked width={14} height={14} aria-hidden="true" />
                    Forks
                  </dt>
                  <dd className="font-semibold text-slate-900">
                    {liveRepo.forks}
                  </dd>
                </div>
                {liveRepo.language && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-600">Bahasa</dt>
                    <dd className="font-semibold text-slate-900">
                      {liveRepo.language}
                    </dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-1.5 text-slate-600">
                    <Clock width={14} height={14} aria-hidden="true" />
                    Update
                  </dt>
                  <dd className="font-semibold text-slate-900">
                    {formatRelativeTimeId(liveRepo.pushedAt)}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </Card>
      </div>
    </article>
  );
}

export default ProjectDetailPage;
