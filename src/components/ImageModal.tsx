import { useEffect } from "react";
import { ArrowUpRight } from "@boxicons/react/ArrowUpRight";
import { X } from "@boxicons/react/X";
import { motion } from "motion/react";
import { SMOOTH_EASE } from "./MotionPrimitives";
import { Button } from "./ui/button";

interface ImageModalProps {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  footerText?: string;
  onClose: () => void;
}

/**
 * Accessible animated lightbox modal for viewing certificates and activity photos at full size.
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
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="image-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.25, ease: SMOOTH_EASE }}
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-300 bg-gradient-to-r from-[#3B82F6]/12 via-white to-[#EC4899]/12 px-5 py-4">
          <div className="min-w-0">
            <h3
              id="image-modal-title"
              className="text-base font-bold text-slate-900"
            >
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 font-mono text-xs text-slate-600">
                {subtitle}
              </p>
            )}
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={onClose}
            aria-label="Tutup preview gambar"
            className="shrink-0"
          >
            <X width={18} height={18} aria-hidden="true" />
          </Button>
        </div>

        <div className="overflow-auto bg-gradient-to-br from-[#3B82F6]/10 via-white to-[#EC4899]/10 p-4">
          <img
            src={src}
            alt={alt}
            className="mx-auto max-h-[68vh] w-auto rounded-lg border border-slate-300 bg-white object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-300 px-5 py-3.5">
          <span className="font-mono text-xs text-slate-600">
            {footerText ?? ""}
          </span>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href={src} target="_blank" rel="noreferrer">
                <span>Buka Tab Baru</span>
                <ArrowUpRight width={15} height={15} aria-hidden="true" />
              </a>
            </Button>

            <Button
              type="button"
              variant="gradient"
              size="sm"
              onClick={onClose}
            >
              Tutup
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default ImageModal;
