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
      { name: "Policarbonato ou telha metálica", url: "/blog/policarbonato-ou-telha-metalica-qual-cobertura-escolher" },
      { name: "Cobertura para estacionamentos", url: "/aplicacoes/cobertura-de-estacionamentos" },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "policarbonato-ou-telha-metalica-qual-cobertura-escolher",
    title:
      "Policarbonato ou telha metálica: qual cobertura escolher para sua obra",
    description:
      "Policarbonato ou telha metálica: compare luz natural, vãos, manutenção e usos — garagem, estacionamento e área de lazer — com a Alumimec em Curitiba e região.",
    date: "2026-12-05",
    image: "/policarbonato-x-telha-metalica.svg",
    imageAlt:
      "Cobertura metálica dividida entre policarbonato e telha metálica sobre garagem e área de lazer — Alumimec, (41) 99631-5885",
    intro:
      "Quem planeja uma cobertura metálica logo se depara com a mesma dúvida: policarbonato ou telha metálica? Os dois materiais aparecem no catálogo da Alumimec — telhas de aço, alumínio e policarbonato — e a escolha certa depende do uso da área, da entrada de luz, do tamanho do vão e do resultado que você espera. Neste artigo, comparamos os dois materiais e mostramos em quais situações cada um funciona melhor, com exemplos de garagem, estacionamento e área de lazer em Curitiba e região.",
    sections: [
      {
        title: "O que muda entre policarbonato e telha metálica",
        paragraphs: [
          "A diferença mais visível é a luz: o policarbonato deixa passar luz natural, e a telha metálica fecha a cobertura. Na prática, isso muda o ambiente embaixo da estrutura — com policarbonato, o espaço fica claro durante o dia; com telha metálica, o ambiente fica sombreado. A própria Alumimec destaca a cobertura de policarbonato como uma boa escolha para áreas de lazer, justamente onde a claridade faz diferença.",
          "A telha metálica é a escolha mais comum para garagens e estacionamentos: cobre grandes vãos, tem boa durabilidade e baixa manutenção. Os vãos livres entre os pilares são planejados para não atrapalhar a manobra dos carros nem o acesso às vagas. Já o alumínio é outra opção de telha metálica do catálogo, e o catálogo original também cita telhas termoacústicas e telha sanduíche — a disponibilidade e a adequação de cada material ao projeto devem ser consultadas com a equipe.",
        ],
      },
      {
        title: "Quando o policarbonato é a melhor escolha",
        paragraphs: [
          "O policarbonato funciona bem em áreas de lazer, varandas e espaços de convivência, onde a luz natural valoriza o ambiente e a cobertura não precisa fechar completamente a claridade. É também uma opção para coberturas sobre áreas de uso diurno, em que passar o dia sob a estrutura com luz natural faz diferença.",
          "Antes de decidir, vale explicar como a área é usada: se fica aberta ou fechada, como recebe sol e chuva e quais atividades acontecem sob a cobertura. Se conforto térmico ou ruído forem preocupações, esses pontos entram na consulta sobre materiais — a presença de uma telha específica, isoladamente, não comprova o desempenho de todo o ambiente.",
        ],
      },
      {
        title: "Quando a telha metálica é a melhor escolha",
        paragraphs: [
          "A telha metálica é a opção mais indicada para garagens de condomínio e residenciais, estacionamentos e galpões: cobre grandes vãos com poucos apoios, protege os carros e os equipamentos do sol, da chuva e do granizo e pede pouca manutenção. Para o condomínio, a cobertura também organiza o estacionamento: as vagas ficam delimitadas pela estrutura e o pátio ganha uma referência visual.",
          "Em garagens, o projeto define as medidas, os materiais e a forma de fixação de acordo com o local: tamanho do pátio, número de vagas, inclinação do terreno e sentido do vento e da chuva. A Alumimec trabalha com projeto, fabricação e montagem, com equipe 100% própria e sem terceirização, mais de 25 anos de experiência, mais de 200 projetos entregues e mais de 500 estruturas, com garantia de 5 anos.",
        ],
      },
      {
        title: "E se a cobertura for uma substituição?",
        paragraphs: [
          "Quando já existe uma cobertura no local, a troca de material começa pela avaliação do que está instalado: informe o estado aparente da cobertura atual e se o imóvel permanecerá em uso. Retirada de materiais, proteção provisória e destinação de resíduos devem ter responsabilidades definidas, e as condições dos apoios existentes precisam de avaliação antes de decidir o reaproveitamento.",
          "Calhas, rufos, arremates e a ligação com construções existentes precisam ser considerados junto com a estrutura, seja qual for o material escolhido. Envie fotos dos encontros com paredes e coberturas vizinhas e peça que o tipo de telha, o acabamento e os componentes incluídos sejam descritos na proposta.",
        ],
      },
      {
        title: "Como decidir com a Alumimec",
        paragraphs: [
          "Não existe um material único certo para todos os casos: o correto é o que atende às medidas, ao uso e às condições daquele local. O primeiro passo é a conversa inicial, com o endereço, fotos do local e as medidas aproximadas da área. Materiais, custos e prazo dependem da avaliação e da proposta, definidos após a visita e a análise do projeto.",
          "A Alumimec atende Curitiba e os municípios da região metropolitana, em raio de até 80 km da sede, por deslocamento ao local da obra. A sede fica no bairro Afonso Pena, em São José dos Pinhais. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "Policarbonato ou telha metálica: qual dura mais?",
        answer:
          "A durabilidade depende do material, da instalação e da manutenção, e é definida para cada projeto na avaliação. A telha metálica é conhecida pela boa durabilidade e pela baixa manutenção em garagens e estacionamentos; o policarbonato é escolhido quando a entrada de luz natural é prioridade, como em áreas de lazer. Consulte a equipe sobre a adequação de cada material ao seu caso.",
      },
      {
        question: "A cobertura de policarbonato deixa passar chuva?",
        answer:
          "Não: a cobertura de policarbonato protege da chuva como a telha metálica; a diferença é que ela deixa passar luz natural. O que muda é o fechamento da claridade, não a proteção contra a água. Calhas, rufos e arremates precisam ser considerados junto com a estrutura em qualquer dos dois materiais.",
      },
      {
        question: "Posso misturar policarbonato e telha metálica na mesma cobertura?",
        answer:
          "A combinação de materiais depende do projeto: é possível prever trechos com policarbonato onde a luz natural interessa e trechos com telha metálica onde o sombreamento é melhor. Informe o uso de cada parte da área na consulta para que a equipe avalie a solução.",
      },
      {
        question: "Como peço um orçamento de cobertura metálica?",
        answer:
          "Envie o endereço, fotos do local e as medidas aproximadas da área pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      { name: "Cobertura para garagem de condomínio", url: "/blog/cobertura-para-garagem-de-condominio" },
      { name: "Cobertura para estacionamentos", url: "/aplicacoes/cobertura-de-estacionamentos" },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "estrutura-metalica-ou-alvenaria-qual-vale-mais-a-pena",
    title:
      "Estrutura metálica ou alvenaria: qual vale mais a pena para a sua obra",
    description:
      "Estrutura metálica ou alvenaria: compare vãos, montagem, usos e o que entra no custo — com a Alumimec em Curitiba e região metropolitana.",
    date: "2026-12-06",
    image: "/estrutura-metalica-x-alvenaria.svg",
    imageAlt:
      "Obra com estrutura metálica em aço ao lado de obra em alvenaria de tijolos — Alumimec, (41) 99631-5885",
    intro:
      "Quem planeja construir um galpão, ampliar a casa ou cobrir uma área logo se depara com a mesma dúvida: estrutura metálica ou alvenaria? As duas formas de construir atendem a obras em Curitiba e região, mas funcionam de jeitos diferentes — no projeto, na execução, nos vãos que permitem e no que entra no custo. Neste artigo, comparamos as duas opções e mostramos em quais situações cada uma funciona melhor, com exemplos de galpões, coberturas, mezaninos e estruturas residenciais.",
    sections: [
      {
        title: "O que muda entre estrutura metálica e alvenaria",
        paragraphs: [
          "Na estrutura metálica, o esqueleto da obra é formado por pilares e vigas em aço, fabricados sob medida e montados no local. Os vãos livres entre os pilares podem ser grandes, sem apoios intermediários, o que deixa o espaço interno mais livre para máquinas, estoque, veículos ou circulação. Na alvenaria, as paredes são levantadas com tijolos ou blocos e concreto, e a estrutura vai sendo construída no próprio canteiro, etapa por etapa.",
          "A Alumimec trabalha com projeto, fabricação e montagem de estruturas metálicas, com equipe 100% própria e sem terceirização. São mais de 25 anos de experiência, mais de 200 projetos entregues e mais de 500 estruturas, com garantia de 5 anos. A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e nos municípios da região metropolitana em raio de até 80 km.",
        ],
      },
      {
        title: "Quando a estrutura metálica é a melhor escolha",
        paragraphs: [
          "A estrutura metálica é a opção mais indicada para galpões industriais e comerciais, coberturas, mezaninos, escadas e portões: cobre grandes vãos com poucos apoios, organiza o espaço interno e atende obras em que a área livre faz diferença — um galpão de estoque, uma garagem de condomínio, um mezanino para ampliar a área útil ou uma cobertura de estacionamento.",
          "O processo também é diferente: depois do projeto, as peças são fabricadas e a montagem acontece no local, com a equipe própria da Alumimec. Para quem precisa ampliar uma construção existente, o aço permite criar mezaninos e coberturas sobre estruturas já em uso, desde que os apoios existentes sejam avaliados antes de decidir o reaproveitamento.",
        ],
      },
      {
        title: "Quando a alvenaria faz mais sentido",
        paragraphs: [
          "A alvenaria continua sendo a forma mais comum de levantar as paredes de uma casa: quartos, banheiros e áreas de convivência pedem fechamento, privacidade e acabamento que o tijolo resolve bem. Nesses casos, a escolha não precisa ser uma ou outra: a Alumimec atende estruturas residenciais que combinam as duas coisas — coberturas, pergolados e escadas em aço sobre uma construção em alvenaria.",
          "Em obras residenciais, o aço aparece onde o vão livre ou a leveza da estrutura fazem diferença: uma cobertura sobre a garagem, um pergolado na área de lazer, uma escada metálica interna. O projeto define o que é aço e o que é alvenaria em cada parte da obra, de acordo com o uso, as medidas e as condições do local.",
        ],
      },
      {
        title: "E o custo? O que entra na comparação",
        paragraphs: [
          "Não dá para dizer que uma opção é sempre mais barata que a outra sem olhar o projeto: o custo depende das medidas, dos materiais, do acesso ao local, da logística e do acabamento. Por isso a comparação certa não é pelo preço por metro quadrado isolado, e sim pelo escopo completo — projeto, fabricação, montagem, telhas, calhas e rufos, arremates e o que está incluído na proposta.",
          "Na conversa inicial, vale pedir que a proposta descreva o escopo com clareza: quais peças e materiais entram, como fica a ligação com as construções existentes e quais componentes estão incluídos. Materiais, custos e prazo dependem da avaliação e da proposta, definidos após a visita e a análise do projeto.",
        ],
      },
      {
        title: "Como decidir com a Alumimec",
        paragraphs: [
          "Não existe uma resposta única para todas as obras: o correto é o que atende às medidas, ao uso e às condições daquele local. O primeiro passo é a conversa inicial, com o endereço, fotos do local e as medidas aproximadas da área. A equipe avalia o projeto, o acesso e o agendamento e apresenta a proposta com o escopo do trabalho.",
          "A Alumimec atende Curitiba e os municípios da região metropolitana, em raio de até 80 km da sede, por deslocamento ao local da obra. A sede fica no bairro Afonso Pena, em São José dos Pinhais. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "Estrutura metálica é mais barata que alvenaria?",
        answer:
          "Depende do projeto: o custo é definido pelas medidas, pelos materiais, pelo acesso ao local e pelo escopo completo da obra. A comparação correta é entre propostas com o mesmo escopo — projeto, fabricação, montagem, telhas, calhas e acabamento. Envie o endereço, fotos e as medidas aproximadas para receber a proposta da Alumimec.",
      },
      {
        question: "A estrutura metálica precisa de manutenção?",
        answer:
          "Como qualquer estrutura, a metálica precisa de cuidados ao longo do uso, e a manutenção depende do material, da instalação e das condições do local. A Alumimec oferece garantia de 5 anos, com equipe 100% própria. Consulte a equipe sobre os cuidados recomendados para o seu caso.",
      },
      {
        question: "Posso combinar estrutura metálica com alvenaria na mesma obra?",
        answer:
          "Sim: é comum combinar as duas, com a alvenaria nas paredes e o aço na cobertura, no mezanino, no pergolado ou na escada. O projeto define o que é aço e o que é alvenaria em cada parte da obra, conforme o uso e as condições do local.",
      },
      {
        question: "Como peço um orçamento de estrutura metálica?",
        answer:
          "Envie o endereço, fotos do local e as medidas aproximadas da área pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Galpões Industriais", url: "/servicos/galpoes-industriais" },
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      { name: "Cobertura para garagem de condomínio", url: "/blog/cobertura-para-garagem-de-condominio" },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "mezanino-metalico-em-curitiba-ampliar-area-util",
    title:
      "Mezanino metálico em Curitiba: amplie a área útil sem alvenaria",
    description:
      "Mezanino metálico em Curitiba e região: quando vale a pena, como funciona o projeto, escada e guarda-corpo, e o atendimento da Alumimec.",
    date: "2026-12-07",
    image: "/mezanino-metalico-curitiba.svg",
    imageAlt:
      "Mezanino metálico em aço dentro de galpão, com escada e guarda-corpo — Alumimec, (41) 99631-5885",
    intro:
      "Quando o galpão, a loja ou o escritório fica pequeno, a primeira ideia costuma ser mudar de endereço ou levantar paredes. O mezanino metálico é outra saída: uma estrutura em aço que cria um piso intermediário dentro do pé-direito que já existe, ampliando a área útil sem obra de alvenaria e sem ampliar o terreno. Neste artigo, explicamos o que é o mezanino metálico, quando ele vale a pena e como a Alumimec conduz o projeto em Curitiba e região.",
    sections: [
      {
        title: "O que é um mezanino metálico",
        paragraphs: [
          "O mezanino é um piso intermediário em aço, sustentado por pilares e vigas, que aproveita a altura livre do imóvel para criar uma nova área de uso: estoque, escritório, área administrativa, arquivo ou produção leve. Ele não é um andar completo nem uma laje de concreto: é uma estrutura metálica projetada para aquele vão, com piso, escada de acesso e guarda-corpo.",
          "A Alumimec trabalha com projeto, fabricação e montagem de mezaninos metálicos, com equipe 100% própria e sem terceirização. São mais de 25 anos de experiência, mais de 200 projetos entregues e mais de 500 estruturas, com garantia de 5 anos. A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e nos municípios da região metropolitana em raio de até 80 km.",
        ],
      },
      {
        title: "Quando o mezanino vale a pena",
        paragraphs: [
          "O mezanino faz sentido quando o imóvel tem pé-direito suficiente e a necessidade é de área, não de um novo endereço: um galpão que precisa de mais estoque, uma loja que quer um escritório no piso superior, uma indústria que precisa separar a área administrativa da produção. Antes de decidir, vale medir a altura livre e descrever o uso pretendido de cada nível, porque o aproveitamento depende do espaço real — e não da área que se imagina ter.",
          "Também é preciso considerar o que já existe no local: instalações elétricas, iluminação, ventilação, portas e circulação no pavimento inferior. O mezanino ocupa área embaixo e em cima, e a escada precisa de espaço próprio. Tudo isso entra no estudo do projeto, que define as medidas, os materiais e a forma de fixação de acordo com o imóvel.",
        ],
      },
      {
        title: "Escada, guarda-corpo e acesso",
        paragraphs: [
          "Nenhum mezanino funciona sem acesso bem resolvido: a escada metálica, o guarda-corpo e o piso do nível superior fazem parte do mesmo escopo e precisam ser compatibilizados com a edificação existente. A posição da escada interfere na organização do pavimento inferior, e o guarda-corpo precisa proteger todo o perímetro do piso elevado.",
          "Por isso, a conversa inicial já deve incluir fotos dos acessos, das portas e da circulação, além das medidas aproximadas do espaço. Vãos, cargas, apoios e segurança dependem de projeto e avaliação profissional — nenhum dimensionamento deste artigo autoriza a execução.",
        ],
      },
      {
        title: "Como funciona o projeto com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: o cliente envia o endereço, fotos do local e os dados disponíveis — medidas aproximadas, altura do pé-direito, uso atual e uso pretendido de cada nível. A partir daí, a equipe avalia o projeto, o acesso ao local e o agendamento. Materiais, custos e prazo dependem da avaliação e da proposta, definidos após a visita e a análise do projeto.",
          "A Alumimec também executa escadas industriais e portões, além de galpões, coberturas e estruturas residenciais — serviços que podem compor o mesmo estudo quando a obra envolve outras partes do imóvel. O escopo de cada serviço é confirmado caso a caso, na proposta.",
        ],
      },
      {
        title: "Atendimento em Curitiba e região",
        paragraphs: [
          "A Alumimec atende Curitiba e os municípios da região metropolitana, em raio de até 80 km da sede, por deslocamento ao local da obra. Para consultar a disponibilidade para o seu imóvel, basta enviar o endereço e as características do local: a equipe avalia o projeto, o acesso e o agendamento. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. O atendimento é de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "O mezanino metálico precisa de projeto?",
        answer:
          "Sim. O projeto define as medidas, os materiais, os apoios e a forma de fixação do mezanino de acordo com o imóvel. A necessidade de projeto e aprovação faz parte do atendimento: a Alumimec trabalha com projeto, fabricação e montagem, e avalia cada caso antes de apresentar a proposta.",
      },
      {
        question: "Dá para instalar o mezanino sem parar a operação do galpão?",
        answer:
          "Depende das condições do local e do escopo da obra, e é avaliado na visita e na análise do projeto. Informe se o imóvel continuará funcionando durante a montagem para que a possibilidade de separar as atividades seja avaliada pela equipe.",
      },
      {
        question: "Qual é a garantia do mezanino metálico?",
        answer:
          "A Alumimec oferece garantia de 5 anos, com equipe 100% própria e sem terceirização.",
      },
      {
        question: "Como peço um orçamento de mezanino metálico?",
        answer:
          "Envie o endereço, fotos do local, as medidas aproximadas e o uso pretendido de cada nível pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Mezaninos Metálicos", url: "/servicos/mezaninos-metalicos" },
      { name: "Escadas Industriais", url: "/servicos/escadas-industriais" },
      { name: "Estrutura metálica ou alvenaria", url: "/blog/estrutura-metalica-ou-alvenaria-qual-vale-mais-a-pena" },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "telha-sanduiche-termoacustica-em-curitiba-quando-usar",
    title:
      "Telha sanduíche termoacústica em Curitiba: quando ela vale a pena",
    description:
      "Telha sanduíche termoacústica em Curitiba e região: como funciona o isolamento, onde ela faz diferença e como a Alumimec avalia a cobertura do seu galpão.",
    date: "2026-12-08",
    image: "/telha-sanduiche-termoacustica.svg",
    imageAlt:
      "Telha sanduíche termoacústica sobre estrutura metálica de galpão em Curitiba — Alumimec, (41) 99631-5885",
    intro:
      "Quem já trabalhou embaixo de uma telha metálica comum em dia de sol forte ou de chuva pesada conhece o problema: o ambiente esquenta rápido e o barulho da chuva domina o galpão. A telha sanduíche termoacústica foi criada para atacar exatamente esses dois pontos, unindo duas chapas metálicas com um núcleo isolante entre elas. Neste artigo, explicamos como ela funciona, em quais situações ela faz diferença e como a Alumimec avalia se ela é a escolha certa para a cobertura em Curitiba e região.",
    sections: [
      {
        title: "O que é a telha sanduíche termoacústica",
        paragraphs: [
          "A telha sanduíche é formada por duas chapas metálicas — uma externa, exposta ao tempo, e uma interna, voltada para o ambiente — com um núcleo isolante prensado entre elas. É esse núcleo que dá o nome à telha e que a diferencia da telha metálica simples, que é uma chapa única. A Alumimec trabalha com coberturas em telhas de aço, alumínio e policarbonato, e a telha sanduíche/termoacústica entra como opção quando o conforto do ambiente coberto é parte do objetivo da obra.",
          "O resultado prático é uma cobertura que troca menos calor com o exterior e amortece o som da chuva em comparação com a chapa simples. Isso não significa que o ambiente vire climatizado por si só: ventilação, pé-direito, fechamentos laterais e o uso do espaço continuam influenciando a temperatura e o ruído internos. A telha sanduíche é uma peça do conjunto, não uma promessa isolada.",
        ],
      },
      {
        title: "Quando a telha sanduíche faz diferença",
        paragraphs: [
          "Ela costuma fazer mais diferença em galpões, coberturas comerciais e áreas onde pessoas trabalham ou permanecem por longos períodos: produção, estoque com equipe, oficina, área de expedição ou um espaço de atendimento. Nesses casos, reduzir o calor que entra pelo telhado e o ruído da chuva melhora o uso diário do ambiente — e é justamente no telhado que grande parte do calor do sol entra numa construção de cobertura metálica.",
          "Já numa cobertura de garagem, estacionamento ou área apenas de passagem, onde ninguém permanece, o isolamento tende a agregar menos: a telha metálica simples ou o policarbonato — que a Alumimec destaca como boa escolha para áreas de lazer, por deixar passar luz natural — podem atender melhor ao objetivo. A decisão depende do uso do espaço coberto, e não de uma regra única para todas as obras.",
        ],
      },
      {
        title: "O que avaliar antes de escolher",
        paragraphs: [
          "Antes de definir a telha, vale descrever o que acontece embaixo da cobertura: quantas pessoas trabalham ali, por quanto tempo, se há equipamentos que geram calor, se o ambiente tem ventilação e como é o fechamento lateral. Também importa o estado da estrutura existente quando a ideia é substituir uma cobertura antiga: apoios, vãos e inclinação precisam ser compatíveis com a nova telha, e isso só se confirma na avaliação do local.",
          "Outro ponto é o escoamento: calhas, rufos e o encontro da cobertura com paredes e outras telhas fazem parte do mesmo estudo. Uma cobertura bem isolada, mas com calha subdimensionada ou encontro mal resolvido, continua dando problema em dia de chuva forte. Por isso o projeto define medidas, materiais e forma de fixação de acordo com o local, e não apenas o tipo de telha.",
        ],
      },
      {
        title: "Como funciona o projeto com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: o cliente envia o endereço, fotos do local e os dados disponíveis — medidas aproximadas da área, uso do espaço, tipo de cobertura atual, se houver, e o que incomoda hoje, calor, ruído ou os dois. A partir daí, a equipe avalia o projeto, o acesso ao local e o agendamento. Materiais, custos e prazo dependem da avaliação e da proposta, definidos após a visita e a análise do projeto.",
          "A Alumimec trabalha com projeto, fabricação e montagem de coberturas metálicas, com equipe 100% própria e sem terceirização. São mais de 25 anos de experiência, mais de 200 projetos entregues e mais de 500 estruturas, com garantia de 5 anos. A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra.",
        ],
      },
      {
        title: "Atendimento em Curitiba e região",
        paragraphs: [
          "A Alumimec atende Curitiba e os municípios da região metropolitana, em raio de até 80 km da sede, por deslocamento ao local da obra. Para consultar a disponibilidade para o seu galpão ou cobertura, basta enviar o endereço e as características do local: a equipe avalia o projeto, o acesso e o agendamento. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. O atendimento é de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "A telha sanduíche elimina o calor do galpão?",
        answer:
          "Não sozinha. Ela reduz a troca de calor pelo telhado em comparação com a telha metálica simples, mas ventilação, pé-direito, fechamentos laterais e o uso do espaço também influenciam a temperatura interna. O resultado depende do conjunto, avaliado no projeto.",
      },
      {
        question: "A telha sanduíche serve para cobertura de garagem?",
        answer:
          "Pode ser usada, mas em garagens e estacionamentos, onde ninguém permanece, o isolamento tende a agregar menos. Nesses casos, a telha metálica simples ou o policarbonato podem atender melhor ao objetivo. A escolha depende do uso do espaço coberto.",
      },
      {
        question: "Dá para trocar a telha atual pela sanduíche na mesma estrutura?",
        answer:
          "Depende das condições da estrutura existente — apoios, vãos e inclinação precisam ser compatíveis com a nova telha. Isso é verificado na avaliação do local, antes da proposta.",
      },
      {
        question: "Como peço um orçamento de cobertura com telha sanduíche?",
        answer:
          "Envie o endereço, fotos do local, as medidas aproximadas e o uso do espaço pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      { name: "Policarbonato ou telha metálica", url: "/blog/policarbonato-ou-telha-metalica-qual-cobertura-escolher" },
      { name: "Cobertura para estacionamentos", url: "/aplicacoes/cobertura-de-estacionamentos" },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "cobertura-para-estacionamento-de-empresa-em-curitiba",
    title:
      "Cobertura para estacionamento de empresa em Curitiba: como planejar",
    description:
      "Cobertura para estacionamento de empresa em Curitiba e região: o que avaliar em vagas, circulação, estrutura, telha e escoamento antes de pedir o orçamento à Alumimec.",
    date: "2026-12-09",
    image: "/cobertura-estacionamento-empresa-curitiba.svg",
    imageAlt:
      "Cobertura para estacionamento de empresa em Curitiba com estrutura metálica sobre as vagas — Alumimec, (41) 99631-5885",
    intro:
      "Sol forte, chuva e granizo castigam os veículos que ficam o dia inteiro no estacionamento da empresa — dos carros da equipe e dos clientes à frota de trabalho. Uma cobertura metálica sobre as vagas protege esse patrimônio e melhora a experiência de quem chega, mas o resultado depende do planejamento: posição dos pilares, circulação, tipo de telha e escoamento da água precisam ser pensados juntos. Neste artigo, explicamos o que avaliar antes de cobrir o estacionamento da sua empresa em Curitiba e região.",
    sections: [
      {
        title: "Comece pelo uso do estacionamento",
        paragraphs: [
          "Antes de falar de estrutura, descreva como o estacionamento funciona hoje: quantas vagas existem, quem usa — equipe, clientes, visitantes ou frota —, se há veículos maiores, como vans e utilitários, e se o local recebe carga e descarga. Também vale indicar os horários de maior movimento e os acessos que precisam continuar livres. É esse uso que orienta a altura livre da cobertura, a posição dos apoios e o desenho das vagas cobertas.",
          "Um erro comum é tratar a cobertura como um telhado solto sobre o pátio. Na prática, ela muda a circulação: pilares mal posicionados atrapalham a manobra e a abertura das portas, e uma cobertura que ignora o fluxo de pedestres cria pontos de conflito entre carros e pessoas. O projeto precisa partir do funcionamento real do estacionamento, e não só das medidas do terreno.",
        ],
      },
      {
        title: "Pilares, vãos e circulação",
        paragraphs: [
          "A estrutura metálica permite vencer vãos maiores com menos apoios intermediários, o que ajuda a manter as vagas e as faixas de circulação livres. Mesmo assim, a posição de cada pilar precisa ser compatível com o desenho das vagas: o ideal é que os apoios fiquem nas divisas entre vagas ou fora das áreas de manobra, sem invadir o espaço de abertura das portas.",
          "Também entram no estudo o piso existente, as instalações do local — iluminação, energia, câmeras, rede de drenagem — e o acesso para transporte das peças e montagem. Se a empresa continuará funcionando durante a obra, isso deve ser informado desde a conversa inicial, para que a possibilidade de separar as frentes de trabalho seja avaliada no projeto, sem promessa antecipada de prazo ou de resultado.",
        ],
      },
      {
        title: "Qual telha usar no estacionamento",
        paragraphs: [
          "Para estacionamento, onde ninguém permanece por longos períodos, a telha metálica simples costuma atender bem ao objetivo de proteger os veículos do sol e da chuva. A Alumimec trabalha com coberturas em telhas de aço, alumínio e policarbonato; o policarbonato, que deixa passar luz natural, pode fazer sentido em trechos junto a fachadas ou áreas de passagem, e a telha sanduíche termoacústica é a opção quando o conforto de quem permanece embaixo da cobertura também importa.",
          "A escolha não é só do material da telha: inclinação, fixação, calhas e rufos fazem parte do mesmo conjunto. Uma cobertura de estacionamento concentra muita água de chuva numa área só, e o escoamento precisa levar essa água para onde ela não atrapalhe a circulação nem alague as vagas vizinhas. Calha subdimensionada ou encontro mal resolvido com paredes e outras coberturas são as causas mais comuns de problema em dia de chuva forte.",
        ],
      },
      {
        title: "Como funciona o projeto com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie o endereço, fotos do estacionamento e os dados disponíveis — medidas aproximadas da área, número de vagas, tipo de veículo e o que você quer proteger. A partir daí, a equipe avalia o projeto, o acesso ao local e o agendamento. Materiais, custos e prazo dependem da avaliação e da proposta, definidos após a visita e a análise do projeto — por isso nenhum valor é fechado sem conhecer o local.",
          "A Alumimec trabalha com projeto, fabricação e montagem de coberturas metálicas, com equipe 100% própria e sem terceirização. São mais de 25 anos de experiência, mais de 200 projetos entregues e mais de 500 estruturas, com garantia de 5 anos. A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra.",
        ],
      },
      {
        title: "Atendimento em Curitiba e região",
        paragraphs: [
          "A Alumimec atende Curitiba e os municípios da região metropolitana, em raio de até 80 km da sede, por deslocamento ao local da obra. Para consultar a disponibilidade para o estacionamento da sua empresa, envie o endereço e as características do local: a equipe avalia o projeto, o acesso e o agendamento. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. O atendimento é de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "A cobertura muda o número de vagas do estacionamento?",
        answer:
          "Não necessariamente, mas isso só se confirma no projeto. A posição dos pilares precisa ser compatível com o desenho das vagas e com a circulação; geometria do terreno, acessos e condições do imóvel são avaliados em conjunto.",
      },
      {
        question: "Qual telha é melhor para cobertura de estacionamento?",
        answer:
          "Para vagas onde ninguém permanece, a telha metálica simples costuma atender bem. O policarbonato deixa passar luz natural e pode servir em trechos junto a fachadas; a telha sanduíche termoacústica faz sentido quando o conforto de quem fica embaixo da cobertura importa. A escolha depende do uso do espaço.",
      },
      {
        question: "A empresa pode continuar funcionando durante a montagem?",
        answer:
          "Isso precisa ser avaliado no projeto, considerando acesso, circulação e segurança do local. Informe essa necessidade já na conversa inicial para que a possibilidade de separar as frentes de trabalho seja estudada, sem promessa antecipada.",
      },
      {
        question: "Como peço um orçamento de cobertura para o estacionamento?",
        answer:
          "Envie o endereço, fotos do local, as medidas aproximadas da área e o número de vagas pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      { name: "Cobertura para estacionamentos", url: "/aplicacoes/cobertura-de-estacionamentos" },
      { name: "Cobertura para garagem de condomínio", url: "/blog/cobertura-para-garagem-de-condominio" },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "cobertura-para-area-de-lazer-em-curitiba-como-escolher",
    title:
      "Cobertura para área de lazer em Curitiba: como escolher a sua",
    description:
      "Cobertura para área de lazer em Curitiba e região: policarbonato, telha metálica ou sanduíche, luz natural, escoamento e o que avaliar antes de pedir o orçamento à Alumimec.",
    date: "2026-12-11",
    image: "/cobertura-area-lazer-curitiba.svg",
    imageAlt:
      "Cobertura para área de lazer em Curitiba com estrutura metálica e policarbonato sobre churrasqueira — Alumimec, (41) 99631-5885",
    intro:
      "Quem tem área de lazer em Curitiba conhece o roteiro: o churrasco começa com sol e termina com todo mundo correndo da chuva. Cobrir esse espaço com estrutura metálica resolve o problema e ainda valoriza o uso da área o ano inteiro — mas a escolha da cobertura muda completamente o ambiente. Luz natural, sombra, calor e escoamento da água precisam ser pensados juntos. Neste artigo, explicamos como escolher a cobertura para a sua área de lazer em Curitiba e região, sem promessa de preço ou prazo: só o que avaliar antes do orçamento.",
    sections: [
      {
        title: "Comece pelo uso da área de lazer",
        paragraphs: [
          "Antes de falar de material, descreva como a área é usada: churrasqueira, mesa para quantas pessoas, espaço gourmet, piscina por perto, área de descanso ou tudo isso junto. Informe também se o espaço recebe sol direto em algum horário, se há janelas da casa voltadas para ele e quais acessos precisam continuar livres. É esse uso que orienta a altura da cobertura, a posição dos pilares e o quanto de luz natural faz sentido manter.",
          "Um erro comum é cobrir a área inteira sem pensar na circulação. Pilares mal posicionados atrapalham a passagem ao redor da mesa e da churrasqueira, e uma cobertura que ignora a fumaça cria desconforto justamente onde as pessoas ficam. O projeto precisa partir do funcionamento real do espaço, e não só das medidas do piso.",
        ],
      },
      {
        title: "Policarbonato: luz natural para a área de lazer",
        paragraphs: [
          "O policarbonato deixa passar luz natural e é a escolha que a própria Alumimec destaca para áreas de lazer, justamente onde a claridade valoriza o ambiente. Com ele, o espaço continua claro durante o dia, as plantas do entorno não ficam no escuro e a ligação visual com o quintal se mantém. É a opção mais comum para coberturas de churrasqueira, varandas e espaços de convivência.",
          "Por outro lado, quem quer sombra fechada e ambiente mais fresco em dias de sol forte pode preferir outra solução — ou combinar trechos: policarbonato sobre a mesa e telha fechada sobre a churrasqueira, por exemplo. Essa combinação só se define no projeto, avaliando orientação do sol, medidas e o resultado que você espera.",
        ],
      },
      {
        title: "Telha metálica e telha sanduíche: quando fazem sentido",
        paragraphs: [
          "A telha metálica fecha a cobertura e cria sombra completa, com boa durabilidade e baixa manutenção. A Alumimec trabalha com telhas de aço, alumínio e policarbonato. Em áreas de lazer ligadas a um espaço gourmet fechado, ou onde o objetivo é proteger móveis e equipamentos do sol e da chuva, a telha metálica costuma atender bem.",
          "Já a telha sanduíche termoacústica entra quando o conforto de quem permanece embaixo da cobertura importa — menos calor irradiado e menos ruído de chuva sobre o ambiente. A escolha entre policarbonato, telha metálica e sanduíche depende do uso, e nenhum material é o certo para todos os casos.",
        ],
      },
      {
        title: "Estrutura, calhas e escoamento",
        paragraphs: [
          "A estrutura metálica permite vencer vãos com poucos apoios intermediários, o que mantém a área de lazer livre para mesa, circulação e uso. Mesmo assim, a posição de cada pilar, o piso existente e as instalações do local — iluminação, energia, ponto de água — entram no estudo antes da fabricação.",
          "Inclinação, fixação, calhas e rufos fazem parte do mesmo conjunto: uma cobertura concentra muita água de chuva numa área só, e o escoamento precisa levar essa água para onde ela não atrapalhe o uso nem alague o entorno. Encontro mal resolvido com paredes e outras coberturas é a causa mais comum de problema em dia de chuva forte em Curitiba.",
        ],
      },
      {
        title: "Como funciona o projeto com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie o endereço, fotos da área de lazer e as medidas aproximadas, contando como o espaço é usado. A partir daí, a equipe avalia o projeto, o acesso ao local e o agendamento. Materiais, custos e prazo dependem da avaliação e da proposta, definidos após a visita e a análise do projeto — por isso nenhum valor é fechado sem conhecer o local.",
          "A Alumimec trabalha com projeto, fabricação e montagem de coberturas metálicas, com equipe 100% própria e sem terceirização. São mais de 25 anos de experiência, mais de 200 projetos entregues e mais de 500 estruturas, com garantia de 5 anos. A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "Qual cobertura é melhor para área de lazer: policarbonato ou telha metálica?",
        answer:
          "Depende do uso. O policarbonato deixa passar luz natural e valoriza churrasqueiras, varandas e espaços de convivência. A telha metálica cria sombra fechada, com boa durabilidade e baixa manutenção. Também é possível combinar trechos dos dois materiais, conforme o projeto.",
      },
      {
        question: "A cobertura de área de lazer pode ser combinada com a churrasqueira?",
        answer:
          "Sim, desde que o projeto considere a fumaça, a circulação ao redor da mesa e a posição dos pilares. Informe como a área é usada já na conversa inicial para que esses pontos entrem no estudo.",
      },
      {
        question: "Preciso de projeto para cobrir minha área de lazer?",
        answer:
          "A Alumimec trabalha com projeto, fabricação e montagem. Medidas, apoios, telha, calhas e escoamento são definidos a partir da avaliação do local — nenhum valor ou prazo é fechado sem conhecer o espaço.",
      },
      {
        question: "Como peço um orçamento de cobertura para área de lazer?",
        answer:
          "Envie o endereço, fotos do local e as medidas aproximadas pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      { name: "Estruturas Residenciais", url: "/servicos/estruturas-residenciais" },
      { name: "Policarbonato ou telha metálica", url: "/blog/policarbonato-ou-telha-metalica-qual-cobertura-escolher" },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "galpao-industrial-em-curitiba-passo-a-passo-do-projeto",
    title:
      "Galpão industrial em Curitiba: passo a passo do projeto à montagem",
    description:
      "Galpão industrial em Curitiba e região: como funciona o projeto em estrutura metálica, da definição do uso à fabricação e montagem, e o que avaliar antes do orçamento com a Alumimec.",
    date: "2026-12-12",
    image: "/galpao-industrial-curitiba.svg",
    imageAlt:
      "Galpão industrial em Curitiba com estrutura metálica em aço e telha metálica em montagem — Alumimec, (41) 99631-5885",
    intro:
      "Quem precisa de um galpão industrial em Curitiba geralmente tem uma pergunta antes de todas: por onde começar? A resposta não é o material nem o tamanho — é o uso. Um galpão para armazenagem, um para produção e um para oficina pedem vãos, alturas e acessos diferentes, e é isso que o projeto em estrutura metálica organiza antes de qualquer peça ser fabricada. Neste artigo, mostramos o passo a passo de um galpão industrial com a Alumimec, da conversa inicial à montagem, sem promessa de preço ou prazo: só o que avaliar em cada etapa.",
    sections: [
      {
        title: "Passo 1: defina o uso do galpão",
        paragraphs: [
          "Descreva o que vai funcionar dentro do galpão: armazenagem, produção, oficina, centro de distribuição, área comercial ou uma combinação dessas atividades. Informe se haverá mezanino, escritório, área de carga e descarga, circulação de empilhadeiras ou de caminhões e quais acessos precisam ficar livres. É esse uso que orienta o vão livre, a altura útil e a posição dos pilares.",
          "Um galpão pensado só pela metragem costuma criar problema depois: pilar no meio da área de manobra, altura insuficiente para a prateleira ou para o equipamento, porta no lugar errado. Definir o uso primeiro evita retrabalho e faz a estrutura trabalhar a favor da operação, e não contra ela.",
        ],
      },
      {
        title: "Passo 2: projeto da estrutura metálica",
        paragraphs: [
          "Com o uso definido, entra o projeto: pórticos, tesouras, terças, contraventamentos e apoios são dimensionados para o terreno e para as cargas do galpão. A estrutura metálica permite vencer grandes vãos com poucos apoios intermediários, o que mantém o interior livre para armazenagem e circulação — uma das razões de ser a escolha mais comum em galpões industriais e comerciais.",
          "Nesta etapa também se definem a cobertura e os fechamentos. A Alumimec trabalha com telhas de aço, alumínio e policarbonato, além de telha sanduíche termoacústica quando o conforto térmico e acústico de quem trabalha dentro do galpão importa. Calhas, rufos e o escoamento da água da chuva fazem parte do mesmo estudo, assim como iluminação, energia e outras instalações que vão conviver com a estrutura.",
        ],
      },
      {
        title: "Passo 3: fabricação das peças",
        paragraphs: [
          "Aprovado o projeto, as peças são fabricadas sob medida para aquela obra: pilares, vigas, tesouras e demais componentes chegam ao local prontos para a montagem, o que reduz o tempo de obra no terreno em comparação com métodos que dependem de execução peça a peça no local. A Alumimec trabalha com projeto, fabricação e montagem, com equipe 100% própria e sem terceirização.",
          "Antes de fechar, esclareça o que está incluído na proposta: projeto, fabricação, montagem, telhas, calhas, fechamentos e acabamentos. Comparar propostas só faz sentido com o mesmo escopo — uma proposta sem telha ou sem calha não é mais barata, é menor. Materiais, custos e prazo dependem da avaliação do projeto e são definidos na proposta, após a análise do local.",
        ],
      },
      {
        title: "Passo 4: montagem no local da obra",
        paragraphs: [
          "Na montagem, a estrutura é levantada e fixada conforme o projeto, seguida da cobertura, das calhas e dos acabamentos previstos. O acesso ao terreno, o espaço para descarregar as peças e o funcionamento do entorno durante a obra são avaliados antes, para que a montagem aconteça de forma organizada e segura.",
          "Se o galpão é uma ampliação de uma estrutura existente, informe isso já na conversa inicial: a ligação entre o novo e o existente, o escoamento conjunto da água e a continuidade da operação durante a obra entram no estudo. O mesmo vale para mezaninos e coberturas complementares, que podem ser previstos desde o projeto para não exigirem adaptação depois.",
        ],
      },
      {
        title: "Como funciona o atendimento com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie o endereço do terreno ou do imóvel, fotos do local e as medidas aproximadas, contando o uso pretendido para o galpão. A partir daí, a equipe avalia o projeto, o acesso e o agendamento. Nenhum valor é fechado sem conhecer o local e o escopo — é essa avaliação que sustenta a proposta.",
          "São mais de 25 anos de experiência, mais de 200 projetos entregues e mais de 500 estruturas, com garantia de 5 anos. A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "O que preciso informar para orçar um galpão industrial?",
        answer:
          "O endereço do local, fotos, medidas aproximadas e o uso pretendido: armazenagem, produção, oficina ou área comercial, com ou sem mezanino e área de carga e descarga. É o uso que orienta vão, altura e posição dos pilares no projeto.",
      },
      {
        question: "A Alumimec faz o projeto, a fabricação e a montagem do galpão?",
        answer:
          "Sim. A Alumimec trabalha com projeto, fabricação e montagem de estruturas metálicas, com equipe 100% própria e sem terceirização, e garantia de 5 anos.",
      },
      {
        question: "Qual telha usar na cobertura do galpão industrial?",
        answer:
          "Depende do uso. A telha metálica é a mais comum em galpões, com boa durabilidade e baixa manutenção. A telha sanduíche termoacústica faz sentido quando conforto térmico e acústico importam, e o policarbonato pode entrar em trechos onde a luz natural é desejada. A definição é do projeto.",
      },
      {
        question: "Como peço um orçamento de galpão industrial em Curitiba?",
        answer:
          "Envie o endereço, fotos do local e as medidas aproximadas pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Galpões Industriais", url: "/servicos/galpoes-industriais" },
      { name: "Mezaninos Metálicos", url: "/servicos/mezaninos-metalicos" },
      {
        name: "Estrutura metálica ou alvenaria",
        url: "/blog/estrutura-metalica-ou-alvenaria-qual-vale-mais-a-pena",
      },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "cobertura-para-garagem-residencial-em-curitiba-como-escolher",
    title:
      "Cobertura para garagem residencial em Curitiba: como escolher",
    description:
      "Cobertura para garagem residencial em Curitiba: telha metálica, policarbonato ou sanduíche, apoios, calhas e o que informar para orçar com a Alumimec, sem preço inventado.",
    date: "2026-12-13",
    image: "/cobertura-garagem-residencial-curitiba.svg",
    imageAlt:
      "Cobertura para garagem residencial em Curitiba com estrutura metálica e telha metálica sobre o carro — Alumimec, (41) 99631-5885",
    intro:
      "A cobertura para garagem residencial em Curitiba resolve um problema simples: proteger o carro do sol, da chuva e do granizo sem transformar o quintal numa obra longa de alvenaria. A estrutura metálica é fabricada sob medida para o vão da sua garagem e montada no local, mas o resultado depende de escolhas feitas antes: onde ficam os apoios, qual telha usar, para onde vai a água da chuva e como a cobertura conversa com a casa. Neste artigo, a Alumimec mostra como escolher cada item e o que enviar para um orçamento bem feito.",
    sections: [
      {
        title: "Comece pelo uso da garagem",
        paragraphs: [
          "Informe quantos carros ficam embaixo da cobertura, se o espaço também serve de área de lazer, depósito ou passagem para a casa e se há portão basculante ou de correr que precisa abrir sem bater na estrutura. Altura livre para abrir porta e porta-malas, circulação de pessoas e acesso de motos ou bicicletas entram no estudo. É esse uso que define vão, altura e posição dos pilares.",
          "Cobertura boa em casa é a que não cria obstáculo novo: pilar no meio da vaga, calha pingando na passagem ou beiral jogando água no vizinho são problemas de projeto, não de material. Por isso fotos do local, medidas aproximadas da vaga e a posição do portão ajudam tanto na conversa inicial.",
        ],
      },
      {
        title: "Qual telha usar na garagem de casa",
        paragraphs: [
          "A telha metálica é a escolha mais comum para garagem residencial: cria sombra fechada, protege bem o veículo, tem boa durabilidade e baixa manutenção. O policarbonato deixa passar luz natural e funciona quando a garagem fica encostada em janelas da casa ou quando o espaço também é usado durante o dia. A telha sanduíche termoacústica faz sentido quando o conforto de quem fica embaixo importa, como numa garagem que vira área de estar.",
          "A Alumimec trabalha com telhas de aço, alumínio e policarbonato, além de telha sanduíche termoacústica. Não existe telha certa no abstrato: existe a adequada ao seu uso, ao vão e à entrada de luz da casa. A definição final é do projeto, após a avaliação do local — desconfie de proposta que escolhe o material sem conhecer a garagem.",
        ],
      },
      {
        title: "Apoios, fixação e água da chuva",
        paragraphs: [
          "A estrutura pode ser apoiada em pilares próprios ou fixada na parede da casa, conforme o vão e as condições do local. Essa decisão é técnica e depende de avaliação: parede, piso e fundação precisam sustentar a cobertura com segurança. Informe se o piso já existe, se há desnível e se pretende ampliar a cobertura depois, para o projeto já prever essa possibilidade.",
          "Uma cobertura concentra a água da chuva numa área só. Calhas, rufos e o destino dessa água precisam ser resolvidos no mesmo projeto, sem alagar a vaga, a calçada ou o terreno do vizinho. Em Curitiba e na região metropolitana, chuva forte é rotina: escoamento bem feito é parte da cobertura, não acessório opcional.",
        ],
      },
      {
        title: "O que comparar nas propostas",
        paragraphs: [
          "Compare propostas com o mesmo escopo: projeto, fabricação, montagem, telhas, calhas, rufos e acabamento. Uma proposta sem calha ou sem acabamento não é mais barata, é menor. Pergunte também quem executa a montagem e qual garantia é oferecida. A Alumimec trabalha com projeto, fabricação e montagem, equipe 100% própria, sem terceirização, e garantia de 5 anos.",
          "Materiais, custos e prazo dependem da avaliação do local e do escopo, e são definidos na proposta. Por isso este artigo não traz preço por metro quadrado: sem conhecer vão, telha, apoios e acesso, qualquer número seria chute. Envie as informações do seu caso e receba a proposta do seu projeto, não uma tabela genérica.",
        ],
      },
      {
        title: "Como funciona o atendimento com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie o endereço, fotos da garagem e as medidas aproximadas da vaga pelo WhatsApp, contando quantos carros e qual uso você imagina para o espaço. A partir daí, a equipe avalia o projeto, o acesso e o agendamento da visita quando necessária.",
          "São mais de 25 anos de experiência, mais de 200 projetos entregues e mais de 500 estruturas. A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "Qual a melhor telha para cobertura de garagem residencial?",
        answer:
          "Depende do uso: telha metálica para sombra fechada e proteção do carro, policarbonato onde a luz natural importa e telha sanduíche termoacústica quando conforto térmico e acústico fazem diferença. A definição é do projeto, após a avaliação do local.",
      },
      {
        question: "A cobertura pode ser fixada na parede da casa?",
        answer:
          "Pode, quando as condições da parede e do vão permitem; em outros casos, pilares próprios são a solução. Essa decisão é técnica e depende da avaliação do local, do piso e da estrutura existente.",
      },
      {
        question: "Preciso de calha na cobertura da garagem?",
        answer:
          "Sim, o escoamento faz parte do projeto: calhas e rufos conduzem a água da chuva sem alagar a vaga, a passagem ou o terreno vizinho. Confira se a proposta inclui calhas e acabamento no escopo.",
      },
      {
        question: "Como peço um orçamento de cobertura para garagem em Curitiba?",
        answer:
          "Envie o endereço, fotos da garagem e as medidas aproximadas da vaga pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      { name: "Estruturas Residenciais", url: "/servicos/estruturas-residenciais" },
      {
        name: "Policarbonato ou telha metálica",
        url: "/blog/policarbonato-ou-telha-metalica-qual-cobertura-escolher",
      },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "escada-metalica-industrial-em-curitiba-como-planejar",
    title:
      "Escada metálica industrial em Curitiba: como planejar a sua",
    description:
      "Escada metálica industrial em Curitiba: uso, degraus, guarda-corpo, acesso ao mezanino e o que informar para orçar com a Alumimec, sem preço inventado.",
    date: "2026-12-14",
    image: "/escada-metalica-industrial-curitiba.svg",
    imageAlt:
      "Escada metálica industrial em Curitiba com guarda-corpo e acesso a mezanino em galpão — Alumimec, (41) 99631-5885",
    intro:
      "A escada metálica industrial em Curitiba é a peça que liga o térreo ao mezanino, ao escritório elevado ou à plataforma de trabalho sem ocupar a área útil do galpão com uma escada de alvenaria. Fabricada em aço sob medida e montada no local, ela precisa nascer do uso: quem sobe, com que frequência, carregando o quê e por onde a circulação do galpão passa. Neste artigo, a Alumimec mostra como planejar a escada, o que conferir nas propostas e o que enviar para um orçamento bem feito.",
    sections: [
      {
        title: "Comece pelo uso e pela circulação",
        paragraphs: [
          "Informe para onde a escada leva — mezanino de estoque, escritório, área administrativa ou plataforma de manutenção — e quantas pessoas usam esse acesso ao longo do dia. Subida ocasional para conferir estoque pede uma solução; circulação constante de equipe com caixas e ferramentas pede outra, com largura, inclinação e patamar pensados para esse fluxo.",
          "Mapeie também o que acontece embaixo e ao redor: passagem de empilhadeira ou paleteira, vagas, portas que abrem e área de carga. Escada boa em galpão é a que não cria gargalo novo na operação. Fotos do local, a altura entre os pisos e o espaço livre disponível ajudam muito na conversa inicial.",
        ],
      },
      {
        title: "Degraus, guarda-corpo e segurança",
        paragraphs: [
          "Em ambiente industrial, o degrau precisa dar aderência e leitura clara de onde pisar, inclusive com calçado de trabalho e em área com poeira. O guarda-corpo e o corrimão acompanham todo o lance e o patamar, sem interrupção justamente onde a pessoa muda de direção. São itens de segurança, não acabamento opcional — confira se estão no escopo da proposta.",
          "A definição de largura, altura dos degraus, inclinação e fixações é do projeto, após a avaliação do local e do uso. Desconfie de proposta que promete medidas prontas sem conhecer o galpão: uma escada fora do padrão de uso vira risco e retrabalho, não economia.",
        ],
      },
      {
        title: "Escada e mezanino nascem juntos",
        paragraphs: [
          "Quando a escada acessa um mezanino metálico, os dois devem ser pensados no mesmo projeto: a posição da escada define onde fica a abertura no piso superior, como o guarda-corpo do mezanino se fecha e quanto de área útil sobra nos dois pavimentos. Planejar separado costuma gerar vão mal aproveitado e circulação travada.",
          "Se o mezanino já existe, informe a altura do piso, onde a escada pode encostar e o que há embaixo desse ponto. A Alumimec trabalha com projeto, fabricação e montagem de estruturas metálicas, incluindo mezaninos e escadas industriais, com equipe 100% própria, sem terceirização, e garantia de 5 anos.",
        ],
      },
      {
        title: "O que comparar nas propostas",
        paragraphs: [
          "Compare propostas com o mesmo escopo: projeto, fabricação, montagem, degraus, guarda-corpo, corrimão, patamar e acabamento. Uma proposta sem guarda-corpo ou sem patamar não é mais barata, é menor — e deixa a segurança pela metade. Pergunte também quem executa a montagem e qual garantia é oferecida.",
          "Materiais, custos e prazo dependem da avaliação do local e do escopo, e são definidos na proposta. Por isso este artigo não traz preço por metro ou por degrau: sem conhecer altura, uso, acesso e fixações, qualquer número seria chute. Envie as informações do seu caso e receba a proposta do seu projeto.",
        ],
      },
      {
        title: "Como funciona o atendimento com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie o endereço, fotos do local, a altura entre os pisos e o uso que você imagina para a escada pelo WhatsApp. A partir daí, a equipe avalia o projeto, o acesso para montagem e o agendamento da visita quando necessária.",
          "São mais de 25 anos de experiência, mais de 200 projetos entregues e mais de 500 estruturas. A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "A escada metálica serve para acessar mezanino?",
        answer:
          "Sim, é o uso mais comum: escada e mezanino planejados juntos definem abertura no piso, guarda-corpo e circulação nos dois pavimentos. Se o mezanino já existe, informe altura do piso e onde a escada pode encostar.",
      },
      {
        question: "O guarda-corpo está incluído na escada industrial?",
        answer:
          "Ele faz parte da segurança da escada e deve estar no escopo, junto com corrimão e patamar quando o projeto pede. Ao comparar propostas, confira se esses itens estão incluídos — proposta sem eles é menor, não mais barata.",
      },
      {
        question: "Preciso informar o que para orçar uma escada metálica?",
        answer:
          "Endereço, fotos do local, altura entre os pisos, espaço livre disponível e o uso: quem sobe, com que frequência e carregando o quê. Com isso a equipe avalia projeto, acesso e agendamento.",
      },
      {
        question: "Como peço um orçamento de escada metálica em Curitiba?",
        answer:
          "Envie as informações pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Escadas Industriais", url: "/servicos/escadas-industriais" },
      { name: "Mezaninos Metálicos", url: "/servicos/mezaninos-metalicos" },
      {
        name: "Mezanino metálico em Curitiba",
        url: "/blog/mezanino-metalico-em-curitiba-ampliar-area-util",
      },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "portao-industrial-em-curitiba-como-planejar",
    title: "Portão industrial em Curitiba: como planejar o seu",
    description:
      "Portão industrial em Curitiba: vão livre, tipo de abertura, trilho, fechamento e o que informar para orçar com a Alumimec, sem preço inventado.",
    date: "2026-12-15",
    image: "/portao-industrial-curitiba.svg",
    imageAlt:
      "Portão industrial metálico de correr em Curitiba na entrada de galpão — Alumimec, (41) 99631-5885",
    intro:
      "O portão industrial em Curitiba é a peça que controla a entrada de caminhões, veículos e pessoas no galpão, na fábrica ou no centro de distribuição. Quando ele é mal planejado, o problema aparece todo dia: manobra travada, fila na calçada, trilho danificado e manutenção constante. Fabricado em aço sob medida e montado no local, o portão precisa nascer do uso real da operação. Neste artigo, a Alumimec mostra como planejar o seu, o que conferir nas propostas e o que enviar para um orçamento bem feito.",
    sections: [
      {
        title: "Comece pelo vão livre e pelo tipo de veículo",
        paragraphs: [
          "Informe a largura e a altura livres que a entrada precisa ter: é carro de passeio, furgão, caminhão ou carreta que passa por ali? O vão livre define o tamanho da folha do portão e o espaço que ela ocupa aberta. Meça também a distância até a rua, a inclinação do piso e se há calçada ou área de espera para o veículo não ficar parado na via enquanto o portão abre.",
          "Conte ainda a frequência de uso ao longo do dia e quem opera o portão. Uma entrada de carga com movimento constante pede uma solução; um acesso de manutenção aberto poucas vezes por semana pede outra. Fotos da entrada, do piso e dos muros ou pilares existentes ajudam muito na conversa inicial.",
        ],
      },
      {
        title: "Correr, pivotante ou basculante: o espaço decide",
        paragraphs: [
          "O portão de correr desliza sobre trilho e precisa de espaço lateral livre para a folha recolher. O pivotante, de uma ou duas folhas, abre girando e exige área livre no arco de abertura, sem vaga, mercadoria ou passagem de pedestres no caminho. A escolha certa depende do terreno e da operação, não só da preferência estética.",
          "Em todos os tipos, o projeto define estrutura, reforços, roldanas, trilho, guias e fixações após a avaliação do local. Desconfie de proposta que promete medidas prontas sem conhecer a entrada: portão fora do padrão de uso vira desalinhamento, esforço excessivo e retrabalho, não economia.",
        ],
      },
      {
        title: "Fechamento, segurança e circulação de pessoas",
        paragraphs: [
          "Defina se o fechamento será vazado, em gradil ou chapa, ou fechado, para privacidade e proteção do pátio. Pense também no acesso de pessoas: quando a equipe e os visitantes entram pelo mesmo vão dos caminhões, um portão de pedestres separado organiza a circulação e reduz o risco de alguém atravessar no caminho do veículo.",
          "Fechaduras, travas e pontos de fixação fazem parte da segurança do conjunto e devem estar no escopo da proposta. Se houver automação prevista, informe desde o início, para que estrutura e instalação sejam pensadas em conjunto com quem executa esse serviço.",
        ],
      },
      {
        title: "O que comparar nas propostas",
        paragraphs: [
          "Compare propostas com o mesmo escopo: projeto, fabricação, montagem, folha, trilho e guias, fechamento, travas e acabamento. Uma proposta sem trilho, sem reforço ou sem acabamento não é mais barata, é menor — e deixa o custo aparecer depois, na manutenção. Pergunte também quem executa a montagem e qual garantia é oferecida.",
          "Materiais, custos e prazo dependem da avaliação do local e do escopo, e são definidos na proposta. Por isso este artigo não traz preço por metro: sem conhecer vão, altura, tipo de abertura, piso e fechamento, qualquer número seria chute. Envie as informações do seu caso e receba a proposta do seu projeto.",
        ],
      },
      {
        title: "Como funciona o atendimento com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie o endereço, fotos da entrada, as medidas aproximadas do vão e o tipo de veículo que usa o acesso pelo WhatsApp. A partir daí, a equipe avalia o projeto, o acesso para montagem e o agendamento da visita quando necessária.",
          "A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km, com projeto, acesso e agendamento avaliados para cada caso. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "Portão industrial de correr ou pivotante: qual escolher?",
        answer:
          "Depende do espaço: o de correr precisa de área lateral livre para a folha recolher sobre o trilho; o pivotante exige área livre no arco de abertura. Vão, tipo de veículo e frequência de uso orientam a definição no projeto, após a avaliação do local.",
      },
      {
        question: "O que preciso informar para orçar um portão industrial?",
        answer:
          "Endereço, fotos da entrada, medidas aproximadas do vão e da altura, tipo de veículo que passa, frequência de uso e como é o piso. Com isso a equipe avalia projeto, acesso e agendamento.",
      },
      {
        question: "Vale separar o acesso de pedestres do portão de veículos?",
        answer:
          "Quando equipe e visitantes entram pelo mesmo vão dos caminhões, um portão de pedestres separado organiza a circulação e reduz risco. Informe esse fluxo na conversa inicial para o conjunto ser planejado junto.",
      },
      {
        question: "Como peço um orçamento de portão industrial em Curitiba?",
        answer:
          "Envie as informações pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Portões Industriais", url: "/servicos/portoes-industriais" },
      { name: "Galpões Industriais", url: "/servicos/galpoes-industriais" },
      {
        name: "Galpão industrial em Curitiba: passo a passo",
        url: "/blog/galpao-industrial-em-curitiba-passo-a-passo-do-projeto",
      },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "cobertura-para-quadra-esportiva-em-curitiba-como-planejar",
    title: "Cobertura para quadra esportiva em Curitiba: como planejar",
    description:
      "Cobertura para quadra esportiva em Curitiba: vão livre, altura, telha, iluminação e ventilação — o que planejar e informar para orçar com a Alumimec.",
    date: "2026-12-16",
    image: "/cobertura-quadra-esportiva-curitiba.svg",
    imageAlt:
      "Cobertura metálica para quadra esportiva em Curitiba com estrutura de aço — Alumimec, (41) 99631-5885",
    intro:
      "Uma cobertura para quadra esportiva em Curitiba muda o uso do espaço: a quadra da escola, do condomínio, do clube ou da empresa deixa de depender do tempo e passa a ser usada em dias de chuva e de sol forte. Mas cobrir uma quadra não é só colocar telha sobre pilares — é vencer um vão livre grande, sem apoio no meio da área de jogo, com altura suficiente para a bola e ventilação para quem pratica esporte. Neste artigo, a Alumimec mostra como planejar a sua, o que conferir nas propostas e o que enviar para um orçamento bem feito.",
    sections: [
      {
        title: "Vão livre e altura: o ponto de partida do projeto",
        paragraphs: [
          "O primeiro dado é a medida da quadra e da área que será coberta: comprimento, largura e o pé-direito livre necessário para a prática — futsal, vôlei e basquete pedem alturas diferentes, e a cobertura não pode invadir a trajetória da bola. Informe também se a área coberta inclui arquibancada, circulação lateral ou só a área de jogo, porque isso muda o tamanho total da estrutura.",
          "Com vão livre grande, a estrutura metálica é a solução natural: vigas e treliças em aço vencem a distância entre os apoios laterais sem pilar no meio da quadra. Onde os pilares ficam, como são fixados e qual fundação o terreno pede são definições do projeto, após a avaliação do local e do solo.",
        ],
      },
      {
        title: "Telha, luz natural e ventilação sob a cobertura",
        paragraphs: [
          "A telha metálica fecha a sombra e protege da chuva; trechos em policarbonato podem trazer luz natural durante o dia e reduzir a necessidade de iluminação acesa, desde que posicionados para não criar ofuscamento no jogo. A telha sanduíche termoacústica ajuda quando o barulho da chuva na telha ou o calor sob a cobertura incomodam quem usa o espaço por muitas horas.",
          "Quadra coberta precisa respirar: laterais abertas ou com fechamento parcial mantêm a circulação de ar, e o projeto deve prever como a água da chuva sai do telhado — calhas dimensionadas e condutores que não despejem água na entrada da quadra nem no terreno vizinho.",
        ],
      },
      {
        title: "Piso, entorno e uso fora do horário de jogo",
        paragraphs: [
          "Conte como a quadra é usada além do esporte: festas do condomínio, aulas, eventos da escola ou estacionamento em dias específicos. Esse uso extra orienta iluminação, tomadas, fechamento lateral e até a altura livre. Informe se já existe piso pronto, alambrado, tabelas ou traves fixas que a estrutura precisa respeitar durante a montagem.",
          "Fotos da quadra, do entorno e dos acessos ajudam muito na conversa inicial: por onde entram os materiais, onde a equipe monta e se há árvores, muros ou redes elétrica e de água no caminho da obra. Em Curitiba e na região metropolitana, araucárias próximas são comuns e o acesso precisa ser avaliado caso a caso.",
        ],
      },
      {
        title: "O que comparar nas propostas",
        paragraphs: [
          "Compare propostas com o mesmo escopo: projeto, fabricação, montagem, estrutura, telhas, calhas e acabamento. Uma proposta sem calha, sem treliça adequada ao vão ou sem acabamento não é mais barata, é menor — e o custo aparece depois, em manutenção e retrabalho. Pergunte quem executa a montagem e qual garantia é oferecida.",
          "Materiais, custos e prazo dependem da avaliação do local e do escopo, e são definidos na proposta. Por isso este artigo não traz preço por metro: sem conhecer vão, altura, telha e condições do terreno, qualquer número seria chute. Envie as informações do seu caso e receba a proposta do seu projeto.",
        ],
      },
      {
        title: "Como funciona o atendimento com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie o endereço, fotos da quadra, as medidas aproximadas da área e os esportes praticados pelo WhatsApp. A partir daí, a equipe avalia o projeto, o acesso para montagem e o agendamento da visita quando necessária.",
          "A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km, com projeto, acesso e agendamento avaliados para cada caso. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "A cobertura de quadra precisa de pilar no meio?",
        answer:
          "Não: com vigas e treliças em aço, o projeto vence o vão entre os apoios laterais e mantém a área de jogo livre. O tamanho do vão, a altura e as condições do terreno definem a solução, após a avaliação do local.",
      },
      {
        question: "Qual telha usar numa cobertura para quadra esportiva?",
        answer:
          "A telha metálica é a base mais comum; trechos em policarbonato trazem luz natural e a telha sanduíche termoacústica reduz ruído de chuva e calor. A combinação é definida no projeto, conforme o uso da quadra.",
      },
      {
        question: "O que preciso informar para orçar a cobertura da quadra?",
        answer:
          "Endereço, fotos da quadra e do entorno, medidas aproximadas da área, altura livre desejada e os esportes praticados. Com isso a equipe avalia projeto, acesso e agendamento.",
      },
      {
        question: "Como peço um orçamento de cobertura para quadra em Curitiba?",
        answer:
          "Envie as informações pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      { name: "Galpões Industriais", url: "/servicos/galpoes-industriais" },
      {
        name: "Cobertura para área de lazer em Curitiba: como escolher a sua",
        url: "/blog/cobertura-para-area-de-lazer-em-curitiba-como-escolher",
      },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "estrutura-residencial-em-aco-em-curitiba-como-planejar",
    title: "Estrutura residencial em aço em Curitiba: como planejar",
    description:
      "Estrutura residencial em aço em Curitiba: projeto, fundação, cobertura, mezanino e ampliações — o que planejar e informar para orçar com a Alumimec.",
    date: "2026-12-17",
    image: "/estrutura-residencial-aco-curitiba.svg",
    imageAlt:
      "Estrutura residencial em aço em Curitiba com esqueleto metálico de casa — Alumimec, (41) 99631-5885",
    intro:
      "Construir ou ampliar uma casa com estrutura residencial em aço em Curitiba é uma escolha cada vez mais comum: o esqueleto metálico é fabricado sob medida, chega pronto para montar e permite vãos maiores, mezaninos e coberturas integradas ao projeto. Mas aço em casa não é improviso — fundação, ligações com a alvenaria, cobertura e acabamento precisam ser pensados juntos desde o início. Neste artigo, a Alumimec mostra como planejar a sua estrutura residencial em aço, o que conferir nas propostas e o que enviar para um orçamento bem feito.",
    sections: [
      {
        title: "Onde o aço entra numa casa: estrutura, cobertura e ampliação",
        paragraphs: [
          "A estrutura em aço pode formar o esqueleto completo da casa — pilares e vigas que sustentam lajes, mezanino e telhado — ou entrar em partes do projeto: a cobertura da garagem e da área de lazer, um pergolado, uma escada, o mezanino da sala ou a ampliação de um pavimento. Definir onde o aço entra e onde fica a alvenaria é a primeira decisão, porque ela orienta fundação, projeto e orçamento.",
          "Em Curitiba e na região metropolitana, o uso mais pedido é misto: base e fechamentos em alvenaria, com cobertura, mezanino e ampliações em aço. Essa combinação aproveita a precisão da estrutura metálica onde ela mais ajuda — vencer vãos, criar área útil e cobrir espaços — sem mudar toda a forma de construir da casa.",
        ],
      },
      {
        title: "Projeto e fundação: a base da estrutura residencial",
        paragraphs: [
          "Toda estrutura residencial em aço começa no projeto: medidas do terreno e da casa, vãos desejados, altura dos pavimentos, posição de escada e mezanino e o tipo de cobertura. É o projeto que define perfil, ligações e pontos de apoio — e é a partir dele que a fabricação acontece sob medida, com as peças identificadas para a montagem.",
          "A fundação recebe os pilares e precisa ser pensada para as cargas da estrutura e as condições do solo do lote. Informe se o terreno é plano ou em aclive, se já existe construção no local e como é o acesso para entrega e montagem das peças. Fotos do terreno e da casa atual, quando é ampliação, ajudam muito na avaliação inicial.",
        ],
      },
      {
        title: "Cobertura, mezanino e escada integrados ao projeto",
        paragraphs: [
          "Com o esqueleto em aço, a cobertura deixa de ser um item separado: telha metálica, telha sanduíche termoacústica ou trechos em policarbonato são definidos junto com a estrutura, incluindo calhas e rufos para conduzir a água da chuva sem infiltração nas paredes. Quem quer luz natural na área de lazer ou na garagem costuma combinar telha metálica com faixas de policarbonato.",
          "Mezanino metálico amplia a área útil de salas com pé-direito alto, quartos e home office, e a escada em aço liga os pavimentos com estrutura enxuta e acabamento limpo. Planejar mezanino e escada junto com a estrutura principal evita adaptações depois: posição, largura, guarda-corpo e iluminação entram no mesmo projeto.",
        ],
      },
      {
        title: "O que comparar nas propostas de estrutura em aço",
        paragraphs: [
          "Compare propostas com o mesmo escopo: projeto, fabricação, montagem, estrutura, cobertura, calhas e acabamento. Uma proposta que não inclui cobertura, fundação ou acabamento não é mais barata, é menor — e a diferença aparece no meio da obra. Pergunte quem fabrica, quem monta e qual garantia é oferecida sobre a estrutura.",
          "Materiais, custos e prazo dependem das medidas, dos vãos, da cobertura escolhida e das condições do terreno, e são definidos na proposta. Por isso este artigo não traz preço por metro: sem conhecer o projeto, qualquer número seria chute. Envie as informações do seu caso e receba a proposta da sua obra.",
        ],
      },
      {
        title: "Como funciona o atendimento com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie o endereço, fotos do terreno ou da casa, as medidas aproximadas e o que você quer construir ou ampliar pelo WhatsApp. A partir daí, a equipe avalia o projeto, o acesso para montagem e o agendamento da visita quando necessária.",
          "A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km, com projeto, acesso e agendamento avaliados para cada caso. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "A estrutura residencial em aço substitui toda a alvenaria?",
        answer:
          "Pode formar o esqueleto completo da casa ou entrar em partes do projeto, como cobertura, mezanino, escada e ampliação, combinada com a alvenaria. A definição é do projeto, após a avaliação do terreno e do que será construído.",
      },
      {
        question: "Dá para ampliar uma casa existente com estrutura em aço?",
        answer:
          "Sim: ampliações, mezaninos e coberturas em aço são usos frequentes em casas prontas. É preciso avaliar a construção atual, os pontos de apoio e o acesso para montagem antes de definir a solução.",
      },
      {
        question: "O que preciso informar para orçar uma estrutura residencial em aço?",
        answer:
          "Endereço, fotos do terreno ou da casa, medidas aproximadas, o que será construído ou ampliado e a cobertura desejada. Com isso a equipe avalia projeto, acesso e agendamento.",
      },
      {
        question: "Como peço um orçamento de estrutura residencial em Curitiba?",
        answer:
          "Envie as informações pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br. A Alumimec atende Curitiba e a região metropolitana, em raio de até 80 km, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Estruturas Residenciais", url: "/servicos/estruturas-residenciais" },
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      {
        name: "Estrutura metálica ou alvenaria: qual vale mais a pena para a sua obra",
        url: "/blog/estrutura-metalica-ou-alvenaria-qual-vale-mais-a-pena",
      },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "cobertura-para-galpao-rural-em-curitiba-e-regiao-como-planejar",
    title: "Cobertura para galpão rural na região de Curitiba: como planejar",
    description:
      "Cobertura para galpão rural em Curitiba e região: estrutura metálica para máquinas, insumos e produção — vãos, altura, telhas, acesso e o que informar para orçar com a Alumimec.",
    date: "2026-12-18",
    image: "/cobertura-galpao-rural-curitiba.svg",
    imageAlt:
      "Cobertura para galpão rural em estrutura metálica na região de Curitiba — Alumimec, (41) 99631-5885",
    intro:
      "Um galpão rural bem coberto protege máquinas, insumos, feno, ração e a produção de todos os dias — e a estrutura metálica é a forma mais prática de vencer grandes vãos sem pilares no meio do caminho. Na região metropolitana de Curitiba e no entorno rural de São José dos Pinhais, Colombo, Araucária, Campo Largo, Lapa e Mandirituba, propriedades de todos os tamanhos usam galpões em aço para guardar trator, colheitadeira, implementos e estoque. Neste artigo, a Alumimec mostra como planejar a cobertura do seu galpão rural: o que definir no projeto, qual telha faz sentido para cada uso e o que enviar para um orçamento bem feito.",
    sections: [
      {
        title: "Para que o galpão rural vai servir: máquinas, insumos ou produção",
        paragraphs: [
          "O primeiro passo é listar o uso real do galpão: guardar trator e implementos, armazenar feno, ração e insumos, abrigar a produção, oficina da propriedade ou uma mistura de tudo. Cada uso pede uma coisa da cobertura e da estrutura — altura livre para a máquina mais alta entrar, vão livre sem pilares onde o trator manobra, e área de sombra e ventilação onde pessoas trabalham ou produtos ficam armazenados.",
          "Informe também o que pode entrar no futuro: uma máquina maior, um mezanino para estoque leve ou a ampliação de um dos lados. Galpão rural em estrutura metálica é pensado por módulos, e prever a ampliação no projeto sai muito mais simples do que adaptar depois uma estrutura que não foi feita para crescer.",
        ],
      },
      {
        title: "Vãos, altura e apoios: o coração do projeto",
        paragraphs: [
          "Em galpão rural, vão livre é liberdade de manobra: quanto menos pilares no meio, mais fácil entrar com trator, carreta e implementos e reorganizar o espaço conforme a safra e a rotina da propriedade. O projeto define o vão, a altura do pé-direito e a posição dos apoios a partir das medidas do terreno, das máquinas que vão circular e do tipo de cobertura escolhido.",
          "A fundação recebe os pilares e precisa considerar o solo da propriedade — terra batida, cascalho ou piso — e o acesso para entrega e montagem das peças, que em área rural pode envolver estrada de chão e porteira estreita. Fotos do local, medidas aproximadas do terreno e a distância até a estrada ajudam a equipe a avaliar tudo isso já na conversa inicial.",
        ],
      },
      {
        title: "Qual telha usar na cobertura rural",
        paragraphs: [
          "A telha metálica é a escolha mais comum no galpão rural: fecha grandes áreas com sombra completa, tem boa durabilidade e manutenção simples. Onde a luz natural ajuda no trabalho diário — oficina, área de manejo ou classificação da produção — faixas de policarbonato entram combinadas com a telha metálica, sem abrir mão da proteção contra a chuva.",
          "Quando pessoas permanecem muitas horas sob a cobertura, a telha sanduíche termoacústica reduz calor e ruído de chuva e granizo sobre o telhado. Calhas dimensionadas para o tamanho do telhado conduzem a água para longe da área de trabalho e das paredes, evitando lama na entrada e infiltração nos insumos armazenados.",
        ],
      },
      {
        title: "O que comparar nas propostas de galpão rural",
        paragraphs: [
          "Compare propostas com o mesmo escopo: projeto, fabricação, montagem, estrutura, cobertura, calhas e acabamento. Uma proposta sem cobertura, sem calhas ou sem montagem não é mais barata, é menor — e a diferença aparece no meio da obra, com o galpão aberto e a safra para guardar. Pergunte quem fabrica, quem monta e como fica a ampliação futura.",
          "Materiais, custos e prazo dependem das medidas, do vão, da altura, da cobertura escolhida e das condições do terreno e do acesso, e são definidos na proposta. Por isso este artigo não traz preço por metro: sem conhecer a propriedade e o uso do galpão, qualquer número seria chute. Envie as informações do seu caso e receba a proposta da sua obra.",
        ],
      },
      {
        title: "Como funciona o atendimento com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie a localidade da propriedade, fotos do terreno, as medidas aproximadas do galpão e o que será guardado ou produzido nele pelo WhatsApp. A partir daí, a equipe avalia o projeto, o acesso para entrega e montagem e o agendamento da visita quando necessária.",
          "A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km, com projeto, acesso e agendamento avaliados para cada caso. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "Dá para fazer galpão rural sem pilares no meio?",
        answer:
          "Sim: a estrutura metálica permite grandes vãos livres, definidos no projeto conforme as medidas do galpão e as máquinas que vão circular. Quanto menos pilares internos, mais livre fica a manobra e o armazenamento.",
      },
      {
        question: "Qual a melhor telha para cobertura de galpão rural?",
        answer:
          "A telha metálica é a mais usada pela durabilidade e pela sombra completa; o policarbonato entra em faixas onde a luz natural ajuda, e a telha sanduíche termoacústica quando pessoas trabalham por muitas horas sob a cobertura. A definição é do projeto, após a avaliação do uso e do local.",
      },
      {
        question: "O que preciso informar para orçar um galpão rural?",
        answer:
          "Localidade da propriedade, fotos do terreno, medidas aproximadas, altura necessária para as máquinas, o que será guardado ou produzido e como é o acesso para entrega e montagem. Com isso a equipe avalia projeto, acesso e agendamento.",
      },
      {
        question: "A Alumimec atende propriedades rurais fora de Curitiba?",
        answer:
          "Sim: o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km a partir da sede em São José dos Pinhais. Envie as informações pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Galpões Industriais", url: "/servicos/galpoes-industriais" },
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      {
        name: "Galpão industrial em Curitiba: passo a passo do projeto à montagem",
        url: "/blog/galpao-industrial-em-curitiba-passo-a-passo-do-projeto",
      },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "telhado-metalico-residencial-em-curitiba-como-planejar",
    title: "Telhado metálico residencial em Curitiba: como planejar",
    description:
      "Telhado metálico residencial em Curitiba: estrutura em aço, telha metálica, sanduíche ou policarbonato, caimento, calhas e o que informar para orçar com a Alumimec.",
    date: "2026-12-19",
    image: "/telhado-metalico-residencial-curitiba.svg",
    imageAlt:
      "Telhado metálico residencial em estrutura de aço em Curitiba — Alumimec, (41) 99631-5885",
    intro:
      "Trocar ou construir o telhado é uma das decisões que mais pesam numa casa: é ele que protege tudo o que está embaixo, todos os dias, faça sol ou chuva. Em Curitiba e na região metropolitana, o telhado metálico residencial ganhou espaço porque a estrutura em aço é leve, vence vãos com poucos apoios e recebe telhas de perfis e acabamentos variados, do visual clássico ao contemporâneo. Neste artigo, a Alumimec mostra como planejar o telhado metálico da sua casa: o que definir no projeto, qual telha faz sentido para cada família e o que enviar para um orçamento bem feito, sem chute de preço ou prazo.",
    sections: [
      {
        title: "Quando o telhado metálico faz sentido numa casa",
        paragraphs: [
          "O telhado metálico residencial atende tanto a casa nova, ainda no projeto, quanto a reforma de um telhado antigo com infiltração, telhas quebradas ou estrutura de madeira comprometida. Como o aço é mais leve que a estrutura tradicional para o mesmo vão, muitas reformas ganham um telhado novo sem sobrecarregar paredes e fundação — o que só é confirmado após a avaliação das condições do imóvel.",
          "Ele também é a escolha natural quando a casa vai crescer: um pavimento novo, a cobertura da área gourmet, a ampliação da garagem ou o fechamento de um terraço. A estrutura é pensada por módulos e conversa bem com as outras frentes da casa, como coberturas de garagem, pergolados e mezaninos internos.",
        ],
      },
      {
        title: "Estrutura, caimento e apoios: o que o projeto define",
        paragraphs: [
          "Antes da telha, vem a estrutura: terças, caibros metálicos e apoios são dimensionados conforme o vão da casa, o caimento necessário para a água correr sem empoçar e o peso do conjunto escolhido. Caimento insuficiente é a causa mais comum de infiltração em telhado novo, por isso ele é definido no projeto, e não improvisado na montagem.",
          "Informe na conversa inicial as medidas aproximadas da área a cobrir, se há laje, forro ou telhado antigo para remover, e onde ficam paredes, vigas e os pontos onde a estrutura pode apoiar. Fotos da casa por fora e do telhado atual, quando houver, ajudam a equipe a avaliar acesso, apoios e o estado do que já existe antes da visita.",
        ],
      },
      {
        title: "Qual telha escolher para o telhado da casa",
        paragraphs: [
          "A telha metálica tradicional fecha o telhado com sombra completa, boa durabilidade e manutenção simples, em perfis que combinam com casas de estilos variados. Onde o conforto dentro de casa é prioridade — quartos sob o telhado, home office ou área gourmet integrada — a telha sanduíche termoacústica reduz o calor que passa para o ambiente e o ruído da chuva e do granizo sobre a cobertura.",
          "Faixas de policarbonato entram pontualmente onde a luz natural faz falta, como corredores, lavanderia coberta ou a transição para a área de lazer, sem abrir mão da proteção contra a chuva. Calhas e rufos dimensionados para o tamanho do telhado conduzem a água para longe das paredes e das fundações, evitando infiltração, mofo e respingo na fachada.",
        ],
      },
      {
        title: "O que comparar nas propostas de telhado residencial",
        paragraphs: [
          "Compare propostas com o mesmo escopo: projeto, estrutura, telhas, calhas, rufos, remoção do telhado antigo quando houver, fabricação, montagem e acabamento. Uma proposta que não inclui calhas, rufos ou a estrutura completa não é mais barata, é menor — e a diferença aparece com a casa aberta no meio da obra.",
          "Materiais, custos e prazo dependem das medidas, do vão, do caimento, da telha escolhida e das condições da casa e do acesso, e são definidos na proposta. Por isso este artigo não traz preço por metro: sem conhecer a casa e o telhado, qualquer número seria chute. Envie as informações do seu caso e receba a proposta da sua obra.",
        ],
      },
      {
        title: "Como funciona o atendimento com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie o bairro e a cidade da casa, fotos do telhado atual ou do local da obra, as medidas aproximadas da área e o que você espera do telhado novo pelo WhatsApp. A partir daí, a equipe avalia o projeto, os apoios, o acesso para entrega e montagem e o agendamento da visita quando necessária.",
          "A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km, com projeto, acesso e agendamento avaliados para cada caso. O orçamento pode ser solicitado pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "Telhado metálico esquenta muito a casa?",
        answer:
          "Depende da telha e do conjunto: a telha sanduíche termoacústica foi feita justamente para reduzir a passagem de calor e o ruído da chuva. Forro, ventilação do telhado e o perfil da telha também influenciam, e são avaliados no projeto conforme o uso de cada ambiente.",
      },
      {
        question: "Dá para trocar um telhado antigo por um metálico?",
        answer:
          "Em muitos casos, sim: a estrutura em aço é leve e pode aproveitar apoios existentes, mas isso só é confirmado após a avaliação das condições das paredes, da laje e do telhado atual. Fotos e medidas aproximadas ajudam já na conversa inicial.",
      },
      {
        question: "O que preciso informar para orçar um telhado residencial?",
        answer:
          "Bairro e cidade da casa, fotos do telhado atual ou do local, medidas aproximadas da área a cobrir, se há telhado antigo para remover e qual conforto você espera (sombra, calor, ruído). Com isso a equipe avalia projeto, apoios, acesso e agendamento.",
      },
      {
        question: "A Alumimec atende casas fora de Curitiba?",
        answer:
          "Sim: o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km a partir da sede em São José dos Pinhais. Envie as informações pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
      },
    ],
    related: [
      { name: "Estruturas Residenciais", url: "/servicos/estruturas-residenciais" },
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      {
        name: "Estrutura residencial em aço em Curitiba: como planejar",
        url: "/blog/estrutura-residencial-em-aco-em-curitiba-como-planejar",
      },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
  {
    slug: "manutencao-de-cobertura-metalica-em-curitiba-como-planejar",
    title: "Manutenção de cobertura metálica em Curitiba: como planejar",
    description:
      "Manutenção de cobertura metálica em Curitiba: sinais de desgaste, inspeção de telhas, calhas, fixações e estrutura, e o que informar para avaliar com a Alumimec.",
    date: "2026-12-20",
    image: "/manutencao-cobertura-metalica-curitiba.svg",
    imageAlt:
      "Manutenção de cobertura metálica em estrutura de aço em Curitiba — Alumimec, (41) 99631-5885",
    intro:
      "Uma cobertura metálica bem feita dura muitos anos, mas não é uma peça para esquecer depois da montagem: chuva forte, vento, folhas acumuladas e o desgaste natural das fixações cobram inspeção periódica. Em Curitiba e na região metropolitana, onde a chuva é frequente e o granizo aparece sem avisar, a manutenção preventiva é o que separa um reparo simples de uma troca completa de telhas. Neste artigo, a Alumimec mostra como planejar a manutenção da sua cobertura metálica: quais sinais observar, o que a inspeção verifica e o que enviar para uma avaliação bem feita, sem chute de preço ou prazo.",
    sections: [
      {
        title: "Sinais de que a cobertura pede manutenção",
        paragraphs: [
          "Goteira que aparece só em chuva com vento, mancha nova no forro, telha levantada ou batendo, calha transbordando e água escorrendo pela parede são os sinais mais comuns de que algo mudou na cobertura. Ferrugem em parafusos, rufos soltos e vedação ressecada também merecem atenção, mesmo sem vazamento aparente: são pontos por onde a água entra devagar e estraga forro, parede e o que está guardado embaixo.",
          "Depois de temporal ou granizo forte, vale uma olhada mesmo sem sinal interno: telha amassada, policarbonato trincado e calha entupida de folhas aparecem primeiro por fora. Quanto antes o problema é identificado, menor tende a ser a intervenção — trocar uma telha ou refazer uma vedação é bem diferente de substituir um trecho inteiro da cobertura.",
        ],
      },
      {
        title: "O que a inspeção de uma cobertura metálica verifica",
        paragraphs: [
          "A inspeção começa pelas telhas: estado do perfil, amassados, trincas no policarbonato quando houver, e o caimento — água empoçada indica que algo cedeu ou foi montado fora do nível. Em seguida vêm as fixações: parafusos com vedação, que perdem a borracha com o tempo, são a origem mais frequente de infiltração pontual em cobertura metálica.",
          "Calhas, rufos e condutores entram na mesma verificação: calha subdimensionada ou entupida devolve a água para dentro da cobertura e para a fachada. Por fim, a estrutura em aço é observada em apoios, soldas e pintura, para identificar corrosão inicial antes que ela avance. Cada item encontrado entra no escopo do reparo, para a proposta comparar exatamente o que será feito.",
        ],
      },
      {
        title: "Manutenção preventiva, reparo ou troca da cobertura",
        paragraphs: [
          "Nem toda cobertura com problema precisa ser trocada. Quando estrutura e caimento estão bons, a manutenção resolve com troca de telhas danificadas, substituição de fixações e vedações, limpeza e desobstrução de calhas e retoque de pintura nos pontos de corrosão. É o caminho mais comum em coberturas de garagem, estacionamento, área de lazer e galpão com alguns anos de uso.",
          "A troca parcial ou total entra em cena quando as telhas perderam a função em área grande, o caimento está comprometido ou a estrutura apresenta corrosão avançada. Nesses casos, a avaliação define o que se aproveita — muitas vezes a estrutura em aço é mantida e só o fechamento é substituído. A decisão é técnica e depende do estado real da cobertura, confirmado na avaliação do local.",
        ],
      },
      {
        title: "Cuidados simples que aumentam a vida da cobertura",
        paragraphs: [
          "Manter calhas e condutores livres de folhas e sujeira é o cuidado de maior impacto, principalmente em imóveis com árvores próximas, comuns nos bairros arborizados de Curitiba e da região metropolitana. Água represada pesa, transborda e acelera a corrosão de fixações e bordas de telha.",
          "Evite apoiar peso, antenas ou equipamentos sobre as telhas sem orientação, e não pise diretamente sobre telha metálica ou policarbonato: além do risco de acidente, o pisoteio amassa o perfil e trinca o material. Ao notar qualquer sinal dos listados neste artigo, registre fotos do ponto exato — elas ajudam a equipe a entender o problema já na primeira conversa.",
        ],
      },
      {
        title: "Como funciona a avaliação com a Alumimec",
        paragraphs: [
          "O primeiro passo é a conversa inicial: envie pelo WhatsApp fotos da cobertura por cima quando for seguro, do ponto de vazamento por dentro, das calhas e da estrutura, junto com o bairro e a cidade do imóvel e a idade aproximada da cobertura, se souber. Com isso, a equipe avalia se o caso é de manutenção, reparo ou substituição e o que precisa ser verificado no local.",
          "A sede fica no bairro Afonso Pena, em São José dos Pinhais, e o atendimento é por deslocamento ao local da obra, em Curitiba e na região metropolitana, em raio de até 80 km, com projeto, acesso e agendamento avaliados para cada caso. O contato pode ser feito pelo WhatsApp (41) 99631-5885, pelo telefone (41) 99722-1079 ou pelo e-mail contato@alumimec.com.br, de segunda a sexta, das 8:00 às 17:30.",
        ],
      },
    ],
    faqs: [
      {
        question: "De quanto em quanto tempo devo inspecionar a cobertura metálica?",
        answer:
          "Uma inspeção visual anual e uma olhada extra depois de temporal ou granizo forte são uma boa rotina. Coberturas sob árvores ou com histórico de vazamento merecem atenção mais frequente, principalmente nas calhas e nas fixações.",
      },
      {
        question: "Goteira em cobertura metálica é sempre telha furada?",
        answer:
          "Não: a causa mais comum é a vedação dos parafusos de fixação ressecada, seguida de rufo solto e calha entupida ou subdimensionada. Por isso a inspeção verifica fixações, rufos e calhas antes de concluir que a telha precisa ser trocada.",
      },
      {
        question: "Dá para trocar só as telhas e manter a estrutura?",
        answer:
          "Em muitos casos, sim: se a estrutura em aço e o caimento estiverem em bom estado, o fechamento pode ser substituído aproveitando os apoios existentes. Isso só é confirmado após a avaliação das condições da estrutura e das fixações.",
      },
      {
        question: "O que preciso informar para avaliar a manutenção da minha cobertura?",
        answer:
          "Bairro e cidade do imóvel, fotos do ponto de vazamento por dentro e da cobertura por fora quando for seguro, a idade aproximada da cobertura e há quanto tempo o sinal apareceu. Com isso a equipe avalia o tipo de intervenção e o agendamento da visita.",
      },
    ],
    related: [
      { name: "Coberturas Metálicas", url: "/servicos/coberturas-metalicas" },
      { name: "Estruturas Residenciais", url: "/servicos/estruturas-residenciais" },
      {
        name: "Telhado metálico residencial em Curitiba: como planejar",
        url: "/blog/telhado-metalico-residencial-em-curitiba-como-planejar",
      },
      { name: "Municípios atendidos", url: "/atendimento" },
    ],
  },
];
