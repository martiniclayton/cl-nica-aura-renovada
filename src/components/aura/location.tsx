import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { CLINIC, LOCATION, mapsDirectionsUrl, mapsEmbedUrl, mapsPlaceUrl } from "./content";
import { pillButtonVariants } from "./pill-button";
import { CONTAINER, SectionHeading } from "./section-heading";

function Row({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-t border-border py-5 last:border-b">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground">
        {icon}
      </span>
      <div className="flex min-w-0 flex-col gap-1.5">
        <dt className="type-eyebrow text-muted-foreground">{title}</dt>
        <dd className="type-small flex flex-col gap-1 text-foreground">{children}</dd>
      </div>
    </div>
  );
}

const LINK =
  "underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-hidden";

/** Address, hours and contact next to an embedded Google map (data in content.ts). */
export function Location() {
  return (
    <section id="localizacao" className="border-t border-border bg-card py-16 md:py-24">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <div className="reveal flex flex-col gap-8 lg:col-span-5">
          <SectionHeading eyebrow="Localização" title="Onde estamos">
            Atendimento com hora marcada em um endereço de fácil acesso, no coração de São Paulo.
          </SectionHeading>

          <dl className="flex flex-col">
            <Row
              icon={<MapPin className="size-4" strokeWidth={1.5} aria-hidden="true" />}
              title="Endereço"
            >
              <span>{LOCATION.street}</span>
              <span>{LOCATION.district}</span>
              <span className="text-muted-foreground">{LOCATION.zip}</span>
            </Row>
            <Row
              icon={<Clock className="size-4" strokeWidth={1.5} aria-hidden="true" />}
              title="Horários de funcionamento"
            >
              {LOCATION.hours.map((slot) => (
                <span key={slot.days} className="flex justify-between gap-4">
                  <span>{slot.days}</span>
                  <span className="text-muted-foreground">{slot.time}</span>
                </span>
              ))}
            </Row>
            <Row
              icon={<Phone className="size-4" strokeWidth={1.5} aria-hidden="true" />}
              title="Telefone e WhatsApp"
            >
              <a href={CLINIC.phoneHref} className={LINK}>
                Telefone: {CLINIC.phone}
              </a>
              <a
                href={`https://wa.me/${CLINIC.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
              >
                WhatsApp: {CLINIC.phone}
              </a>
            </Row>
          </dl>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={mapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={pillButtonVariants({ variant: "primary" })}
            >
              <Navigation className="size-4" strokeWidth={1.5} aria-hidden="true" />
              Como chegar
            </a>
            <a
              href={mapsPlaceUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={pillButtonVariants({ variant: "outline" })}
            >
              Abrir no Google Maps
            </a>
          </div>
        </div>

        <div
          className={cn(
            "reveal min-h-[360px] overflow-hidden rounded-[20px] border border-border bg-muted lg:col-span-7 lg:min-h-[520px]",
          )}
        >
          <iframe
            title={`Mapa com a localização da ${CLINIC.name}`}
            src={mapsEmbedUrl()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block size-full min-h-[360px] border-0 lg:min-h-[520px]"
          />
        </div>
      </div>
    </section>
  );
}
