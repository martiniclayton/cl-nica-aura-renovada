import { getRouteApi, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CLINIC } from "@/config/clinica";
import { cn } from "@/lib/utils";

import { useBooking } from "./booking";
import { CATEGORY_LABEL, TREATMENTS, type TreatmentCategory } from "./content";
import { PillButton, pillButtonVariants } from "./pill-button";
import { revealDelay } from "./reveal";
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
    <section id="procedimentos" className="scroll-mt-24 py-16 md:py-24">
      <div className={CONTAINER}>
        <div className="reveal flex min-w-0 flex-col gap-8 md:flex-row md:items-end md:justify-between">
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
          className="mt-10 grid min-w-0 gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-5"
        >
          {visible.map((item, index) => (
            <li
              key={item.title}
              className="reveal w-full min-w-0 max-w-full"
              style={revealDelay((index % 3) * 80)}
            >
              {/* Scroll reveal on the <li>; this wrapper replays when the filter changes */}
              <div
                className="animate-in fade-in-0 slide-in-from-bottom-3 min-w-0 w-full max-w-full fill-mode-both duration-700 ease-calm"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <article className="group relative isolate flex aspect-[4/5] min-h-[440px] w-full min-w-0 max-w-full flex-col justify-end overflow-hidden rounded-[20px] bg-muted">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-20 h-full w-full max-w-full object-cover transition-transform duration-1000 ease-calm group-hover:scale-[1.04]"
                  />
                  <div aria-hidden="true" className="bg-scrim-card absolute inset-0 -z-10" />
                  <span className="type-eyebrow absolute left-4 top-4 inline-flex h-7 items-center rounded-full bg-card px-3 text-foreground shadow-sm">
                    {CATEGORY_LABEL[item.category]}
                  </span>
                  {item.protocol ? (
                    <span className="type-eyebrow absolute top-4 right-4 max-w-[55%] rounded-full bg-card/90 px-3 py-1.5 text-right text-foreground shadow-sm backdrop-blur-md">
                      {item.protocol}
                    </span>
                  ) : null}
                  <div className="flex min-w-0 max-w-full flex-col gap-2 p-6 text-primary-foreground sm:p-7">
                    <h3 className="type-title min-w-0 break-words">{item.title}</h3>
                    <p className="type-small min-w-0 break-words text-primary-foreground/85">
                      {item.description}
                    </p>
                    {CLINIC.mostrarPrecos ? (
                      <div className="mt-2 flex flex-col gap-1 text-primary-foreground">
                        <span className="text-sm font-medium">{item.price}</span>
                        <span className="text-xs text-primary-foreground/75">
                          {CLINIC.parcelamento}
                        </span>
                      </div>
                    ) : null}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link
                        to="/tratamentos/$slug"
                        params={{ slug: item.slug }}
                        className={cn(pillButtonVariants({ variant: "glass" }), "h-11 px-5")}
                      >
                        Saiba mais
                        <ArrowRight
                          className="size-4 transition-transform duration-300 ease-calm group-hover:translate-x-1"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Link>
                      <PillButton
                        variant="glass"
                        onClick={() => openBooking(item.title)}
                        aria-label={`Agendar avaliação para ${item.title}`}
                        className="h-11 px-5"
                      >
                        Agendar avaliação
                      </PillButton>
                    </div>
                  </div>
                </article>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
