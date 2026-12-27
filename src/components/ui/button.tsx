import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md font-mono text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-sky-400 disabled:pointer-events-none disabled:opacity-50 sm:min-h-[38px]",
  {
    variants: {
      variant: {
        gradient:
          "bg-gradient-to-r from-[#1D4ED8] to-[#0369A1] text-white shadow-sm hover:brightness-110 active:scale-[0.98]",
        outline:
          "border border-[#2A3142] bg-[#141824] text-slate-100 hover:border-sky-400/60 hover:bg-[#192030] hover:text-sky-300 active:scale-[0.98]",
        soft:
          "border border-[#2A3142] bg-[#161C2B] text-slate-200 hover:border-sky-400/60 hover:bg-[#1C2438] hover:text-sky-300 active:scale-[0.98]",
        ghost:
          "text-slate-300 hover:bg-[#161C2B] hover:text-sky-300",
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
