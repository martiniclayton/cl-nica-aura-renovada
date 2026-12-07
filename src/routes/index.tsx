import { createFileRoute } from "@tanstack/react-router";
import { Check, Quote } from "lucide-react";

import afterAsset from "@/assets/after.jpg.asset.json";
import bannerAsset from "@/assets/banner.jpg.asset.json";
import beforeAsset from "@/assets/before.jpg.asset.json";
import ctaAsset from "@/assets/cta.jpg.asset.json";
import doctorAsset from "@/assets/doctor.jpg.asset.json";
import gallery1Asset from "@/assets/gallery-1.jpg.asset.json";
import gallery2Asset from "@/assets/gallery-2.jpg.asset.json";
import gallery3Asset from "@/assets/gallery-3.jpg.asset.json";
import gallery4Asset from "@/assets/gallery-4.jpg.asset.json";
import heroAsset from "@/assets/hero.jpg.asset.json";
import { BeforeAfter } from "@/components/aura/before-after";
import { Marquee } from "@/components/aura/marquee";
import { SiteNav } from "@/components/aura/site-nav";
import { BookingProvider, useBooking } from "@/components/aura/booking";
import {
  CLINIC,
  DIFFERENTIALS,
  FAQS,
  NAV_LINKS,
  PROCEDURES_STRIP,
  STEPS,
  type TreatmentCategory,
} from "@/components/aura/content";
import { PillButton, pillButtonVariants } from "@/components/aura/pill-button";
import { CONTAINER, SectionHeading } from "@/components/aura/section-heading";
import { Specialties } from "@/components/aura/specialties";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const DESCRIPTION =
  "Medicina estética com avaliação individualizada, protocolos faciais e corporais e acompanhamento próximo. Agende sua avaliação na Clínica Aura.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { categoria?: TreatmentCategory } => {
    const value = search["categoria"];
    return value === "facial" || value === "corporal" ? { categoria: value } : {};
  },
  head: () => ({
    meta: [
      { title: "Clínica Aura — Naturalidade, cuidado e precisão em cada detalhe" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Clínica Aura — Naturalidade, cuidado e precisão" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <BookingProvider>
      <SiteNav />
      <main id="inicio">
        <Hero />
        <ProceduresStrip />
        <Results />
        <Specialties />
        <Gallery />
        <HowItWorks />
        <QuoteBanner />
        <About />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </BookingProvider>
  );
}

function BookButton({
  variant,
  className,
}: {
  variant?: "primary" | "light";
  className?: string;
}) {
  const { openBooking } = useBooking();
  return (
    <PillButton variant={variant ?? "primary"} className={className} onClick={() => openBooking()}>
      Agendar avaliação
    </PillButton>
  );
}

function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative isolate mx-auto flex h-[calc(100svh-1.5rem)] max-h-[820px] min-h-[560px] w-full max-w-[1400px] flex-col items-center justify-center overflow-hidden rounded-[20px] sm:h-[calc(100svh-2.5rem)]">
        <img
          src={heroAsset.url}
          alt="Paciente recebendo procedimento facial em clínica de estética."
          fetchPriority="high"
          width={1600}
          height={1067}
          className="absolute inset-0 -z-20 size-full object-cover object-[64%_42%]"
        />
        <div aria-hidden="true" className="bg-scrim-hero absolute inset-0 -z-10" />

        <div className="flex max-w-3xl flex-col items-center gap-7 px-6 pt-16 text-center sm:gap-8 sm:px-9">
          <span className="type-eyebrow animate-in fade-in-0 fill-mode-both text-primary-foreground/85 duration-700">
            {CLINIC.name}
          </span>
          <h1 className="type-display animate-in fade-in-0 slide-in-from-bottom-4 fill-mode-both text-primary-foreground duration-700 ease-calm">
            Naturalidade, cuidado e precisão em cada detalhe
          </h1>
          <BookButton
            variant="light"
            className="animate-in fade-in-0 slide-in-from-bottom-4 fill-mode-both delay-150 duration-700"
          />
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
    <section id="resultados" className="py-16 md:py-24">
      <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
        <SectionHeading
          eyebrow="Antes e Depois"
          title="Cada resultado começa com uma avaliação."
          className="reveal lg:col-span-5"
        >
          Naturalidade e harmonia começam com uma avaliação individualizada, respeitando seus traços
          e objetivos. Arraste a alça central para comparar o antes e o depois.
        </SectionHeading>

        <div className="reveal flex flex-col gap-4 lg:col-span-7">
          <BeforeAfter
            beforeSrc={beforeAsset.url}
            afterSrc={afterAsset.url}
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

const GALLERY = [
  { src: gallery1Asset.url, alt: "Avaliação clínica facial individualizada em consultório" },
  { src: gallery2Asset.url, alt: "Preparo e hidratação da pele antes do protocolo" },
  { src: gallery3Asset.url, alt: "Equipamento de ultrassom microfocado preparado para atendimento" },
  { src: gallery4Asset.url, alt: "Sessão de drenagem facial e cuidado pós-procedimento" },
];

function Gallery() {
  return (
    <section aria-label="Galeria de procedimentos realizados" className="pb-16 md:pb-24">
      <Marquee
        label="galeria de fotos"
        durationSeconds={60}
        buttonClassName="right-3 bottom-3 sm:right-5 sm:bottom-5"
      >
        {(isCopy) =>
          [...GALLERY, ...GALLERY].map((photo, index) => (
            <div
              key={`${photo.src}-${index}`}
              className="aspect-[3/4] w-[62vw] shrink-0 overflow-hidden bg-muted sm:w-[36vw] lg:w-[24vw]"
            >
              <img
                src={photo.src}
                alt={isCopy || index >= GALLERY.length ? "" : photo.alt}
                loading="lazy"
                width={1104}
                height={1472}
                draggable={false}
                className="size-full object-cover"
              />
            </div>
          ))
        }
      </Marquee>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="clinica" className="border-y border-border bg-card py-16 md:py-24">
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
          <img
            src={bannerAsset.url}
            alt=""
            loading="lazy"
            width={1904}
            height={816}
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div aria-hidden="true" className="bg-scrim-soft absolute inset-0 -z-10" />
          <blockquote className="type-statement max-w-3xl text-center text-primary-foreground">
            Quando o cuidado é verdadeiro, o resultado não chama atenção para a técnica — ilumina
            você.
          </blockquote>
        </figure>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre-clinica" className="pb-16 md:pb-24">
      <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
        <div className="reveal flex flex-col gap-5 lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-muted">
            <img
              src={doctorAsset.url}
              alt="Dra. Helena Vasconcelos, médica responsável pela Clínica Aura"
              loading="lazy"
              width={1104}
              height={1472}
              className="size-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col gap-1.5 border-t border-border pt-5">
            <span className="type-title text-foreground">Dra. Helena Vasconcelos</span>
            <span className="text-[0.8125rem] leading-relaxed font-normal text-muted-foreground">
              CRM-SP 184.920 · RQE 92.410 · Medicina Estética e Dermatologia
            </span>
          </div>
        </div>

        <div className="reveal flex flex-col gap-8 lg:col-span-7">
          <SectionHeading eyebrow="Sobre a Clínica" title="Cuidado com técnica, escuta e sem pressa.">
            Cada atendimento começa ouvindo você com atenção, respeitando seus traços, sua anatomia
            e seus objetivos pessoais. Sob a condução da Dra. Helena Vasconcelos, unimos rigor
            técnico e transparência para indicar apenas o que faz sentido, priorizando resultados
            naturais e seguros.
          </SectionHeading>

          <ul aria-label="Diferenciais da clínica" className="flex max-w-xl flex-col">
            {DIFFERENTIALS.map((item) => (
              <li
                key={item}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 border-t border-border py-4 last:border-b"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="type-small text-foreground">{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row">
            <BookButton />
            <a href="#procedimentos" className={pillButtonVariants({ variant: "outline" })}>
              Conhecer tratamentos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="depoimentos" className="border-y border-border bg-card py-16 md:py-24">
      <div className={CONTAINER}>
        <SectionHeading
          eyebrow="Depoimentos de Pacientes"
          title="O que dizem sobre nós"
          className="reveal"
        >
          Relatos de quem já passou pelo atendimento e acompanhou cada etapa com tranquilidade,
          escuta e clareza.
        </SectionHeading>

        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-12 lg:gap-5">
          <article className="reveal flex flex-col justify-between gap-10 rounded-[20px] border border-border bg-background p-7 text-foreground sm:p-10 lg:col-span-7">
            <div className="flex flex-col gap-7">
              <div className="flex items-center justify-between gap-4">
                <Quote className="size-6 text-muted-foreground" strokeWidth={1.25} aria-hidden="true" />
                <span className="type-eyebrow text-right text-muted-foreground">
                  Avaliação e Protocolo Facial
                </span>
              </div>
              <blockquote className="text-[clamp(1.0625rem,0.95rem+0.5vw,1.3125rem)] leading-[1.6] font-light text-pretty">
                “Na minha primeira consulta, eu ainda tinha receio de ficar com o rosto marcado ou
                artificial. A Dra. Helena analisou minhas expressões em movimento, explicou o porquê
                de cada etapa do protocolo e até descartou procedimentos que eu achava que precisava.
                O processo todo durou cerca de quarenta minutos, com muita calma, e semanas depois o
                resultado apareceu de forma tão gradual que parecia apenas uma pele bem descansada.”
              </blockquote>
            </div>
            <footer className="flex items-end justify-between gap-4 border-t border-border pt-6">
              <div className="flex min-w-0 flex-col gap-1">
                <span className="type-title">Camila Rezende</span>
                <span className="type-small text-muted-foreground">Bioestimuladores e toxina botulínica</span>
              </div>
              <span className="type-eyebrow shrink-0 text-muted-foreground">Paciente</span>
            </footer>
          </article>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-5">
            {[
              {
                name: "Mariana Teixeira",
                quote:
                  "O acompanhamento nos dias seguintes foi o que mais me deu tranquilidade. Recebi as orientações por escrito logo ao sair e, na revisão de quinze dias, cada detalhe da recuperação foi conferido com atenção.",
              },
              {
                name: "Beatriz Moura",
                quote:
                  "Fui atendida exatamente no horário marcado, sem sala de espera cheia. O ambiente silencioso e a escuta atenta da equipe tornaram a consulta leve do início ao fim.",
              },
            ].map((item) => (
              <article
                key={item.name}
                className="reveal flex flex-1 flex-col justify-between gap-8 rounded-[20px] border border-border bg-background p-7 sm:p-8"
              >
                <div className="flex flex-col gap-5">
                  <Quote
                    className="size-5 text-muted-foreground"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                  <blockquote className="type-body text-foreground">“{item.quote}”</blockquote>
                </div>
                <footer className="flex items-center justify-between gap-4 border-t border-border pt-5">
                  <span className="type-title min-w-0 text-foreground">{item.name}</span>
                  <span className="type-eyebrow shrink-0 text-muted-foreground">Paciente</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="py-16 md:py-24">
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
          className="border-t border-border lg:col-span-7"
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
    <section className="pb-16 md:pb-24">
      <div className={CONTAINER}>
        <div className="reveal relative isolate flex min-h-[380px] flex-col items-center justify-center gap-6 overflow-hidden rounded-[20px] px-6 py-16 text-center sm:min-h-[460px] sm:px-12">
          <img
            src={ctaAsset.url}
            alt=""
            loading="lazy"
            width={1904}
            height={816}
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div aria-hidden="true" className="bg-scrim-soft absolute inset-0 -z-10" />
          <span className="type-eyebrow text-primary-foreground/80">Avaliação Individualizada</span>
          <h2 className="type-headline max-w-2xl text-primary-foreground">
            Pronta para cuidar da sua pele com naturalidade?
          </h2>
          <BookButton variant="light" className="mt-2" />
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
                <p className="type-small text-muted-foreground">{CLINIC.hours}</p>
                <a href={`mailto:${CLINIC.email}`} className={linkClass}>
                  {CLINIC.email}
                </a>
                <a href={`https://wa.me/${CLINIC.whatsappNumber}`} className={linkClass}>
                  {CLINIC.phoneLabel}
                </a>
                <span className="type-small text-muted-foreground">
                  Instagram {CLINIC.instagram}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-sm font-medium tracking-tight text-foreground">{CLINIC.name}</span>
            <span className="text-xs font-normal text-muted-foreground">
              © 2026 Clínica Aura. Todos os direitos reservados.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
