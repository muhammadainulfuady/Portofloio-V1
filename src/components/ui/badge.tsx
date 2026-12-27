import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-violet-700/25 bg-gradient-to-r from-[#3B82F6]/12 via-[#8B5CF6]/10 to-[#EC4899]/12 text-violet-800",
        subtle:
          "border-slate-300 bg-gradient-to-r from-[#3B82F6]/8 via-white/90 to-[#EC4899]/8 text-slate-700",
        solid:
          "border-transparent bg-gradient-to-r from-blue-600 via-violet-600 to-pink-600 text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge };
