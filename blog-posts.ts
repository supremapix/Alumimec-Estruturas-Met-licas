/**
 * Artigos do blog Alumimec.
 *
 * FONTE DE VERDADE: todos os fatos abaixo foram lidos do próprio site/repositório
 * (constants.ts, service-content.ts, páginas publicadas). Nada foi inventado:
 * sem preços, sem prazos fechados, sem promessas de aprovação.
 */

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogSection {
  title: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  /** Data de publicação, ISO (AAAA-MM-DD). */
  date: string;
  image: string;
  imageAlt: string;
  intro: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
  related: Array<{ name: string; url: string }>;
}

export const blogPath = (slug: string) => `/blog/${slug}`;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "cobertura-para-garagem-de-condominio",
    title:
      "Cobertura para garagem de condomínio: como proteger as vagas com estrutura metálica",
    description:
      "Cobertura metálica para garagem de condomínio em Curitiba e região: materiais, estrutura, como funciona o orçamento e o atendimento da Alumimec.",
    date: "2026-12-04",
    image: "/cobertura-garagem-condominio.svg",
    imageAlt:
      "Cobertura metálica sobre vagas de garagem de condomínio, com estrutura em aço — Alumimec, (41) 99631-5885",
    intro:
      "A garagem descoberta é um dos pontos que mais geram reclamação em condomínios: sol forte, chuva, granizo e folhas caindo sobre os carros todos os dias. A cobertura metálica resolve isso com uma estrutura própria para vãos de estacionamento, instalada sobre as vagas sem fechar o ambiente. Neste artigo, explicamos como funciona a cobertura para garagem de condomínio, quais materiais são usados e como a Alumimec conduz o projeto em Curitiba e região.",
    sections: [
      {
        title: "Por que cobrir a garagem do condomínio",
        paragraphs: [
          "Carros expostos ao sol e à chuva todos os dias envelhecem mais rápido: a pintura desbota, os plásticos e borrachas ressecam e a limpeza precisa ser mais frequente. Em dias de granizo, o prejuízo pode ser ainda maior. A cobertura protege as vagas e dá mais conforto a quem usa a garagem todos os dias, inclusive para embarcar e desembarcar sem se molhar.",
          "Para o condomínio, a cobertura também organiza o estacionamento: as vagas ficam delimitadas pela estrutura, o pátio ganha uma referência visual e o conjunto passa uma impressão de cuidado. É uma melhoria visível, que moradores e visitantes percebem logo na chegada.",
        ],
      },
      {
        title: "Como é a estrutura metálica da cobertura",
        paragraphs: [
          "A cobertura é formada por pilares e vigas em aço, com telhas metálicas sobre a estrutura. Os vãos livres entre os pilares são planejados para não atrapalhar a manobra dos carros nem o acesso às vagas. O projeto define as medidas, os materiais e a forma de fixação de acordo com o local: tamanho do pátio, número de vagas, inclinação do terreno e sentido do vento e da chuva.",
          "A Alumimec trabalha com projeto, fabricação e montagem, com equipe 100% própria e sem terceirização. São mais de 25 anos de experiência, mais de 200 projetos entregues e mais de 500 estruturas, com garantia de 5 anos. A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e nos municípios da região metropolitana em raio de até 80 km.",
        ],
      },
      {
        title: "Telha de aço, alumínio ou policarbonato: qual usar",
        paragraphs: [
          "A Alumimec trabalha com coberturas em telhas de aço, alumínio e policarbonato, e os materiais são definidos conforme o projeto. A telha metálica é a escolha mais comum para garagens: cobre grandes vãos, tem boa durabilidade e baixa manutenção. O policarbonato deixa passar luz natural e é uma opção para áreas de lazer e espaços onde a claridade faz diferença — a própria Alumimec destaca a cobertura de policarbonato como uma boa escolha para áreas de lazer.",
          "A definição do material acontece na avaliação do projeto, quando são considerados o tamanho da cobertura, a estrutura existente no local, a incidência de sol e chuva e o resultado que o condomínio espera. Não existe um material único certo para todos os casos: o correto é o que atende às medidas e às condições daquela garagem.",
        ],
      },
      {
        title: "Como funciona o orçamento",
        paragraphs: [
          "O primeiro passo é a conversa inicial: o síndico ou a administradora envia o endereço do condomínio, fotos do local e os dados disponíveis — número de vagas, medidas aproximadas do pátio e o que precisa ser coberto. Medidas aproximadas ajudam na conversa inicial. Materiais, custos e prazo dependem da avaliação e da proposta, que são definidos após a visita e a análise do projeto.",
          "Depois da avaliação, a Alumimec apresenta a proposta com o escopo do projeto. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. O atendimento é de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
      {
        title: "Atendimento em Curitiba e região",
        paragraphs: [
          "A Alumimec atende Curitiba e os municípios da região metropolitana, em raio de até 80 km da sede, por deslocamento ao local da obra. Para consultar a disponibilidade para o seu condomínio, basta enviar o endereço e as características do local: a equipe avalia o projeto, o acesso e o agendamento.",
        ],
      },
    ],
    faqs: [
      {
        question: "A cobertura para garagem de condomínio precisa de projeto?",
        answer:
          "Sim. O projeto define as medidas, os materiais e a estrutura da cobertura de acordo com o local. A necessidade de projeto e aprovação faz parte do atendimento: a Alumimec trabalha com projeto, fabricação e montagem, e avalia cada caso antes de apresentar a proposta.",
      },
      {
        question: "Quanto tempo leva para instalar a cobertura da garagem?",
        answer:
          "O prazo depende do tamanho da cobertura e da complexidade do projeto, e é informado na proposta após a avaliação do local. Envie o endereço, fotos e as medidas aproximadas do pátio para iniciar a conversa.",
      },
      {
        question: "Qual é a garantia da cobertura metálica?",
        answer:
          "A Alumimec oferece garantia de 5 anos, com equipe 100% própria e sem terceirização.",
      },
      {
        question: "A Alumimec atende o meu condomínio?",
        answer:
          "A Alumimec atende Curitiba e os municípios da região metropolitana, em raio de até 80 km, por deslocamento ao local da obra. Envie o endereço do condomínio para consultar a disponibilidade.",
      },
    ],
    related: [
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      { name: "Cobertura para garagem", url: "/aplicacoes/cobertura-para-garagem" },
      { name: "Cobertura para estacionamentos", url: "/aplicacoes/cobertura-de-estacionamentos" },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
];
