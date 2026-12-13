import { createFileRoute } from "@tanstack/react-router";

import { BookingProvider } from "@/components/aura/booking";
import { LegalPage } from "@/components/aura/legal-page";
import { useScrollReveal } from "@/components/aura/reveal";
import { CLINIC } from "@/config/clinica";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    meta: [
      { title: `Termos de Uso | ${CLINIC.name}` },
      {
        name: "description",
        content: `Termos de uso do site da ${CLINIC.name}, incluindo caráter informativo e agendamento.`,
      },
    ],
  }),
  component: TermsRoute,
});

function TermsRoute() {
  useScrollReveal();

  return (
    <BookingProvider>
      <LegalPage
        eyebrow="Termos"
        title="Termos de Uso"
        intro="Este texto padrão deve ser adaptado e revisado pela clínica antes da publicação."
        sections={[
          {
            title: "Uso do site",
            paragraphs: [
              "Este site apresenta informações gerais sobre a clínica, seus tratamentos e formas de contato. O uso é permitido para consulta e solicitação de agendamento.",
            ],
          },
          {
            title: "Conteúdo informativo",
            paragraphs: [
              "Os textos não substituem avaliação profissional, diagnóstico ou orientação médica. Indicações, cuidados, sessões e resultados podem variar conforme cada caso.",
            ],
          },
          {
            title: "Agendamento",
            paragraphs: [
              "O envio do formulário abre o WhatsApp com uma mensagem preenchida. O horário só é confirmado quando a equipe da clínica responde e conclui o atendimento.",
            ],
          },
          {
            title: "Propriedade intelectual",
            paragraphs: [
              "Textos, marcas, imagens e elementos gráficos deste modelo pertencem aos respectivos titulares e não podem ser reutilizados sem autorização.",
            ],
          },
          {
            title: "Contato",
            paragraphs: [`Dúvidas sobre estes termos podem ser enviadas para ${CLINIC.email}.`],
          },
        ]}
      />
    </BookingProvider>
  );
}
