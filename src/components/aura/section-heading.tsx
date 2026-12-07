import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const CONTAINER = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex max-w-xl flex-col gap-4", className)}>
      <span className="type-eyebrow text-muted-foreground">{eyebrow}</span>
      <h2 className="type-headline text-foreground">{title}</h2>
      {children ? <p className="type-body text-muted-foreground">{children}</p> : null}
    </div>
  );
}
