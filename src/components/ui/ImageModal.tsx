import { ArrowUpRight } from "@boxicons/react/ArrowUpRight";
import { X } from "@boxicons/react/X";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";

interface ImageModalProps {
  open: boolean;
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  footerText?: string;
  onClose: () => void;
}

/**
 * Accessible Liquid Glass lightbox dialog built on GlassDialog.
 */
function ImageModal({
  open,
  src,
  alt,
  title,
  subtitle,
  footerText,
  onClose,
}: ImageModalProps) {
  return (
    <GlassDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <GlassDialogContent
        dim={0.62}
        className="w-[min(46rem,calc(100%-2rem))] max-w-none rounded-[28px] p-5 text-slate-100 sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-3.5">
          <div className="min-w-0">
            <GlassDialogTitle
              id="image-modal-title"
              className="font-display text-base font-bold text-slate-100 sm:text-lg"
            >
              {title}
            </GlassDialogTitle>
            {subtitle && (
              <GlassDialogDescription className="mt-1 font-mono text-xs text-slate-300 opacity-90">
                {subtitle}
              </GlassDialogDescription>
            )}
          </div>

          <GlassDialogClose
            variant="quiet"
            aria-label="Tutup preview gambar"
            className="size-10 shrink-0 px-0 text-slate-100"
          >
            <X width={18} height={18} aria-hidden="true" />
          </GlassDialogClose>
        </div>

        {src && (
          <div className="min-h-0 overflow-auto rounded-2xl border border-white/10 bg-[#0A0C12]/90 p-3">
            <img
              src={src}
              alt={alt}
              className="mx-auto max-h-[58dvh] w-auto rounded-lg border border-white/10 bg-white object-contain"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-3">
          <span className="font-mono text-xs text-slate-300">
            {footerText ?? ""}
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            {src && (
              <a
                href={src}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-white/12 px-4 text-sm font-semibold whitespace-nowrap text-slate-100 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]"
              >
                <span>Buka Tab Baru</span>
                <ArrowUpRight width={15} height={15} aria-hidden="true" />
              </a>
            )}

            <GlassDialogClose variant="solid" className="h-11 px-5 text-sm">
              Tutup
            </GlassDialogClose>
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}

export default ImageModal;
