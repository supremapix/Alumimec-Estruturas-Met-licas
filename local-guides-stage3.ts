import type { LocalGuide } from "./local-guides";
import territory from "./data/territories.json";
type Draft = {
  name: string;
  city: string;
  slug: string;
  topic: string;
  description: string;
  service: number;
  sections: [string, string][];
  faq: [string, string][];
};
const drafts: Draft[] = [
  {
    name: "Hauer",
    city: "Curitiba",
    slug: "hauer",
    topic: "Mezanino para área administrativa no Hauer",
    description:
      "Avalie um novo espaço administrativo em mezanino: separação de atividades, instalações, acesso e integração com o pavimento inferior.",
    service: 3,
    sections: [
      [
        "Descreva as atividades de cada pavimento",
        "Se a intenção é instalar uma área administrativa acima de outro ambiente, informe quantas funções precisam coexistir e como as pessoas circularão entre elas. Explique se haverá atendimento, trabalho individual ou arquivo. O objetivo é definir o uso antes de discutir o formato da estrutura.",
      ],
      [
        "Inclua as instalações no estudo",
        "Identifique iluminação, pontos elétricos, comunicação e ventilação existentes. Fechamentos e instalações devem ser compatibilizados com o mezanino; não se presume isolamento acústico ou conforto térmico apenas por escolher aço. Leve essas necessidades para os responsáveis pelos respectivos projetos.",
      ],
      [
        "Organize a proposta além do piso",
        "Confira se escada, guarda-corpos, piso, fechamentos e acabamento estão no mesmo escopo. Informe também o funcionamento do pavimento inferior durante a intervenção. A solução estrutural e os acessos dependem de projeto, sem capacidade ou dimensões presumidas.",
      ],
    ],
    faq: [
      [
        "O mezanino inclui divisórias de escritório?",
        "Somente se estiverem previstas na proposta. Descreva a organização desejada para compatibilizar estrutura, fechamentos e instalações.",
      ],
      [
        "Posso usar o mesmo projeto para escritório e arquivo?",
        "Os usos devem ser informados ao responsável técnico. Uma mudança de finalidade pode exigir revisão, inclusive dos equipamentos e materiais previstos.",
      ],
    ],
  },
  {
    name: "Portão",
    city: "Curitiba",
    slug: "portao",
    topic: "Estacionamento coberto no Portão: circulação compartilhada",
    description:
      "Planeje uma cobertura de estacionamento considerando vagas, passagem de pedestres, abertura de portas e conexão com o acesso do imóvel.",
    service: 1,
    sections: [
      [
        "Mapeie os percursos compartilhados",
        "Desenhe as posições de parada e o caminho de quem chega a pé. Indique portas, acesso à edificação e pontos onde veículos precisam manobrar. Essa informação ajuda a estudar a cobertura sem tratar toda área livre como espaço disponível para apoios.",
      ],
      [
        "Teste o uso pretendido no desenho",
        "Registre os veículos que utilizarão a área e se haverá parada simultânea ou alternada. Explique como funciona a entrada e a saída. A distribuição final precisa ser avaliada no projeto; não se fornece quantidade garantida de vagas pela metragem aproximada.",
      ],
      [
        "Integre cobertura e acesso",
        "Inclua portão, iluminação, drenagem e ligação com a entrada na conversa. Se a instalação ocorrer em imóvel compartilhado, identifique quem aprova a proposta. Combine escopo e sequência antes de reorganizar a área de uso cotidiano.",
      ],
    ],
    faq: [
      [
        "A cobertura determina o número de vagas?",
        "Não sozinha. Geometria, circulação, acessos e condições do imóvel precisam ser avaliados em conjunto.",
      ],
      [
        "Devo informar se pedestres passam pela garagem?",
        "Sim. Esse percurso deve aparecer no levantamento e no planejamento do espaço coberto.",
      ],
    ],
  },
  {
    name: "Águas Belas",
    city: "São José dos Pinhais",
    slug: "aguas-belas",
    topic: "Área de carga em Águas Belas: cobertura e operação",
    description:
      "Organize o estudo de cobertura para recebimento de materiais em Águas Belas, com percurso da carga, interfaces do galpão e espaço de descarga.",
    service: 1,
    sections: [
      [
        "Siga o material do veículo até o destino",
        "Explique como o material chega, onde é descarregado e por onde entra no imóvel. Informe se há equipamentos de movimentação e pontos de espera. Esse percurso deve orientar o estudo da área coberta, evitando limitar a consulta à dimensão da telha.",
      ],
      [
        "Mostre os encontros com a edificação",
        "Fotografe o acesso de carga e a cobertura existente, sem subir em estruturas. Indique portas, instalações e elementos que precisam permanecer acessíveis. A compatibilidade entre a nova cobertura e o galpão deve ser verificada tecnicamente.",
      ],
      [
        "Separe cobertura de adaptações operacionais",
        "Peça que a proposta identifique estrutura, fechamento e acabamento previstos. Alterações em piso, acesso e instalações devem ter responsabilidades esclarecidas. Informe se a atividade continuará durante a obra para discutir a organização, sem presumir que a operação ficará ininterrupta.",
      ],
    ],
    faq: [
      [
        "Uma cobertura elimina toda exposição à chuva?",
        "A proteção depende da configuração, dos fechamentos e do uso. Descreva o percurso completo para que os limites da solução sejam avaliados.",
      ],
      [
        "A Alumimec executou a obra mostrada neste bairro?",
        "A imagem é do catálogo original e ilustra o serviço; não está identificada como uma obra em Águas Belas.",
      ],
    ],
  },
  {
    name: "São Marcos",
    city: "São José dos Pinhais",
    slug: "sao-marcos",
    topic: "Escada industrial em São Marcos: acesso para manutenção",
    description:
      "Prepare o estudo de acesso metálico para manutenção, informando equipamento, frequência de uso e interfaces com a estrutura existente.",
    service: 4,
    sections: [
      [
        "Identifique o destino do acesso",
        "Explique a que equipamento ou nível a escada deve conduzir e o que será feito ao chegar. Informe se haverá transporte de ferramentas ou materiais e como ocorre a manutenção hoje. A finalidade é essencial para o responsável técnico estudar a solução apropriada.",
      ],
      [
        "Documente o ponto de chegada",
        "Envie fotos do espaço inferior, do destino e dos obstáculos aparentes. Registre instalações e portas que não podem perder acesso. Escada, chegada e proteção devem ser consideradas em conjunto, sem transformar medidas aproximadas em dimensionamento executivo.",
      ],
      [
        "Defina interfaces e responsabilidades",
        "Se outro fornecedor cuida do equipamento, alinhe as informações necessárias entre as equipes. Verifique quais elementos de apoio, fixação, acabamento e proteção fazem parte do fornecimento. O atendimento ocorre por deslocamento e precisa de agendamento compatível com a avaliação do local.",
      ],
    ],
    faq: [
      [
        "Uma escada de manutenção serve como acesso de uso frequente?",
        "A finalidade e as condições de uso precisam ser avaliadas pelo responsável técnico; não se presume equivalência entre soluções.",
      ],
      [
        "Posso escolher o modelo só pela altura?",
        "Não. Destino, circulação, espaço, interfaces e requisitos do projeto também precisam ser considerados.",
      ],
    ],
  },
  {
    name: "Weissópolis",
    city: "Pinhais",
    slug: "weissopolis",
    topic: "Portão em Weissópolis: abertura e exposição comercial",
    description:
      "Organize a consulta de portão metálico para um espaço comercial, conciliando abertura, circulação, fechamento e funcionamento do imóvel.",
    service: 5,
    sections: [
      [
        "Explique como o acesso funciona durante o dia",
        "Informe se o portão permanece aberto, se há entradas frequentes ou se ele é usado principalmente para fechamento. Descreva a passagem de pessoas e materiais. O modo de uso ajuda a discutir o conjunto, sem presumir um modelo adequado para todo comércio.",
      ],
      [
        "Registre o espaço que a abertura ocupa",
        "Fotografe laterais, parte superior do vão e elementos próximos. Indique vitrines, portas e instalações que devem permanecer acessíveis. A solução precisa ser compatibilizada com o imóvel e não pode ser escolhida apenas pela aparência da fachada.",
      ],
      [
        "Especifique acabamento e componentes",
        "Apresente a identidade visual desejada e peça a descrição dos materiais e acabamento. Caso exista interesse em automação ou integração com outro fechamento, esclareça os itens incluídos. Não se presume que instalações elétricas ou equipamentos adicionais acompanhem o portão.",
      ],
    ],
    faq: [
      [
        "Posso pedir um portão com acabamento alinhado à fachada?",
        "Sim, apresente referências e o uso previsto para avaliar materiais e acabamento no orçamento.",
      ],
      [
        "A troca pode ocorrer com o imóvel funcionando?",
        "Informe essa necessidade. A possibilidade e a sequência dependem da avaliação e do planejamento da intervenção.",
      ],
    ],
  },
  {
    name: "Vargem Grande",
    city: "Pinhais",
    slug: "vargem-grande",
    topic: "Grande área coberta em Vargem Grande: organize usos",
    description:
      "Planeje um espaço coberto para mais de uma atividade, separando circulação, trabalho e armazenamento antes de definir a estrutura metálica.",
    service: 0,
    sections: [
      [
        "Liste as atividades que compartilharão a área",
        "Para estudar um espaço amplo, identifique o que ocorre ao mesmo tempo e o que pode alternar horários. Desenhe as zonas de trabalho, guarda de materiais e circulação. Essa organização permite discutir a solução sem atribuir uma vocação industrial ao bairro.",
      ],
      [
        "Preserve as conexões importantes",
        "Marque entradas, saídas e ligações com construções existentes. Informe quais equipamentos precisam permanecer no local e onde há instalações aparentes. A posição dos apoios e a configuração da cobertura dependem de avaliação técnica do conjunto.",
      ],
      [
        "Preveja como o espaço poderá mudar",
        "Descreva mudanças de uso que já estão no planejamento, sem assumir que uma estrutura servirá a qualquer expansão. Peça que os limites e interfaces da proposta fiquem claros. A Alumimec se desloca até a obra, com logística e agendamento combinados para o projeto.",
      ],
    ],
    faq: [
      [
        "Posso planejar uma área para usos alternados?",
        "Sim, informe cada uso e como ocorrerá a alternância para que o projeto considere as necessidades relevantes.",
      ],
      [
        "Uma grande cobertura precisa fechar todas as laterais?",
        "A configuração deve ser estudada conforme finalidade e condições do imóvel; não há uma resposta única para todos os projetos.",
      ],
    ],
  },
  {
    name: "Maracanã",
    city: "Colombo",
    slug: "maracana",
    topic: "Mezanino no Maracanã: organize separação de estoque",
    description:
      "Prepare uma consulta para área de separação e organização de estoque, distinguindo armazenagem, circulação e movimentação entre pavimentos.",
    service: 3,
    sections: [
      [
        "Diferencie guardar, separar e movimentar",
        "Explique o que ficará no nível elevado e o que continuará no piso inferior. Identifique se a atividade é armazenamento, separação de pedidos ou apoio administrativo. São funções diferentes e devem ser apresentadas com os equipamentos e materiais previstos.",
      ],
      [
        "Descreva como os itens chegarão ao nível elevado",
        "Informe o percurso atual e os meios de movimentação desejados, sem improvisar transporte pela escada. Os acessos e interfaces com equipamentos devem ser estudados profissionalmente. A fotografia do catálogo não informa capacidade de carga para o seu estoque.",
      ],
      [
        "Inclua a organização futura no escopo",
        "Compartilhe a disposição pretendida de prateleiras e estações, se já existir. Avise sobre possíveis alterações antes da definição do projeto. Estrutura, piso, proteção e acesso precisam ser coordenados, com responsabilidades claras entre fornecedores.",
      ],
    ],
    faq: [
      [
        "O mezanino suporta qualquer tipo de estoque?",
        "Não. Materiais, equipamentos, distribuição e uso precisam ser informados para avaliação e dimensionamento profissional.",
      ],
      [
        "O piso superior pode mudar de função depois?",
        "A mudança deve ser verificada tecnicamente; o uso previsto no projeto não deve ser alterado por suposição.",
      ],
    ],
  },
  {
    name: "Roça Grande",
    city: "Colombo",
    slug: "roca-grande",
    topic: "Galpão na Roça Grande: organize o primeiro orçamento",
    description:
      "Prepare a contratação de um galpão novo na Roça Grande, separando programa de uso, documentação, estrutura e interfaces de outros serviços.",
    service: 0,
    sections: [
      [
        "Comece pelo programa de uso",
        "Descreva o que o galpão abrigará e quais atividades precisam acontecer dentro e fora dele. Liste equipamentos, acesso de veículos e espaços de apoio desejados. Um programa de uso claro ajuda a comparar alternativas sem escolher uma solução apenas por área aproximada.",
      ],
      [
        "Reúna o que existe sobre o imóvel",
        "Envie endereço, fotos, levantamentos e projetos já disponíveis. Informe se há construções ou instalações no terreno que precisam ser mantidas. Condições do solo, apoios e exigências aplicáveis devem ser avaliadas por profissionais; o bairro não determina essas características.",
      ],
      [
        "Compare o mesmo conjunto de entregas",
        "Confira quem será responsável por projeto, preparação do local, estrutura, cobertura, fechamentos e instalações. Peça que exclusões também estejam descritas. A proposta precisa permitir identificar interfaces, sem presumir que todo serviço necessário ao galpão está incluído no fornecimento metálico.",
      ],
    ],
    faq: [
      [
        "Uma metragem aproximada basta para contratar?",
        "Ela ajuda na conversa inicial, mas finalidade, levantamento, projeto e escopo precisam ser definidos antes da execução.",
      ],
      [
        "A proposta inclui fundações e instalações?",
        "A inclusão deve ser confirmada expressamente. Esses itens não devem ser presumidos a partir do nome galpão metálico.",
      ],
    ],
  },
  {
    name: "Capela Velha",
    city: "Araucária",
    slug: "capela-velha",
    topic: "Estacionamento na Capela Velha: cobertura por etapas",
    description:
      "Estude a cobertura de um estacionamento com implantação por fases, considerando setores, circulação e uso da área durante o planejamento.",
    service: 1,
    sections: [
      [
        "Divida o estudo em setores de uso",
        "Marque no desenho as áreas que precisam de cobertura primeiro e os acessos que conectam cada setor. Explique se o estacionamento atende funcionários, clientes ou veículos de trabalho. Essa informação orienta a avaliação das etapas sem prometer continuidade de uso durante a montagem.",
      ],
      [
        "Planeje as interfaces entre as fases",
        "Informe desde o começo a intenção de ampliar a cobertura. Ligações, apoios e escoamento precisam ser considerados no projeto. Uma primeira etapa não garante que qualquer extensão posterior será possível sem revisão.",
      ],
      [
        "Alinhe operação e montagem",
        "Descreva horários, áreas que podem ser liberadas e restrições conhecidas pelo contratante. Combine responsabilidades pela preparação e organização do local. A sequência e o prazo serão definidos conforme a solução e as condições avaliadas, não por uma regra do bairro.",
      ],
    ],
    faq: [
      [
        "Preciso decidir todas as etapas agora?",
        "Informe ao menos a intenção de expansão, para que as interfaces e limitações sejam discutidas antes de contratar a primeira fase.",
      ],
      [
        "É garantido manter todas as vagas durante a obra?",
        "Não. A possibilidade de uso parcial depende do planejamento da intervenção e das condições do local.",
      ],
    ],
  },
  {
    name: "Campina da Barra",
    city: "Araucária",
    slug: "campina-da-barra",
    topic: "Área de serviço na Campina da Barra: cobertura integrada",
    description:
      "Planeje uma estrutura metálica para área de serviço, considerando equipamentos, circulação, instalações e encontro com a residência.",
    service: 2,
    sections: [
      [
        "Desenhe a rotina da área de serviço",
        "Indique onde ficam equipamentos, pontos de trabalho e passagem para outros ambientes. Explique se pretende apenas cobrir a área ou ampliar seu uso. Essa definição evita que a nova estrutura reduza acessos necessários à rotina da casa.",
      ],
      [
        "Observe instalações e aberturas existentes",
        "Fotografe janelas, portas, tubulações e a cobertura atual. Informe quais elementos precisam permanecer acessíveis. Ventilação, iluminação e encontros entre construções devem ser avaliados no projeto; não há promessa de desempenho baseada somente no material metálico.",
      ],
      [
        "Delimite as adaptações necessárias",
        "Separe o fornecimento da estrutura de eventuais mudanças em equipamentos, instalações e piso. Peça uma proposta que explicite materiais, acabamento e interfaces. A equipe atende por deslocamento à obra, mediante avaliação e combinação do atendimento.",
      ],
    ],
    faq: [
      [
        "Cobrir a área dispensa avaliar ventilação?",
        "Não. A configuração e o uso do ambiente precisam ser considerados junto com aberturas e instalações.",
      ],
      [
        "A estrutura nova pode ser apoiada na casa?",
        "A possibilidade depende de avaliação técnica da construção existente e do projeto da ampliação.",
      ],
    ],
  },
  {
    name: "Nações",
    city: "Fazenda Rio Grande",
    slug: "nacoes",
    topic: "Estacionamento nas Nações: entrada e saída independentes",
    description:
      "Organize o estudo de cobertura quando o imóvel tem dois acessos, distinguindo circulação, manobra, vagas e ligação com a edificação.",
    service: 1,
    sections: [
      [
        "Represente os dois acessos no mesmo desenho",
        "Se o imóvel dispõe de mais de uma entrada, informe como cada uma é utilizada e se os sentidos mudam ao longo do dia. Desenhe a circulação desejada antes de definir a área coberta. O estudo não pressupõe que todos os imóveis do bairro tenham essa configuração.",
      ],
      [
        "Inclua o acesso à edificação",
        "Marque a passagem de pedestres, portas e pontos de chegada ao prédio. Explique se há veículos com dimensões diferentes ou paradas temporárias. Essas informações ajudam a discutir a disposição da cobertura sem prometer ganho automático de vagas.",
      ],
      [
        "Revise as interfaces com portões e drenagem",
        "Mostre o movimento dos portões e a configuração das coberturas próximas. A solução deve considerar encontros, apoios e escoamento sob avaliação profissional. Defina o que entra no orçamento e quais adequações dependem de outros serviços.",
      ],
    ],
    faq: [
      [
        "Dois acessos permitem dispensar área de manobra?",
        "Não é possível concluir sem estudar a geometria e o uso. Informe os veículos e percursos previstos.",
      ],
      [
        "A cobertura pode ser estudada junto com novos portões?",
        "Sim. Informe os dois objetivos para que as interfaces e os itens de fornecimento sejam avaliados em conjunto.",
      ],
    ],
  },
  {
    name: "Gralha Azul",
    city: "Fazenda Rio Grande",
    slug: "gralha-azul",
    topic: "Passagem coberta na Gralha Azul: conecte ambientes",
    description:
      "Prepare uma consulta de cobertura para passagem entre ambientes, com atenção a portas, percurso de pessoas e ligação com coberturas existentes.",
    service: 1,
    sections: [
      [
        "Identifique os pontos que precisam ser conectados",
        "Explique de onde as pessoas saem e aonde precisam chegar. Desenhe portas, mudanças de direção e trechos compartilhados com veículos. O objetivo do estudo é proteger o percurso sem reduzir a clareza e o espaço de circulação.",
      ],
      [
        "Mostre as diferentes alturas e encontros",
        "Envie fotos das fachadas e coberturas envolvidas, além de medidas aproximadas. Não execute adaptações provisórias para unir estruturas. Os encontros e apoios precisam ser avaliados conforme a configuração real do imóvel.",
      ],
      [
        "Esclareça o que permanecerá aberto",
        "Informe a necessidade de ventilação, iluminação e acesso a equipamentos próximos. Fechamentos laterais, quando desejados, devem ser discutidos como parte do projeto. A configuração final não é definida apenas pela intenção de criar uma passagem coberta.",
      ],
    ],
    faq: [
      [
        "A passagem pode ligar duas edificações existentes?",
        "A possibilidade depende de avaliação das construções e do projeto; fotografias ajudam a explicar a intenção, mas não comprovam compatibilidade.",
      ],
      [
        "Uma cobertura exige fechamento lateral?",
        "Não necessariamente. A decisão deve considerar uso, proteção desejada e condições do local.",
      ],
    ],
  },
  {
    name: "Jardim dos Estados",
    city: "Piraquara",
    slug: "jardim-dos-estados",
    topic: "Equipamentos no Jardim dos Estados: planeje o abrigo",
    description:
      "Organize o estudo de cobertura para equipamentos com acesso de operação, manutenção e interfaces com instalações existentes.",
    service: 1,
    sections: [
      [
        "Explique o que precisa ser protegido",
        "Informe quais equipamentos ocuparão a área e como são utilizados. Compartilhe os requisitos disponíveis do fabricante com o responsável pelo projeto. Não presuma que uma cobertura genérica seja compatível com ventilação, operação ou manutenção de qualquer equipamento.",
      ],
      [
        "Reserve os percursos de manutenção",
        "Identifique os lados que precisam permanecer acessíveis e como ocorrerá a retirada ou troca de componentes. Mostre portas, passagens e instalações próximas. A avaliação deve considerar o ciclo de uso, e não apenas o espaço ocupado quando o equipamento está parado.",
      ],
      [
        "Coordene estrutura e instalações",
        "Esclareça as responsabilidades por ligações elétricas, tubulações e outros sistemas. A cobertura metálica não substitui o projeto dessas instalações. A Alumimec se desloca até a obra e combina a avaliação a partir do endereço e das informações fornecidas.",
      ],
    ],
    faq: [
      [
        "O abrigo pode impedir acesso a componentes?",
        "Os acessos necessários devem ser informados e considerados no projeto. Envie os requisitos de manutenção disponíveis.",
      ],
      [
        "A estrutura inclui a instalação do equipamento?",
        "Isso precisa estar expressamente definido. O fornecimento de cobertura não implica montagem ou conexão de equipamentos.",
      ],
    ],
  },
  {
    name: "Vila Rosa",
    city: "Piraquara",
    slug: "vila-rosa",
    topic: "Escada externa na Vila Rosa: acesso e acabamento",
    description:
      "Prepare a avaliação de uma escada metálica externa, identificando percurso, chegada, exposição e integração com o imóvel.",
    service: 4,
    sections: [
      [
        "Descreva o uso do acesso externo",
        "Explique quais ambientes serão conectados e quem utilizará a escada. Informe se ela servirá a circulação cotidiana ou a uma atividade específica. A escolha da solução depende dessa finalidade e de projeto profissional, sem recomendações de dimensionamento nesta página.",
      ],
      [
        "Mostre chegada, portas e circulação inferior",
        "Fotografe o ponto de partida e o de chegada, incluindo obstáculos e instalações. Indique o que precisa permanecer livre sob ou próximo ao acesso. Escada e proteções devem ser compatibilizadas com a edificação existente.",
      ],
      [
        "Discuta conservação desde a proposta",
        "Informe as condições de exposição observadas no imóvel e peça a especificação da preparação e do acabamento. Solicite orientações de conservação dos componentes contratados. Não se atribui um ambiente corrosivo específico à Vila Rosa nem se promete vida útil sem avaliação.",
      ],
    ],
    faq: [
      [
        "Toda escada metálica usa o mesmo acabamento?",
        "A escolha deve considerar condições de uso e exposição avaliadas no projeto e na proposta.",
      ],
      [
        "Posso definir a escada sem avaliar a chegada?",
        "A chegada faz parte do acesso e deve ser considerada junto com portas, circulação e proteções.",
      ],
    ],
  },
  {
    name: "Cidade Industrial de Curitiba",
    city: "Curitiba",
    slug: "cidade-industrial-de-curitiba",
    topic: "Galpão industrial na Cidade Industrial de Curitiba: planeje a ampliação",
    description:
      "Planeje um galpão metálico na Cidade Industrial de Curitiba: uso do terreno, acessos, instalações e as informações para consultar a Alumimec.",
    service: 0,
    sections: [
      [
        "Descreva o uso do galpão antes das medidas",
        "Explique o que o galpão vai abrigar — produção, estoque, expedição ou uma combinação — e como as atividades se distribuem no terreno. Informe se haverá circulação de veículos pesados, docas ou áreas de manobra, e o que precisa ficar livre ao redor da construção. O objetivo é definir o uso antes de discutir o formato da estrutura; medidas aproximadas ajudam na conversa inicial, mas não determinam apoios, vãos ou capacidade.",
      ],
      [
        "Inclua acessos e instalações no estudo",
        "Fotografe as entradas do terreno, as vias de acesso e as instalações existentes, incluindo energia, água e escoamento. Galpões industriais dependem de acesso para transporte e montagem, e as instalações precisam ser compatibilizadas com a nova estrutura. Leve essas necessidades para os responsáveis pelos respectivos projetos; não se presume uma característica predominante da Cidade Industrial de Curitiba nem se afirma uma obra realizada no bairro.",
      ],
      [
        "Compare propostas com o mesmo escopo",
        "Envie a finalidade de cada área do galpão e os equipamentos previstos, sem estimar cargas por conta própria. Esclareça o que está incluído em projeto, fabricação, montagem, telhas, calhas e acabamento. Avise se o imóvel continuará funcionando para que a possibilidade de separar as atividades seja avaliada. A comparação correta é entre propostas com o mesmo escopo.",
      ],
    ],
    faq: [
      [
        "Uma foto do terreno define o tamanho possível do galpão?",
        "Não. A foto ajuda a explicar a ideia, mas geometria, apoios, uso e instalações dependem de levantamento e projeto profissional.",
      ],
      [
        "A Alumimec atende a Cidade Industrial de Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Centro",
    city: "Curitiba",
    slug: "centro",
    topic: "Cobertura metálica no Centro de Curitiba: estacionamento e área comercial",
    description:
      "Planeje uma cobertura metálica no Centro de Curitiba: uso do espaço, acesso para montagem, circulação e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva o uso da área coberta",
        "Explique o que a cobertura vai proteger no Centro — vagas de estacionamento, área de carga, pátio de um imóvel comercial ou espaço de permanência — e como o local funciona hoje. Informe se há circulação de pedestres junto aos veículos e quais acessos precisam continuar livres. O objetivo é definir o uso antes de discutir o formato da estrutura; medidas aproximadas ajudam na conversa inicial, mas não determinam apoios, vãos ou quantidade de vagas.",
      ],
      [
        "Inclua o acesso para a montagem no estudo",
        "Fotografe as entradas do imóvel, a largura dos acessos e o entorno imediato da área a cobrir. Coberturas metálicas dependem de acesso para transporte das peças e montagem, e isso precisa ser avaliado junto com o projeto, sem presumir condições do local. Indique também instalações existentes, como energia, iluminação e escoamento de água, que devem ser compatibilizadas com a nova cobertura.",
      ],
      [
        "Compare propostas com o mesmo escopo",
        "Esclareça o que está incluído em projeto, fabricação, montagem, telhas, calhas, rufos e acabamento, e se o imóvel continuará funcionando durante a obra, para que a possibilidade de separar as atividades seja avaliada. Se o imóvel for compartilhado, identifique quem aprova a proposta. A comparação correta é entre propostas com o mesmo escopo — sem promessa de prazo ou de resultado que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "A cobertura determina o número de vagas do estacionamento?",
        "Não sozinha. Geometria do terreno, circulação, acessos e condições do imóvel precisam ser avaliados em conjunto no projeto.",
      ],
      [
        "A Alumimec atende o Centro de Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Batel",
    city: "Curitiba",
    slug: "batel",
    topic: "Cobertura metálica no Batel, em Curitiba: vagas e área comercial",
    description:
      "Planeje uma cobertura metálica no Batel, em Curitiba: uso das vagas, circulação, acesso para montagem e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva como o estacionamento é usado",
        "Explique o que a cobertura vai proteger no Batel — vagas de clientes, da equipe, de um condomínio comercial ou área de carga — e como o local funciona nos horários de maior movimento. Informe se há circulação de pedestres junto aos veículos e quais acessos precisam continuar livres. O uso definido antes do formato da estrutura evita pilares em área de manobra ou de abertura de portas; medidas aproximadas ajudam na conversa inicial, mas não determinam apoios, vãos ou quantidade de vagas.",
      ],
      [
        "Inclua circulação e escoamento no estudo",
        "Fotografe as entradas do imóvel, a largura dos acessos e o entorno imediato da área a cobrir. Uma cobertura de estacionamento concentra a água da chuva numa área só: calhas, rufos e o destino dessa água precisam ser compatibilizados com a drenagem existente, sem alagar vagas vizinhas nem a faixa de circulação. Indique também iluminação, câmeras e outras instalações que devem conviver com a nova cobertura.",
      ],
      [
        "Compare propostas com o mesmo escopo",
        "Esclareça o que está incluído em projeto, fabricação, montagem, telhas, calhas, rufos e acabamento, e se o imóvel continuará funcionando durante a obra, para que a possibilidade de separar as atividades seja avaliada. Se o imóvel for compartilhado, identifique quem aprova a proposta. A comparação correta é entre propostas com o mesmo escopo — sem promessa de prazo ou de resultado que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "A cobertura determina o número de vagas do estacionamento?",
        "Não sozinha. Geometria do terreno, circulação, acessos e condições do imóvel precisam ser avaliados em conjunto no projeto.",
      ],
      [
        "A Alumimec atende o Batel, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Campo Comprido",
    city: "Curitiba",
    slug: "campo-comprido",
    topic: "Cobertura metálica no Campo Comprido, em Curitiba: lazer e vagas",
    description:
      "Planeje uma cobertura metálica no Campo Comprido, em Curitiba: área de lazer ou vagas, luz natural, circulação, escoamento e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva o que a cobertura vai proteger",
        "Explique o uso pretendido no Campo Comprido — área de lazer com churrasqueira, vagas de garagem, espaço gourmet ou área comercial — e como o local funciona nos horários de maior uso. Informe se há circulação de pessoas junto ao espaço coberto e quais acessos precisam continuar livres. O uso definido antes do formato da estrutura evita pilares em área de passagem ou de abertura de portas; medidas aproximadas ajudam na conversa inicial, mas não determinam apoios nem vãos.",
      ],
      [
        "Escolha a telha pelo uso, não só pelo material",
        "Para área de lazer, o policarbonato deixa passar luz natural e mantém o ambiente claro; a telha metálica cria sombra fechada, com boa durabilidade e baixa manutenção; e a telha sanduíche termoacústica faz sentido quando o conforto de quem permanece embaixo da cobertura importa. Fotografe o local em horários diferentes e indique onde o sol bate, para que essa escolha entre no projeto com base no uso real do espaço.",
      ],
      [
        "Inclua circulação e escoamento no estudo",
        "Uma cobertura concentra a água da chuva numa área só: calhas, rufos e o destino dessa água precisam ser compatibilizados com a drenagem existente, sem alagar o entorno nem a faixa de circulação. Indique também iluminação, energia e outras instalações que devem conviver com a nova cobertura, e esclareça o que está incluído em projeto, fabricação, montagem, telhas e acabamento ao comparar propostas — sempre com o mesmo escopo, sem promessa de prazo ou resultado que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "Qual telha usar numa cobertura no Campo Comprido?",
        "Depende do uso: policarbonato para luz natural em área de lazer, telha metálica para sombra fechada em vagas e áreas de proteção, e telha sanduíche termoacústica quando conforto térmico e acústico importam. A definição é do projeto, após a avaliação do local.",
      ],
      [
        "A Alumimec atende o Campo Comprido, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Capão Raso",
    city: "Curitiba",
    slug: "capao-raso",
    topic: "Cobertura metálica no Capão Raso, em Curitiba: comércio e vagas",
    description:
      "Planeje uma cobertura metálica no Capão Raso, em Curitiba: vagas de clientes, área de carga e descarga, circulação e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva o movimento do comércio ou da empresa",
        "Explique como o local funciona no Capão Raso — loja, oficina, depósito, prestadora de serviços ou outro uso — e onde clientes, funcionários e fornecedores param e circulam. Informe se há área de carga e descarga, manobra de veículos e acessos que precisam continuar livres nos horários de maior movimento. É esse funcionamento que orienta a posição dos apoios: cobertura boa é a que protege sem travar a operação.",
      ],
      [
        "Separe vagas, circulação e carga no estudo",
        "Vaga de cliente, faixa de pedestres e área de descarga pedem tratamentos diferentes. Indique onde as pessoas descem do carro, por onde entram no imóvel e onde a mercadoria é movimentada, para que pilares e calhas não fiquem justamente no caminho. Medidas aproximadas e fotos do local em horário de movimento ajudam na conversa inicial, mas apoios e vãos são definidos no projeto, após a avaliação.",
      ],
      [
        "Escolha a telha e resolva o escoamento",
        "Para vagas e áreas de proteção, a telha metálica cria sombra fechada, com boa durabilidade e baixa manutenção; onde a luz natural importa, o policarbonato pode entrar em trechos; e a telha sanduíche termoacústica faz sentido quando pessoas permanecem embaixo da cobertura. Uma cobertura concentra a água da chuva numa área só: calhas, rufos e o destino dessa água precisam ser compatibilizados com a drenagem existente, sem alagar vagas nem faixa de circulação. Ao comparar propostas, confira o mesmo escopo — projeto, fabricação, montagem, telhas e acabamento — sem promessa de prazo ou resultado que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "Qual telha usar numa cobertura comercial no Capão Raso?",
        "Depende do uso: telha metálica para sombra fechada em vagas e áreas de proteção, policarbonato onde a luz natural importa e telha sanduíche termoacústica quando conforto térmico e acústico fazem diferença. A definição é do projeto, após a avaliação do local.",
      ],
      [
        "A Alumimec atende o Capão Raso, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Tatuquara",
    city: "Curitiba",
    slug: "tatuquara",
    topic: "Cobertura metálica no Tatuquara, em Curitiba: garagem e comércio",
    description:
      "Planeje uma cobertura metálica no Tatuquara, em Curitiba: garagem residencial, vagas de comércio, apoios, calhas e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva se a cobertura é para casa ou comércio",
        "Explique como o imóvel funciona no Tatuquara — casa, loja, oficina ou prestadora de serviços — e o que a cobertura precisa proteger: carro da família, vagas de clientes, mercadoria ou área de trabalho. Informe quantos veículos ficam embaixo, se o espaço também serve de passagem ou área de estar e como o portão abre. É esse uso que orienta vão, altura e posição dos apoios.",
      ],
      [
        "Apoios sem travar vaga nem passagem",
        "Pilar no meio da vaga ou calha pingando na entrada são problemas de projeto. Indique onde as pessoas descem do carro, por onde entram no imóvel e onde ficam portão, calçada e acesso de fornecedores. Medidas aproximadas e fotos do local ajudam na conversa inicial; fixação na parede ou pilares próprios são definidos no projeto, após a avaliação das condições do imóvel.",
      ],
      [
        "Telha, calha e proposta com escopo completo",
        "Para garagem e vagas, a telha metálica cria sombra fechada com boa durabilidade e baixa manutenção; o policarbonato entra onde a luz natural importa, e a telha sanduíche termoacústica quando pessoas permanecem embaixo da cobertura. Calhas e rufos conduzem a água da chuva sem alagar vaga, calçada ou terreno vizinho. Ao comparar propostas, confira o mesmo escopo — projeto, fabricação, montagem, telhas, calhas e acabamento — sem promessa de preço ou prazo que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "Qual telha usar numa cobertura no Tatuquara?",
        "Depende do uso: telha metálica para sombra fechada em garagem e vagas, policarbonato onde a luz natural importa e telha sanduíche termoacústica quando conforto térmico e acústico fazem diferença. A definição é do projeto, após a avaliação do local.",
      ],
      [
        "A Alumimec atende o Tatuquara, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Sítio Cercado",
    city: "Curitiba",
    slug: "sitio-cercado",
    topic: "Cobertura metálica no Sítio Cercado, em Curitiba: garagem e comércio",
    description:
      "Planeje uma cobertura metálica no Sítio Cercado, em Curitiba: garagem residencial, vagas de comércio, apoios, calhas e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva se a cobertura é para casa ou comércio",
        "Explique como o imóvel funciona no Sítio Cercado — casa, loja, oficina ou prestadora de serviços — e o que a cobertura precisa proteger: carro da família, vagas de clientes, mercadoria ou área de trabalho. Informe quantos veículos ficam embaixo, se o espaço também serve de passagem ou área de estar e como o portão abre. É esse uso que orienta vão, altura e posição dos apoios.",
      ],
      [
        "Apoios sem travar vaga nem passagem",
        "Pilar no meio da vaga ou calha pingando na entrada são problemas de projeto. Indique onde as pessoas descem do carro, por onde entram no imóvel e onde ficam portão, calçada e acesso de fornecedores. Medidas aproximadas e fotos do local ajudam na conversa inicial; fixação na parede ou pilares próprios são definidos no projeto, após a avaliação das condições do imóvel.",
      ],
      [
        "Telha, calha e proposta com escopo completo",
        "Para garagem e vagas, a telha metálica cria sombra fechada com boa durabilidade e baixa manutenção; o policarbonato entra onde a luz natural importa, e a telha sanduíche termoacústica quando pessoas permanecem embaixo da cobertura. Calhas e rufos conduzem a água da chuva sem alagar vaga, calçada ou terreno vizinho. Ao comparar propostas, confira o mesmo escopo — projeto, fabricação, montagem, telhas, calhas e acabamento — sem promessa de preço ou prazo que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "Qual telha usar numa cobertura no Sítio Cercado?",
        "Depende do uso: telha metálica para sombra fechada em garagem e vagas, policarbonato onde a luz natural importa e telha sanduíche termoacústica quando conforto térmico e acústico fazem diferença. A definição é do projeto, após a avaliação do local.",
      ],
      [
        "A Alumimec atende o Sítio Cercado, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Novo Mundo",
    city: "Curitiba",
    slug: "novo-mundo",
    topic: "Cobertura metálica no Novo Mundo, em Curitiba: vagas e comércio",
    description:
      "Planeje uma cobertura metálica no Novo Mundo, em Curitiba: vagas de comércio, garagem, apoios, calhas e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva o movimento do imóvel no Novo Mundo",
        "Explique como o imóvel funciona no Novo Mundo — loja, oficina, prestadora de serviços ou casa — e quem usa a área que será coberta: clientes que param por pouco tempo, equipe o dia todo ou o carro da família. Informe quantos veículos ficam embaixo, se há entrada e saída constante e onde as pessoas descem. É esse movimento que orienta vão, altura e posição dos apoios.",
      ],
      [
        "Apoios e calhas sem travar entrada nem calçada",
        "Pilar na porta do carro ou água da chuva caindo na entrada afastam cliente e geram reclamação. Indique onde ficam portão, calçada, acesso de pedestres e área de carga ou descarga. Medidas aproximadas e fotos do local ajudam na conversa inicial; fixação na parede ou pilares próprios são definidos no projeto, após a avaliação das condições do imóvel.",
      ],
      [
        "Telha certa para cada uso e proposta completa",
        "Para vagas de curta permanência, a telha metálica cria sombra fechada com boa durabilidade e baixa manutenção; o policarbonato entra onde a luz natural importa, como área de espera ou de trabalho, e a telha sanduíche termoacústica quando pessoas permanecem embaixo da cobertura. Calhas e rufos conduzem a água sem alagar vaga, calçada ou terreno vizinho. Ao comparar propostas, confira o mesmo escopo — projeto, fabricação, montagem, telhas, calhas e acabamento — sem promessa de preço ou prazo que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "Qual telha usar numa cobertura no Novo Mundo?",
        "Depende do uso: telha metálica para sombra fechada em vagas, policarbonato onde a luz natural importa e telha sanduíche termoacústica quando conforto térmico e acústico fazem diferença. A definição é do projeto, após a avaliação do local.",
      ],
      [
        "A Alumimec atende o Novo Mundo, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Rebouças",
    city: "Curitiba",
    slug: "reboucas",
    topic: "Cobertura metálica no Rebouças, em Curitiba: vagas e serviços",
    description:
      "Planeje uma cobertura metálica no Rebouças, em Curitiba: vagas de clínicas e comércios, garagem, apoios, calhas e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva o movimento do imóvel no Rebouças",
        "Explique como o imóvel funciona no Rebouças — clínica, escritório, comércio, prestadora de serviços ou casa — e quem usa a área que será coberta: pacientes e clientes que param por pouco tempo, equipe o dia todo ou o carro da família. Informe quantos veículos ficam embaixo, se há entrada e saída constante e onde as pessoas descem. É esse movimento que orienta vão, altura e posição dos apoios.",
      ],
      [
        "Apoios e calhas sem travar entrada nem calçada",
        "Pilar na porta do carro ou água da chuva caindo na entrada afastam cliente e geram reclamação. Indique onde ficam portão, calçada, acesso de pedestres, rampas e área de embarque ou carga. Medidas aproximadas e fotos do local ajudam na conversa inicial; fixação na parede ou pilares próprios são definidos no projeto, após a avaliação das condições do imóvel.",
      ],
      [
        "Telha certa para cada uso e proposta completa",
        "Para vagas de curta permanência, a telha metálica cria sombra fechada com boa durabilidade e baixa manutenção; o policarbonato entra onde a luz natural importa, como área de espera ou de trabalho, e a telha sanduíche termoacústica quando pessoas permanecem embaixo da cobertura. Calhas e rufos conduzem a água sem alagar vaga, calçada ou terreno vizinho. Ao comparar propostas, confira o mesmo escopo — projeto, fabricação, montagem, telhas, calhas e acabamento — sem promessa de preço ou prazo que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "Qual telha usar numa cobertura no Rebouças?",
        "Depende do uso: telha metálica para sombra fechada em vagas, policarbonato onde a luz natural importa e telha sanduíche termoacústica quando conforto térmico e acústico fazem diferença. A definição é do projeto, após a avaliação do local.",
      ],
      [
        "A Alumimec atende o Rebouças, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Cristo Rei",
    city: "Curitiba",
    slug: "cristo-rei",
    topic: "Cobertura metálica no Cristo Rei, em Curitiba: vagas e área de lazer",
    description:
      "Planeje uma cobertura metálica no Cristo Rei, em Curitiba: garagem de casas e prédios, vagas de comércios, área de lazer, apoios, calhas e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva o uso da área que será coberta no Cristo Rei",
        "Explique como funciona o imóvel no Cristo Rei — casa, prédio residencial, comércio ou prestadora de serviços — e quem usa a área que será coberta: o carro da família, moradores do prédio, clientes ou a equipe. Informe quantos veículos ficam embaixo, se a cobertura também protege área de lazer, churrasqueira ou circulação, e onde as pessoas embarcam e descem. É esse uso que orienta vão, altura e posição dos apoios.",
      ],
      [
        "Apoios e calhas em ruas movimentadas e lotes estreitos",
        "O Cristo Rei mistura casas, prédios e comércios em lotes nem sempre largos, com garagem perto da calçada e vizinhos colados. Indique onde ficam portão, rampa, calçada, janelas do vizinho e a parede onde a cobertura pode encostar. Pilar no meio da manobra ou água da chuva despejada na entrada ou no terreno vizinho viram problema diário. Medidas aproximadas e fotos do local ajudam na conversa inicial; fixação na parede ou pilares próprios são definidos no projeto, após a avaliação das condições do imóvel.",
      ],
      [
        "Telha certa para cada uso e proposta completa",
        "Para garagem e vagas, a telha metálica cria sombra fechada com boa durabilidade e baixa manutenção; o policarbonato entra onde a luz natural importa, como área de lazer e corredores, e a telha sanduíche termoacústica quando pessoas permanecem embaixo da cobertura, em área gourmet ou espaço de trabalho. Calhas e rufos conduzem a água sem alagar garagem, calçada ou terreno vizinho. Ao comparar propostas, confira o mesmo escopo — projeto, fabricação, montagem, telhas, calhas e acabamento — sem promessa de preço ou prazo que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "Qual telha usar numa cobertura no Cristo Rei?",
        "Depende do uso: telha metálica para sombra fechada em garagem e vagas, policarbonato onde a luz natural importa e telha sanduíche termoacústica quando conforto térmico e acústico fazem diferença. A definição é do projeto, após a avaliação do local.",
      ],
      [
        "A Alumimec atende o Cristo Rei, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Alto da Glória",
    city: "Curitiba",
    slug: "alto-da-gloria",
    topic: "Cobertura metálica no Alto da Glória, em Curitiba: garagem e comércio",
    description:
      "Planeje uma cobertura metálica no Alto da Glória, em Curitiba: garagem de casas e prédios, vagas de comércios e serviços, apoios, calhas e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva o uso da área que será coberta no Alto da Glória",
        "Explique como funciona o imóvel no Alto da Glória — casa, prédio residencial, comércio ou prestadora de serviços perto do Centro e do Centro Cívico — e quem usa a área que será coberta: o carro da família, moradores do prédio, clientes ou a equipe. Informe quantos veículos ficam embaixo, se a cobertura também protege entrada, área de lazer ou circulação, e onde as pessoas embarcam e descem. É esse uso que orienta vão, altura e posição dos apoios.",
      ],
      [
        "Apoios e calhas em lotes centrais e vizinhos colados",
        "O Alto da Glória mistura casas antigas, prédios e comércios em lotes centrais, com garagem perto da calçada e vizinhos colados. Indique onde ficam portão, rampa, calçada, janelas do vizinho e a parede onde a cobertura pode encostar. Pilar no meio da manobra ou água da chuva despejada na entrada ou no terreno vizinho viram problema diário. Medidas aproximadas e fotos do local ajudam na conversa inicial; fixação na parede ou pilares próprios são definidos no projeto, após a avaliação das condições do imóvel.",
      ],
      [
        "Telha certa para cada uso e proposta completa",
        "Para garagem e vagas, a telha metálica cria sombra fechada com boa durabilidade e baixa manutenção; o policarbonato entra onde a luz natural importa, como entradas, corredores e área de lazer, e a telha sanduíche termoacústica quando pessoas permanecem embaixo da cobertura, em área gourmet ou espaço de trabalho. Calhas e rufos conduzem a água sem alagar garagem, calçada ou terreno vizinho. Ao comparar propostas, confira o mesmo escopo — projeto, fabricação, montagem, telhas, calhas e acabamento — sem promessa de preço ou prazo que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "Qual telha usar numa cobertura no Alto da Glória?",
        "Depende do uso: telha metálica para sombra fechada em garagem e vagas, policarbonato onde a luz natural importa e telha sanduíche termoacústica quando conforto térmico e acústico fazem diferença. A definição é do projeto, após a avaliação do local.",
      ],
      [
        "A Alumimec atende o Alto da Glória, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Cabral",
    city: "Curitiba",
    slug: "cabral",
    topic: "Cobertura metálica no Cabral, em Curitiba: garagem e comércio",
    description:
      "Planeje uma cobertura metálica no Cabral, em Curitiba: garagem de casas e prédios, vagas de comércios e clínicas, apoios, calhas e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva o uso da área que será coberta no Cabral",
        "Explique como funciona o imóvel no Cabral — casa, prédio residencial, comércio, clínica ou prestadora de serviços num bairro tradicional entre o Centro e a região norte — e quem usa a área que será coberta: o carro da família, moradores do prédio, clientes ou a equipe. Informe quantos veículos ficam embaixo, se a cobertura também protege entrada, área de lazer ou circulação, e onde as pessoas embarcam e descem. É esse uso que orienta vão, altura e posição dos apoios.",
      ],
      [
        "Apoios e calhas em lotes consolidados e vizinhos próximos",
        "O Cabral mistura casas antigas, prédios e comércios em lotes consolidados, com garagem perto da calçada e vizinhos próximos. Indique onde ficam portão, rampa, calçada, janelas do vizinho e a parede onde a cobertura pode encostar. Pilar no meio da manobra ou água da chuva despejada na entrada ou no terreno vizinho viram problema diário. Medidas aproximadas e fotos do local ajudam na conversa inicial; fixação na parede ou pilares próprios são definidos no projeto, após a avaliação das condições do imóvel.",
      ],
      [
        "Telha certa para cada uso e proposta completa",
        "Para garagem e vagas, a telha metálica cria sombra fechada com boa durabilidade e baixa manutenção; o policarbonato entra onde a luz natural importa, como entradas, corredores e área de lazer, e a telha sanduíche termoacústica quando pessoas permanecem embaixo da cobertura, em área gourmet ou espaço de trabalho. Calhas e rufos conduzem a água sem alagar garagem, calçada ou terreno vizinho. Ao comparar propostas, confira o mesmo escopo — projeto, fabricação, montagem, telhas, calhas e acabamento — sem promessa de preço ou prazo que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "Qual telha usar numa cobertura no Cabral?",
        "Depende do uso: telha metálica para sombra fechada em garagem e vagas, policarbonato onde a luz natural importa e telha sanduíche termoacústica quando conforto térmico e acústico fazem diferença. A definição é do projeto, após a avaliação do local.",
      ],
      [
        "A Alumimec atende o Cabral, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
  {
    name: "Capão da Imbuia",
    city: "Curitiba",
    slug: "capao-da-imbuia",
    topic: "Cobertura metálica no Capão da Imbuia, em Curitiba: garagem e comércio",
    description:
      "Planeje uma cobertura metálica no Capão da Imbuia, em Curitiba: garagem de casas, vagas de comércios, apoios, calhas e as informações para consultar a Alumimec.",
    service: 1,
    sections: [
      [
        "Descreva o uso da área que será coberta no Capão da Imbuia",
        "Explique como funciona o imóvel no Capão da Imbuia — casa, comércio de bairro ou prestadora de serviços na região leste de Curitiba, perto do Bosque Municipal Capão da Imbuia e do Museu de História Natural — e quem usa a área que será coberta: o carro da família, clientes ou a equipe. Informe quantos veículos ficam embaixo, se a cobertura também protege entrada, área de lazer ou circulação, e onde as pessoas embarcam e descem. É esse uso que orienta vão, altura e posição dos apoios.",
      ],
      [
        "Apoios e calhas em lotes de bairro residencial consolidado",
        "O Capão da Imbuia é um bairro residencial consolidado, com casas em lotes de frente estreita, garagem perto da calçada e vizinhos próximos. Indique onde ficam portão, rampa, calçada, janelas do vizinho e a parede onde a cobertura pode encostar. Pilar no meio da manobra ou água da chuva despejada na entrada ou no terreno vizinho viram problema diário. Medidas aproximadas e fotos do local ajudam na conversa inicial; fixação na parede ou pilares próprios são definidos no projeto, após a avaliação das condições do imóvel.",
      ],
      [
        "Telha certa para cada uso e proposta completa",
        "Para garagem e vagas, a telha metálica cria sombra fechada com boa durabilidade e baixa manutenção; o policarbonato entra onde a luz natural importa, como entradas, corredores e área de lazer, e a telha sanduíche termoacústica quando pessoas permanecem embaixo da cobertura, em área gourmet ou espaço de trabalho. Calhas e rufos conduzem a água sem alagar garagem, calçada ou terreno vizinho. Ao comparar propostas, confira o mesmo escopo — projeto, fabricação, montagem, telhas, calhas e acabamento — sem promessa de preço ou prazo que não esteja na proposta.",
      ],
    ],
    faq: [
      [
        "Qual telha usar numa cobertura no Capão da Imbuia?",
        "Depende do uso: telha metálica para sombra fechada em garagem e vagas, policarbonato onde a luz natural importa e telha sanduíche termoacústica quando conforto térmico e acústico fazem diferença. A definição é do projeto, após a avaliação do local.",
      ],
      [
        "A Alumimec atende o Capão da Imbuia, em Curitiba?",
        "Sim, por deslocamento ao local da obra, a partir da sede em São José dos Pinhais. Envie o endereço com CEP, fotos e as medidas aproximadas para que projeto, acesso e agendamento sejam avaliados. Não há outra filial declarada.",
      ],
    ],
  },
];
export const STAGE_THREE_GUIDES: LocalGuide[] = drafts.map((d) => {
  const m = territory.municipalities.find((m) => m.city === d.city)!;
  if (!m.names.some((n) => n.name === d.name))
    throw new Error("Local não verificado: " + d.name);
  const citySlug = d.city
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replaceAll(" ", "-");
  return {
    ...d,
    path:
      d.city === "Curitiba"
        ? "/bairro/" + d.slug
        : "/bairro/" + citySlug + "/" + d.slug,
    title: d.topic + " | Alumimec",
    source: m.source,
    territorial: `${d.name} consta na ${d.city === "Piraquara" ? "Lei municipal 2672/2026 de Piraquara" : "malha de bairros do IBGE de 2022 para " + d.city}. A Alumimec atende por deslocamento ao local da obra, com avaliação do projeto e agendamento. Este guia apresenta uma aplicação possível do serviço; não afirma uma obra realizada ou uma característica predominante do bairro.`,
  };
});
