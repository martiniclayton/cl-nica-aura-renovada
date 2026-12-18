import { TESTIMONIALS } from "./content";
import { GoogleReviews, Stars } from "./google-reviews";
import { revealDelay } from "./reveal";
import { CONTAINER, SectionHeading } from "./section-heading";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Author({ name, treatment, date }: { name: string; treatment: string; date: string }) {
  return (
    <footer className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-t border-border pt-5">
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-base font-medium text-primary-foreground"
      >
        {initials(name)}
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="type-title text-foreground">{name}</span>
        <span className="type-small text-muted-foreground">{treatment}</span>
        <span className="text-xs text-muted-foreground">{date}</span>
      </div>
      <span className="text-xs font-medium text-muted-foreground">Google</span>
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

          <GoogleReviews />
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-12 lg:gap-5">
          <article className="reveal card-lift flex flex-col justify-between gap-10 rounded-[20px] border border-border bg-background p-7 text-foreground sm:p-10 lg:col-span-7">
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
            <Author name={featured.name} treatment={featured.treatment} date={featured.date} />
          </article>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-5">
            {others.map((item, index) => (
              <article
                key={item.name}
                className="reveal card-lift flex flex-1 flex-col justify-between gap-8 rounded-[20px] border border-border bg-background p-7 sm:p-8"
                style={revealDelay((index + 1) * 80)}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-4">
                    <Stars />
                    <span className="type-eyebrow text-right text-muted-foreground">
                      {item.tag}
                    </span>
                  </div>
                  <blockquote className="type-body text-foreground">“{item.quote}”</blockquote>
                </div>
                <Author name={item.name} treatment={item.treatment} date={item.date} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
