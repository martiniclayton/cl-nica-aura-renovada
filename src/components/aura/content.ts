export type TreatmentCategory = "facial" | "corporal";

export const CLINIC = {
  name: "Clínica Aura",
  whatsappNumber: "5511999990000",
  phoneLabel: "(11) 99999-0000 · WhatsApp",
  email: "contato@clinicaaura.com.br",
  instagram: "@clinicaaura",
  hours: "Segunda a sexta, 9h às 19h · Sábado, 9h às 13h",
} as const;

export const PROCEDURES_STRIP = [
  "Bioestimuladores de Colágeno",
  "Harmonização Sutil",
  "Toxina Botulínica",
  "Bioestimulação Corporal",
  "Ultrassom Microfocado",
  "Revitalização e Drenagem",
] as const;

export const TREATMENTS: ReadonlyArray<{
  title: string;
  category: TreatmentCategory;
  description: string;
  image: string;
  imageAlt: string;
}> = [
  {
    title: "Bioestimuladores de Colágeno",
    category: "facial",
    description:
      "Estímulo gradual da firmeza e elasticidade cutânea, promovendo sustentação e viço de forma progressiva.",
    image: "/media/tratamento-bioestimuladores-colageno.jpg",
    imageAlt: "Médica marcando pontos de aplicação no rosto de uma paciente",
  },
  {
    title: "Harmonização Sutil",
    category: "facial",
    description:
      "Equilíbrio de proporções e contorno facial com preenchimento estratégico e respeito absoluto aos traços naturais.",
    image: "/media/tratamento-harmonizacao-sutil.jpg",
    imageAlt: "Médica avaliando o contorno do rosto de uma paciente",
  },
  {
    title: "Toxina Botulínica",
    category: "facial",
    description:
      "Suavização de linhas dinâmicas de expressão preservando a leveza do olhar e a naturalidade dos movimentos.",
    image: "/media/tratamento-toxina-botulinica.jpg",
    imageAlt: "Avaliação das linhas de expressão na testa de uma paciente",
  },
  {
    title: "Bioestimulação Corporal",
    category: "corporal",
    description:
      "Protocolos voltados à firmeza e melhora da qualidade dérmica em áreas como abdômen, braços e glúteos.",
    image: "/media/tratamento-bioestimulacao-corporal.jpg",
    imageAlt: "Profissional avaliando a pele do braço de uma paciente",
  },
  {
    title: "Ultrassom Microfocado",
    category: "corporal",
    description:
      "Tecnologia não invasiva para sustentação tecidual, redução de flacidez localizada e definição de contorno.",
    image: "/media/tratamento-ultrassom-microfocado.jpg",
    imageAlt: "Equipamento de ultrassom microfocado ao lado da maca",
  },
  {
    title: "Revitalização e Drenagem",
    category: "corporal",
    description:
      "Associação personalizada de drenagem clínica e ativos para reduzir retenção e uniformizar a textura da pele.",
    image: "/media/tratamento-revitalizacao-drenagem.jpg",
    imageAlt: "Mãos preparando ativos para a sessão de drenagem",
  },
];

export const CATEGORY_LABEL: Record<TreatmentCategory, string> = {
  facial: "Facial",
  corporal: "Corporal",
};

export const STEPS = [
  {
    title: "Avaliação individualizada",
    description:
      "Escuta atenta dos seus objetivos, análise clínica detalhada e indicação transparente do que realmente faz sentido para o seu momento.",
  },
  {
    title: "Plano personalizado",
    description:
      "Definição de um protocolo sob medida, com etapas, prazos e cuidados prévios explicados de forma simples e objetiva.",
  },
  {
    title: "Execução com acompanhamento",
    description:
      "Procedimento realizado em ambiente tranquilo e seguro, com suporte próximo e revisões programadas no pós-atendimento.",
  },
] as const;

export const DIFFERENTIALS = [
  "Avaliação individualizada antes de indicar qualquer protocolo.",
  "Atendimento com hora marcada, tempo dedicado e ambiente privativo.",
  "Orientações claras sobre indicações, etapas e cuidados prévios.",
  "Acompanhamento próximo e revisões programadas no pós-procedimento.",
] as const;

export const FAQS = [
  {
    question: "Como funciona a avaliação individualizada?",
    answer:
      "Começamos ouvindo seus objetivos sem pressa, avaliamos a qualidade da pele e as expressões em movimento e indicamos com transparência apenas os cuidados que realmente fazem sentido para o seu momento.",
  },
  {
    question: "Como posso agendar minha consulta?",
    answer:
      "O agendamento é feito com hora marcada pelo botão de avaliação ou pelo nosso canal de atendimento. Após escolher o melhor horário, enviamos a confirmação e todas as orientações prévias.",
  },
  {
    question: "Quais são os horários de atendimento?",
    answer:
      "Atendemos de segunda a sexta-feira, das 9h às 19h, e aos sábados, das 9h às 13h. Todos os horários são reservados individualmente para evitar espera e garantir atenção dedicada.",
  },
  {
    question: "Como são definidos os protocolos e valores?",
    answer:
      "Como cada protocolo depende da análise clínica e das necessidades específicas de cada paciente, o plano de tratamento completo, os prazos e os valores são apresentados de forma clara durante a avaliação.",
  },
  {
    question: "Quanto tempo dura a sessão e preciso de afastamento?",
    answer:
      "A maior parte dos procedimentos dura entre 30 e 60 minutos e permite retorno breve às atividades habituais, seguindo cuidados simples entregues por escrito ao final do atendimento.",
  },
  {
    question: "Como funciona o acompanhamento após a sessão?",
    answer:
      "Após o procedimento, nossa equipe permanece disponível para tirar dúvidas e agendamos uma consulta de revisão para acompanhar a resposta da pele e cada detalhe da recuperação.",
  },
] as const;

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Especialidades", href: "#procedimentos" },
  { label: "Como Funciona", href: "#clinica" },
  { label: "Sobre a Clínica", href: "#sobre-clinica" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Dúvidas Frequentes", href: "#faq" },
] as const;

export const HEADER_LINKS = [
  { label: "Resultados", href: "#resultados" },
  { label: "Especialidades", href: "#procedimentos" },
  { label: "Como Funciona", href: "#clinica" },
  { label: "Sobre a Clínica", href: "#sobre-clinica" },
  { label: "FAQ", href: "#faq" },
] as const;
