import { Check } from "lucide-react";

import { useBooking } from "./booking";
import { DOCTOR } from "./content";
import { PillButton } from "./pill-button";
import { CountUp, revealDelay } from "./reveal";
import { CONTAINER } from "./section-heading";

/** "Quem cuida de você": the doctor's photo, credentials and headline numbers. */
export function Doctor() {
  const { openBooking } = useBooking();

  return (
    <section id="quem-cuida" className="scroll-mt-24 border-y border-border bg-card py-16 md:py-24">
      <div className={`${CONTAINER} grid min-w-0 items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
        <div className="reveal flex flex-col gap-4 lg:col-span-5">
          <span className="type-eyebrow text-muted-foreground lg:hidden">Quem cuida de você</span>
          <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-muted">
            <img
              src={DOCTOR.photo}
              alt={`${DOCTOR.name} em seu consultório`}
              loading="lazy"
              width={1152}
              height={1440}
              className="size-full object-cover object-top"
            />
          </div>
        </div>

        <div className="reveal flex flex-col gap-8 lg:col-span-7" style={revealDelay(120)}>
          <div className="flex max-w-xl flex-col gap-4">
            <span className="type-eyebrow text-muted-foreground hidden lg:block">
              Quem cuida de você
            </span>
            <h2 className="type-headline text-foreground">{DOCTOR.name}</h2>
            <div className="flex flex-col gap-1">
              <span className="type-title text-foreground">{DOCTOR.specialty}</span>
              <span className="type-small text-muted-foreground">{DOCTOR.registration}</span>
            </div>
            <p className="type-body text-muted-foreground">{DOCTOR.bio}</p>
          </div>

          <dl className="grid max-w-xl min-w-0 grid-cols-2 items-start gap-6 border-y border-border py-6">
            {DOCTOR.stats.map((stat) => (
              <div key={stat.label} className="flex min-w-0 flex-col items-start gap-1.5">
                <dt className="type-small min-w-0 break-words text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="order-first min-w-0 break-words text-[clamp(2rem,1.6rem+1.6vw,3rem)] leading-none font-light tracking-tight text-foreground">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex max-w-xl flex-col gap-4">
            <h3 className="type-eyebrow text-muted-foreground">Formação e especializações</h3>
            <ul className="flex flex-col gap-3">
              {DOCTOR.credentials.map((item) => (
                <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="type-small text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <PillButton variant="glass" onClick={() => openBooking()}>
              Agendar avaliação
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
