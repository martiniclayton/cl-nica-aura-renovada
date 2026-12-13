import { createFileRoute } from "@tanstack/react-router";

import { BookingProvider } from "@/components/aura/booking";
import { TreatmentPage } from "@/components/aura/treatment-page";
import { useScrollReveal } from "@/components/aura/reveal";
import { CLINIC, TREATMENT_DATA } from "@/config/clinica";

export const Route = createFileRoute("/tratamentos/$slug")({
  head: ({ params }) => {
    const treatment = TREATMENT_DATA.find((item) => item.slug === params.slug);
    const title = treatment
      ? `${treatment.title} em São Paulo | ${CLINIC.name}`
      : `Tratamento | ${CLINIC.name}`;
    const description = treatment
      ? `${treatment.shortPhrase} Avaliação individualizada na ${CLINIC.name}.`
      : `Conheça os tratamentos da ${CLINIC.name}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
      ],
    };
  },
  component: TreatmentRoute,
});

function TreatmentRoute() {
  const { slug } = Route.useParams();
  const treatment = TREATMENT_DATA.find((item) => item.slug === slug);
  useScrollReveal();

  if (!treatment) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 text-center">
        <div>
          <h1 className="text-2xl font-light text-foreground">Tratamento não encontrado</h1>
          <a href="/" className="mt-5 inline-block text-sm underline">
            Voltar para a página inicial
          </a>
        </div>
      </div>
    );
  }

  return (
    <BookingProvider>
      <TreatmentPage treatment={treatment} />
    </BookingProvider>
  );
}
