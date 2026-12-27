import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md font-mono text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-violet-600 disabled:pointer-events-none disabled:opacity-50 sm:min-h-[38px]",
  {
    variants: {
      variant: {
        gradient:
          "bg-gradient-to-r from-blue-600 via-violet-600 to-pink-600 text-white shadow-xs hover:opacity-95 active:scale-[0.98]",
        outline:
          "border border-slate-300 bg-white/90 text-slate-800 hover:border-violet-600/50 hover:bg-violet-50/80 hover:text-violet-700 active:scale-[0.98]",
        soft:
          "border border-slate-300 bg-gradient-to-r from-[#3B82F6]/12 via-white/90 to-[#EC4899]/12 text-slate-800 hover:border-violet-600/50 hover:text-violet-700 active:scale-[0.98]",
        ghost:
          "text-slate-700 hover:bg-violet-50/80 hover:text-violet-700",
      },
      size: {
        default: "px-4 py-2",
        sm: "px-3 py-1.5 text-xs",
        lg: "px-5 py-2.5 text-sm font-sans",
        icon: "h-11 w-11 p-0 sm:h-10 sm:w-10",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
