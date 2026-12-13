const whatsappNumber = "5511999990000";
const instagramUser = "clinicaaura";

export type TreatmentCategory = "facial" | "corporal";

export type Treatment = {
  slug: string;
  title: string;
  category: TreatmentCategory;
  description: string;
  image: string;
  imageAlt: string;
  shortPhrase: string;
  whatIs: readonly string[];
  indications: readonly string[];
  contraindications?: readonly string[];
  steps: ReadonlyArray<{ title: string; description: string }>;
  sessions: string;
  duration: string;
  careBefore: readonly string[];
  careAfter: readonly string[];
  technology: string;
  protocol?: string;
  price: string;
  faqs: ReadonlyArray<{ question: string; answer: string }>;
  comparison?: {
    beforeSrc: string;
    afterSrc: string;
    beforeAlt: string;
    afterAlt: string;
  };
};

export const CLINIC = {
  name: "Clínica Aura",
  phone: "(11) 99999-0000",
  phoneHref: `tel:+${whatsappNumber}`,
  whatsappNumber,
  email: "contato@clinicaaura.com.br",
  instagramUser,
  instagramUrl: `https://www.instagram.com/${instagramUser}/`,
  hours: "Segunda a sexta, 9h às 19h · Sábado, 9h às 13h",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Aura+S%C3%A3o+Paulo",
  avaliacaoGratuita: true,
  avaliacaoTexto: "Avaliação gratuita e sem compromisso",
  mostrarPrecos: true,
  parcelamento: "Parcele em até 10x no cartão",
  googleReviews: {
    rating: "5,0",
    stars: 5,
    count: 128,
  },
  technologies: [
    { name: "Ultraformer MPT", description: "Ultrassom microfocado para sustentação tecidual." },
    { name: "Lavieen", description: "Tecnologia de laser para cuidado da qualidade da pele." },
    { name: "Fotona", description: "Sistema versátil para protocolos faciais personalizados." },
    { name: "MD Codes", description: "Abordagem de harmonização baseada em pontos anatômicos." },
  ],
} as const;

// ---------------------------------------------------------------------------
// TROCAR: preços, tecnologias, protocolos e condições comerciais são exemplos
// substituíveis pela clínica. Revise antes de publicar.
// ---------------------------------------------------------------------------
export const TREATMENT_DATA: readonly Treatment[] = [
  {
    slug: "bioestimuladores-de-colageno",
    title: "Bioestimuladores de Colágeno",
    category: "facial",
    description:
      "Estímulo gradual da firmeza e elasticidade cutânea, promovendo sustentação e viço de forma progressiva.",
    image: "/media/tratamento-bioestimuladores-colageno.jpg",
    imageAlt: "Médica marcando pontos de aplicação no rosto de uma paciente",
    shortPhrase: "Firmeza progressiva e naturalidade, com um plano pensado para sua pele.",
    whatIs: [
      "Os bioestimuladores de colágeno são substâncias aplicadas em pontos definidos após avaliação clínica. O objetivo é estimular os processos naturais da pele e favorecer melhora gradual de firmeza e qualidade.",
      "O protocolo é individualizado. A indicação, a quantidade e o planejamento dependem da avaliação de pele, da profundidade das alterações e dos objetivos do paciente.",
    ],
    indications: [
      "Perda gradual de firmeza e elasticidade",
      "Pele com aspecto mais fino ou pouco viço",
      "Suporte de contorno em áreas selecionadas",
    ],
    contraindications: [
      "Gestação e amamentação devem ser avaliadas individualmente",
      "Infecções ativas ou alterações de pele no local",
      "Algumas condições clínicas exigem avaliação prévia",
    ],
    steps: [
      { title: "Avaliação", description: "Análise da pele, do contorno e dos objetivos." },
      { title: "Planejamento", description: "Definição de pontos, técnica e cronograma." },
      {
        title: "Aplicação",
        description: "Procedimento realizado com orientação e cuidados prévios.",
      },
      {
        title: "Acompanhamento",
        description: "Reavaliação para acompanhar a resposta ao protocolo.",
      },
    ],
    sessions: "3 a 4 sessões",
    duration: "40 min por sessão",
    careBefore: [
      "Evite exposição solar intensa no dia anterior.",
      "Informe medicamentos, alergias e condições de saúde.",
      "Siga as orientações específicas entregues na avaliação.",
    ],
    careAfter: [
      "Evite pressão intensa e calor excessivo no primeiro dia.",
      "Use protetor solar e siga a rotina indicada.",
      "Procure a clínica diante de qualquer sinal incomum.",
    ],
    technology: "Bioestimulador de colágeno",
    protocol: "Protocolo Aura Glow",
    price: "R$ 1.800 – R$ 4.500",
    faqs: [
      {
        question: "Quando os efeitos começam a aparecer?",
        answer:
          "A resposta é gradual e varia conforme o protocolo, a pele e a resposta individual. O planejamento é explicado durante a avaliação.",
      },
      {
        question: "O procedimento dói?",
        answer:
          "Há desconforto variável. A equipe orienta sobre anestesia tópica e medidas de conforto adequadas ao caso.",
      },
      {
        question: "Posso voltar às atividades no mesmo dia?",
        answer:
          "Geralmente há retorno breve às atividades, respeitando os cuidados entregues e evitando esforço ou calor excessivo no início.",
      },
    ],
    comparison: {
      beforeSrc: "/media/resultado-antes.jpg",
      afterSrc: "/media/resultado-depois.jpg",
      beforeAlt: "Imagem ilustrativa antes do cuidado facial",
      afterAlt: "Imagem ilustrativa depois do cuidado facial",
    },
  },
  {
    slug: "harmonizacao-sutil",
    title: "Harmonização Sutil",
    category: "facial",
    description:
      "Equilíbrio de proporções e contorno facial com preenchimento estratégico e respeito absoluto aos traços naturais.",
    image: "/media/tratamento-harmonizacao-sutil.jpg",
    imageAlt: "Médica avaliando o contorno do rosto de uma paciente",
    shortPhrase: "Equilíbrio, leveza e respeito aos seus traços naturais.",
    whatIs: [
      "A harmonização sutil é uma abordagem personalizada para equilibrar proporções e contornos do rosto. A indicação depende da anatomia, da pele e dos objetivos de cada pessoa.",
      "O foco é preservar expressões e características individuais, evitando mudanças bruscas. O plano pode combinar técnicas e áreas de forma criteriosa.",
    ],
    indications: [
      "Desejo de equilíbrio entre regiões do rosto",
      "Definição suave de contorno ou projeção",
      "Tratamento de áreas selecionadas com resultado natural",
    ],
    contraindications: [
      "Gestação e amamentação exigem avaliação específica",
      "Processos infecciosos ou inflamatórios ativos",
      "Reações alérgicas conhecidas devem ser informadas",
    ],
    steps: [
      { title: "Escuta", description: "Conhecimento dos objetivos e das expectativas." },
      { title: "Análise", description: "Avaliação de proporções, pele e movimentos." },
      { title: "Planejamento", description: "Definição das áreas e técnicas possíveis." },
      { title: "Revisão", description: "Acompanhamento da resposta e dos cuidados." },
    ],
    sessions: "1 sessão",
    duration: "60 min por sessão",
    careBefore: [
      "Evite álcool e medicamentos que aumentam sangramento, se orientado.",
      "Informe procedimentos anteriores e medicamentos em uso.",
      "Chegue sem maquiagem na região a ser tratada.",
    ],
    careAfter: [
      "Evite pressão intensa e calor no primeiro dia.",
      "Não massageie a área sem orientação.",
      "Use protetor solar e siga as recomendações da equipe.",
    ],
    technology: "MD Codes",
    protocol: "Protocolo Aura Equilíbrio",
    price: "A partir de R$ 990",
    faqs: [
      {
        question: "A harmonização deixa o rosto artificial?",
        answer:
          "A abordagem sutil busca respeitar os traços e proporções naturais. A indicação e a quantidade são definidas após avaliação.",
      },
      {
        question: "Quanto tempo dura o efeito?",
        answer:
          "A duração varia conforme a técnica, a área tratada e a resposta individual. Isso é explicado no plano de cuidado.",
      },
      {
        question: "Há necessidade de revisão?",
        answer:
          "A revisão pode fazer parte do acompanhamento, especialmente para avaliar resposta e orientar próximos passos.",
      },
    ],
  },
  {
    slug: "toxina-botulinica",
    title: "Toxina Botulínica",
    category: "facial",
    description:
      "Suavização de linhas dinâmicas de expressão preservando a leveza do olhar e a naturalidade dos movimentos.",
    image: "/media/tratamento-toxina-botulinica.jpg",
    imageAlt: "Avaliação das linhas de expressão na testa de uma paciente",
    shortPhrase: "Expressão leve e natural, com precisão em cada ponto.",
    whatIs: [
      "A toxina botulínica é aplicada em pontos específicos para suavizar linhas de expressão relacionadas ao movimento muscular. A indicação é feita após avaliação clínica.",
      "O planejamento considera a força muscular, a anatomia e o efeito desejado, buscando preservar a naturalidade dos movimentos.",
    ],
    indications: [
      "Linhas de expressão na testa ou região dos olhos",
      "Padrões de movimento que geram marcas repetidas",
      "Suavização de linhas sem perder expressão",
    ],
    contraindications: [
      "Gestação e amamentação exigem avaliação específica",
      "Infecções ou inflamações na região",
      "Algumas condições neuromusculares demandam avaliação prévia",
    ],
    steps: [
      { title: "Avaliação", description: "Análise das linhas em repouso e em movimento." },
      { title: "Mapeamento", description: "Definição dos pontos e da dose adequada." },
      { title: "Aplicação", description: "Procedimento breve, com cuidados orientados." },
      { title: "Reavaliação", description: "Conferência da resposta em retorno programado." },
    ],
    sessions: "1 sessão",
    duration: "30 min por sessão",
    careBefore: [
      "Informe medicamentos e condições clínicas.",
      "Evite álcool e atividade física intensa no dia anterior.",
      "Chegue com a pele limpa na região tratada.",
    ],
    careAfter: [
      "Evite deitar e massagear a região por algumas horas.",
      "Não pratique atividade intensa no mesmo dia.",
      "Siga as orientações de retorno da equipe.",
    ],
    technology: "Toxina botulínica",
    protocol: "Protocolo Aura Expressão",
    price: "A partir de R$ 1.200",
    faqs: [
      {
        question: "Quando o efeito aparece?",
        answer:
          "A resposta costuma ser gradual. O prazo e a avaliação de retorno são informados durante o atendimento.",
      },
      {
        question: "Vou ficar sem expressão?",
        answer:
          "O objetivo é suavizar linhas preservando movimentos naturais. A dose e os pontos são planejados para o seu caso.",
      },
      {
        question: "Quanto tempo dura?",
        answer:
          "A duração varia de pessoa para pessoa e depende da área tratada, da dose e de fatores individuais.",
      },
    ],
  },
  {
    slug: "bioestimulacao-corporal",
    title: "Bioestimulação Corporal",
    category: "corporal",
    description:
      "Protocolos voltados à firmeza e melhora da qualidade dérmica em áreas como abdômen, braços e glúteos.",
    image: "/media/tratamento-bioestimulacao-corporal.jpg",
    imageAlt: "Profissional avaliando a pele do braço de uma paciente",
    shortPhrase: "Qualidade da pele e firmeza, com protocolo corporal individualizado.",
    whatIs: [
      "A bioestimulação corporal utiliza técnicas e ativos indicados para apoiar a qualidade da pele em áreas selecionadas. O plano depende da região, da textura e do grau de alteração.",
      "A avaliação define a frequência e o número de sessões. O objetivo é uma melhora progressiva, sem promessas de resultado uniforme.",
    ],
    indications: [
      "Flacidez leve ou moderada em áreas selecionadas",
      "Pele com perda de firmeza ou elasticidade",
      "Melhora da textura em abdômen, braços ou glúteos",
    ],
    contraindications: [
      "Gestação e amamentação exigem avaliação específica",
      "Lesões, infecções ou inflamações na área",
      "Condicionantes clínicos devem ser informados na avaliação",
    ],
    steps: [
      { title: "Avaliação", description: "Análise da pele e da área corporal." },
      { title: "Plano", description: "Escolha de técnica, ativos e frequência." },
      { title: "Sessões", description: "Aplicação conforme o protocolo definido." },
      { title: "Acompanhamento", description: "Reavaliação da resposta ao longo do plano." },
    ],
    sessions: "3 a 5 sessões",
    duration: "50 min por sessão",
    careBefore: [
      "Informe medicamentos e condições de saúde.",
      "Evite exposição solar intensa na área.",
      "Siga as orientações do protocolo antes da sessão.",
    ],
    careAfter: [
      "Evite calor e esforço intenso no mesmo dia.",
      "Hidrate a pele conforme orientação.",
      "Use proteção solar em áreas expostas.",
    ],
    technology: "Bioestimulador corporal",
    protocol: "Protocolo Aura Corpo",
    price: "R$ 1.500 – R$ 3.800",
    faqs: [
      {
        question: "Em quantas sessões vejo mudanças?",
        answer:
          "A resposta é gradual e depende da área, da pele e do protocolo. O cronograma é definido na avaliação.",
      },
      {
        question: "Serve para qualquer área?",
        answer:
          "A indicação depende da anatomia e da qualidade da pele. Algumas regiões podem precisar de técnicas diferentes.",
      },
      {
        question: "Há afastamento das atividades?",
        answer:
          "Em geral o retorno é breve, mas os cuidados específicos podem variar conforme o protocolo.",
      },
    ],
  },
  {
    slug: "ultrassom-microfocado",
    title: "Ultrassom Microfocado",
    category: "corporal",
    description:
      "Tecnologia não invasiva para sustentação tecidual, redução de flacidez localizada e definição de contorno.",
    image: "/media/tratamento-ultrassom-microfocado.jpg",
    imageAlt: "Equipamento de ultrassom microfocado ao lado da maca",
    shortPhrase: "Sustentação tecidual com tecnologia não invasiva e planejamento cuidadoso.",
    whatIs: [
      "O ultrassom microfocado direciona energia em profundidades específicas para apoiar a sustentação tecidual. É uma tecnologia não invasiva e a indicação depende da análise clínica.",
      "O protocolo considera a área, a profundidade desejada e a qualidade da pele. Os efeitos evoluem de forma gradual.",
    ],
    indications: [
      "Flacidez localizada em regiões selecionadas",
      "Desejo de sustentação tecidual sem cirurgia",
      "Melhora do contorno em áreas avaliadas",
    ],
    contraindications: [
      "Implantes ou dispositivos na área exigem avaliação",
      "Gestação e amamentação devem ser avaliadas",
      "Infecções, lesões ou alterações de pele no local",
    ],
    steps: [
      { title: "Avaliação", description: "Análise da pele, flacidez e área de interesse." },
      { title: "Mapeamento", description: "Definição de profundidades e pontos." },
      { title: "Aplicação", description: "Realização do protocolo com a tecnologia indicada." },
      { title: "Retorno", description: "Avaliação da resposta e orientação para continuidade." },
    ],
    sessions: "1 a 2 sessões",
    duration: "60 min por sessão",
    careBefore: [
      "Informe implantes, medicamentos e condições de saúde.",
      "Evite exposição solar intensa na área.",
      "Siga as orientações de preparo da pele.",
    ],
    careAfter: [
      "Evite calor intenso e atividade vigorosa no mesmo dia.",
      "Use protetor solar em áreas expostas.",
      "Acompanhe os sinais e mantenha o retorno indicado.",
    ],
    technology: "Ultraformer MPT",
    protocol: "Protocolo Aura Lift",
    price: "R$ 1.900 – R$ 4.200",
    faqs: [
      {
        question: "O ultrassom microfocado é invasivo?",
        answer:
          "É uma tecnologia não invasiva. A profundidade e os pontos são definidos conforme a avaliação.",
      },
      {
        question: "Quando a melhora é percebida?",
        answer:
          "A resposta é progressiva e varia conforme a área e a pele. O prazo é explicado no plano de cuidado.",
      },
      {
        question: "Quantas sessões são necessárias?",
        answer: "Pode haver uma ou duas sessões, conforme o protocolo e a resposta individual.",
      },
    ],
  },
  {
    slug: "revitalizacao-e-drenagem",
    title: "Revitalização e Drenagem",
    category: "corporal",
    description:
      "Associação personalizada de drenagem clínica e ativos para reduzir retenção e uniformizar a textura da pele.",
    image: "/media/tratamento-revitalizacao-drenagem.jpg",
    imageAlt: "Mãos preparando ativos para a sessão de drenagem",
    shortPhrase: "Cuidado leve, personalizado e atento às necessidades da pele.",
    whatIs: [
      "A revitalização e drenagem combina técnicas manuais e ativos selecionados após avaliação. O objetivo é apoiar o bem-estar, a textura da pele e a sensação de leveza.",
      "A frequência e os ativos são definidos individualmente. A abordagem não substitui avaliação médica quando houver condições específicas.",
    ],
    indications: [
      "Sensação de retenção ou peso em regiões selecionadas",
      "Pele com textura irregular ou pouco uniforme",
      "Desejo de cuidado corporal com foco em bem-estar",
    ],
    contraindications: [
      "Trombose, processos infecciosos ou inflamatórios ativos",
      "Gestação exige avaliação específica",
      "Algumas condições circulatórias demandam liberação clínica",
    ],
    steps: [
      { title: "Avaliação", description: "Conversa sobre objetivos e condições clínicas." },
      { title: "Seleção", description: "Definição de ativos e técnicas adequadas." },
      { title: "Sessão", description: "Aplicação com ritmo e pressão personalizados." },
      { title: "Orientação", description: "Cuidados e frequência indicados pela equipe." },
    ],
    sessions: "4 a 6 sessões",
    duration: "60 min por sessão",
    careBefore: [
      "Informe condições circulatórias e medicamentos.",
      "Evite refeições muito pesadas imediatamente antes.",
      "Hidrate-se conforme orientação da equipe.",
    ],
    careAfter: [
      "Mantenha hidratação e siga a orientação de rotina.",
      "Evite esforço intenso logo após a sessão.",
      "Comunique qualquer sintoma incomum à clínica.",
    ],
    technology: "Drenagem clínica",
    protocol: "Protocolo Aura Fluxo",
    price: "A partir de R$ 290",
    faqs: [
      {
        question: "A drenagem é indicada para todas as pessoas?",
        answer:
          "Não. Algumas condições clínicas exigem avaliação ou contraindicam a técnica. Isso é verificado antes do atendimento.",
      },
      {
        question: "Quantas sessões são recomendadas?",
        answer:
          "A frequência é definida conforme os objetivos e a resposta individual. A indicação de quatro a seis sessões é apenas uma referência.",
      },
      {
        question: "A sessão é dolorosa?",
        answer:
          "A pressão é ajustada ao conforto e às necessidades da pessoa. A equipe orienta sobre qualquer sensação incomum.",
      },
    ],
  },
] as const;

export const LOCATION = {
  street: "Alameda Lorena, 1304 — Conjunto 82",
  district: "Cerqueira César, São Paulo — SP",
  zip: "CEP 01424-004",
  fullAddress: "Alameda Lorena, 1304 — Conjunto 82, Cerqueira César, São Paulo — SP, CEP 01424-004",
  mapsQuery: "Alameda Lorena, 1304 - Conjunto 82, Cerqueira César, São Paulo - SP, 01424-004",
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
