import { ArrowUpRight } from "@boxicons/react/ArrowUpRight";
import { X } from "@boxicons/react/X";
import { AnimatePresence, motion } from "motion/react";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { IosGlassButton } from "./IosLiquidGlass";
import { SMOOTH_EASE } from "./MotionPrimitives";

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
 * Accessible GPU-native iOS Liquid Glossy lightbox dialog with instant open/close
 * and Escape/backdrop dismissal.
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
  useBodyScrollLock(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="image-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.button
            type="button"
            aria-label="Tutup preview gambar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 cursor-pointer bg-[#05070D]/68 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: SMOOTH_EASE }}
            data-lenis-prevent
            className="ios-glass-surface relative z-10 flex max-h-[90dvh] w-[min(46rem,100%)] flex-col gap-4 overflow-hidden rounded-[28px] p-5 text-slate-100 sm:p-6"
          >
            <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/14 pb-3.5">
              <div className="min-w-0">
                <h2
                  id="image-modal-title"
                  className="font-display text-base font-bold text-slate-100 sm:text-lg"
                >
                  {title}
                </h2>
                {subtitle && (
                  <p className="mt-1 font-mono text-xs text-slate-300 opacity-90">
                    {subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                aria-label="Tutup preview gambar"
                onClick={onClose}
                className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/22 bg-white/10 text-slate-100 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.35)] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <X width={18} height={18} aria-hidden="true" />
              </button>
            </div>

            {src && (
              <div className="relative z-10 min-h-0 flex-1 overflow-auto rounded-2xl border border-white/12 bg-[#0A0C12]/90 p-3">
                <img
                  src={src}
                  alt={alt}
                  className="mx-auto max-h-[58dvh] w-auto rounded-lg border border-white/10 bg-white object-contain"
                />
              </div>
            )}

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/14 pt-3">
              <span className="font-mono text-xs text-slate-300">
                {footerText ?? ""}
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                {src && (
                  <IosGlassButton
                    material="clear"
                    size="md"
                    icon={<ArrowUpRight width={15} height={15} aria-hidden="true" />}
                    asChild
                  >
                    <a href={src} target="_blank" rel="noreferrer">
                      Buka Tab Baru
                    </a>
                  </IosGlassButton>
                )}

                <IosGlassButton
                  type="button"
                  material="tinted"
                  size="md"
                  onClick={onClose}
                >
                  Tutup
                </IosGlassButton>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ImageModal;
