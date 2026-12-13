import { Star } from "lucide-react";

import { CLINIC } from "@/config/clinica";
import { cn } from "@/lib/utils";

import { pillButtonVariants } from "./pill-button";

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={`${CLINIC.googleReviews.stars} de 5 estrelas`}
      className={cn("flex items-center gap-0.5 text-rating", className)}
    >
      {Array.from({ length: CLINIC.googleReviews.stars }, (_, index) => (
        <Star key={index} className="size-4 fill-current" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  );
}

export function GoogleReviews() {
  return (
    <div
      data-testid="google-rating"
      className="flex flex-col gap-5 rounded-[20px] border border-border bg-background p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-7 lg:shrink-0"
    >
      <div className="flex items-center gap-5">
        <span className="text-[clamp(2.75rem,2.2rem+2vw,3.75rem)] leading-none font-light tracking-tight text-foreground">
          {CLINIC.googleReviews.rating}
        </span>
        <div className="flex flex-col gap-1.5">
          <Stars className="[&>svg]:size-5" />
          <span className="type-small flex items-center gap-2 text-muted-foreground">
            <GoogleMark className="size-4 shrink-0" />
            {CLINIC.googleReviews.count} avaliações no Google
          </span>
        </div>
      </div>
      <a
        href={CLINIC.googleReviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(pillButtonVariants({ variant: "outline" }), "h-11 px-6")}
      >
        Ver avaliações no Google
      </a>

      {/* Ao adaptar para o cliente, plugar aqui o widget ao vivo (ex.: Trustindex). */}
    </div>
  );
}
