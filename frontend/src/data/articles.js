const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`;

export const CATEGORIES = [
  { slug: "marcas", label: "Marcas", line: "Identidade, design e as histórias por trás das marcas que movem a tecnologia." },
  { slug: "negocios", label: "Negócios", line: "Estratégia, gestão e as empresas que estão reinventando como se trabalha." },
  { slug: "mercado", label: "Mercado", line: "Dados, consumo e as forças que definem o próximo ciclo da economia digital." },
];

export const categoryLabel = (slug) => CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

export const ARTICLES = [
  {
    slug: "marcas-que-pensam-ia-nova-identidade-visual",
    category: "marcas",
    lead: true,
    lines: ["Marcas que pensam:", "a IA virou a nova", "identidade visual."],
    title: "Marcas que pensam: a IA virou a nova identidade visual",
    subtitle: "Algoritmos generativos já redesenham logos, vozes e experiências em tempo real.",
    image: img("1734597949889-f8e2ec87c8ea"),
    author: "Redação Bwe de Marcas",
    date: "04 dez 2026",
    read: "6 min",
    body: [
      "Durante décadas, uma marca era um conjunto fixo de regras: um logotipo, uma paleta, uma tipografia e um manual que ninguém ousava contrariar. Esse modelo está ruindo. Com modelos generativos acessíveis, a identidade visual deixa de ser um arquivo e passa a ser um sistema vivo, que responde ao contexto de quem a vê.",
      "Na prática, isso significa embalagens que mudam conforme a região, interfaces que ajustam o tom de voz ao horário do dia e campanhas que se reescrevem a cada interação. O papel do designer migra da execução para a curadoria: definir limites, intenções e o que nunca pode mudar.",
      "Para as empresas, o desafio é preservar o reconhecimento sem engessar a criatividade. As marcas que estão acertando tratam a IA como colaboradora, não como atalho — e investem tanto em governança quanto em estética.",
      "O resultado é uma nova gramática visual, mais fluida e pessoal. E, como toda mudança de linguagem, ela exige que as marcas reaprendam a falar.",
    ],
    quote: "A identidade deixa de ser um arquivo e passa a ser um sistema vivo.",
  },
  {
    slug: "luxo-digital-vitrines-3d",
    category: "marcas",
    title: "Luxo digital: perfumarias apostam em vitrines 3D para vender fragrâncias pela tela",
    subtitle: "Renderizações hiper-realistas substituem a prova física na jornada de compra.",
    image: img("1760860992203-85ca32536788"),
    author: "Redação Bwe de Marcas",
    date: "03 dez 2026",
    read: "4 min",
    body: [
      "Como vender um cheiro em uma tela? A pergunta, antes retórica, virou briefing. Marcas de perfumaria estão investindo em vitrines tridimensionais, iluminação cinematográfica e narrativas sensoriais para traduzir fragrâncias em imagem.",
      "O movimento acompanha a mudança no comportamento do consumidor, que pesquisa, compara e decide cada vez mais no celular. A embalagem vira protagonista, e cada reflexo de luz carrega uma promessa.",
      "Especialistas apontam que o desafio não é apenas técnico: é preciso coerência entre o que se vê na tela e o que se sente ao abrir o frasco.",
    ],
    quote: "A embalagem vira protagonista, e cada reflexo de luz carrega uma promessa.",
  },
  {
    slug: "startups-ia-estudios-hibridos",
    category: "negocios",
    title: "Por que startups de IA estão trocando escritórios por estúdios híbridos",
    subtitle: "Espaços menores, mais flexíveis e pensados para colaboração intensa.",
    image: img("1556761175-4b46a572b786"),
    author: "Redação Bwe de Marcas",
    date: "02 dez 2026",
    read: "5 min",
    body: [
      "O escritório tradicional, com fileiras de mesas e salas de reunião subutilizadas, perde espaço entre as empresas de tecnologia. Em seu lugar surgem estúdios híbridos: ambientes compactos, equipados para sessões de criação e desmontáveis conforme o projeto.",
      "A lógica é simples. Com times distribuídos e ferramentas de IA cuidando de tarefas operacionais, o encontro presencial precisa valer a viagem. O espaço físico passa a servir à colaboração, não à presença.",
      "Para os fundadores, a mudança também é financeira: menos metros quadrados, mais investimento em produto.",
    ],
    quote: "O encontro presencial precisa valer a viagem.",
  },
  {
    slug: "dados-tempo-real-varejo-precificacao",
    category: "mercado",
    title: "Dados em tempo real redefinem como o varejo precifica seus produtos",
    subtitle: "Preço dinâmico deixa os aplicativos de viagem e chega à prateleira.",
    image: img("1651341050677-24dba59ce0fd"),
    author: "Redação Bwe de Marcas",
    date: "01 dez 2026",
    read: "5 min",
    body: [
      "O preço que muda ao longo do dia já era familiar para quem compra passagens ou pede um carro por aplicativo. Agora, a mesma lógica chega ao varejo, impulsionada por etiquetas eletrônicas e modelos que leem demanda, estoque e concorrência em tempo real.",
      "A promessa é de eficiência: menos desperdício, margens mais saudáveis e promoções mais certeiras. O risco é a confiança do consumidor, que precisa entender — e aceitar — as regras do jogo.",
      "Transparência, dizem analistas, será o diferencial competitivo das redes que adotarem a prática.",
    ],
    quote: "Transparência será o diferencial competitivo.",
  },
  {
    slug: "estudios-design-laboratorios-produto",
    category: "marcas",
    title: "Estúdios de design viram laboratórios de produto para marcas de tecnologia",
    subtitle: "A fronteira entre agência e engenharia nunca foi tão fina.",
    image: img("1786325492193-bb05874e01b9"),
    author: "Redação Bwe de Marcas",
    date: "30 nov 2026",
    read: "4 min",
    body: [
      "Os estúdios que antes entregavam apenas identidade visual agora prototipam interfaces, testam hardware e escrevem código. A transformação responde a um mercado que quer menos apresentações e mais protótipos funcionando.",
      "Essa convergência muda a forma de contratar: em vez de projetos fechados, marcas buscam parceiros contínuos, capazes de evoluir o produto junto com a marca.",
      "Para os criativos, o novo cenário exige repertório técnico — e abre espaço para um design mais honesto, testado no uso real.",
    ],
    quote: "Menos apresentações, mais protótipos funcionando.",
  },
  {
    slug: "empresas-aumentadas-por-agentes",
    category: "negocios",
    title: "Times menores, impacto maior: a era das empresas aumentadas por agentes",
    subtitle: "Agentes de IA assumem fluxos inteiros e redesenham o organograma.",
    image: img("1531973576160-7125cd663d86"),
    author: "Redação Bwe de Marcas",
    date: "28 nov 2026",
    read: "6 min",
    body: [
      "Agentes de inteligência artificial deixaram de ser assistentes para se tornarem operadores: respondem clientes, conciliam finanças e organizam a agenda comercial sem intervenção constante.",
      "O efeito aparece no organograma. Equipes enxutas passam a coordenar sistemas, e a habilidade mais valorizada vira a capacidade de desenhar processos e julgar resultados.",
      "Especialistas alertam que a automação sem estratégia apenas acelera o caos. O ganho real vem de saber o que automatizar — e o que manter humano.",
    ],
    quote: "O ganho real vem de saber o que automatizar — e o que manter humano.",
  },
  {
    slug: "apps-financas-investidor-iniciante",
    category: "mercado",
    title: "Finanças no bolso: apps disputam a atenção do investidor iniciante",
    subtitle: "Interfaces simples e linguagem direta viram armas na briga por usuários.",
    image: img("1707761918029-1295034aa31e"),
    author: "Redação Bwe de Marcas",
    date: "26 nov 2026",
    read: "4 min",
    body: [
      "Nunca foi tão fácil começar a investir — e nunca houve tantas opções disputando o primeiro real do brasileiro. Os aplicativos financeiros apostam em design limpo, educação embutida e linguagem sem jargão para conquistar quem está começando.",
      "A corrida pela simplicidade, porém, traz um dilema: como facilitar sem simplificar demais os riscos? As marcas que equilibram clareza e responsabilidade tendem a reter melhor seus usuários.",
      "No fim, a confiança continua sendo o ativo mais valioso do setor.",
    ],
    quote: "A confiança continua sendo o ativo mais valioso do setor.",
  },
];

const MONTHS = { jan: "01", fev: "02", mar: "03", abr: "04", mai: "05", jun: "06", jul: "07", ago: "08", set: "09", out: "10", nov: "11", dez: "12" };
export const isoDate = (d) => {
  const [day, mon, year] = d.split(" ");
  return `${year}-${MONTHS[mon]}-${day}`;
};
export const shareImage = (url) => url.replace("w=1800", "w=1200&h=630");

export const LEAD = ARTICLES.find((a) => a.lead);
export const LATEST = ARTICLES.filter((a) => !a.lead).slice(0, 6);
export const findArticle = (slug) => ARTICLES.find((a) => a.slug === slug);
