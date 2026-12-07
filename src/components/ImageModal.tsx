import { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";

interface ImageModalProps {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  footerText?: string;
  onClose: () => void;
}

/**
 * Accessible lightbox modal for viewing certificates and activity photos at full size.
 */
function ImageModal({
  src,
  alt,
  title,
  subtitle,
  footerText,
  onClose,
}: ImageModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="image-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#111114]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
          <div className="min-w-0">
            <h3
              id="image-modal-title"
              className="text-base font-semibold text-zinc-900 dark:text-zinc-100"
            >
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 font-mono text-xs text-zinc-500">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup preview gambar"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-auto bg-zinc-100 p-4 dark:bg-zinc-950">
          <img
            src={src}
            alt={alt}
            className="mx-auto max-h-[68vh] w-auto rounded border border-zinc-200 bg-white object-contain dark:border-zinc-800"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
          <span className="font-mono text-xs text-zinc-500">
            {footerText ?? ""}
          </span>

          <div className="flex items-center gap-2">
            <a
              href={src}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700"
            >
              <span>Buka Tab Baru</span>
              <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md bg-emerald-600 px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImageModal;
