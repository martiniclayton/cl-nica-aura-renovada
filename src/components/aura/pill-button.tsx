import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export const pillButtonVariants = cva(
  "inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-calm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-safe:hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-14px_rgb(0_0_0/0.4)] motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-calm motion-safe:hover:[&_svg]:translate-x-0.5",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/85",
        light: "bg-card text-foreground shadow-sm hover:bg-card/90",
        glass:
          "border border-black/10 bg-white/75 text-neutral-900 shadow-sm backdrop-blur-md hover:bg-white/90",
        outline: "border border-input bg-transparent text-foreground hover:border-foreground",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type PillButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof pillButtonVariants>;

export const PillButton = forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, variant, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(pillButtonVariants({ variant }), className)}
      {...props}
    />
  ),
);
PillButton.displayName = "PillButton";
