import {
  type ButtonHTMLAttributes,
  type PointerEvent,
  type ReactNode,
  useId,
} from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { motion } from "motion/react";

function updatePointerLight(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  event.currentTarget.style.setProperty("--glass-x", `${x.toFixed(1)}%`);
  event.currentTarget.style.setProperty("--glass-y", `${y.toFixed(1)}%`);
}

interface IosGlassSurfaceProps {
  children: ReactNode;
  className?: string;
}

/**
 * GPU-native iOS 26 Liquid Glossy glass container with multi-layer convex sheen,
 * crisp specular rim, and zero-rerender pointer light reflection.
 */
export function IosGlassSurface({
  children,
  className = "",
}: IosGlassSurfaceProps) {
  return (
    <div
      onPointerMove={updatePointerLight}
      className={`ios-glass-surface relative overflow-hidden ${className}`}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export interface IosGlassButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  material?: "tinted" | "clear";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  asChild?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<IosGlassButtonProps["size"]>, string> = {
  sm: "min-h-9 px-3.5 py-1.5 text-xs gap-1.5",
  md: "min-h-11 px-4 py-2 text-sm gap-2",
  lg: "min-h-11 px-5 py-2.5 text-sm gap-2",
};

/**
 * GPU-native iOS Liquid Glossy pill button supporting tinted sapphire and clear glass variants.
 */
export function IosGlassButton({
  material = "clear",
  size = "md",
  icon,
  iconPosition = "end",
  asChild = false,
  className = "",
  children,
  onPointerMove,
  ...props
}: IosGlassButtonProps) {
  const Comp = asChild ? Slot : "button";
  const materialClass =
    material === "tinted" ? "ios-glass-btn-tinted" : "ios-glass-btn-clear";

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    updatePointerLight(event);
    onPointerMove?.(event);
  };

  return (
    <Comp
      onPointerMove={handlePointerMove}
      className={`relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full font-semibold whitespace-nowrap transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 disabled:pointer-events-none disabled:opacity-50 ${SIZE_CLASSES[size]} ${materialClass} ${className}`}
      {...props}
    >
      {icon && iconPosition === "start" && (
        <span className="relative z-10 inline-flex shrink-0 items-center">
          {icon}
        </span>
      )}
      <Slottable>{children}</Slottable>
      {icon && iconPosition === "end" && (
        <span className="relative z-10 inline-flex shrink-0 items-center">
          {icon}
        </span>
      )}
    </Comp>
  );
}

export interface IosGlassTabOption<T extends string> {
  value: T;
  label: ReactNode;
}

interface IosGlassTabsProps<T extends string> {
  value: T;
  onValueChange: (value: T) => void;
  options: readonly IosGlassTabOption<T>[];
  "aria-label": string;
}

/**
 * GPU-native iOS 26 segmented Liquid Glossy tabs with spring-sliding convex glass pill.
 */
export function IosGlassTabs<T extends string>({
  value,
  onValueChange,
  options,
  "aria-label": ariaLabel,
}: IosGlassTabsProps<T>) {
  const pillId = useId();

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      onPointerMove={updatePointerLight}
      className="ios-glass-surface relative inline-flex max-w-full flex-wrap items-center gap-1 rounded-full p-1"
    >
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onValueChange(option.value)}
            className={`relative z-10 inline-flex min-h-9 cursor-pointer items-center justify-center rounded-full px-4 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
              isActive
                ? "text-white"
                : "text-slate-300 hover:text-slate-100"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`ios-tab-pill-${pillId}`}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 32,
                  mass: 0.7,
                }}
                className="ios-glass-tab-pill pointer-events-none absolute inset-0 -z-10 rounded-full"
              />
            )}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
