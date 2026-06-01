/* =================================================================
 * IB CLINIC — FONTE ÚNICA DE CONTEÚDO
 * -----------------------------------------------------------------
 * Edite ESTE arquivo para atualizar textos, contatos, serviços,
 * horários, FAQ, etc. Não é preciso mexer em nenhum componente.
 *
 * Itens marcados com [PENDENTE] precisam ser revisados/preenchidos.
 * ================================================================= */

/* ---------- TIPOS ---------- */

export type Servico = {
  id: number;
  slug: string;
  nome: string;
  categoria: "Facial" | "Corporal" | "Facial e Corporal";
  resumoCurto: string;
  descricaoCompleta: string;
  objetivo: string;
  beneficios: string;
  indicacao: string;
  duracao: string;
  sessoes: string;
  observacoes?: string;
  destaqueNaHome: boolean;
  ordem: number;
  imagemPrincipal: string;
  imagemAlt: string;
  /** Quando true, a imagem é um placeholder a substituir por foto própria do procedimento. */
  imagemPlaceholder?: boolean;
  galeria?: { src: string; alt: string }[];
};

export type FaqItem = { pergunta: string; resposta: string };
export type Depoimento = { texto: string; autor: string };

/* ---------- IDENTIDADE / GERAL ---------- */

export const site = {
  nome: "IB Clinic",
  slogan: "Beleza Integrada",
  frasePrincipal: "Estética, saúde e autoestima em conexão",
  cidade: "Jundiaí",
  // Trocar quando o domínio final estiver definido:
  url: "https://ib-clinic.vercel.app", // [PENDENTE] domínio final
  logo: "/images/logo/ib-clinic-logo.png",
  profissional: {
    nomeExibicao: "Dra. Isabela Testoni",
    nomeCompleto: "Isabela Testoni Isola",
    profissao: "Farmacêutica Esteta",
    registro: "CRF 122725",
    formacao: "Bacharel em Farmácia",
    especializacao: "Pós-graduação em Estética Avançada",
    areas: "Estética facial e corporal",
    retrato: "/images/profissional/isabela-testoni-retrato.jpg",
    foto: "/images/profissional/isabela-testoni-corpo.jpg",
  },
};

/* ---------- CONTATO ---------- */

export const contato = {
  // WhatsApp apenas com dígitos (DDI + DDD + número)
  whatsappNumero: "5511975531603",
  whatsappLinkOficial: "https://wa.me/message/5XIMWG2EBEA3A1",
  // Mensagem padrão usada quando não há contexto específico:
  mensagemPadrao:
    "Olá! Conheci a clínica pelo site e gostaria de agendar uma avaliação.",
  // Modelo para páginas de serviço. {servico} é substituído pelo nome.
  mensagemServico:
    "Olá! Conheci a clínica pelo site e gostaria de saber mais sobre {servico}.",
  instagramUsuario: "ib.clinic_",
  instagramUrl: "https://www.instagram.com/ib.clinic_",
  email: "ib.estetica@hotmail.com",
  endereco: {
    rua: "Rua Anchieta, 204",
    bairro: "Vila Boaventura",
    cidade: "Jundiaí",
    estado: "SP",
    cep: "13201-804",
    completo: "Rua Anchieta, 204 — Vila Boaventura, Jundiaí - SP, 13201-804",
  },
  // Link de rota (abre o Google Maps com o endereço pesquisado):
  mapsRota:
    "https://www.google.com/maps/search/?api=1&query=IB+Clinic+Rua+Anchieta+204+Vila+Boaventura+Jundia%C3%AD",
  // Embed do mapa via iframe (gratuito, sem API):
  mapsEmbed:
    "https://www.google.com/maps?q=Rua%20Anchieta%2C%20204%20-%20Vila%20Boaventura%2C%20Jundia%C3%AD%20-%20SP%2C%2013201-804&output=embed",
  perfilGoogle: "https://share.google/ke84A9JjOZCX7qOy7",
  estacionamento: true,
  somenteAgendamento: true,
};

export const horarios = {
  resumo: "Segunda a Sábado, das 8h às 20h",
  itens: [
    { dia: "Segunda a Sexta", horario: "08h às 20h" },
    { dia: "Sábado", horario: "08h às 20h" },
    { dia: "Domingo", horario: "Fechado" },
  ],
  observacao: "Atendimento somente com agendamento prévio.",
};

/* ---------- TEXTOS INSTITUCIONAIS ---------- */

export const sobre = {
  heroTitulo: site.frasePrincipal,
  heroSubtitulo:
    "Um espaço de estética em Jundiaí dedicado ao cuidado integrado da sua beleza, com atendimento personalizado e resultados naturais.",
  // Imagem de fundo do banner principal (full-screen, estilo editorial).
  // [SUBSTITUIR] pela foto editorial enviada — salve em public/images/hero/ com este nome.
  heroImagem: "/images/hero/hero-banner.jpg",
  heroImagemAlt: "Detalhe editorial de pele e lábios — IB Clinic",
  quemSomos:
    "A IB Clinic é um espaço criado para quem acredita que o autocuidado vai muito além da estética. Nascemos com o propósito de oferecer uma abordagem integrada da beleza, unindo ciência, tecnologia e cuidado humano para proporcionar resultados naturais e experiências memoráveis.",
  quemSomos2:
    "Aqui, cada paciente é única. Por isso, valorizamos o atendimento próximo, a escuta atenta e a construção de planos personalizados que respeitam as necessidades, objetivos e individualidade de cada pessoa.",
  quemSomos3:
    "Mais do que uma clínica, somos um convite para que você reserve um momento para si, cuide da sua autoestima e descubra sua melhor versão.",
  proposta:
    "Nossa missão é proporcionar resultados naturais e personalizados por meio da integração entre ciência, tecnologia e cuidado humano. Cada atendimento é pensado para oferecer uma experiência acolhedora, tranquila e exclusiva.",
  experiencia:
    "Criamos um ambiente acolhedor, elegante e confortável, onde cada detalhe foi pensado para proporcionar uma experiência única, desde o primeiro atendimento até a conquista dos resultados.",
  apresentacaoProfissional:
    "Farmacêutica Esteta, a Dra. Isabela Testoni une conhecimento técnico e um olhar humano para oferecer um atendimento individualizado, do diagnóstico ao acompanhamento dos resultados, sempre respeitando a harmonia natural de cada paciente.",
};

export const diferenciaisClinica = [
  "Ambiente elegante e acolhedor, pensado para o seu bem-estar.",
  "Experiência diferenciada, com atenção aos detalhes e foco no conforto.",
  "Estrutura moderna e equipada para tratamentos com segurança e qualidade.",
  "Protocolos personalizados de acordo com os objetivos de cada paciente.",
  "Integração entre ciência, tecnologia e cuidado humano.",
  "Cada visita é um momento de autocuidado e renovação.",
];

export const diferenciaisAtendimento = [
  "Atendimento individualizado e personalizado para cada paciente.",
  "Avaliação completa, considerando queixas, hábitos, estilo de vida e objetivos.",
  "Planos de tratamento integrados, combinando procedimentos e orientações.",
  "Acompanhamento próximo durante toda a jornada.",
  "Foco em resultados naturais, respeitando a harmonia facial e corporal.",
  "Atendimento humanizado, baseado em escuta, acolhimento e transparência.",
];

/* ---------- SERVIÇOS ---------- */

export const servicos: Servico[] = [
  {
    id: 1,
    slug: "toxina-botulinica",
    nome: "Toxina Botulínica (Botox)",
    categoria: "Facial",
    resumoCurto: "Suaviza rugas e linhas de expressão de forma natural.",
    descricaoCompleta:
      "Procedimento que utiliza toxina botulínica para reduzir a contração muscular responsável pelas rugas dinâmicas, promovendo um aspecto mais leve, descansado e rejuvenescido.",
    objetivo: "Prevenção e suavização de rugas e linhas de expressão.",
    beneficios:
      "Aspecto mais jovem, prevenção do envelhecimento, suavização de rugas e expressão mais leve.",
    indicacao:
      "Homens e mulheres que desejam prevenir ou tratar rugas dinâmicas.",
    duracao: "60 minutos",
    sessoes:
      "Sessão única com manutenção periódica (geralmente entre 4 e 6 meses).",
    observacoes: "Procedimento mais procurado para rejuvenescimento facial.",
    destaqueNaHome: true,
    ordem: 1,
    imagemPrincipal: "/images/servicos/botox.jpg",
    imagemAlt: "Resultado de aplicação de toxina botulínica na região da testa",
    galeria: [
      { src: "/images/antes-e-depois/botox-testa.jpg", alt: "Antes e depois de toxina botulínica na testa" },
      { src: "/images/antes-e-depois/botox-testa-2.jpg", alt: "Antes e depois de toxina botulínica na testa" },
      { src: "/images/antes-e-depois/botox-olhos.jpg", alt: "Antes e depois de toxina botulínica na região dos olhos" },
      { src: "/images/antes-e-depois/botox-olhos-2.jpg", alt: "Antes e depois de toxina botulínica na região dos olhos" },
      { src: "/images/antes-e-depois/botox-glabela.jpg", alt: "Antes e depois de toxina botulínica na glabela" },
      { src: "/images/antes-e-depois/botox-glabela-2.jpg", alt: "Antes e depois de toxina botulínica na glabela" },
    ],
  },
  {
    id: 2,
    slug: "bioestimulador-de-colageno",
    nome: "Bioestimulador de Colágeno",
    categoria: "Facial e Corporal",
    resumoCurto:
      "Estimula a produção natural de colágeno e melhora a firmeza da pele.",
    descricaoCompleta:
      "Tratamento realizado com substâncias bioestimuladoras que ativam a produção natural de colágeno, promovendo melhora gradual da firmeza, sustentação e qualidade da pele.",
    objetivo: "Tratar flacidez e estimular colágeno.",
    beneficios:
      "Melhora da firmeza, sustentação, textura e qualidade da pele.",
    indicacao:
      "Pacientes com flacidez facial ou corporal e sinais de envelhecimento.",
    duracao: "60 minutos",
    sessoes:
      "Sessão única com manutenção periódica (variável conforme avaliação).",
    observacoes: "Resultados progressivos e naturais ao longo dos meses.",
    destaqueNaHome: true,
    ordem: 2,
    imagemPrincipal: "/images/servicos/bioestimulador.jpg",
    imagemAlt: "Produtos e ambiente de atendimento da IB Clinic",
    imagemPlaceholder: true,
  },
  {
    id: 3,
    slug: "preenchimento-labial",
    nome: "Preenchimento Labial",
    categoria: "Facial",
    resumoCurto: "Realça a beleza dos lábios com naturalidade e harmonia.",
    descricaoCompleta:
      "Procedimento realizado com ácido hialurônico para definir contorno, melhorar proporções, hidratar profundamente e proporcionar volume de forma personalizada.",
    objetivo: "Valorizar e harmonizar os lábios.",
    beneficios:
      "Hidratação, definição do contorno, correção de assimetrias e aumento de volume.",
    indicacao:
      "Pessoas que desejam lábios mais definidos, hidratados ou volumosos.",
    duracao: "60 minutos",
    sessoes:
      "Sessão única com manutenção periódica (variável conforme avaliação).",
    observacoes:
      "Resultado personalizado respeitando a anatomia de cada paciente.",
    destaqueNaHome: true,
    ordem: 3,
    imagemPrincipal: "/images/servicos/preenchimento-labial.jpg",
    imagemAlt: "Antes e depois de preenchimento labial",
    galeria: [
      { src: "/images/antes-e-depois/preenchimento-labial.jpg", alt: "Antes e depois de preenchimento labial" },
      { src: "/images/antes-e-depois/preenchimento-labial-2.jpg", alt: "Antes e depois de preenchimento labial" },
    ],
  },
  {
    id: 4,
    slug: "preenchimentos-faciais",
    nome: "Preenchimentos Faciais (Perfiloplastia)",
    categoria: "Facial",
    resumoCurto: "Harmoniza os traços faciais e melhora o equilíbrio do perfil.",
    descricaoCompleta:
      "Conjunto de técnicas com ácido hialurônico para equilibrar proporções faciais e valorizar regiões como nariz, queixo, mandíbula e malar.",
    objetivo: "Harmonização e equilíbrio facial.",
    beneficios:
      "Melhora do perfil facial, definição dos contornos e aumento da autoestima.",
    indicacao:
      "Pacientes que desejam melhorar proporções e contornos faciais.",
    duracao: "60 a 90 minutos",
    sessoes:
      "Sessão única com manutenção periódica (variável conforme avaliação).",
    observacoes: "Planejamento totalmente individualizado.",
    destaqueNaHome: true,
    ordem: 4,
    imagemPrincipal: "/images/servicos/perfiloplastia.jpg",
    imagemAlt: "Antes e depois de preenchimento facial no queixo",
    galeria: [
      { src: "/images/antes-e-depois/perfiloplastia-nariz.jpg", alt: "Antes e depois de perfiloplastia no nariz" },
      { src: "/images/antes-e-depois/perfiloplastia-queixo.jpg", alt: "Antes e depois de preenchimento no queixo" },
      { src: "/images/antes-e-depois/perfiloplastia-maxilar.jpg", alt: "Antes e depois de definição do contorno mandibular" },
    ],
  },
  {
    id: 5,
    slug: "harmonizacao-glutea",
    nome: "Harmonização Glútea",
    categoria: "Corporal",
    resumoCurto: "Melhora o contorno e a projeção dos glúteos sem cirurgia.",
    descricaoCompleta:
      "Procedimento que utiliza técnicas injetáveis para promover melhora do formato, volume, contorno e qualidade da pele da região glútea.",
    objetivo: "Melhorar o contorno e a projeção dos glúteos.",
    beneficios: "Mais firmeza, volume, sustentação e harmonização corporal.",
    indicacao:
      "Pacientes que desejam valorizar os glúteos sem intervenção cirúrgica.",
    duracao: "60 a 90 minutos",
    sessoes:
      "Sessão única com manutenção periódica (variável conforme avaliação).",
    observacoes: "O protocolo varia conforme anatomia e objetivos do paciente.",
    destaqueNaHome: true,
    ordem: 5,
    imagemPrincipal: "/images/servicos/harmonizacao-glutea.jpg",
    imagemAlt: "Antes e depois de harmonização glútea",
    galeria: [
      { src: "/images/antes-e-depois/harmonizacao-glutea.jpg", alt: "Antes e depois de harmonização glútea" },
    ],
  },
  {
    id: 6,
    slug: "microagulhamento",
    nome: "Microagulhamento",
    categoria: "Facial",
    resumoCurto: "Estimula a renovação da pele e a produção de colágeno.",
    descricaoCompleta:
      "Técnica que utiliza microperfurações controladas para estimular a regeneração celular, melhorar a textura da pele e potencializar a absorção de ativos.",
    objetivo:
      "Tratar cicatrizes, manchas, poros dilatados e sinais de envelhecimento cutâneo.",
    beneficios:
      "Melhora da textura, redução de cicatrizes de acne, poros dilatados, manchas e linhas finas.",
    indicacao: "Pacientes que desejam melhorar a qualidade da pele.",
    duracao: "60 minutos",
    sessoes: "3 a 6 sessões.",
    observacoes:
      "Pode ser associado ao drug delivery para potencializar os resultados.",
    destaqueNaHome: false,
    ordem: 6,
    imagemPrincipal: "/images/servicos/microagulhamento.jpg",
    imagemAlt: "Produto utilizado em procedimentos na IB Clinic",
    imagemPlaceholder: true,
  },
];

/* ---------- GALERIA DO ESPAÇO ---------- */

export const galeriaEspaco: { src: string; alt: string }[] = [
  { src: "/images/ambiente/porta-entrada.jpg", alt: "Entrada da IB Clinic com placa dourada" },
  { src: "/images/ambiente/recepcao-detalhe.jpg", alt: "Detalhe decorativo da recepção da IB Clinic" },
  { src: "/images/ambiente/consultorio-01.jpg", alt: "Consultório da IB Clinic" },
  { src: "/images/ambiente/consultorio-02.jpg", alt: "Consultório com mesa de atendimento" },
  { src: "/images/ambiente/atendimento.jpg", alt: "Dra. Isabela Testoni atendendo uma paciente" },
];

/* ---------- ANTES E DEPOIS (autorizados) ---------- */

export const antesEDepois = {
  ativo: true, // defina false para ocultar a seção
  titulo: "Resultados",
  itens: [
    { src: "/images/antes-e-depois/botox-testa.jpg", alt: "Antes e depois de toxina botulínica na testa" },
    { src: "/images/antes-e-depois/preenchimento-labial.jpg", alt: "Antes e depois de preenchimento labial" },
    { src: "/images/antes-e-depois/perfiloplastia-queixo.jpg", alt: "Antes e depois de preenchimento no queixo" },
    { src: "/images/antes-e-depois/perfiloplastia-nariz.jpg", alt: "Antes e depois de perfiloplastia no nariz" },
    { src: "/images/antes-e-depois/botox-glabela.jpg", alt: "Antes e depois de toxina botulínica na glabela" },
    { src: "/images/antes-e-depois/botox-olhos.jpg", alt: "Antes e depois de toxina botulínica na região dos olhos" },
  ],
};

/* ---------- AVALIAÇÕES DO GOOGLE ---------- */

export const avaliacoes = {
  ativo: true,
  eyebrow: "Avaliações",
  titulo: "Avalie a sua experiência",
  // Texto da chamada para deixar avaliação:
  chamada:
    "Seu feedback é importante para a IB Clinic. Poste uma avaliação no nosso perfil do Google.",
  // Link oficial de avaliação do Perfil da Empresa no Google:
  reviewUrl: "https://g.page/r/Cd6w35E1ljxzEBI/review",
  textoBotao: "Avaliar no Google",
  /* Observação: exibir AUTOMATICAMENTE as avaliações já publicadas no Google
     exige a Google Places API (com custo/limite) ou um widget externo.
     Para custo zero, mantemos o botão que leva direto ao fluxo padrão de
     avaliação do Google. As avaliações abaixo podem ser preenchidas
     manualmente quando você quiser destacar algumas (texto autorizado). */
  destaques: [] as Depoimento[],
};

/* ---------- DEPOIMENTOS (2ª etapa) ---------- */

export const depoimentos = {
  ativo: false, // ative quando houver depoimentos autorizados
  itens: [] as Depoimento[],
};

/* ---------- FAQ ---------- */

export const faq: FaqItem[] = [
  {
    pergunta: "Como faço para agendar uma consulta?",
    resposta:
      "Você pode agendar seu atendimento por meio do WhatsApp, Instagram ou pelos canais de contato disponíveis no site.",
  },
  {
    pergunta:
      "Tenho receio de fazer procedimentos estéticos. Posso agendar apenas para tirar dúvidas?",
    resposta:
      "Claro! Nosso objetivo é que você se sinta segura e bem informada. A consulta de avaliação é um momento para conversar, esclarecer dúvidas e entender as possibilidades de tratamento, sem qualquer obrigação de realizar procedimentos.",
  },
  {
    pergunta: "Preciso passar por uma avaliação antes de realizar um procedimento?",
    resposta:
      "Sim. Para que sua experiência seja realmente segura e personalizada, todo atendimento começa com uma avaliação. Nesse momento realizamos uma análise completa do seu caso, o que nos permite indicar o melhor caminho a seguir, respeitando suas necessidades e evitando procedimentos desnecessários.",
  },
  {
    pergunta: "Quanto tempo dura a consulta de avaliação?",
    resposta:
      "A avaliação costuma durar entre 40 e 60 minutos, dependendo da complexidade do caso.",
  },
  {
    pergunta: "Como saber qual procedimento é ideal para mim?",
    resposta:
      "Durante a avaliação, analisamos suas queixas, objetivos e características individuais para elaborar um plano de tratamento personalizado.",
  },
  {
    pergunta: "Nunca fiz nenhum procedimento estético. Por onde devo começar?",
    resposta:
      "Não é necessário saber exatamente qual tratamento você precisa antes de agendar. Durante a avaliação, conversaremos sobre suas queixas, expectativas e objetivos para construir um plano personalizado e adequado ao seu momento.",
  },
  {
    pergunta: "Tenho medo de ficar com um resultado artificial. Como vocês trabalham?",
    resposta:
      "Nossa prioridade é valorizar a sua beleza natural. Cada tratamento é planejado de forma individualizada, respeitando suas características e buscando resultados harmoniosos, equilibrados e compatíveis com a sua identidade.",
  },
  {
    pergunta:
      "Não sei se este é o momento certo para investir em mim. Vale a pena agendar uma avaliação?",
    resposta:
      "Sim. Muitas vezes, a avaliação é o primeiro passo para entender suas possibilidades e esclarecer dúvidas. Mesmo que você ainda não tenha decidido realizar um tratamento, esse momento permite conhecer melhor sua pele, suas necessidades e as opções disponíveis para alcançar seus objetivos.",
  },
];

/* ---------- NAVEGAÇÃO ---------- */

export const navLinks = [
  { label: "Início", href: "/" },
  { label: "Serviços", href: "/servicos" },
  { label: "Sobre", href: "/sobre" },
  { label: "Espaço", href: "/#nosso-espaco" },
  { label: "Contato", href: "/#contato" },
];

// Links usados apenas no rodapé (páginas completas, quando existirem)
export const footerLinks = [
  { label: "Início", href: "/" },
  { label: "Serviços", href: "/servicos" },
  { label: "Sobre", href: "/sobre" },
  { label: "Espaço", href: "/#nosso-espaco" },
  { label: "Contato", href: "/#contato" },
  { label: "Política de privacidade", href: "/politica-de-privacidade" },
];

/* ---------- SEO ---------- */

export const seo = {
  titlePadrao: "IB Clinic — Estética em Jundiaí | Beleza Integrada",
  descricaoPadrao:
    "Clínica de estética em Jundiaí com atendimento personalizado da Dra. Isabela Testoni. Toxina botulínica, preenchimentos, bioestimulador, harmonização e mais. Agende pelo WhatsApp.",
  ogImage: "/images/ambiente/sala-principal.jpg",
  termosLocais: [
    "estética em Jundiaí",
    "clínica de estética Jundiaí",
    "harmonização facial Jundiaí",
    "Vila Boaventura",
  ],
};
