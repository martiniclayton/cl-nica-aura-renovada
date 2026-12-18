import * as Dialog from "@radix-ui/react-dialog";
import { Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { useBooking } from "./booking";
import { CLINIC_PHOTOS, DIFFERENTIALS } from "./content";
import { PillButton, pillButtonVariants } from "./pill-button";
import { revealDelay } from "./reveal";
import { CONTAINER, SectionHeading } from "./section-heading";

const TOTAL = CLINIC_PHOTOS.length;
const pad = (value: number) => String(value).padStart(2, "0");

const ARROW =
  "flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-[opacity,background-color] duration-200 hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-0";

/**
 * "Conheça a clínica": horizontal carousel (3 photos per view on desktop) with
 * side arrows, thumbnails and a lightbox. It never advances on its own.
 * Photos come from CLINIC_PHOTOS in content.ts (temporary stock photos).
 * Below the photos sits the institutional block (statement + differentials).
 */
export function ClinicTour() {
  const { openBooking } = useBooking();
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const stepSize = () => {
    const scroller = scrollerRef.current;
    const first = scroller?.children[0];
    const second = scroller?.children[1];
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return 0;
    return second.offsetLeft - first.offsetLeft;
  };

  const sync = useCallback(() => {
    const scroller = scrollerRef.current;
    const step = stepSize();
    if (!scroller || step === 0) return;
    setActive(Math.min(TOTAL - 1, Math.round(scroller.scrollLeft / step)));
    setAtEnd(scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 4);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const goTo = (index: number) => {
    scrollerRef.current?.scrollTo({ left: Math.max(0, index) * stepSize(), behavior: "smooth" });
  };

  const current = lightbox === null ? undefined : CLINIC_PHOTOS[lightbox];
  const move = (delta: number) =>
    setLightbox((value) => (value === null ? value : (value + delta + TOTAL) % TOTAL));

  return (
    <section id="conheca" className="scroll-mt-24 pt-16 pb-8 md:pt-24 md:pb-12">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="Nosso espaço" title="Conheça a clínica" className="reveal">
          Ambientes pensados para receber você com conforto, privacidade e tranquilidade, da chegada
          ao pós-atendimento.
        </SectionHeading>

        <div className="reveal-group relative mt-10 md:mt-14">
          <ul
            ref={scrollerRef}
            onScroll={sync}
            aria-label="Fotos do espaço da clínica"
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] lg:gap-5"
          >
            {CLINIC_PHOTOS.map((photo, index) => (
              <li
                key={photo.src}
                className="reveal-mask shrink-0 basis-[84%] snap-start sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
                style={revealDelay(Math.min(index, 3) * 80)}
              >
                <button
                  type="button"
                  onClick={() => setLightbox(index)}
                  aria-label={`Ampliar foto: ${photo.caption}`}
                  className="card-lift group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-[20px] bg-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    width={1600}
                    height={1200}
                    className="size-full object-cover transition-transform duration-700 ease-calm group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-4 left-4 inline-flex h-8 items-center rounded-full bg-card/90 px-4 text-[0.8125rem] font-medium text-foreground shadow-sm backdrop-blur-md">
                    {photo.caption}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Fotos anteriores"
            className={cn(ARROW, "absolute top-1/2 left-3 -translate-y-1/2 lg:-left-5")}
          >
            <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={atEnd}
            aria-label="Próximas fotos"
            className={cn(ARROW, "absolute top-1/2 right-3 -translate-y-1/2 lg:-right-5")}
          >
            <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <ul
          aria-label="Miniaturas"
          className="reveal mt-4 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none] sm:gap-3 lg:justify-center"
        >
          {CLINIC_PHOTOS.map((photo, index) => (
            <li key={photo.src} className="shrink-0">
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Ir para a foto ${index + 1}: ${photo.caption}`}
                aria-current={active === index}
                className={cn(
                  "block aspect-[4/3] w-16 cursor-pointer overflow-hidden rounded-lg bg-muted transition-opacity duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-20",
                  active === index
                    ? "opacity-100 ring-2 ring-primary ring-offset-2 ring-offset-background"
                    : "opacity-55 hover:opacity-100",
                )}
              >
                <img
                  src={photo.src}
                  alt=""
                  loading="lazy"
                  width={160}
                  height={120}
                  className="size-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>

        <div
          id="sobre-clinica"
          className="reveal scroll-mt-24 mt-14 grid gap-10 border-t border-border pt-12 md:mt-20 md:pt-16 lg:grid-cols-[minmax(0,9fr)_minmax(0,11fr)] lg:gap-16"
        >
          <div className="flex flex-col gap-5">
            <h3 className="type-headline text-foreground">
              Cuidado com técnica, escuta e sem pressa
            </h3>
            <p className="type-body text-muted-foreground">
              Cada atendimento começa ouvindo você com atenção, respeitando seus traços, sua
              anatomia e seus objetivos pessoais. Unimos rigor técnico e transparência para indicar
              apenas o que faz sentido, priorizando resultados naturais e seguros.
            </p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <PillButton variant="glass" onClick={() => openBooking()}>
                Agendar avaliação
              </PillButton>
              <a href="#procedimentos" className={pillButtonVariants({ variant: "outline" })}>
                Conhecer tratamentos
              </a>
            </div>
          </div>

          <ul aria-label="Diferenciais da clínica" className="flex flex-col">
            {DIFFERENTIALS.map((item) => (
              <li
                key={item}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 border-t border-border py-5 last:border-b"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="type-small text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Dialog.Root open={lightbox !== null} onOpenChange={(open) => !open && setLightbox(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-primary/90 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") move(1);
              if (event.key === "ArrowLeft") move(-1);
            }}
            className="fixed inset-0 z-50 flex flex-col text-primary-foreground outline-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
              <span
                data-testid="lightbox-counter"
                className="text-sm font-medium tracking-[0.08em]"
              >
                {pad((lightbox ?? 0) + 1)} / {pad(TOTAL)}
              </span>
              <Dialog.Close
                aria-label="Fechar"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-primary-foreground/30 transition-colors duration-200 hover:bg-primary-foreground/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-foreground"
              >
                <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </Dialog.Close>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
              {current ? (
                <img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  width={1600}
                  height={1200}
                  className="max-h-full w-auto max-w-full animate-in rounded-[14px] object-contain fade-in-0 duration-300"
                />
              ) : null}
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Foto anterior"
                className="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-card text-foreground shadow-sm transition-colors duration-200 hover:bg-card/85 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-foreground sm:left-5"
              >
                <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Próxima foto"
                className="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-card text-foreground shadow-sm transition-colors duration-200 hover:bg-card/85 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-foreground sm:right-5"
              >
                <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <Dialog.Title className="px-5 py-5 text-center text-base font-normal sm:px-8">
              {current?.caption}
            </Dialog.Title>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
