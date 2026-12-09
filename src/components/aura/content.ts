export type TreatmentCategory = "facial" | "corporal";

export const CLINIC = {
  name: "Clínica Aura",
  whatsappNumber: "5511999990000",
  phoneLabel: "(11) 99999-0000 · WhatsApp",
  // TROCAR: telefone de exemplo. Use o telefone real da clínica.
  phone: "(11) 99999-0000",
  phoneHref: "tel:+5511999990000",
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

// ---------------------------------------------------------------------------
// TROCAR: nota e quantidade de avaliações são EXEMPLOS. Coloque a nota e o
// total reais do perfil da clínica no Google, e o link do perfil em `url`.
// ---------------------------------------------------------------------------
export const GOOGLE_REVIEWS = {
  rating: "5,0",
  stars: 5,
  count: 128,
  url: "https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Aura+S%C3%A3o+Paulo",
} as const;

export const TESTIMONIALS = {
  featured: {
    name: "Camila Rezende",
    treatment: "Bioestimuladores e toxina botulínica",
    tag: "Avaliação e Protocolo Facial",
    quote:
      "Na minha primeira consulta, eu ainda tinha receio de ficar com o rosto marcado ou artificial. A Dra. Helena analisou minhas expressões em movimento, explicou o porquê de cada etapa do protocolo e até descartou procedimentos que eu achava que precisava. O processo todo durou cerca de quarenta minutos, com muita calma, e semanas depois o resultado apareceu de forma tão gradual que parecia apenas uma pele bem descansada.",
  },
  // TROCAR: o tratamento de cada paciente abaixo é um exemplo.
  others: [
    {
      name: "Mariana Teixeira",
      treatment: "Ultrassom Microfocado",
      quote:
        "O acompanhamento nos dias seguintes foi o que mais me deu tranquilidade. Recebi as orientações por escrito logo ao sair e, na revisão de quinze dias, cada detalhe da recuperação foi conferido com atenção.",
    },
    {
      name: "Beatriz Moura",
      treatment: "Harmonização Sutil",
      quote:
        "Fui atendida exatamente no horário marcado, sem sala de espera cheia. O ambiente silencioso e a escuta atenta da equipe tornaram a consulta leve do início ao fim.",
    },
  ],
} as const;

// Esteira "Resultados reais": cada foto leva o nome do procedimento.
// TROCAR: fotos ilustrativas. Use fotos reais de resultados da clínica.
export const RESULTS_GALLERY = [
  {
    src: "/media/galeria-1.jpg",
    caption: "Harmonização Sutil",
    alt: "Avaliação clínica facial individualizada em consultório",
  },
  {
    src: "/media/galeria-2.jpg",
    caption: "Bioestimuladores de Colágeno",
    alt: "Preparo e hidratação da pele antes do protocolo",
  },
  {
    src: "/media/galeria-3.jpg",
    caption: "Ultrassom Microfocado",
    alt: "Equipamento de ultrassom microfocado preparado para atendimento",
  },
  {
    src: "/media/galeria-4.jpg",
    caption: "Revitalização e Drenagem",
    alt: "Sessão de drenagem facial e cuidado pós-procedimento",
  },
] as const;

// ---------------------------------------------------------------------------
// TROCAR: formação, especializações, anos de experiência e números são
// EXEMPLOS para o modelo. Substitua pelos dados reais da médica responsável.
// ---------------------------------------------------------------------------
export const DOCTOR = {
  name: "Dra. Helena Vasconcelos",
  specialty: "Medicina Estética e Dermatologia",
  registration: "CRM-SP 184.920 · RQE 92.410",
  photo: "/media/dra-helena-consultorio.jpg",
  bio: "Há mais de 13 anos dedicada à medicina estética, a Dra. Helena conduz pessoalmente cada avaliação e cada procedimento da clínica. Seu trabalho une olhar clínico, técnica atualizada e uma escuta sem pressa, para indicar apenas o que faz sentido para você.",
  stats: [
    { value: "13+", label: "anos de experiência" },
    { value: "5.000+", label: "procedimentos realizados" },
  ],
  credentials: [
    "Graduação em Medicina pela Universidade de São Paulo (USP)",
    "Residência médica em Dermatologia",
    "Pós-graduação em Medicina Estética",
    "Pós-graduação em Cosmiatria e Laser",
    "Especialização em bioestimuladores de colágeno e harmonização facial",
    "Membro titular da Sociedade Brasileira de Dermatologia (SBD)",
  ],
} as const;

// ---------------------------------------------------------------------------
// TROCAR: fotos TEMPORÁRIAS de banco de imagens (Unsplash). Substitua pelas
// fotos reais do espaço da clínica, mantendo os arquivos em public/media.
// ---------------------------------------------------------------------------
export const CLINIC_PHOTOS = [
  {
    src: "/media/espaco-recepcao.jpg",
    caption: "Recepção",
    alt: "Recepção ampla e clara, com poltronas e um jardim interno",
  },
  {
    src: "/media/espaco-entrada.jpg",
    caption: "Entrada",
    alt: "Hall de entrada com poltronas e portas de vidro",
  },
  {
    src: "/media/espaco-avaliacao.jpg",
    caption: "Sala de avaliação",
    alt: "Consultório com mesa de atendimento e poltronas",
  },
  {
    src: "/media/espaco-atendimento.jpg",
    caption: "Sala de atendimento",
    alt: "Sala reservada com maca e poltronas",
  },
  {
    src: "/media/espaco-facial.jpg",
    caption: "Sala de estética facial",
    alt: "Sala com maca e equipamentos para tratamentos faciais",
  },
  {
    src: "/media/espaco-corporal.jpg",
    caption: "Sala de estética corporal",
    alt: "Sala com maca para tratamentos corporais",
  },
  {
    src: "/media/espaco-lounge.jpg",
    caption: "Sala de espera",
    alt: "Ambiente de espera com poltrona e bancada",
  },
  {
    src: "/media/espaco-coffee.jpg",
    caption: "Coffee",
    alt: "Cantinho do café com máquina e xícaras",
  },
] as const;

// ---------------------------------------------------------------------------
// TROCAR: endereço de EXEMPLO em São Paulo. Coloque o endereço real da
// clínica; o mapa e os botões do Google Maps usam `mapsQuery`.
// ---------------------------------------------------------------------------
export const LOCATION = {
  street: "Alameda Lorena, 1304 — Conjunto 82",
  district: "Jardim Paulista, São Paulo — SP",
  zip: "CEP 01424-001",
  mapsQuery: "Alameda Lorena, 1304 - Jardim Paulista, São Paulo - SP, 01424-001",
  hours: [
    { days: "Segunda a sexta", time: "9h às 19h" },
    { days: "Sábado", time: "9h às 13h" },
    { days: "Domingo e feriados", time: "Fechado" },
  ],
} as const;

export function mapsEmbedUrl() {
  return `https://www.google.com/maps?q=${encodeURIComponent(LOCATION.mapsQuery)}&z=16&output=embed`;
}
export function mapsDirectionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(LOCATION.mapsQuery)}`;
}
export function mapsPlaceUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION.mapsQuery)}`;
}

// Rodapé
export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Especialidades", href: "#procedimentos" },
  { label: "Resultados reais", href: "#resultados-reais" },
  { label: "Quem cuida de você", href: "#quem-cuida" },
  { label: "Conheça a clínica", href: "#conheca" },
  { label: "Como Funciona", href: "#clinica" },
  { label: "Sobre a Clínica", href: "#sobre-clinica" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Dúvidas Frequentes", href: "#faq" },
  { label: "Localização", href: "#localizacao" },
] as const;

// Menu do topo, na ordem da página. `inline` = aparece na barra em telas
// largas; todos aparecem no menu aberto pelo botão.
export const HEADER_LINKS = [
  { label: "Antes e depois", href: "#resultados", inline: true },
  { label: "Especialidades", href: "#procedimentos", inline: true },
  { label: "Resultados reais", href: "#resultados-reais", inline: true },
  { label: "Quem cuida de você", href: "#quem-cuida", inline: true },
  { label: "Conheça a clínica", href: "#conheca", inline: true },
  { label: "Como Funciona", href: "#clinica", inline: false },
  { label: "Sobre a Clínica", href: "#sobre-clinica", inline: false },
  { label: "Depoimentos", href: "#depoimentos", inline: false },
  { label: "FAQ", href: "#faq", inline: true },
  { label: "Localização", href: "#localizacao", inline: true },
] as const;
