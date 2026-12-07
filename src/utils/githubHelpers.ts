/**
 * Formats an ISO timestamp into a concise Indonesian relative time label.
 */
export function formatRelativeTimeId(isoDate: string): string {
  const target = new Date(isoDate).getTime();
  if (Number.isNaN(target)) return "-";

  const diffSeconds = Math.floor((Date.now() - target) / 1000);
  if (diffSeconds < 60) return "baru saja";

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes} menit lalu`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} jam lalu`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays} hari lalu`;

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(target));
}

/**
 * Extracts the repository name from a full GitHub repository URL.
 */
export function extractRepoName(githubUrl?: string): string | null {
  if (!githubUrl) return null;
  const cleaned = githubUrl.replace(/\/+$/, "");
  const parts = cleaned.split("/");
  return parts[parts.length - 1] ?? null;
}
