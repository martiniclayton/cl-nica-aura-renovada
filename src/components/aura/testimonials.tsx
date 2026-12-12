import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

import { CLINIC } from "@/config/clinica";

import { GOOGLE_REVIEWS, TESTIMONIALS } from "./content";
import { pillButtonVariants } from "./pill-button";
import { revealDelay } from "./reveal";
import { CONTAINER, SectionHeading } from "./section-heading";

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

function Stars({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={`${GOOGLE_REVIEWS.stars} de 5 estrelas`}
      className={cn("flex items-center gap-0.5 text-rating", className)}
    >
      {Array.from({ length: GOOGLE_REVIEWS.stars }, (_, index) => (
        <Star key={index} className="size-4 fill-current" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  );
}

function Author({ name, treatment }: { name: string; treatment: string }) {
  return (
    <footer className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-t border-border pt-5">
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-base font-medium text-primary-foreground"
      >
        {name.charAt(0)}
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="type-title text-foreground">{name}</span>
        <span className="type-small text-muted-foreground">{treatment}</span>
      </div>
      <GoogleMark className="size-5 shrink-0" />
    </footer>
  );
}

export function Testimonials() {
  const { featured, others } = TESTIMONIALS;

  return (
    <section
      id="depoimentos"
      className="scroll-mt-24 border-y border-border bg-card py-16 md:py-24"
    >
      <div className={CONTAINER}>
        <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Depoimentos de Pacientes" title="O que dizem sobre nós">
            Relatos de quem já passou pelo atendimento e acompanhou cada etapa com tranquilidade,
            escuta e clareza.
          </SectionHeading>

          <div
            data-testid="google-rating"
            className="flex flex-col gap-5 rounded-[20px] border border-border bg-background p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-7 lg:shrink-0"
          >
            <div className="flex items-center gap-5">
              <span className="text-[clamp(2.75rem,2.2rem+2vw,3.75rem)] leading-none font-light tracking-tight text-foreground">
                {GOOGLE_REVIEWS.rating}
              </span>
              <div className="flex flex-col gap-1.5">
                <Stars className="[&>svg]:size-5" />
                <span className="type-small flex items-center gap-2 text-muted-foreground">
                  <GoogleMark className="size-4 shrink-0" />
                  {GOOGLE_REVIEWS.count} avaliações no Google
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
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-12 lg:gap-5">
          <article className="reveal flex flex-col justify-between gap-10 rounded-[20px] border border-border bg-background p-7 text-foreground sm:p-10 lg:col-span-7">
            <div className="flex flex-col gap-7">
              <div className="flex items-center justify-between gap-4">
                <Stars />
                <span className="type-eyebrow text-right text-muted-foreground">
                  {featured.tag}
                </span>
              </div>
              <blockquote className="text-[clamp(1.0625rem,0.95rem+0.5vw,1.3125rem)] leading-[1.6] font-light text-pretty">
                “{featured.quote}”
              </blockquote>
            </div>
            <Author name={featured.name} treatment={featured.treatment} />
          </article>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-5">
            {others.map((item, index) => (
              <article
                key={item.name}
                className="reveal flex flex-1 flex-col justify-between gap-8 rounded-[20px] border border-border bg-background p-7 sm:p-8"
                style={revealDelay((index + 1) * 120)}
              >
                <div className="flex flex-col gap-5">
                  <Stars />
                  <blockquote className="type-body text-foreground">“{item.quote}”</blockquote>
                </div>
                <Author name={item.name} treatment={item.treatment} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
