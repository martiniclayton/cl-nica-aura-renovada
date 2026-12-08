import { getRouteApi } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

import { useBooking } from "./booking";
import { CATEGORY_LABEL, TREATMENTS, type TreatmentCategory } from "./content";
import { PillButton } from "./pill-button";
import { CONTAINER, SectionHeading } from "./section-heading";

const routeApi = getRouteApi("/");

type Filter = "todos" | TreatmentCategory;
const FILTERS: ReadonlyArray<{ value: Filter; label: string }> = [
  { value: "todos", label: "Todos" },
  { value: "facial", label: "Facial" },
  { value: "corporal", label: "Corporal" },
];

export function Specialties() {
  const { categoria } = routeApi.useSearch();
  const navigate = routeApi.useNavigate();
  const { openBooking } = useBooking();
  const active: Filter = categoria ?? "todos";

  const visible = TREATMENTS.filter((item) => active === "todos" || item.category === active);

  const select = (value: Filter) => {
    void navigate({
      to: ".",
      search: value === "todos" ? {} : { categoria: value },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <section id="procedimentos" className="py-16 md:py-24">
      <div className={CONTAINER}>
        <div className="reveal flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Especialidades" title="Tratamentos para rosto e corpo">
            Cada protocolo é definido após avaliação clínica individualizada, combinando técnicas
            seguras e evidência científica para resultados naturais.
          </SectionHeading>

          <div
            role="group"
            aria-label="Filtrar tratamentos por categoria"
            className="inline-flex shrink-0 self-start rounded-full border border-border bg-card p-1 md:self-auto"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                aria-pressed={active === filter.value}
                onClick={() => select(filter.value)}
                className={cn(
                  "h-10 cursor-pointer rounded-full px-5 text-sm font-medium transition-colors duration-200 ease-calm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  active === filter.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <ul
          key={active}
          className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-5"
        >
          {visible.map((item, index) => (
            <li
              key={item.title}
              className="animate-in fade-in-0 slide-in-from-bottom-3 fill-mode-both duration-500 ease-calm"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <article className="group flex h-full flex-col rounded-[20px] border border-border bg-card p-3 transition-[border-color,box-shadow,transform] duration-500 ease-calm hover:-translate-y-1 hover:border-input hover:shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--primary)_28%,transparent)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-muted">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-700 ease-calm group-hover:scale-[1.03]"
                  />
                  <span className="type-eyebrow absolute left-3 top-3 inline-flex h-7 items-center rounded-full bg-card px-3 text-foreground shadow-sm">
                    {CATEGORY_LABEL[item.category]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-4 sm:pb-4">
                  <h3 className="type-title text-foreground">{item.title}</h3>
                  <p className="type-small mt-2 text-muted-foreground">{item.description}</p>
                  <div className="mt-auto pt-6">
                    <PillButton
                      variant="outline"
                      onClick={() => openBooking(item.title)}
                      aria-label={`Agendar avaliação para ${item.title}`}
                      className="h-11 px-6"
                    >
                      Agendar avaliação
                      <ArrowRight
                        className="size-4 transition-transform duration-300 ease-calm group-hover:translate-x-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </PillButton>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
