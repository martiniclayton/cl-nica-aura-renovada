import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { BeforeAfter } from "@/components/aura/before-after";
import { ClinicTour } from "@/components/aura/clinic-tour";
import { Doctor } from "@/components/aura/doctor";
import { HeroVideo } from "@/components/aura/hero-video";
import { Location } from "@/components/aura/location";
import { Marquee } from "@/components/aura/marquee";
import { ParallaxImage } from "@/components/aura/parallax-image";
import { revealDelay, useScrollReveal } from "@/components/aura/reveal";
import { SiteNav } from "@/components/aura/site-nav";
import { Testimonials } from "@/components/aura/testimonials";
import { BookingProvider, useBooking } from "@/components/aura/booking";
import { CLINIC, LOCATION } from "@/config/clinica";
import {
  FAQS,
  NAV_LINKS,
  PROCEDURES_STRIP,
  RESULTS_GALLERY,
  STEPS,
  type TreatmentCategory,
} from "@/components/aura/content";
import { PillButton } from "@/components/aura/pill-button";
import { CONTAINER, SectionHeading } from "@/components/aura/section-heading";
import { Specialties } from "@/components/aura/specialties";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const DESCRIPTION = `Medicina estética com avaliação individualizada, protocolos faciais e corporais e acompanhamento próximo. Agende sua avaliação na ${CLINIC.name}.`;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { categoria?: TreatmentCategory } => {
    const value = search["categoria"];
    return value === "facial" || value === "corporal" ? { categoria: value } : {};
  },
  head: () => ({
    meta: [
      { title: `${CLINIC.name} — Naturalidade, cuidado e precisão em cada detalhe` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${CLINIC.name} — Naturalidade, cuidado e precisão` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useScrollReveal();

  return (
    <BookingProvider>
      <SiteNav />
      <main id="inicio">
        <Hero />
        <ProceduresStrip />
        <Results />
        <Specialties />
        <Gallery />
        <Doctor />
        <ClinicTour />
        <HowItWorks />
        <QuoteBanner />
        <Testimonials />
        <Faq />
        <Location />
        <FinalCta />
      </main>
      <Footer />
    </BookingProvider>
  );
}

function BookButton({
  variant,
  className,
  style,
}: {
  variant?: "primary" | "glass";
  className?: string;
  style?: CSSProperties;
}) {
  const { openBooking } = useBooking();
  return (
    <PillButton
      variant={variant ?? "glass"}
      className={className}
      {...(style ? { style } : {})}
      onClick={() => openBooking()}
    >
      Agendar avaliação
    </PillButton>
  );
}

function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative isolate mx-auto flex h-[calc(100svh-1.5rem)] max-h-[820px] min-h-[560px] w-full max-w-[1400px] flex-col items-center justify-center overflow-hidden rounded-[20px] sm:h-[calc(100svh-2.5rem)]">
        <HeroVideo
          src="/media/clinica-aura-hero.mp4"
          poster="/media/clinica-aura-hero-poster.jpg"
          label="Paciente recebendo procedimento facial em clínica de estética."
          className="hero-zoom object-[64%_42%]"
        />
        <div aria-hidden="true" className="bg-scrim-hero absolute inset-0 -z-10" />

        <div className="flex max-w-3xl flex-col items-center gap-7 px-6 pt-16 text-center sm:gap-8 sm:px-9">
          <span
            className="type-eyebrow hero-rise text-primary-foreground/85"
            style={revealDelay(150)}
          >
            {CLINIC.name}
          </span>
          <h1 className="type-display hero-rise text-primary-foreground" style={revealDelay(300)}>
            Naturalidade, cuidado e precisão em cada detalhe
          </h1>
          <BookButton className="hero-rise" style={revealDelay(450)} />
        </div>
      </div>
    </section>
  );
}

function ProceduresStrip() {
  return (
    <section aria-label="Tratamentos e procedimentos da clínica" className="border-b border-border">
      <Marquee
        label="faixa de procedimentos"
        durationSeconds={48}
        fadeEdges
        buttonClassName="top-1/2 right-3 -translate-y-1/2 sm:right-5"
      >
        {() => (
          <ul className="flex shrink-0 items-center py-7 sm:py-8">
            {[...PROCEDURES_STRIP, ...PROCEDURES_STRIP, ...PROCEDURES_STRIP].map((name, index) => (
              <li
                key={`${name}-${index}`}
                className="flex shrink-0 items-center gap-8 pr-8 text-[0.8125rem] font-medium tracking-[0.02em] whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12"
              >
                {name}
                <span aria-hidden="true" className="size-1 rounded-full bg-input" />
              </li>
            ))}
          </ul>
        )}
      </Marquee>
    </section>
  );
}

function Results() {
  return (
    <section id="resultados" className="scroll-mt-24 py-16 md:py-24">
      <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
        <SectionHeading
          eyebrow="Antes e Depois"
          title="Cada resultado começa com uma avaliação."
          className="reveal lg:col-span-5"
        >
          Naturalidade e harmonia começam com uma avaliação individualizada, respeitando seus traços
          e objetivos. Arraste a alça central para comparar o antes e o depois.
        </SectionHeading>

        <div className="reveal flex flex-col gap-4 lg:col-span-7" style={revealDelay(120)}>
          <BeforeAfter
            beforeSrc="/media/resultado-antes.jpg"
            afterSrc="/media/resultado-depois.jpg"
            beforeAlt="Antes do protocolo de cuidado facial individualizado"
            afterAlt="Depois do protocolo de cuidado facial individualizado"
          />
          <p className="text-[0.8125rem] leading-relaxed font-normal text-muted-foreground">
            Comparação ilustrativa de revitalização facial. Cada caso é avaliado individualmente e
            os resultados variam de pessoa para pessoa.
          </p>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section
      id="resultados-reais"
      aria-label="Resultados reais"
      className="scroll-mt-24 pb-16 md:pb-24"
    >
      <div className={CONTAINER}>
        <SectionHeading
          eyebrow="Galeria"
          title="Resultados reais"
          className="reveal mb-10 md:mb-14"
        >
          Registros de procedimentos realizados na clínica, sempre com naturalidade e respeito aos
          traços de cada paciente. Arraste para o lado para ver mais.
        </SectionHeading>
      </div>
      <div className="reveal-group">
        <Marquee
          label="galeria de fotos"
          durationSeconds={60}
          draggable
          buttonClassName="top-3 right-3 sm:top-5 sm:right-5"
        >
          {(isCopy) =>
            [...RESULTS_GALLERY, ...RESULTS_GALLERY].map((photo, index) => (
              <figure
                key={`${photo.src}-${index}`}
                className="reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden bg-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"
                style={revealDelay(Math.min(index, 4) * 90)}
              >
                <img
                  src={photo.src}
                  alt={isCopy || index >= RESULTS_GALLERY.length ? "" : photo.alt}
                  loading="lazy"
                  width={1104}
                  height={1472}
                  draggable={false}
                  className="pointer-events-none size-full object-cover"
                />
                <figcaption className="absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full bg-card/90 px-4 text-[0.8125rem] font-medium text-foreground shadow-sm backdrop-blur-md sm:bottom-5 sm:left-5">
                  {photo.caption}
                </figcaption>
              </figure>
            ))
          }
        </Marquee>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="clinica" className="scroll-mt-24 border-y border-border bg-card py-16 md:py-24">
      <div className={CONTAINER}>
        <SectionHeading
          eyebrow="Como Funciona"
          title="Do primeiro contato ao cuidado contínuo"
          className="reveal"
        >
          Cada etapa da sua jornada é conduzida com clareza, acolhimento e tempo dedicado para ouvir
          você sem pressa.
        </SectionHeading>

        <ol className="mt-10 grid md:mt-14 md:grid-cols-3 md:gap-10">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="reveal flex flex-col gap-3 border-t border-border py-7 md:py-8"
              style={revealDelay(index * 140)}
            >
              <span className="type-eyebrow text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="type-title mt-3 text-foreground">{step.title}</h3>
              <p className="type-small text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 md:mt-10">
          <BookButton />
        </div>
      </div>
    </section>
  );
}

function QuoteBanner() {
  return (
    <section className="py-16 md:py-24">
      <div className={CONTAINER}>
        <figure className="reveal relative isolate flex min-h-[340px] items-center justify-center overflow-hidden rounded-[20px] px-6 py-16 sm:min-h-[420px] sm:px-12">
          <ParallaxImage src="/media/banner-pele-natural.jpg" width={1920} height={1280} />
          <div aria-hidden="true" className="bg-scrim-strong absolute inset-0 -z-10" />
          <blockquote className="type-statement max-w-3xl text-center text-primary-foreground">
            Quando o cuidado é verdadeiro, o resultado não chama atenção para a técnica — ilumina
            você.
          </blockquote>
        </figure>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-16 md:py-24">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <div className="reveal flex flex-col items-start gap-8 lg:sticky lg:top-10 lg:col-span-5 lg:self-start">
          <SectionHeading eyebrow="Dúvidas Frequentes" title="Perguntas e respostas">
            Reunimos as informações essenciais para você chegar com tranquilidade à sua avaliação.
          </SectionHeading>
          <BookButton />
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue={FAQS[0].question}
          className="reveal border-t border-border lg:col-span-7"
          style={revealDelay(120)}
        >
          {FAQS.map((item) => (
            <AccordionItem key={item.question} value={item.question} className="border-border">
              <AccordionTrigger className="type-title gap-6 py-6 text-foreground hover:no-underline [&>svg]:size-5 [&>svg]:duration-300">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="type-body max-w-2xl pr-10 pb-7 text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="border-t border-border pt-8 pb-12 md:pt-12 md:pb-16">
      <div className={CONTAINER}>
        <div className="reveal relative isolate flex min-h-[380px] flex-col items-center justify-center gap-6 overflow-hidden rounded-[20px] px-6 py-16 text-center sm:min-h-[460px] sm:px-12">
          <ParallaxImage src="/media/banner-avaliacao.jpg" width={1920} height={1280} />
          <div aria-hidden="true" className="bg-scrim-soft absolute inset-0 -z-10" />
          <span className="type-eyebrow text-primary-foreground/80">Avaliação Individualizada</span>
          <h2 className="type-headline max-w-2xl text-primary-foreground">
            Pronta para cuidar da sua pele com naturalidade?
          </h2>
          <BookButton className="mt-2" />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { openBooking } = useBooking();
  const linkClass =
    "type-small text-muted-foreground transition-colors duration-200 hover:text-foreground";

  return (
    <footer id="contato" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="mx-auto w-full max-w-[1400px] rounded-[20px] border border-border bg-card">
        <div className={`${CONTAINER} py-12 md:py-16`}>
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="flex flex-col gap-4 md:col-span-5">
              <span className="text-2xl font-light tracking-tight text-foreground">
                {CLINIC.name}
              </span>
              <p className="type-body max-w-xs text-muted-foreground">
                Naturalidade, escuta e precisão clínica em cada etapa do cuidado com a sua pele.
              </p>
            </div>

            <nav aria-label="Navegação do rodapé" className="flex flex-col gap-5 md:col-span-3">
              <span className="type-eyebrow text-muted-foreground">Navegação</span>
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className={`${linkClass} cursor-pointer`}
                  >
                    Agendar avaliação
                  </button>
                </li>
              </ul>
            </nav>

            <div className="flex flex-col gap-5 md:col-span-4">
              <span className="type-eyebrow text-muted-foreground">Atendimento e Contato</span>
              <div className="flex flex-col gap-3">
                <p className="type-small text-muted-foreground">{LOCATION.fullAddress}</p>
                <p className="type-small text-muted-foreground">{CLINIC.hours}</p>
                <a href={CLINIC.phoneHref} className={linkClass}>
                  Telefone: {CLINIC.phone}
                </a>
                <a href={`mailto:${CLINIC.email}`} className={linkClass}>
                  {CLINIC.email}
                </a>
                <a href={`https://wa.me/${CLINIC.whatsappNumber}`} className={linkClass}>
                  WhatsApp: {CLINIC.phone}
                </a>
                <a
                  href={CLINIC.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Instagram @{CLINIC.instagramUser}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-sm font-medium tracking-tight text-foreground">
              {CLINIC.name}
            </span>
            <span className="text-xs font-normal text-muted-foreground">
              © 2026 {CLINIC.name}. Todos os direitos reservados.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
