import { CLINIC } from "@/config/clinica";

import { revealDelay } from "./reveal";
import { CONTAINER, SectionHeading } from "./section-heading";

export function Technologies() {
  return (
    <section
      aria-label="Tecnologias da clínica"
      className="border-y border-border bg-card py-16 md:py-24"
    >
      <div className={CONTAINER}>
        <SectionHeading
          eyebrow="Tecnologias"
          title="Equipamentos para protocolos personalizados"
          className="reveal"
        >
          Uma seleção de tecnologias utilizada como apoio à avaliação e ao planejamento clínico.
        </SectionHeading>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {CLINIC.technologies.map((technology, index) => (
            <li
              key={technology.name}
              className="reveal card-lift rounded-[20px] border border-border bg-background p-6"
              style={revealDelay(index * 80)}
            >
              <span className="type-eyebrow text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="type-title mt-5 text-foreground">{technology.name}</h3>
              <p className="type-small mt-3 text-muted-foreground">{technology.description}</p>
            </li>
          ))}
        </ul>

        {/* TROCAR: os nomes e descrições acima são exemplos. Substitua pelos
            equipamentos reais da clínica antes da publicação. */}
      </div>
    </section>
  );
}
