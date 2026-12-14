import { useEffect, useState } from "react";

import { buildWhatsAppUrl } from "@/components/aura/booking";
import { PillButton } from "@/components/aura/pill-button";
import { revealDelay } from "@/components/aura/reveal";
import { cn } from "@/lib/utils";

const SLIDE_DURATION_MS = 5_500;

const SLIDES = [
  {
    eyebrow: "HARMONIZAÇÃO FACIAL",
    title: "Beleza em equilíbrio, sem exageros.",
    description: "Uma avaliação individual para realçar sua beleza com leveza e naturalidade.",
    treatment: "Harmonização Facial",
    image: "/media/hero-harmonizacao.jpg",
    alt: "Retrato de mulher com expressão serena e pele iluminada.",
    position: "object-[66%_42%]",
  },
  {
    eyebrow: "BIOESTIMULADORES",
    title: "Colágeno estimulado, firmeza renovada.",
    description: "Protocolos personalizados para estimular colágeno e devolver firmeza à pele.",
    treatment: "Bioestimuladores",
    image: "/media/hero-bioestimuladores.jpg",
    alt: "Retrato de mulher madura com pele natural e expressão serena.",
    position: "object-[72%_42%]",
  },
  {
    eyebrow: "LASER",
    title: "Tecnologia a laser para uma pele renovada.",
    description: "Tecnologia precisa para cuidar da pele com conforto e atenção ao seu ritmo.",
    treatment: "Laser",
    image: "/media/hero-laser.jpg",
    alt: "Mulher recebendo tratamento facial a laser com os olhos fechados.",
    position: "object-[70%_42%]",
  },
  {
    eyebrow: "CORPORAL",
    title: "Contorno e firmeza para o seu corpo.",
    description: "Cuidado individualizado para favorecer contorno e firmeza do seu corpo.",
    treatment: "Corporal",
    image: "/media/hero-corporal.jpg",
    alt: "Retrato corporal de mulher em pose natural sobre fundo bege.",
    position: "object-[72%_42%]",
  },
] as const;

type SlideState = {
  activeIndex: number;
  generations: Record<number, number>;
};

function activateSlide(state: SlideState, index: number): SlideState {
  if (state.activeIndex === index) return state;

  return {
    activeIndex: index,
    generations: {
      ...state.generations,
      [index]: (state.generations[index] ?? 0) + 1,
    },
  };
}

export function HeroSlideshow() {
  const [slideState, setSlideState] = useState<SlideState>(() => ({
    activeIndex: 0,
    generations: Object.fromEntries(SLIDES.map((_, index) => [index, index === 0 ? 1 : 0])),
  }));
  const { activeIndex } = slideState;
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion || hovered || focused || interacting) return;

    const timer = window.setInterval(() => {
      setSlideState((current) => activateSlide(current, (current.activeIndex + 1) % SLIDES.length));
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [focused, hovered, interacting, reducedMotion]);

  useEffect(() => {
    const preloadedImages = SLIDES.slice(1).map((slide) => {
      const image = new Image();
      image.src = slide.image;
      return image;
    });

    return () => {
      preloadedImages.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, []);

  const openWhatsApp = (treatment: string) => {
    const url = buildWhatsAppUrl({
      name: "",
      phone: "",
      treatment,
      period: "",
      notes: "",
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      aria-label="Slideshow de serviços da Clínica Aura"
      aria-roledescription="slideshow"
      className="absolute inset-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget as Node | null;
        if (!nextTarget || !event.currentTarget.contains(nextTarget)) setFocused(false);
      }}
      onPointerDown={() => setInteracting(true)}
      onPointerUp={() => setInteracting(false)}
      onPointerCancel={() => setInteracting(false)}
      onPointerLeave={() => setInteracting(false)}
    >
      {SLIDES.map((slide, index) => {
        const isActive = activeIndex === index;
        const generation = slideState.generations[index] ?? 0;

        return (
          <div
            key={slide.treatment}
            data-testid={`hero-slide-${index}`}
            data-active={isActive}
            aria-hidden={isActive ? undefined : true}
            inert={isActive ? undefined : true}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1200ms] ease-calm",
              isActive ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <img
              key={`${slide.treatment}-${generation}`}
              src={slide.image}
              alt={slide.alt}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              draggable={false}
              className={cn(
                "absolute inset-0 size-full object-cover",
                slide.position,
                generation > 0 && "hero-zoom",
              )}
            />

            <div className="absolute inset-0 z-20 flex items-end">
              <div
                key={`${slide.treatment}-content-${generation}`}
                className="flex max-w-3xl flex-col items-start gap-4 px-6 pb-24 text-left sm:gap-5 sm:px-9 sm:pb-28"
              >
                <span
                  className={cn("type-hero-services text-hero-ink", generation > 0 && "hero-rise")}
                  style={revealDelay(0)}
                >
                  {slide.eyebrow}
                </span>
                <h1
                  className={cn(
                    "type-display text-balance text-hero-ink",
                    generation > 0 && "hero-rise",
                  )}
                  style={revealDelay(100)}
                >
                  {slide.title}
                </h1>
                <p
                  className={cn(
                    "type-small max-w-xl text-balance text-hero-muted",
                    generation > 0 && "hero-rise",
                  )}
                  style={revealDelay(180)}
                >
                  {slide.description}
                </p>
                <PillButton
                  variant="glass"
                  aria-label={`Agendar avaliação para ${slide.treatment}`}
                  className={cn(
                    "border-hero-accent bg-hero-accent text-primary-foreground shadow-sm hover:bg-hero-accent/90",
                    generation > 0 && "hero-rise",
                  )}
                  style={revealDelay(260)}
                  onClick={() => openWhatsApp(slide.treatment)}
                >
                  Agendar avaliação
                </PillButton>
              </div>
            </div>
          </div>
        );
      })}

      <div
        data-testid="hero-light-scrim"
        aria-hidden="true"
        className="bg-scrim-hero pointer-events-none absolute inset-0 z-10"
      />

      <div
        aria-label="Escolher slide"
        className="absolute right-3 bottom-3 z-30 flex items-center gap-1 rounded-full border border-hero-ink/10 bg-white/75 p-1 shadow-sm backdrop-blur-md sm:right-5 sm:bottom-5"
      >
        {SLIDES.map((slide, index) => {
          const isActive = activeIndex === index;
          return (
            <button
              key={slide.treatment}
              type="button"
              aria-label={`Mostrar slide ${index + 1}: ${slide.eyebrow}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => setSlideState((current) => activateSlide(current, index))}
              className="flex size-7 cursor-pointer items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-hero-ink focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-hidden"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block rounded-full bg-hero-ink/55 transition-[width,opacity] duration-300",
                  isActive ? "h-1.5 w-5 bg-hero-accent opacity-100" : "size-1.5 opacity-80",
                )}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
