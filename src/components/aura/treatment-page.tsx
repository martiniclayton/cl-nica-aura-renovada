import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CLINIC, TREATMENT_DATA, type Treatment } from "@/config/clinica";

import { BeforeAfter } from "./before-after";
import { useBooking } from "./booking";
import { Footer } from "./footer";
import { PillButton, pillButtonVariants } from "./pill-button";
import { revealDelay } from "./reveal";
import { CONTAINER, SectionHeading } from "./section-heading";
import { SiteNav } from "./site-nav";

const GENERIC_COMPARISON = {
  beforeSrc: "/media/resultado-antes.jpg",
  afterSrc: "/media/resultado-depois.jpg",
  beforeAlt: "Imagem ilustrativa antes do cuidado facial",
  afterAlt: "Imagem ilustrativa depois do cuidado facial",
} as const;

function EvaluationCondition() {
  return <p className="type-small text-center text-muted-foreground">{CLINIC.avaliacaoTexto}</p>;
}

function TreatmentCard({ treatment }: { treatment: Treatment }) {
  return (
    <article className="card-lift group relative isolate flex aspect-[4/5] min-h-[360px] flex-col justify-end overflow-hidden rounded-[20px] bg-muted">
      <img
        src={treatment.image}
        alt={treatment.imageAlt}
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-calm group-hover:scale-[1.04]"
      />
      <div aria-hidden="true" className="bg-scrim-card absolute inset-0 -z-10" />
      <div className="flex flex-col gap-2 p-6 text-primary-foreground">
        {treatment.protocol ? (
          <span className="type-eyebrow text-primary-foreground/80">{treatment.protocol}</span>
        ) : null}
        <h3 className="type-title">{treatment.title}</h3>
        {CLINIC.mostrarPrecos ? (
          <span className="text-sm font-medium">{treatment.price}</span>
        ) : null}
        <Link
          to="/tratamentos/$slug"
          params={{ slug: treatment.slug }}
          className={pillButtonVariants({ variant: "glass" }) + " mt-3 h-11 self-start px-5"}
        >
          Saiba mais
          <ArrowRight
            className="size-4 transition-transform duration-300 ease-calm group-hover:translate-x-1"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}

export function TreatmentPage({ treatment }: { treatment: Treatment }) {
  const { openBooking } = useBooking();
  const whatsappMessage = `Olá! Quero agendar uma avaliação para ${treatment.title}.`;
  const whatsappUrl = `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const others = TREATMENT_DATA.filter((item) => item.slug !== treatment.slug);

  return (
    <>
      <SiteNav />
      <main>
        <section className="px-3 pt-3 sm:px-5 sm:pt-5">
          <div className="relative isolate mx-auto flex min-h-[560px] w-full max-w-[1400px] items-end overflow-hidden rounded-[20px]">
            <img
              src={treatment.image}
              alt={treatment.imageAlt}
              width={1200}
              height={900}
              className="hero-zoom absolute inset-0 -z-20 size-full object-cover"
            />
            <div aria-hidden="true" className="bg-scrim-strong absolute inset-0 -z-10" />
            <div className="flex w-full flex-col gap-6 px-6 py-14 text-primary-foreground sm:px-10 sm:py-16 md:px-16">
              <Link
                to="/"
                hash="procedimentos"
                className="link-underline hero-rise type-small flex w-fit items-center gap-2 text-primary-foreground/85 transition-colors duration-300 ease-calm hover:text-primary-foreground focus-visible:outline-hidden"
                style={revealDelay(80)}
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Voltar aos tratamentos
              </Link>
              <div className="max-w-3xl">
                {treatment.protocol ? (
                  <span
                    className="type-eyebrow hero-rise inline-flex rounded-full border border-primary-foreground/30 px-4 py-2 text-primary-foreground/85"
                    style={revealDelay(160)}
                  >
                    {treatment.protocol}
                  </span>
                ) : null}
                <h1
                  className="type-display hero-rise mt-5 text-primary-foreground"
                  style={revealDelay(240)}
                >
                  {treatment.title}
                </h1>
                <p
                  className="type-body hero-rise mt-5 max-w-2xl text-primary-foreground/85"
                  style={revealDelay(320)}
                >
                  {treatment.shortPhrase}
                </p>
                <div
                  className="hero-rise mt-7 flex flex-col items-start gap-3"
                  style={revealDelay(400)}
                >
                  <PillButton
                    variant="glass"
                    onClick={() => openBooking(treatment.title)}
                    aria-label={`Agendar avaliação para ${treatment.title}`}
                  >
                    Agendar avaliação
                  </PillButton>
                  <span className="type-small text-primary-foreground/85">
                    {CLINIC.avaliacaoTexto}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
            <SectionHeading
              eyebrow="O que é"
              title={treatment.title}
              className="reveal lg:col-span-5"
            >
              Uma visão geral do cuidado, para você chegar à avaliação com mais clareza.
            </SectionHeading>
            <div className="reveal flex flex-col gap-5 lg:col-span-7" style={revealDelay(80)}>
              {treatment.whatIs.map((paragraph) => (
                <p key={paragraph} className="type-body text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
            <SectionHeading
              eyebrow="Antes e depois"
              title="Comparação ilustrativa"
              className="reveal lg:col-span-5"
            >
              Imagens ilustrativas. Os resultados variam conforme a avaliação e o acompanhamento
              individual, sem promessa de resultado idêntico.
            </SectionHeading>
            <div className="reveal lg:col-span-7" style={revealDelay(80)}>
              <BeforeAfter {...(treatment.comparison ?? GENERIC_COMPARISON)} />
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-16 md:py-24">
          <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
            <div className="reveal lg:col-span-5">
              <SectionHeading
                eyebrow="Para quem é indicado"
                title="Quando este cuidado faz sentido"
              >
                A indicação definitiva depende de avaliação clínica individualizada.
              </SectionHeading>
              <ul className="mt-8 flex flex-col gap-4">
                {treatment.indications.map((item) => (
                  <li key={item} className="flex gap-3 text-foreground">
                    <Check className="mt-0.5 size-5 shrink-0" strokeWidth={1.5} />
                    <span className="type-small">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            {treatment.contraindications ? (
              <div className="reveal lg:col-span-7" style={revealDelay(80)}>
                <SectionHeading
                  eyebrow="Quando pode não ser indicado"
                  title="Informe sua saúde na avaliação"
                >
                  Alguns fatores exigem cuidado adicional ou podem impedir a realização do
                  protocolo.
                </SectionHeading>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {treatment.contraindications.map((item) => (
                    <li
                      key={item}
                      className="rounded-[20px] border border-border p-5 text-foreground"
                    >
                      <span className="type-small">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className={CONTAINER}>
            <SectionHeading eyebrow="Como funciona" title="Etapas do cuidado" className="reveal">
              Um processo claro, com avaliação, planejamento e acompanhamento.
            </SectionHeading>
            <ol className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-4">
              {treatment.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="reveal rounded-[20px] border border-border p-6"
                  style={revealDelay(index * 80)}
                >
                  <span className="type-eyebrow text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="type-title mt-5">{step.title}</h3>
                  <p className="type-small mt-3 text-muted-foreground">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-border bg-card py-16 md:py-24">
          <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
            <div className="reveal lg:col-span-5">
              <SectionHeading eyebrow="Sessões e duração" title="Um plano definido na avaliação">
                A quantidade de sessões e a duração são definidas conforme o caso.
              </SectionHeading>
              <dl className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-[20px] border border-border p-5">
                  <dt className="type-eyebrow text-muted-foreground">Sessões</dt>
                  <dd className="type-title mt-3">{treatment.sessions}</dd>
                </div>
                <div className="rounded-[20px] border border-border p-5">
                  <dt className="type-eyebrow text-muted-foreground">Duração</dt>
                  <dd className="type-title mt-3">{treatment.duration}</dd>
                </div>
              </dl>
            </div>
            <div className="reveal grid gap-4 sm:grid-cols-2 lg:col-span-7" style={revealDelay(80)}>
              <div className="rounded-[20px] border border-border p-6">
                <h3 className="type-title">Cuidados antes</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {treatment.careBefore.map((item) => (
                    <li key={item} className="type-small text-muted-foreground">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[20px] border border-border p-6">
                <h3 className="type-title">Cuidados depois</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {treatment.careAfter.map((item) => (
                    <li key={item} className="type-small text-muted-foreground">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {CLINIC.mostrarPrecos ? (
          <section className="py-16 md:py-24">
            <div className={CONTAINER}>
              <div className="reveal flex flex-col gap-6 rounded-[20px] border border-border bg-card p-7 sm:p-10 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="type-eyebrow text-muted-foreground">Faixa de preço</span>
                  <p className="type-headline mt-4 text-foreground">{treatment.price}</p>
                  <p className="type-small mt-3 text-muted-foreground">{CLINIC.parcelamento}</p>
                </div>
                <p className="type-small max-w-lg text-muted-foreground">
                  O valor final depende da avaliação.
                </p>
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-t border-border pt-8 pb-12 md:pt-12 md:pb-16">
          <div className={CONTAINER}>
            <div className="reveal flex flex-col items-center gap-5 rounded-[20px] bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
              <span className="type-eyebrow text-primary-foreground/75">Próximo passo</span>
              <h2 className="type-headline max-w-2xl">
                Agende uma avaliação para {treatment.title}
              </h2>
              <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
                <PillButton
                  variant="glass"
                  onClick={() => openBooking(treatment.title)}
                  aria-label={`Agendar avaliação para ${treatment.title}`}
                >
                  Agendar avaliação
                </PillButton>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pillButtonVariants({ variant: "glass" })}
                >
                  Conversar no WhatsApp
                </a>
              </div>
              <EvaluationCondition />
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-16 md:py-24">
          <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
            <div className="reveal lg:col-span-5">
              <SectionHeading eyebrow="Dúvidas frequentes" title="Sobre este tratamento">
                Informações gerais para apoiar sua conversa com a equipe.
              </SectionHeading>
            </div>
            <Accordion
              type="single"
              collapsible
              defaultValue={treatment.faqs[0]?.question}
              className="reveal border-t border-border lg:col-span-7"
              style={revealDelay(80)}
            >
              {treatment.faqs.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger className="type-title gap-6 py-6 text-foreground hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="type-body pb-7 text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="Outros tratamentos"
              title="Conheça outras especialidades"
              className="reveal"
            >
              Explore cuidados faciais e corporais com o mesmo padrão de avaliação.
            </SectionHeading>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
              {others.map((item, index) => (
                <div key={item.slug} className="reveal" style={revealDelay(index * 80)}>
                  <TreatmentCard treatment={item} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
