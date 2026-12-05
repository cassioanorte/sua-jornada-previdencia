// Conteúdo aprofundado das páginas de cidade prioritárias (out/2026).
// Cada cidade tem texto próprio: contexto local, seções por benefício, FAQ
// (com schema FAQPage), cidades vizinhas e posts do blog relacionados.
// Regras: Provimento 205/2021 da OAB (informativo, sem promessa de resultado,
// sem preço), nada de endereço/telefone/número de casos que não esteja no site.

export interface CityServiceBlock {
  title: string;
  text: string;
  /** Rota do benefício (sem barra final; a página acrescenta). Opcional: bloco só informativo. */
  href?: string;
}

export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityBlogLink {
  slug: string;
  label: string;
}

export interface CityExtra {
  /** Como funciona o atendimento do INSS para quem mora na cidade. */
  inssInfo: string;
  /** Como o escritório atende quem mora na cidade (presencial/online). */
  howWeServe: string;
  services: CityServiceBlock[];
  faq: CityFaq[];
  /** Slugs de outras páginas de cidade (vizinhas), na ordem de exibição. */
  neighbors: string[];
  blog: CityBlogLink[];
}

export const cityExtras: Record<string, CityExtra> = {
  "caxias-do-sul": {
    inssInfo:
      "Caxias do Sul tem agência própria da Previdência Social (APS), mas a maior parte dos pedidos hoje começa pelo Meu INSS ou pelo telefone 135. A agência e o horário de perícia ou de atendimento presencial são definidos no agendamento, de acordo com o endereço informado. Quando o pedido é negado e o caso vai para a Justiça, as ações contra o INSS tramitam, em regra, na Justiça Federal; as que envolvem acidente de trabalho seguem para a Justiça Estadual.",
    howWeServe:
      "Para quem mora em Caxias do Sul, a análise pode ser feita totalmente online, com envio de documentos e reuniões por vídeo, ou presencialmente nos nossos escritórios de Nova Petrópolis e Gramado, na mesma região da Serra. Atendemos também quem mora nos distritos e no interior do município, como Ana Rech, Vila Cristina, Fazenda Souza e Criúva.",
    services: [
      {
        title: "Aposentadoria especial na indústria de Caxias do Sul",
        text: "Metalúrgicos, soldadores, torneiros, pintores industriais e trabalhadores de fundição costumam ter períodos com exposição a ruído, calor, fumos metálicos ou produtos químicos. Esse tempo pode contar como especial, desde que bem documentado no PPP e no LTCAT da empresa. Antes do pedido, vale conferir se os formulários descrevem corretamente cada função e cada período.",
        href: "/aposentadoria-especial",
      },
      {
        title: "Auxílio-acidente para quem ficou com sequela",
        text: "Acidentes com máquinas, prensas e ferramentas fazem parte da rotina industrial da cidade. Quem fica com sequela permanente que reduz a capacidade para o trabalho pode ter direito ao auxílio-acidente, que tem natureza indenizatória e pode ser recebido junto com o salário. O acidente não precisa ter ocorrido no trabalho: acidentes de trânsito e domésticos também podem ser analisados.",
        href: "/auxilio-acidente",
      },
      {
        title: "Auxílio-doença e perícia médica",
        text: "Lesões por esforço repetitivo, problemas de coluna e doenças ocupacionais são frequentes entre trabalhadores da indústria e do comércio caxiense. O pedido de benefício por incapacidade depende da perícia do INSS ou da análise documental do Atestmed, e a qualidade dos laudos e exames faz diferença na avaliação.",
        href: "/auxilio-doenca",
      },
      {
        title: "BPC/LOAS para idosos e pessoas com deficiência",
        text: "O BPC é um benefício assistencial de um salário mínimo para pessoas com 65 anos ou mais e pessoas com deficiência de baixa renda, sem exigência de contribuição. O Cadastro Único precisa estar atualizado no CRAS que atende o bairro da família antes do pedido ao INSS.",
        href: "/bpc-loas",
      },
      {
        title: "Pensão por morte",
        text: "Cônjuges, companheiros e filhos de segurado falecido podem pedir a pensão por morte. Para companheiros, a comprovação da união estável costuma ser o ponto mais delicado, e o prazo do pedido influencia a partir de quando o benefício é pago.",
        href: "/pensao-morte",
      },
    ],
    faq: [
      {
        question: "Moro em Caxias do Sul. Preciso ir até o escritório para ser atendido?",
        answer: "Não. O atendimento pode ser feito de forma online, com envio de documentos e reuniões por vídeo. Quem prefere atendimento presencial pode agendar nos escritórios de Nova Petrópolis ou Gramado.",
      },
      {
        question: "Trabalho em metalúrgica em Caxias do Sul. Meu tempo pode contar como especial?",
        answer: "Pode, se houver exposição a agentes nocivos como ruído acima do limite, calor ou produtos químicos, comprovada por PPP e LTCAT. Cada período e cada função são analisados separadamente, e as regras mudaram com a reforma da Previdência de 2019, por isso a análise do histórico completo é importante.",
      },
      {
        question: "A empresa onde trabalhei em Caxias fechou. Como consigo o PPP?",
        answer: "Quando a empresa encerra as atividades, existem caminhos alternativos, como buscar documentos com o síndico da massa falida, usar laudos de empresas do mesmo ramo ou produzir prova técnica no processo judicial. A viabilidade depende do caso concreto.",
      },
      {
        question: "Tive um acidente fora do trabalho e fiquei com sequela. Tenho direito ao auxílio-acidente?",
        answer: "O auxílio-acidente pode ser concedido em acidentes de qualquer natureza, inclusive de trânsito ou domésticos, quando a sequela reduz a capacidade para o trabalho habitual. É devido a empregados, empregados domésticos, trabalhadores avulsos e segurados especiais.",
      },
      {
        question: "O INSS negou meu auxílio-doença em Caxias do Sul. O que posso fazer?",
        answer: "É possível apresentar recurso administrativo, fazer novo pedido com documentação médica mais completa ou, conforme o caso, ingressar com ação judicial. A escolha do caminho depende do motivo da negativa e dos documentos disponíveis.",
      },
      {
        question: "Quem mora no interior de Caxias e trabalha na agricultura pode pedir aposentadoria rural?",
        answer: "Sim. Produtores rurais em regime de economia familiar podem ser segurados especiais e se aposentar por idade com 60 anos (homens) ou 55 anos (mulheres), comprovando 15 anos de atividade rural. Se houver também tempo urbano, a aposentadoria híbrida pode ser uma alternativa.",
      },
    ],
    neighbors: ["farroupilha", "flores-da-cunha", "bento-goncalves", "nova-petropolis", "gramado"],
    blog: [
      { slug: "aposentadoria-especial-soldador-metalurgico", label: "Aposentadoria especial do soldador e do metalúrgico" },
      { slug: "ppp-ltcat-aposentadoria-especial-empresa-fechou", label: "PPP e LTCAT: e se a empresa fechou?" },
      { slug: "auxilio-acidente-sequela-permanente-o-que-e", label: "Auxílio-acidente: pago junto com o salário" },
      { slug: "inss-negou-auxilio-doenca-o-que-fazer", label: "INSS negou o auxílio-doença: o que fazer" },
    ],
  },

  "bento-goncalves": {
    inssInfo:
      "Bento Gonçalves conta com agência própria da Previdência Social (APS). Mesmo assim, o pedido de benefício normalmente é feito pelo Meu INSS ou pelo telefone 135, e a agência para perícia ou atendimento presencial é indicada no agendamento conforme o endereço do segurado. Se o caso precisar ir para a Justiça, as ações contra o INSS tramitam, em regra, na Justiça Federal, e as de acidente de trabalho na Justiça Estadual.",
    howWeServe:
      "Moradores de Bento Gonçalves podem ser atendidos de forma online, com reuniões por vídeo e envio digital de documentos, ou presencialmente nos nossos escritórios de Nova Petrópolis e Gramado. Atendemos também famílias do interior do município, como o Vale dos Vinhedos, Faria Lemos, Tuiuty e São Pedro.",
    services: [
      {
        title: "Aposentadoria rural e híbrida na viticultura",
        text: "Muitas famílias de Bento Gonçalves trabalham há gerações no cultivo da uva. Quem atua em regime de economia familiar pode ser segurado especial e ter direito à aposentadoria rural por idade. Notas de produtor, bloco do produtor rural e documentos da propriedade ajudam a comprovar o período. Quem alternou trabalho na roça e na cidade pode avaliar a aposentadoria híbrida.",
        href: "/aposentadoria-rural",
      },
      {
        title: "Aposentadoria especial no polo moveleiro e industrial",
        text: "Trabalhadores da indústria de móveis podem ter exposição a ruído de serras e máquinas, poeira de madeira, colas, vernizes e solventes. Esses períodos podem ser reconhecidos como especiais quando o PPP e o LTCAT registram a exposição de forma adequada.",
        href: "/aposentadoria-especial",
      },
      {
        title: "Auxílio-acidente após acidente com sequela",
        text: "Cortes, amputações e lesões em máquinas da indústria moveleira, ou acidentes na lavoura, podem deixar sequelas que reduzem a capacidade para o trabalho. Nesses casos, o auxílio-acidente pode ser analisado, inclusive para segurados especiais rurais.",
        href: "/auxilio-acidente",
      },
      {
        title: "Auxílio-doença",
        text: "Para quem precisa se afastar por doença ou lesão, o benefício por incapacidade temporária depende da perícia do INSS ou da análise documental do Atestmed. Laudos detalhados, com CID, limitações e tempo estimado de afastamento, ajudam na avaliação.",
        href: "/auxilio-doenca",
      },
      {
        title: "BPC/LOAS e pensão por morte",
        text: "O BPC/LOAS atende idosos a partir de 65 anos e pessoas com deficiência de baixa renda, com Cadastro Único atualizado no CRAS do município. Já a pensão por morte é destinada aos dependentes do segurado falecido, com regras de duração que variam conforme a idade do cônjuge e o tempo de união.",
        href: "/bpc-loas",
      },
    ],
    faq: [
      {
        question: "Vocês atendem moradores de Bento Gonçalves sem precisar viajar?",
        answer: "Sim. Todo o atendimento pode ser feito online. Para quem prefere conversar pessoalmente, há atendimento presencial com agendamento nos escritórios de Nova Petrópolis e Gramado.",
      },
      {
        question: "Trabalhei na colônia com a família e depois fui para a indústria. Posso somar os dois tempos?",
        answer: "Pode ser possível pela aposentadoria por idade híbrida, que soma o tempo rural e o urbano. Nela, a idade exigida é a da aposentadoria urbana. A análise considera os documentos que comprovam o período na agricultura.",
      },
      {
        question: "Quais documentos ajudam a comprovar o trabalho na uva para o INSS?",
        answer: "Notas fiscais de venda da produção, bloco do produtor rural, cadastro em cooperativa ou vinícola, documentos da terra (matrícula, ITR, contrato de arrendamento), declarações de sindicato e registros civis com a profissão de agricultor. Quanto mais documentos ao longo do tempo, melhor.",
      },
      {
        question: "Trabalho em fábrica de móveis. Posso ter direito à aposentadoria especial?",
        answer: "Depende da exposição registrada no PPP e no LTCAT, como ruído acima do limite de tolerância ou contato com agentes químicos. Cada função e cada período são avaliados separadamente.",
      },
      {
        question: "O auxílio-acidente impede que eu continue trabalhando?",
        answer: "Não. O auxílio-acidente tem natureza indenizatória e pode ser recebido junto com o salário. Ele é pago até a aposentadoria.",
      },
      {
        question: "Quem atende questões de família em Bento Gonçalves?",
        answer: "A Spier & Anorte atua em Direito Previdenciário. Questões como divórcio, guarda e pensão alimentícia não fazem parte das nossas áreas de atuação. Se a sua dúvida envolver pensão por morte do INSS, BPC ou outro benefício previdenciário, podemos analisar o seu caso.",
      },
    ],
    neighbors: ["garibaldi", "carlos-barbosa", "farroupilha", "caxias-do-sul", "flores-da-cunha"],
    blog: [
      { slug: "aposentadoria-rural-segurado-especial-como-comprovar", label: "Aposentadoria rural: como comprovar" },
      { slug: "aposentadoria-idade-hibrida-rural-urbano", label: "Aposentadoria híbrida: tempo rural e urbano" },
      { slug: "por-que-inss-nega-aposentadoria-rural", label: "Por que o INSS nega a aposentadoria rural" },
      { slug: "aposentadoria-especial-agente-nocivo-como-comprovar", label: "Aposentadoria especial: como comprovar" },
    ],
  },

  gramado: {
    inssInfo:
      "Quem mora em Gramado faz o pedido de benefício pelo Meu INSS ou pelo telefone 135. Quando há perícia médica ou atendimento presencial, a agência e o horário são definidos no agendamento, conforme o endereço informado. Por isso, conferir o endereço cadastrado e acompanhar os avisos no Meu INSS evita perder perícias marcadas.",
    howWeServe:
      "Temos sede própria em Gramado, na Rua Berna, 715, Vila Suíça, com atendimento presencial agendado. Quem preferir pode ser atendido de forma online. Atendemos moradores do centro, dos bairros e do interior do município, além de quem vive nas cidades vizinhas.",
    services: [
      {
        title: "Aposentadorias para quem trabalha no turismo",
        text: "Hotelaria, gastronomia, comércio e eventos movem a economia de Gramado, com muitos vínculos sazonais, períodos sem registro e trabalho como autônomo ou MEI. Antes de pedir a aposentadoria, conferir o CNIS ajuda a identificar vínculos faltando, salários incorretos e contribuições em atraso que podem fazer diferença no valor.",
        href: "/aposentadoria-tempo",
      },
      {
        title: "Auxílio-acidente",
        text: "Quedas, fraturas, cortes em cozinhas industriais e acidentes de trânsito na serra podem deixar sequelas permanentes. Quando a sequela reduz a capacidade para o trabalho, o auxílio-acidente pode ser analisado, mesmo que a pessoa tenha voltado a trabalhar.",
        href: "/auxilio-acidente",
      },
      {
        title: "Auxílio-doença",
        text: "Quem precisa se afastar por doença ou lesão depende da perícia do INSS ou da análise documental do Atestmed. Para trabalhadores com contrato temporário de temporada, verificar a qualidade de segurado na data da incapacidade é um ponto importante.",
        href: "/auxilio-doenca",
      },
      {
        title: "BPC/LOAS",
        text: "Idosos a partir de 65 anos e pessoas com deficiência de baixa renda podem pedir o BPC, sem precisar ter contribuído ao INSS. O Cadastro Único deve estar atualizado no CRAS de Gramado antes do pedido.",
        href: "/bpc-loas",
      },
      {
        title: "Pensão por morte",
        text: "A pensão por morte é destinada aos dependentes do segurado falecido. A duração do benefício varia conforme a idade do cônjuge ou companheiro e o tempo de união, e pedir dentro do prazo legal influencia a data de início do pagamento.",
        href: "/pensao-morte",
      },
    ],
    faq: [
      {
        question: "Onde fica o escritório em Gramado?",
        answer: "Na Rua Berna, 715, Vila Suíça, Gramado/RS, CEP 95670-554. O atendimento presencial é feito com agendamento pelo WhatsApp (54) 99987-0786 ou pelo telefone (54) 3286-7220.",
      },
      {
        question: "Trabalho por temporada em hotel ou restaurante. Esses períodos contam para a aposentadoria?",
        answer: "Contam, desde que registrados ou com contribuição recolhida. É comum que vínculos curtos não apareçam corretamente no CNIS, por isso vale conferir o extrato e reunir carteira de trabalho, contracheques e termos de rescisão.",
      },
      {
        question: "Sou MEI em Gramado. Tenho direito a benefícios do INSS?",
        answer: "O MEI que paga o DAS em dia tem direito a aposentadoria por idade, auxílio-doença, salário-maternidade e, para os dependentes, pensão por morte. A contribuição do MEI, em regra, não vale para aposentadoria por tempo de contribuição sem complementação.",
      },
      {
        question: "Fiquei com sequela depois de um acidente. Posso receber auxílio-acidente e continuar trabalhando?",
        answer: "Sim. O auxílio-acidente tem natureza indenizatória e pode ser recebido junto com o salário. É devido a empregados, empregados domésticos, trabalhadores avulsos e segurados especiais.",
      },
      {
        question: "Moro em Gramado e não consigo ir até o escritório. Posso ser atendido?",
        answer: "Sim. O atendimento online inclui reunião por vídeo e envio de documentos pelo WhatsApp ou e-mail.",
      },
      {
        question: "Quanto tempo depois do falecimento posso pedir a pensão por morte?",
        answer: "O pedido pode ser feito a qualquer momento, mas o prazo influencia a data de início do pagamento. Feito em até 90 dias do óbito (ou 180 dias para filhos menores de 16 anos), o benefício é pago desde a data do falecimento; depois disso, a partir da data do pedido.",
      },
      {
        question: "Quem é a Spier & Anorte Sociedade de Advogados?",
        answer: "É uma sociedade de advogados com sede em Gramado/RS e escritório em Nova Petrópolis/RS, registrada na OAB/RS sob o nº 4.809. Atua em Direito Previdenciário desde 2013, com atendimento presencial agendado e online para todo o Brasil.",
      },
      {
        question: "Quais advogados atendem no escritório e qual o registro na OAB?",
        answer: "Cassio Fraga Anorte (OAB/RS 73.679), Rodrigo Fernando Shoeler Spier (OAB/RS 70.421) e Paloma Nicole Schabarum (OAB/RS 125.105). Os registros podem ser conferidos no Cadastro Nacional dos Advogados, no site da OAB.",
      },
      {
        question: "Em quais áreas o escritório atua?",
        answer: "Em Direito Previdenciário: aposentadorias (idade, tempo de contribuição, especial, rural e da pessoa com deficiência), auxílio por incapacidade (auxílio-doença), auxílio-acidente, BPC/LOAS, pensão por morte, salário-maternidade, revisões de benefícios do INSS e planejamento previdenciário.",
      },
      {
        question: "Como funciona o atendimento?",
        answer: "O primeiro contato é feito pelo WhatsApp (54) 99987-0786 ou pelo telefone (54) 3286-7220. O atendimento pode ser presencial, com horário agendado, ou online, com reunião por vídeo e envio de documentos. Cada caso é analisado individualmente, e a análise não garante resultado nem a concessão do benefício.",
      },
    ],
    neighbors: ["canela", "nova-petropolis", "tres-coroas", "caxias-do-sul", "sao-francisco-de-paula"],
    blog: [
      { slug: "conferir-cnis-antes-de-solicitar-aposentadoria", label: "Conferir o CNIS antes de pedir a aposentadoria" },
      { slug: "auxilio-acidente-quem-tem-direito", label: "Auxílio-acidente: quem tem direito" },
      { slug: "como-pedir-auxilio-doenca-passo-a-passo", label: "Como pedir auxílio-doença: passo a passo" },
      { slug: "pensao-por-morte", label: "Pensão por morte: guia completo" },
    ],
  },

  canela: {
    inssInfo:
      "Em Canela, o pedido de benefício começa pelo Meu INSS ou pelo telefone 135. Se houver perícia médica ou atendimento presencial, a agência é indicada no agendamento conforme o endereço do segurado. Muitos serviços, como o Atestmed para afastamentos mais curtos, podem ser feitos sem sair de casa.",
    howWeServe:
      "Nosso escritório fica em Gramado, a cerca de 7 km de Canela, com atendimento presencial agendado. Também atendemos de forma online. Muitos moradores de Canela trabalham em Gramado e vice-versa, e atendemos as duas pontas dessa rotina.",
    services: [
      {
        title: "Aposentadorias de quem trabalha no turismo e no comércio",
        text: "Em Canela, é comum alternar empregos em parques, hotéis, restaurantes e lojas, com períodos como autônomo. Esses vínculos nem sempre aparecem corretamente no CNIS, e a conferência antes do pedido pode evitar uma aposentadoria com valor menor ou um indeferimento por falta de tempo.",
        href: "/aposentadoria-idade",
      },
      {
        title: "Auxílio-acidente",
        text: "Sequelas de fraturas, lesões em mãos e joelhos ou acidentes de trânsito podem reduzir a capacidade para o trabalho habitual. Nesses casos, o auxílio-acidente pode ser analisado, inclusive quando a pessoa já voltou a trabalhar após a alta do INSS.",
        href: "/auxilio-acidente",
      },
      {
        title: "Auxílio-doença",
        text: "O benefício por incapacidade temporária exige, em regra, 12 contribuições, salvo em acidentes e em algumas doenças graves. A documentação médica precisa mostrar por que a doença impede o trabalho, e não apenas qual é o diagnóstico.",
        href: "/auxilio-doenca",
      },
      {
        title: "BPC/LOAS",
        text: "Idosos a partir de 65 anos e pessoas com deficiência de baixa renda podem pedir o BPC. O Cadastro Único deve estar atualizado no CRAS de Canela, e a renda considerada é a do grupo familiar que mora na mesma casa.",
        href: "/bpc-loas",
      },
      {
        title: "Pensão por morte",
        text: "Dependentes do segurado falecido podem pedir a pensão. Para companheiros, documentos como conta conjunta, comprovantes de mesmo endereço e declaração de dependente em plano de saúde ajudam a comprovar a união estável.",
        href: "/pensao-morte",
      },
    ],
    faq: [
      {
        question: "Vocês têm escritório em Canela?",
        answer: "O escritório mais próximo fica em Gramado, na Rua Berna, 715, Vila Suíça, a cerca de 7 km de Canela. O atendimento também pode ser feito de forma online.",
      },
      {
        question: "Trabalhei sem carteira assinada em Canela. Esse tempo pode contar?",
        answer: "O trabalho sem registro pode ser reconhecido se houver provas, como recibos, documentos da empresa e testemunhas, normalmente em ação judicial. Também é possível, em algumas situações, recolher contribuições em atraso como autônomo.",
      },
      {
        question: "Meu pedido de BPC foi negado por causa da renda. Ainda há alternativa?",
        answer: "A lei usa como referência a renda por pessoa de até um quarto do salário mínimo, mas a Justiça admite, em muitos casos, a análise de outros elementos de vulnerabilidade, como gastos com remédios e tratamentos. Cada situação é avaliada individualmente.",
      },
      {
        question: "Recebi alta do INSS, mas ainda tenho sequela. O que posso fazer?",
        answer: "Se a sequela é permanente e reduz a capacidade para o trabalho, o auxílio-acidente pode ser analisado. Se a incapacidade continua, é possível pedir prorrogação, recorrer ou fazer novo pedido com documentação atualizada.",
      },
      {
        question: "Como companheira, tenho direito à pensão por morte?",
        answer: "Sim, desde que comprovada a união estável. A lei exige início de prova documental, e a duração da pensão varia conforme a idade da companheira e o tempo de união e de contribuição do falecido.",
      },
      {
        question: "Quais documentos separar antes de falar com o escritório?",
        answer: "Documento de identidade e CPF, carteiras de trabalho, extrato do CNIS (disponível no Meu INSS), cartas e decisões do INSS e, se for benefício por incapacidade, laudos e exames. Se não tiver tudo, a equipe orienta o que buscar.",
      },
    ],
    neighbors: ["gramado", "sao-francisco-de-paula", "tres-coroas", "nova-petropolis", "igrejinha"],
    blog: [
      { slug: "recebi-alta-do-inss-mas-fiquei-com-sequela", label: "Recebi alta do INSS, mas fiquei com sequela" },
      { slug: "bpc-loas-como-solicitar", label: "BPC/LOAS: quem tem direito e como pedir" },
      { slug: "auxilio-doenca-guia-completo-2026", label: "Auxílio-doença: guia completo" },
      { slug: "pensao-por-morte", label: "Pensão por morte: guia completo" },
    ],
  },

  "nova-petropolis": {
    inssInfo:
      "Em Nova Petrópolis, os pedidos ao INSS são feitos pelo Meu INSS ou pelo telefone 135. Quando o benefício exige perícia ou atendimento presencial, a agência é definida no agendamento conforme o endereço do segurado. Para os agricultores do município, a documentação rural reunida antes do pedido costuma ser o que mais pesa na análise.",
    howWeServe:
      "Temos escritório em Nova Petrópolis, na Av. 15 de Novembro, 1924, Sala 304, Centro, com atendimento presencial agendado, além do atendimento online. Recebemos moradores do centro e das linhas e comunidades do interior, como Linha Imperial, Pinhal Alto e Linha Brasil.",
    services: [
      {
        title: "Aposentadoria rural da agricultura familiar",
        text: "A agricultura familiar é parte importante da história de Nova Petrópolis. Quem trabalha com a família na propriedade, sem empregados permanentes, pode ser segurado especial e se aposentar por idade com 60 anos (homens) ou 55 anos (mulheres), com 15 anos de atividade rural comprovada.",
        href: "/aposentadoria-rural",
      },
      {
        title: "Aposentadorias de quem trabalha nas malharias e no comércio",
        text: "O setor de malhas e confecções emprega muitos moradores da cidade, com vínculos que às vezes se misturam com trabalho por produção em casa. Conferir o CNIS e reunir documentos de cada período ajuda a planejar a aposentadoria pela regra mais adequada.",
        href: "/aposentadoria-tempo",
      },
      {
        title: "Auxílio-acidente",
        text: "Acidentes com máquinas agrícolas, quedas e acidentes de trânsito podem deixar sequelas permanentes. O auxílio-acidente também pode ser pedido por segurados especiais rurais, quando a sequela reduz a capacidade para o trabalho.",
        href: "/auxilio-acidente",
      },
      {
        title: "Auxílio-doença",
        text: "Problemas de coluna, lesões por esforço repetitivo nas confecções e doenças que impedem o trabalho na lavoura podem justificar o afastamento. O segurado especial rural também tem direito ao benefício, comprovando a atividade no campo.",
        href: "/auxilio-doenca",
      },
      {
        title: "BPC/LOAS e pensão por morte",
        text: "O BPC/LOAS é destinado a idosos a partir de 65 anos e pessoas com deficiência de baixa renda, com Cadastro Único atualizado no CRAS. A pensão por morte atende dependentes do segurado falecido, inclusive de agricultores segurados especiais.",
        href: "/pensao-morte",
      },
    ],
    faq: [
      {
        question: "Onde fica o escritório em Nova Petrópolis?",
        answer: "Na Av. 15 de Novembro, 1924, Sala 304, Centro, Nova Petrópolis/RS, CEP 95150-000. O atendimento presencial é agendado pelo WhatsApp (54) 99987-0786 ou pelo telefone (54) 3286-7220.",
      },
      {
        question: "Sou agricultor em Nova Petrópolis. Como comprovo a atividade rural?",
        answer: "Notas de venda da produção, bloco do produtor, documentos da terra, cadastro em cooperativa, declaração de sindicato e certidões com a profissão de agricultor ajudam a comprovar. A autodeclaração do segurado especial também faz parte do pedido.",
      },
      {
        question: "Minha esposa trabalha comigo na propriedade. Ela também pode se aposentar como rural?",
        answer: "Sim. Os membros da família que trabalham juntos em regime de economia familiar podem ser segurados especiais. Documentos em nome do marido ou do pai podem servir de prova para os demais integrantes do grupo familiar, conforme o caso.",
      },
      {
        question: "Trabalhei na roça e depois em malharia. Qual aposentadoria posso pedir?",
        answer: "Pode ser possível a aposentadoria híbrida, que soma o tempo rural e o urbano, com a idade da regra urbana. Também é preciso avaliar se o tempo urbano sozinho permite outra regra mais vantajosa.",
      },
      {
        question: "Vocês atendem quem mora no interior de Nova Petrópolis?",
        answer: "Sim. Atendemos moradores das linhas e comunidades do interior, presencialmente no escritório do Centro ou de forma online.",
      },
      {
        question: "O auxílio-acidente vale para quem trabalha na agricultura?",
        answer: "Vale para o segurado especial rural, quando um acidente deixa sequela permanente que reduz a capacidade para o trabalho. O benefício tem natureza indenizatória e é pago até a aposentadoria.",
      },
    ],
    neighbors: ["gramado", "caxias-do-sul", "carlos-barbosa", "canela", "bento-goncalves"],
    blog: [
      { slug: "aposentadoria-rural-segurado-especial-como-comprovar", label: "Aposentadoria rural: como comprovar" },
      { slug: "aposentadoria-idade-hibrida-rural-urbano", label: "Aposentadoria híbrida: tempo rural e urbano" },
      { slug: "trf4-amplia-tempo-rural-mantem-atividade-especial", label: "TRF4 e o tempo rural" },
      { slug: "auxilio-acidente-ou-auxilio-doenca-diferenca", label: "Auxílio-acidente ou auxílio-doença?" },
    ],
  },

  "tres-coroas": {
    inssInfo:
      "Em Três Coroas, o pedido de benefício é feito pelo Meu INSS ou pelo telefone 135. Quando há perícia ou atendimento presencial, a agência é indicada no agendamento de acordo com o endereço informado, e pode ficar em outra cidade da região. Vale conferir o local antes do dia marcado para não perder a perícia.",
    howWeServe:
      "Nosso escritório mais próximo fica em Gramado, a cerca de 35 km de Três Coroas, com atendimento presencial agendado. O atendimento também pode ser feito de forma online, com reuniões por vídeo e envio de documentos pelo WhatsApp.",
    services: [
      {
        title: "Aposentadoria especial no setor calçadista",
        text: "Três Coroas tem forte tradição na indústria de calçados. Trabalhadores de fábricas e ateliês podem ter tido contato com colas, solventes e ruído de máquinas. Esses períodos podem ser analisados como especiais, a partir do PPP e do LTCAT de cada empresa.",
        href: "/aposentadoria-especial",
      },
      {
        title: "Auxílio-doença por lesões do trabalho repetitivo",
        text: "Tendinites, bursites e problemas de coluna são comuns em linhas de produção. O benefício por incapacidade depende da perícia do INSS ou do Atestmed, e laudos que descrevem as limitações para a função exercida ajudam na avaliação.",
        href: "/auxilio-doenca",
      },
      {
        title: "Auxílio-acidente",
        text: "Lesões em mãos e dedos em máquinas de corte e costura, ou acidentes de trânsito na região, podem deixar sequelas permanentes. Nesses casos, o auxílio-acidente pode ser analisado e recebido junto com o salário.",
        href: "/auxilio-acidente",
      },
      {
        title: "BPC/LOAS",
        text: "Idosos a partir de 65 anos e pessoas com deficiência de baixa renda podem pedir o BPC, com Cadastro Único atualizado no CRAS de Três Coroas. Não é preciso ter contribuído ao INSS.",
        href: "/bpc-loas",
      },
      {
        title: "Pensão por morte",
        text: "Dependentes de segurado falecido podem pedir a pensão por morte. Se o falecido estava desempregado, é importante verificar se ainda mantinha a qualidade de segurado na data do óbito.",
        href: "/pensao-morte",
      },
    ],
    faq: [
      {
        question: "Moro em Três Coroas. Como funciona o atendimento?",
        answer: "O atendimento pode ser online, com reunião por vídeo e envio de documentos, ou presencial no escritório de Gramado, com agendamento pelo WhatsApp (54) 99987-0786.",
      },
      {
        question: "Trabalhei a vida toda em fábrica de calçados. Posso ter aposentadoria especial?",
        answer: "Depende da exposição a agentes nocivos registrada no PPP e no LTCAT, como solventes, colas e ruído acima do limite. Cada empresa e cada função são analisadas separadamente, e as regras mudaram com a reforma da Previdência de 2019.",
      },
      {
        question: "A fábrica onde trabalhei fechou. Ainda consigo comprovar o tempo especial?",
        answer: "Há alternativas, como laudos de empresas similares, documentos sindicais e perícia técnica no processo judicial. A viabilidade depende de cada caso.",
      },
      {
        question: "Tenho tendinite por causa do trabalho. Posso pedir auxílio-doença?",
        answer: "Se a tendinite impede o trabalho, o benefício por incapacidade pode ser pedido. Quando a doença tem relação com o trabalho, isso também deve constar na documentação, pois traz efeitos próprios, como dispensa de carência.",
      },
      {
        question: "Meu marido faleceu desempregado. Tenho direito à pensão?",
        answer: "Pode ter, se ele ainda estava no chamado período de graça, que mantém a qualidade de segurado por um tempo após a última contribuição, ou se já tinha direito a alguma aposentadoria. É preciso analisar o histórico de contribuições.",
      },
      {
        question: "O auxílio-acidente é vitalício?",
        answer: "O auxílio-acidente é pago até a aposentadoria ou até o óbito do segurado. Ele não impede o trabalho e pode ser recebido junto com o salário.",
      },
    ],
    neighbors: ["igrejinha", "gramado", "canela", "taquara", "parobe"],
    blog: [
      { slug: "aposentadoria-especial-agente-nocivo-como-comprovar", label: "Aposentadoria especial: como comprovar" },
      { slug: "ppp-o-que-e-como-obter", label: "PPP: o que é e como obter" },
      { slug: "auxilio-acidente-vitalicio-cumula-salario", label: "Auxílio-acidente acumula com o salário" },
      { slug: "pericia-medica-inss-por-que-negam-como-se-preparar", label: "Perícia do INSS: como se preparar" },
    ],
  },

  igrejinha: {
    inssInfo:
      "Em Igrejinha, os pedidos ao INSS começam pelo Meu INSS ou pelo telefone 135. A agência para perícia ou atendimento presencial é definida no agendamento, conforme o endereço do segurado, e pode ser em outra cidade do Vale do Paranhana. Acompanhar o Meu INSS evita perder convocações e prazos.",
    howWeServe:
      "Atendemos moradores de Igrejinha de forma online, com reunião por vídeo e envio de documentos pelo WhatsApp, ou presencialmente no escritório de Gramado, com agendamento.",
    services: [
      {
        title: "Aposentadoria especial na indústria calçadista",
        text: "A indústria de calçados e componentes marcou a trajetória profissional de muitas famílias de Igrejinha. Funções com exposição a solventes, colas e ruído podem ser reconhecidas como especiais quando a exposição está registrada no PPP e no LTCAT.",
        href: "/aposentadoria-especial",
      },
      {
        title: "Aposentadoria por tempo e regras de transição",
        text: "Quem começou a trabalhar cedo nas fábricas pode estar perto de uma das regras de transição da reforma de 2019. Somar corretamente os vínculos, inclusive os períodos de menor de idade e os de tempo especial convertidos, muda a regra e a data possível.",
        href: "/aposentadoria-tempo",
      },
      {
        title: "Auxílio-acidente",
        text: "Sequelas em mãos, braços e pernas após acidentes em máquinas ou no trânsito podem reduzir a capacidade para o trabalho. Nesses casos, o auxílio-acidente pode ser analisado, mesmo que o trabalhador tenha voltado à função.",
        href: "/auxilio-acidente",
      },
      {
        title: "Auxílio-doença",
        text: "Para afastamentos por doença ou lesão, o pedido passa pela perícia do INSS ou pelo Atestmed. Atestados com CID, descrição das limitações e tempo estimado de afastamento são indispensáveis.",
        href: "/auxilio-doenca",
      },
      {
        title: "BPC/LOAS e pensão por morte",
        text: "O BPC atende idosos a partir de 65 anos e pessoas com deficiência de baixa renda, com Cadastro Único atualizado no CRAS do município. A pensão por morte é destinada aos dependentes do segurado falecido.",
        href: "/bpc-loas",
      },
    ],
    faq: [
      {
        question: "Vocês atendem em Igrejinha?",
        answer: "Sim. O atendimento pode ser feito de forma online ou presencialmente no escritório de Gramado, com agendamento pelo WhatsApp (54) 99987-0786.",
      },
      {
        question: "Comecei a trabalhar com 14 anos em fábrica de calçados. Esse tempo conta?",
        answer: "O trabalho registrado conta normalmente. Mesmo períodos anteriores à idade mínima permitida podem ser reconhecidos, conforme entendimento da Justiça, quando houver prova do trabalho.",
      },
      {
        question: "Posso converter tempo especial em comum para me aposentar antes?",
        answer: "A conversão de tempo especial em comum é permitida para períodos trabalhados até 13 de novembro de 2019. Esse tempo convertido pode antecipar o acesso a uma regra de transição.",
      },
      {
        question: "Minha perícia foi marcada em outra cidade. Isso é normal?",
        answer: "Sim. O INSS distribui as perícias entre as agências da região. O local aparece no comprovante de agendamento no Meu INSS. Se não puder comparecer, é importante remarcar antes da data.",
      },
      {
        question: "Quem recebe BPC pode deixar pensão para a família?",
        answer: "Não. O BPC é um benefício assistencial e não gera pensão por morte. Por isso, em alguns casos, vale verificar se a pessoa tinha direito a um benefício previdenciário em vez do BPC.",
      },
      {
        question: "O auxílio-acidente é pago para quem tem MEI?",
        answer: "O auxílio-acidente não é devido ao contribuinte individual nem ao MEI. Ele é pago a empregados, empregados domésticos, trabalhadores avulsos e segurados especiais. Se a pessoa era empregada na data do acidente, esse é o vínculo considerado.",
      },
    ],
    neighbors: ["tres-coroas", "taquara", "parobe", "gramado", "sapiranga"],
    blog: [
      { slug: "conversao-tempo-especial-comum", label: "Conversão do tempo especial em comum" },
      { slug: "aposentadoria-tempo-contribuicao-regras-transicao", label: "Regras de transição da aposentadoria por tempo" },
      { slug: "auxilio-acidente-o-que-e-quem-tem-direito", label: "Auxílio-acidente: o que é e quem tem direito" },
      { slug: "bpc-vs-beneficios-inss", label: "BPC x benefícios do INSS" },
    ],
  },

  taquara: {
    inssInfo:
      "Em Taquara, o pedido de benefício é feito pelo Meu INSS ou pelo telefone 135. Quando há perícia médica ou atendimento presencial, a agência e o horário são informados no agendamento, conforme o endereço do segurado. Guardar os protocolos e acompanhar as exigências no Meu INSS evita que o pedido seja arquivado.",
    howWeServe:
      "Atendemos moradores de Taquara de forma online, com reunião por vídeo e envio de documentos pelo WhatsApp, ou presencialmente no escritório de Gramado, com agendamento. Recebemos também moradores do interior do município, onde a agricultura ainda é presente.",
    services: [
      {
        title: "Aposentadoria rural e híbrida",
        text: "No interior de Taquara, muitas famílias trabalham ou trabalharam na agricultura. Quem atua em regime de economia familiar pode ser segurado especial. Quem saiu da roça para a indústria ou o comércio pode avaliar a aposentadoria híbrida, que soma os dois tempos.",
        href: "/aposentadoria-rural",
      },
      {
        title: "Aposentadoria especial na indústria",
        text: "Trabalhadores da indústria calçadista, metalúrgica e de outros setores do Vale do Paranhana podem ter períodos com exposição a agentes nocivos. O reconhecimento depende do PPP e do LTCAT de cada empresa.",
        href: "/aposentadoria-especial",
      },
      {
        title: "Auxílio-acidente",
        text: "Quem ficou com sequela permanente após acidente de trabalho, de trânsito ou doméstico, com redução da capacidade para o trabalho, pode ter o auxílio-acidente analisado. O benefício pode ser recebido junto com o salário.",
        href: "/auxilio-acidente",
      },
      {
        title: "Auxílio-doença",
        text: "Para quem precisa se afastar, o pedido passa pela perícia do INSS ou pelo Atestmed. Quando o benefício é negado, é possível recorrer ou fazer novo pedido com documentação médica mais completa.",
        href: "/auxilio-doenca",
      },
      {
        title: "BPC/LOAS e pensão por morte",
        text: "O BPC atende idosos a partir de 65 anos e pessoas com deficiência de baixa renda, com Cadastro Único atualizado no CRAS de Taquara. A pensão por morte é destinada aos dependentes do segurado falecido.",
        href: "/bpc-loas",
      },
    ],
    faq: [
      {
        question: "Como é o atendimento para quem mora em Taquara?",
        answer: "Pode ser online, com reunião por vídeo e envio de documentos, ou presencial no escritório de Gramado, com agendamento pelo WhatsApp (54) 99987-0786 ou pelo telefone (54) 3286-7220.",
      },
      {
        question: "Trabalhei na roça com meus pais quando jovem. Esse tempo pode contar?",
        answer: "Pode, se houver documentos da época que indiquem a atividade rural da família, como notas de produtor, documentos da terra e certidões. O tempo rural pode ser usado na aposentadoria rural, na híbrida e, em alguns casos, na aposentadoria por tempo de contribuição.",
      },
      {
        question: "O INSS negou minha aposentadoria rural. Por que isso acontece?",
        answer: "Os motivos mais comuns são falta de documentos em nome próprio ou da família, períodos sem prova, renda de outra atividade no grupo familiar e divergências na autodeclaração. Entender o motivo da negativa ajuda a definir o caminho.",
      },
      {
        question: "Fiquei com sequela de acidente de moto. Posso pedir auxílio-acidente?",
        answer: "Sim, se você era empregado, doméstico, avulso ou segurado especial na data do acidente e a sequela reduz a capacidade para o seu trabalho habitual. O acidente não precisa ter relação com o trabalho.",
      },
      {
        question: "Meu filho tem deficiência. Podemos pedir o BPC?",
        answer: "O BPC pode ser pedido para pessoa com deficiência de qualquer idade, desde que a família tenha baixa renda e o Cadastro Único esteja atualizado. O INSS faz avaliação médica e social.",
      },
      {
        question: "Quanto tempo dura a pensão por morte para o cônjuge?",
        answer: "Depende da idade do cônjuge na data do óbito e do tempo de casamento ou união e de contribuição do falecido. Em alguns casos é paga por quatro meses; em outros, por prazos maiores ou de forma vitalícia.",
      },
    ],
    neighbors: ["igrejinha", "parobe", "tres-coroas", "sapiranga", "gramado"],
    blog: [
      { slug: "por-que-inss-nega-aposentadoria-rural", label: "Por que o INSS nega a aposentadoria rural" },
      { slug: "aposentadoria-idade-hibrida-rural-urbano", label: "Aposentadoria híbrida: tempo rural e urbano" },
      { slug: "tipos-de-acidente-que-dao-auxilio-acidente", label: "Quais acidentes dão auxílio-acidente" },
      { slug: "bpc-loas-como-solicitar", label: "BPC/LOAS: quem tem direito e como pedir" },
    ],
  },
  "campo-bom": {
    "inssInfo": "O pedido de benefício de quem mora em Campo Bom é feito pelo Meu INSS ou pelo telefone 135, e o local de atendimento é informado no agendamento. Nas ações judiciais contra o INSS, a competência é, em regra, da Justiça Federal. Campo Bom está na jurisdição da Subseção Judiciária de Novo Hamburgo, na Rua Dr. Bayard de Toledo Mércio, 220, bairro Canudos, que tem varas previdenciárias e Juizado Especial Federal. Ações sobre acidente de trabalho correm na Justiça Estadual. Quando o pedido é indeferido, cabe recurso administrativo ao Conselho de Recursos da Previdência Social, em regra em até 30 dias da ciência da decisão, e conferir esse prazo no Meu INSS é parte do acompanhamento. O conteúdo desta página tem caráter informativo e não representa parecer sobre um caso concreto.",
    "howWeServe": "Moradores de Campo Bom são atendidos online, com envio de documentos e conversa por vídeo. Quando preferem atendimento presencial, podem agendar horário nos escritórios de Gramado e Nova Petrópolis. A proximidade com Novo Hamburgo e Sapiranga facilita receber também quem trabalha nessas cidades. Para facilitar, reúna CNIS, PPPs e documentos de rescisão das empresas industriais anteriores.",
    "services": [
      {
        "title": "Tempo especial para quem trabalhou em fábrica",
        "text": "Ruído, produtos químicos e calor em ambientes fabris podem gerar enquadramento como tempo especial, desde que registrados no PPP e no LTCAT. A análise considera cada função e cada empresa, e as regras mudaram conforme a data do trabalho e a reforma da Previdência.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Contribuições de MEI e autônomo",
        "text": "Quem trabalha por conta própria precisa observar o recolhimento correto para manter a qualidade de segurado e ter acesso a benefícios. Atrasos e planos de contribuição reduzida alteram o tempo e o tipo de aposentadoria possível. Um planejamento antes do pedido mostra qual caminho é viável.",
        "href": "/aposentadoria-idade"
      },
      {
        "title": "Auxílio-doença em trabalho de escritório e tecnologia",
        "text": "Digitação e trabalho sentado podem causar lesões de punho, ombro e coluna, e o adoecimento mental também é motivo comum de afastamento. O benefício depende de documentação médica consistente e de qualidade de segurado.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "Auxílio-acidente",
        "text": "Sequela permanente depois de um acidente, no trabalho ou fora dele, pode dar direito ao auxílio-acidente quando reduz a capacidade para a atividade habitual. É um benefício indenizatório, pago junto com o salário.",
        "href": "/auxilio-acidente"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "O BPC exige idade a partir de 65 anos ou deficiência, renda familiar baixa e Cadastro Único atualizado. A pensão por morte depende da condição de segurado do falecido e de provar a dependência.",
        "href": "/pensao-morte"
      },
      {
        "title": "Quem trabalhou na indústria e migrou para serviços ou tecnologia",
        "text": "Parte dos moradores deixou o chão de fábrica por empregos em serviços, comércio ou tecnologia. Isso cria históricos com tempo possivelmente especial no começo da carreira e tempo comum depois, e a conversão do período especial em comum, quando permitida, interfere no cálculo. Entender a data de cada período evita contagem errada."
      }
    ],
    "faq": [
      {
        "question": "Campo Bom tem vara federal própria?",
        "answer": "Não. Campo Bom pertence à jurisdição da Subseção Judiciária de Novo Hamburgo, onde correm as ações previdenciárias de moradores do município."
      },
      {
        "question": "Trabalhei em indústria em Campo Bom. Meu tempo pode ser especial?",
        "answer": "Pode, se houver exposição habitual e permanente a agente nocivo documentada no PPP e no LTCAT. Cada período é avaliado separadamente."
      },
      {
        "question": "Sou MEI. Posso pedir auxílio-doença?",
        "answer": "Sim, desde que cumpra a carência e mantenha a qualidade de segurado, e que haja incapacidade comprovada. O auxílio-acidente, por outro lado, não é devido ao MEI."
      },
      {
        "question": "Meu pedido foi indeferido por falta de carência. O que fazer?",
        "answer": "Vale conferir se há contribuições ou vínculos que não aparecem no CNIS e se alguma regra de carência não se aplica ao caso, como acidente ou doença grave listada em lei. Depois, avaliar recurso, novo pedido ou ação."
      },
      {
        "question": "O atendimento é só presencial?",
        "answer": "Não. A análise pode ser feita totalmente online, e o presencial é opcional, em Gramado ou Nova Petrópolis."
      }
    ],
    "neighbors": [
      "novo-hamburgo",
      "sapiranga",
      "sao-leopoldo",
      "parobe",
      "porto-alegre"
    ],
    "blog": [
      {
        "slug": "beneficios-por-incapacidade-no-inss",
        "label": "Benefícios por incapacidade no INSS"
      },
      {
        "slug": "aposentadoria-especial-regras-transicao",
        "label": "Aposentadoria especial: regras de transição"
      },
      {
        "slug": "auxilio-doenca-requisitos",
        "label": "Auxílio-doença: requisitos"
      },
      {
        "slug": "auxilio-acidente-ou-auxilio-doenca-diferenca",
        "label": "Auxílio-acidente ou auxílio-doença?"
      }
    ]
  },
  "canoas": {
    "inssInfo": "Em Canoas o pedido de benefício começa pelo Meu INSS ou pelo telefone 135, e a unidade de perícia ou atendimento é informada no agendamento. A cidade é sede de subseção da Justiça Federal: a Subseção Judiciária de Canoas fica na Rua XV de Janeiro, 521, 7º, 8º e 9º andares, Centro, e conta com vara federal com competência previdenciária e Juizado Especial Federal. Além de Canoas, a subseção abrange Esteio, Nova Santa Rita, Sapucaia do Sul e Triunfo. Ações sobre acidente de trabalho seguem para a Justiça Estadual.",
    "howWeServe": "A análise do caso pode ser feita totalmente online, com envio de documentos e reunião por vídeo. Para atendimento presencial, é possível agendar nos escritórios de Gramado e Nova Petrópolis. Atendemos moradores de bairros como Centro, Mathias Velho, Niterói e Igara, e de municípios vizinhos como Esteio e Sapucaia do Sul. Reunir CNIS, carteira de trabalho, carnês e laudos médicos antes da conversa inicial acelera a análise.",
    "services": [
      {
        "title": "Aposentadoria especial no polo petroquímico e na indústria",
        "text": "Atividades em refino, petroquímica, metalurgia e manutenção industrial podem envolver agentes químicos, ruído e calor. O tempo especial precisa estar descrito no PPP e no LTCAT, e a exposição a cada agente é avaliada por período. Mudanças de contratante e terceirizações exigem atenção aos formulários de cada empresa.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Trabalhadores que passaram pelas Forças Armadas",
        "text": "Militares das Forças Armadas têm regime próprio, e não se aposentam pelo INSS. Quem deixou a caserna e passou a trabalhar com carteira assinada pode ter o tempo militar considerado para fins de contagem, mediante certidão. Esse cruzamento de tempos exige cuidado com documentos e regras de transição.",
        "href": "/aposentadoria-tempo"
      },
      {
        "title": "Auxílio-doença para quem trabalha em comércio e transporte",
        "text": "Longas jornadas em pé, direção de veículos e esforço com cargas geram problemas de coluna e joelhos. O benefício por incapacidade depende de qualidade de segurado, carência e laudo detalhado. Prorrogações e pedidos de reconsideração têm prazos que merecem atenção.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "Auxílio-acidente e acidentes de trânsito",
        "text": "Com forte fluxo de rodovias e trânsito urbano, é comum o segurado sofrer acidente e ficar com sequela. O auxílio-acidente pode ser analisado quando a sequela reduz a capacidade para o trabalho habitual, e o acidente não precisa ter ocorrido no trabalho.",
        "href": "/auxilio-acidente"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "O BPC é um benefício assistencial para idosos e pessoas com deficiência de baixa renda e depende do Cadastro Único atualizado no CRAS. A pensão por morte, por sua vez, tem regras próprias sobre duração e sobre o prazo do requerimento.",
        "href": "/pensao-morte"
      },
      {
        "title": "Motoristas e profissionais do transporte",
        "text": "Quem trabalha com transporte de carga ou de passageiros costuma ter vínculos de empregado e períodos como autônomo, com contribuições irregulares. A atividade também pode envolver ruído e vibração, que são analisados para fins de tempo especial conforme a prova técnica e o período, sem presunção automática de enquadramento."
      }
    ],
    "faq": [
      {
        "question": "Canoas tem Justiça Federal própria para ações contra o INSS?",
        "answer": "Sim. Canoas é sede de subseção judiciária, com vara federal previdenciária e Juizado Especial Federal. A subseção também atende Esteio, Nova Santa Rita, Sapucaia do Sul e Triunfo."
      },
      {
        "question": "Trabalhei em refinaria ou petroquímica. Meu tempo pode ser especial?",
        "answer": "Pode, se houve exposição habitual e permanente a agentes nocivos, como produtos químicos ou ruído, comprovada por PPP e LTCAT. A análise é feita por empresa e por período."
      },
      {
        "question": "Servi o Exército e depois trabalhei com carteira assinada. Esse tempo conta?",
        "answer": "O tempo de serviço militar obrigatório pode ser considerado para contagem em alguns casos, mediante certidão da força. A validade depende do uso anterior do tempo e do regime em que será usado."
      },
      {
        "question": "Preciso comparecer a Canoas para ser atendido?",
        "answer": "Não necessariamente. O atendimento pode ser online, e o presencial, com horário marcado, é feito em Gramado ou Nova Petrópolis."
      },
      {
        "question": "O INSS negou meu pedido. Qual é o caminho?",
        "answer": "Pode-se recorrer administrativamente, apresentar novo pedido com mais documentos ou, conforme o caso, ingressar com ação na Justiça Federal. A escolha depende do motivo da negativa."
      }
    ],
    "neighbors": [
      "porto-alegre",
      "sao-leopoldo",
      "gravatai",
      "novo-hamburgo",
      "campo-bom"
    ],
    "blog": [
      {
        "slug": "aposentadoria-especial-guia-completo",
        "label": "Aposentadoria especial: guia completo"
      },
      {
        "slug": "ppp-o-que-e-como-obter",
        "label": "PPP: o que é e como obter"
      },
      {
        "slug": "tipos-de-acidente-que-dao-auxilio-acidente",
        "label": "Quais acidentes dão auxílio-acidente"
      },
      {
        "slug": "auxilio-doenca-prorrogacao-como-pedir",
        "label": "Auxílio-doença: como pedir a prorrogação"
      }
    ]
  },
  "carlos-barbosa": {
    "inssInfo": "Em Carlos Barbosa, o pedido de benefício começa pelo Meu INSS ou pelo telefone 135, e a agência de atendimento ou perícia é informada no agendamento. Na Justiça Federal, o município pertence à Subseção Judiciária de Bento Gonçalves, na Rua Treze de Maio, 310, Centro. A subseção da Justiça Federal competente é verificada no momento do ajuizamento, conforme o endereço do segurado. Ações sobre acidente de trabalho seguem para a Justiça Estadual. Em caso de negativa, o recurso ao Conselho de Recursos da Previdência Social deve ser apresentado, em regra, em 30 dias da ciência da decisão. O texto desta página é informativo e não dispensa a análise dos documentos de cada pessoa.",
    "howWeServe": "Atendemos moradores de Carlos Barbosa por vídeo, com documentos enviados pelo celular, ou presencialmente em Nova Petrópolis e Gramado, com agendamento. A proximidade com a Serra facilita o encontro presencial para quem prefere esse formato. Vale reunir notas de venda de leite, o CNIS e os PPPs de indústrias onde houve trabalho com ruído, calor ou frio.",
    "services": [
      {
        "title": "Tempo especial na metalurgia",
        "text": "Fundição, estamparia, polimento e soldagem submetem o trabalhador a ruído, calor e partículas metálicas. O PPP e o LTCAT de cada empresa, assim como o limite de tolerância vigente na época, definem o que pode ser considerado especial. Mudanças de função dentro da mesma empresa também precisam ser analisadas.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Aposentadoria rural do produtor de leite",
        "text": "O produtor que trabalha com a família na atividade leiteira pode ser segurado especial. Notas de venda de leite a cooperativas, cadastros de propriedade e declarações ajudam a provar a atividade, que precisa ser a principal fonte de sustento da família.",
        "href": "/aposentadoria-rural"
      },
      {
        "title": "Aposentadoria híbrida para quem alternou campo e fábrica",
        "text": "É comum que a pessoa tenha começado na propriedade e passado à indústria, ou o contrário. A aposentadoria híbrida soma esses tempos, com regras de idade próprias, e depende de provar cada fase.",
        "href": "/aposentadoria-idade"
      },
      {
        "title": "Auxílio-doença e auxílio-acidente",
        "text": "Esforço repetitivo na linha de produção e acidentes com máquinas ou no manejo dos animais podem causar incapacidade. O pedido exige laudos, qualidade de segurado e carência, e o auxílio-acidente pode ser avaliado em caso de sequela permanente.",
        "href": "/auxilio-acidente"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "O BPC atende idosos a partir de 65 anos e pessoas com deficiência de baixa renda, e a pensão por morte exige a prova da qualidade de segurado do falecido e da dependência dos requerentes.",
        "href": "/bpc-loas"
      },
      {
        "title": "Indústria de laticínios e vínculos cooperativos",
        "text": "Além da produção primária do leite, há empregos em cooperativas e laticínios, com rotinas de frio e esforço repetitivo. O tempo em ambientes frios pode ser analisado para fins especiais conforme a prova técnica, e é preciso diferenciar quem foi empregado de cooperativa e quem entregava leite como produtor, pois o enquadramento muda."
      }
    ],
    "faq": [
      {
        "question": "Trabalhei em metalúrgica em Carlos Barbosa. Posso ter aposentadoria especial?",
        "answer": "Pode, se houve exposição habitual e permanente a agentes nocivos como ruído ou calor, comprovada por PPP e LTCAT. As regras de idade e tempo dependem da data de ingresso e do período."
      },
      {
        "question": "Sou produtor de leite. Posso me aposentar como segurado especial?",
        "answer": "Pode, se a atividade é exercida em regime de economia familiar. A idade é de 60 anos para homens e 55 para mulheres, com 15 anos de atividade comprovada."
      },
      {
        "question": "Onde são julgadas as ações contra o INSS de Carlos Barbosa?",
        "answer": "O município está na jurisdição da Subseção de Bento Gonçalves. A subseção da Justiça Federal competente é verificada no momento do ajuizamento, conforme o endereço do segurado."
      },
      {
        "question": "Já trabalhei em fábrica e na propriedade da família. Posso somar os tempos?",
        "answer": "Sim, pela aposentadoria híbrida, mediante prova dos dois períodos e atendimento dos requisitos de idade e carência."
      },
      {
        "question": "Preciso ir presencialmente a algum escritório?",
        "answer": "Não. O atendimento pode ser inteiramente online, e o presencial é opcional, em Nova Petrópolis ou Gramado."
      }
    ],
    "neighbors": [
      "garibaldi",
      "bento-goncalves",
      "nova-petropolis",
      "farroupilha",
      "caxias-do-sul"
    ],
    "blog": [
      {
        "slug": "aposentadoria-especial-soldador-metalurgico",
        "label": "Aposentadoria especial do soldador e do metalúrgico"
      },
      {
        "slug": "aposentadoria-especial-idade-minima-stf",
        "label": "Aposentadoria especial e idade mínima"
      },
      {
        "slug": "aposentadoria-idade-hibrida-rural-urbano",
        "label": "Aposentadoria híbrida: tempo rural e urbano"
      },
      {
        "slug": "auxilio-acidente-vitalicio-cumula-salario",
        "label": "Auxílio-acidente acumula com o salário"
      }
    ]
  },
  "farroupilha": {
    "inssInfo": "Para moradores de Farroupilha, o pedido de benefício é feito pelo Meu INSS ou pelo telefone 135, e a agência de atendimento ou perícia é indicada no agendamento. Em caso de ação judicial, a competência é, em regra, da Justiça Federal, e Farroupilha pertence à jurisdição da Subseção Judiciária de Caxias do Sul, na Rua Dr. Montaury, 241, 3º andar, bairro Madureira, com varas previdenciárias e Juizado Especial Federal. Ações sobre acidente de trabalho seguem para a Justiça Estadual. Se o INSS indeferir o pedido, o recurso ao Conselho de Recursos da Previdência Social deve ser apresentado, em regra, em 30 dias contados da ciência da decisão. As orientações aqui são gerais, e a situação de cada segurado exige exame próprio dos documentos.",
    "howWeServe": "Atendemos moradores de Farroupilha online, com envio de documentos e reunião por vídeo, ou presencialmente nos escritórios de Nova Petrópolis e Gramado, com agendamento. Recebemos famílias da área urbana e do interior, como as comunidades vitivinícolas e de produção de frutas. Para a primeira análise, ajudam o CNIS, as carteiras de trabalho antigas, documentos da propriedade rural e laudos médicos recentes.",
    "services": [
      {
        "title": "Aposentadoria rural e híbrida na uva e no kiwi",
        "text": "Famílias que cultivam uva e kiwi em regime de economia familiar podem ser seguradas especiais. Quem trabalhou parte da vida na lavoura e parte na cidade pode avaliar a aposentadoria híbrida. A prova do trabalho rural combina documentos em nome da família e testemunhas.",
        "href": "/aposentadoria-rural"
      },
      {
        "title": "Tempo especial na metalurgia e na indústria têxtil",
        "text": "Fundições, metalúrgicas e fábricas de papel e papelão envolvem ruído, calor e agentes químicos. Já nas malharias e confecções, o enquadramento de tempo especial depende de cada caso e do que consta no PPP e no LTCAT. A análise é por função e por período.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Vínculos antigos em malharias",
        "text": "A fase de maior atividade das malharias deixou registros em carteira antigos e, em alguns casos, trabalho em domicílio. Conferir CNIS, carteira e fichas ajuda a identificar lacunas antes do pedido de aposentadoria por tempo ou por idade.",
        "href": "/aposentadoria-tempo"
      },
      {
        "title": "Auxílio-doença e auxílio-acidente",
        "text": "Linhas de produção e carga manual geram lesões de coluna e membros. O benefício por incapacidade depende de laudos, qualidade de segurado e carência. Se houver sequela permanente após acidente, o auxílio-acidente pode ser avaliado.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "O BPC requer Cadastro Único atualizado e renda familiar baixa, para idosos de 65 anos ou mais e pessoas com deficiência. A pensão por morte exige comprovar a qualidade de segurado do falecido e a dependência.",
        "href": "/bpc-loas"
      },
      {
        "title": "Quem trabalhou na colheita e no processamento da uva",
        "text": "A safra mobiliza trabalhadores temporários na colheita e em cantinas e agroindústrias. Quando o vínculo é de safra, o tempo e a carência são contados de modo próprio, e quando o trabalho é de segurado especial a prova é outra. Identificar em qual enquadramento a pessoa estava em cada ano é o primeiro passo para o pedido."
      }
    ],
    "faq": [
      {
        "question": "Meus pais cultivam uva em Farroupilha. Podem pedir aposentadoria rural?",
        "answer": "Podem ser segurados especiais se trabalham em regime de economia familiar. Em regra, mulheres a partir de 55 anos e homens a partir de 60, com 15 anos de atividade rural comprovada."
      },
      {
        "question": "Trabalhei na roça e depois em fábrica. O que é a aposentadoria híbrida?",
        "answer": "É a aposentadoria por idade que soma tempo rural e urbano. As regras de idade são diferentes da rural pura, e a prova do trabalho rural segue sendo decisiva."
      },
      {
        "question": "Onde são julgadas as ações previdenciárias de Farroupilha?",
        "answer": "Na Justiça Federal, na Subseção de Caxias do Sul. Acidentes de trabalho tramitam na Justiça Estadual."
      },
      {
        "question": "Trabalhei em metalúrgica. O ruído conta como tempo especial?",
        "answer": "Pode contar quando acima do limite de tolerância vigente na época, comprovado por PPP e LTCAT. O limite mudou ao longo dos anos."
      },
      {
        "question": "Posso ser atendido sem ir a Nova Petrópolis ou Gramado?",
        "answer": "Sim. O atendimento é online, e o presencial é opcional, com horário marcado."
      }
    ],
    "neighbors": [
      "caxias-do-sul",
      "flores-da-cunha",
      "bento-goncalves",
      "garibaldi",
      "nova-petropolis"
    ],
    "blog": [
      {
        "slug": "aposentadoria-rural-segurado-especial-como-comprovar",
        "label": "Aposentadoria rural: como comprovar"
      },
      {
        "slug": "aposentadoria-idade-hibrida-rural-urbano",
        "label": "Aposentadoria híbrida: tempo rural e urbano"
      },
      {
        "slug": "aposentadoria-especial-soldador-metalurgico",
        "label": "Aposentadoria especial do soldador e do metalúrgico"
      },
      {
        "slug": "por-que-inss-nega-aposentadoria-rural",
        "label": "Por que o INSS nega a aposentadoria rural"
      }
    ]
  },
  "flores-da-cunha": {
    "inssInfo": "Em Flores da Cunha, o pedido ao INSS começa pelo Meu INSS ou pelo telefone 135, e o local de atendimento ou perícia aparece no agendamento. Quando o caso vai à Justiça, as ações contra o INSS correm, em regra, na Justiça Federal, e o município pertence à jurisdição da Subseção Judiciária de Caxias do Sul, na Rua Dr. Montaury, 241, 3º andar, bairro Madureira. Ações sobre acidente de trabalho tramitam na Justiça Estadual. Quando o pedido é negado, o recurso administrativo ao Conselho de Recursos da Previdência Social pode ser apresentado em regra no prazo de 30 dias da ciência. Esta página é informativa e não substitui a análise da situação concreta de cada família.",
    "howWeServe": "Atendemos moradores de Flores da Cunha por vídeo ou presencialmente em Nova Petrópolis e Gramado, com horário marcado. Quem mora em localidades do interior pode enviar os documentos pelo celular, evitando longos deslocamentos. Recebemos também moradores de municípios vizinhos, como Nova Pádua e Antônio Prado. Vale começar reunindo escrituras, notas de produtor, certidões de família e o CNIS.",
    "services": [
      {
        "title": "Aposentadoria rural em propriedades familiares",
        "text": "O segurado especial trabalha com a família, sem empregados permanentes, e pode se aposentar por idade com 60 anos, se homem, ou 55 anos, se mulher, comprovando 15 anos de atividade rural. Notas de produtor, bloco de produtor, declarações de sindicato e documentos escolares ajudam, e a prova costuma ser avaliada em conjunto.",
        "href": "/aposentadoria-rural"
      },
      {
        "title": "Aposentadoria híbrida",
        "text": "Quem trabalhou na roça e depois em empregos urbanos pode somar os tempos. Nessa modalidade as regras de idade são diferentes da rural pura, e a prova tanto do tempo rural quanto do urbano precisa ser organizada antes do pedido.",
        "href": "/aposentadoria-idade"
      },
      {
        "title": "Pensão por morte para famílias de agricultores",
        "text": "Viúvas e filhos de agricultores podem pedir pensão por morte, e o falecido precisa ter qualidade de segurado, o que no meio rural é comprovado por atividade e não só por contribuição. O prazo do pedido influencia a data de início do pagamento.",
        "href": "/pensao-morte"
      },
      {
        "title": "BPC/LOAS para idosos e pessoas com deficiência",
        "text": "O benefício assistencial de um salário mínimo atende quem tem 65 anos ou mais ou pessoa com deficiência, com renda familiar baixa e Cadastro Único atualizado no CRAS. Não exige contribuição ao INSS.",
        "href": "/bpc-loas"
      },
      {
        "title": "Auxílio-doença e acidentes no trabalho agrícola",
        "text": "Quedas, acidentes com máquinas e doenças da coluna são frequentes no trabalho de campo. O segurado especial pode pedir benefício por incapacidade, desde que comprove a atividade rural e a limitação. Em caso de sequela permanente, o auxílio-acidente pode ser avaliado.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "Jovens que ajudam na propriedade e depois migram para a cidade",
        "text": "Filhos de agricultores costumam trabalhar na lavoura antes de ter o primeiro emprego urbano. Esse tempo rural na juventude, a partir de certa idade, pode ser comprovado com documentos de família e entra no cálculo da aposentadoria híbrida ou por tempo, desde que haja prova e que as regras do período sejam observadas."
      }
    ],
    "faq": [
      {
        "question": "Que documentos ajudam a provar o trabalho rural em Flores da Cunha?",
        "answer": "Notas fiscais de produtor, bloco de produtor, escritura ou contrato de arrendamento, declaração de sindicato, ficha escolar dos filhos e comprovantes de venda de safra. Testemunhas completam a prova."
      },
      {
        "question": "Meu pai era agricultor e faleceu. Posso pedir pensão por morte?",
        "answer": "Cônjuges, companheiros e filhos podem ser dependentes. É preciso provar a qualidade de segurado do falecido como trabalhador rural e o vínculo de dependência, além de observar o prazo do pedido."
      },
      {
        "question": "Onde são julgadas as ações contra o INSS de quem mora em Flores da Cunha?",
        "answer": "Na Justiça Federal, na Subseção de Caxias do Sul. Acidentes de trabalho seguem para a Justiça Estadual."
      },
      {
        "question": "Tenho 65 anos e renda familiar baixa. Tenho direito ao BPC?",
        "answer": "É preciso verificar a renda por pessoa da família, o Cadastro Único atualizado e a ausência de outro benefício que impeça. A análise depende da composição e da renda do grupo familiar."
      },
      {
        "question": "O atendimento exige ir até a Serra?",
        "answer": "Não. O atendimento é online, e o presencial, em Nova Petrópolis ou Gramado, é opcional."
      }
    ],
    "neighbors": [
      "caxias-do-sul",
      "farroupilha",
      "bento-goncalves",
      "garibaldi",
      "nova-petropolis"
    ],
    "blog": [
      {
        "slug": "aposentadoria-rural",
        "label": "Aposentadoria rural"
      },
      {
        "slug": "por-que-inss-nega-aposentadoria-rural",
        "label": "Por que o INSS nega a aposentadoria rural"
      },
      {
        "slug": "pensao-por-morte",
        "label": "Pensão por morte: guia completo"
      },
      {
        "slug": "bpc-vs-beneficios-inss",
        "label": "BPC x benefícios do INSS"
      }
    ]
  },
  "garibaldi": {
    "inssInfo": "Em Garibaldi, o pedido de benefício é feito pelo Meu INSS ou pelo telefone 135, e a agência de atendimento ou perícia consta do agendamento. Na Justiça Federal, o município pertence à Subseção Judiciária de Bento Gonçalves, na Rua Treze de Maio, 310, Centro, junto com Carlos Barbosa e outras cidades da região. A subseção da Justiça Federal competente é verificada no momento do ajuizamento, conforme o endereço do segurado. Acidentes de trabalho seguem para a Justiça Estadual. Se o pedido for indeferido, o recurso administrativo ao Conselho de Recursos da Previdência Social tem, em regra, prazo de 30 dias contados da ciência da decisão. Os dados desta página são informativos e dependem sempre de conferência no caso individual.",
    "howWeServe": "Moradores de Garibaldi podem ser atendidos online ou presencialmente nos escritórios de Nova Petrópolis e Gramado, com horário marcado. A análise de documentos é feita por envio digital, o que ajuda quem mora em linhas do interior e quem trabalha em turnos. Para uma análise inicial, são úteis notas de entrega de produção, contratos com cooperativas, o CNIS e laudos médicos.",
    "services": [
      {
        "title": "Aposentadoria rural na vitivinicultura",
        "text": "Famílias que produzem uva em regime de economia familiar podem ser seguradas especiais, e a aposentadoria rural por idade pede 60 anos para homens e 55 para mulheres, com 15 anos de atividade. Contratos de safra, venda para cooperativas e notas de produtor ajudam a documentar o trabalho.",
        "href": "/aposentadoria-rural"
      },
      {
        "title": "Trabalho em frigorífico: frio, ruído e repetição",
        "text": "O processamento de aves envolve baixas temperaturas, ruído e movimentos repetitivos. Dependendo do período e da prova técnica, parte desse tempo pode ser analisada como especial, e as lesões de punho e ombro estão entre as causas frequentes de afastamento.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Trabalhadores de safra e vínculos curtos",
        "text": "A colheita da uva gera contratos temporários e sazonais. Os intervalos entre contratos afetam a qualidade de segurado e a carência, o que torna importante verificar o CNIS antes de pedir auxílio-doença ou aposentadoria.",
        "href": "/aposentadoria-tempo"
      },
      {
        "title": "Auxílio-doença e auxílio-acidente",
        "text": "A concessão do auxílio-doença depende de incapacidade comprovada, qualidade de segurado e carência. Se houver sequela permanente, o auxílio-acidente pode ser avaliado para empregados e segurados especiais.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "Famílias com idosos de 65 anos ou mais ou com pessoa com deficiência, de baixa renda, podem avaliar o BPC. Para a pensão por morte, o prazo e a prova de dependência são decisivos.",
        "href": "/bpc-loas"
      },
      {
        "title": "Cooperativas e vínculos com a agroindústria",
        "text": "Produtores que entregam uva ou aves a cooperativas e agroindústrias podem ter notas, extratos e declarações que ajudam a documentar a atividade. A relação precisa ser examinada: integração com agroindústria, por exemplo, tem peculiaridades que mudam o enquadramento previdenciário, e cada situação deve ser lida em sua documentação."
      }
    ],
    "faq": [
      {
        "question": "Trabalho na colheita da uva só em algumas épocas. Isso afeta meus direitos?",
        "answer": "Afeta, porque os intervalos entre contratos influenciam a qualidade de segurado e a carência. Vale conferir o CNIS e o tipo de vínculo, que pode ser de empregado ou de segurado especial."
      },
      {
        "question": "Trabalhei em frigorífico de aves. O tempo pode ser especial?",
        "answer": "Pode ser analisado quando há exposição habitual e permanente a agentes como frio ou ruído, comprovada em PPP e LTCAT. Depende do período e da função."
      },
      {
        "question": "Garibaldi tem Justiça Federal?",
        "answer": "O município pertence à Subseção de Bento Gonçalves. A subseção da Justiça Federal competente é verificada no momento do ajuizamento, conforme o endereço do segurado."
      },
      {
        "question": "Preciso comparecer a um escritório?",
        "answer": "Não. O atendimento é online, com documentos enviados digitalmente. Reuniões presenciais, com horário marcado, são feitas em Nova Petrópolis e Gramado."
      },
      {
        "question": "O INSS negou minha aposentadoria rural. O que fazer?",
        "answer": "Pode ser possível apresentar recurso administrativo, fazer novo pedido com mais provas ou ingressar com ação. É importante entender o motivo da negativa."
      }
    ],
    "neighbors": [
      "bento-goncalves",
      "carlos-barbosa",
      "farroupilha",
      "flores-da-cunha",
      "caxias-do-sul"
    ],
    "blog": [
      {
        "slug": "aposentadoria-rural-segurado-especial-como-comprovar",
        "label": "Aposentadoria rural: como comprovar"
      },
      {
        "slug": "ltcat-laudos-tecnicos-aposentadoria-especial",
        "label": "LTCAT: laudos técnicos e aposentadoria especial"
      },
      {
        "slug": "inss-negou-perda-qualidade-de-segurado-o-que-fazer",
        "label": "INSS negou por perda da qualidade de segurado"
      },
      {
        "slug": "por-que-inss-nega-aposentadoria-rural",
        "label": "Por que o INSS nega a aposentadoria rural"
      }
    ]
  },
  "gravatai": {
    "inssInfo": "Em Gravataí o pedido de benefício começa pelo Meu INSS ou pelo telefone 135, e o local de perícia ou atendimento é indicado no agendamento. Na Justiça Federal, Gravataí é sede de subseção, na Rua Barbosa Filho, 482, bairro Salgado Filho, que abrange também Cachoeirinha, Glorinha e Santo Antônio da Patrulha. A subseção da Justiça Federal competente é verificada no momento do ajuizamento, conforme o endereço do segurado. Acidentes de trabalho seguem para a Justiça Estadual.",
    "howWeServe": "O atendimento a moradores de Gravataí é feito principalmente online, com reunião por vídeo e envio de documentos digitalizados. Há também a opção de reunião presencial com horário marcado em Gramado ou Nova Petrópolis. Recebemos moradores de diferentes bairros de Gravataí e de Cachoeirinha e Glorinha. Para a primeira análise, são úteis o CNIS, o PPP de cada empresa industrial e os laudos médicos mais recentes.",
    "services": [
      {
        "title": "Aposentadoria especial na cadeia automotiva e de autopeças",
        "text": "Estamparia, soldagem, pintura industrial, usinagem e fundição podem submeter o trabalhador a ruído, calor, fumos e produtos químicos. O enquadramento depende do PPP, do LTCAT e da descrição das tarefas em cada período. Como as plantas e fornecedores mudam de nome e de contratante, é comum faltar documento de empresa antiga.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Vínculos temporários e terceirizados",
        "text": "Picos de produção geram contratos temporários e movimentação entre empresas. Pequenos intervalos sem contribuição podem afetar a qualidade de segurado e a carência para benefícios por incapacidade. Conferir o CNIS e o período de graça permite entender a situação real antes de qualquer pedido.",
        "href": "/aposentadoria-tempo"
      },
      {
        "title": "Auxílio-doença e doenças ocupacionais",
        "text": "Esforço repetitivo, posturas forçadas e movimentação de carga estão ligados a lesões de ombro, coluna e punho. A perícia do INSS ou o Atestmed avaliam documentos médicos, e a descrição clara da atividade ajuda a mostrar por que a incapacidade impede o trabalho.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "Auxílio-acidente em acidentes de trabalho e de trânsito",
        "text": "Quando o acidente deixa sequela permanente que reduz a capacidade para o trabalho habitual, o auxílio-acidente pode ser avaliado. Ele pode ser pago junto com o salário e não depende de o acidente ter ocorrido no emprego.",
        "href": "/auxilio-acidente"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "O BPC atende idosos e pessoas com deficiência de baixa renda e requer Cadastro Único atualizado. A pensão por morte depende da qualidade de segurado do falecido e da prova de dependência dos requerentes.",
        "href": "/bpc-loas"
      },
      {
        "title": "Benefícios para quem trabalhou em fábrica e agora cuida da família",
        "text": "Muitos moradores deixam o emprego industrial para cuidar de familiares ou por problemas de saúde e passam a contribuir como facultativos ou deixam de contribuir. Esse intervalo pode alterar o direito a benefícios futuros, e conhecer o período de graça e as regras de recolhimento ajuda a decidir o que fazer antes de perder a qualidade de segurado."
      }
    ],
    "faq": [
      {
        "question": "Trabalho em indústria automotiva em Gravataí. Posso ter tempo especial?",
        "answer": "Pode, se houver exposição habitual e permanente a agentes nocivos, como ruído acima do limite, calor ou produtos químicos, comprovada por PPP e LTCAT. A análise é por período e por função."
      },
      {
        "question": "Gravataí tem Justiça Federal para ações previdenciárias?",
        "answer": "Gravataí é sede de subseção da Justiça Federal. A subseção da Justiça Federal competente é verificada no momento do ajuizamento, conforme o endereço do segurado."
      },
      {
        "question": "Fui dispensado após contrato temporário e fiquei doente. Posso pedir auxílio-doença?",
        "answer": "Depende de manter a qualidade de segurado, que é verificada pelo período desde a última contribuição, e de cumprir a carência quando exigida. O CNIS mostra essa situação."
      },
      {
        "question": "Preciso viajar para ser atendido?",
        "answer": "Não. O atendimento é online, e há reunião presencial opcional, com horário marcado, em Gramado ou Nova Petrópolis."
      },
      {
        "question": "O INSS encerrou meu benefício, mas continuo com limitação. O que posso fazer?",
        "answer": "É possível pedir reconsideração ou prorrogação nos prazos corretos, apresentar novo pedido com laudos atualizados ou discutir na Justiça. Cada alternativa tem prazos e riscos próprios."
      }
    ],
    "neighbors": [
      "porto-alegre",
      "canoas",
      "sao-leopoldo",
      "novo-hamburgo",
      "sapiranga"
    ],
    "blog": [
      {
        "slug": "aposentadoria-especial-guia-completo",
        "label": "Aposentadoria especial: guia completo"
      },
      {
        "slug": "ltcat-laudos-tecnicos-aposentadoria-especial",
        "label": "LTCAT: laudos técnicos e aposentadoria especial"
      },
      {
        "slug": "auxilio-doenca-prorrogacao-como-pedir",
        "label": "Auxílio-doença: como pedir a prorrogação"
      },
      {
        "slug": "auxilio-acidente-quem-tem-direito",
        "label": "Auxílio-acidente: quem tem direito"
      }
    ]
  },
  "novo-hamburgo": {
    "inssInfo": "Em Novo Hamburgo o pedido de benefício é feito pelo Meu INSS ou pelo telefone 135, e a agência para perícia ou atendimento presencial é informada no agendamento. Se o caso for à Justiça, as ações contra o INSS correm, em regra, na Justiça Federal. A Subseção Judiciária de Novo Hamburgo fica na Rua Dr. Bayard de Toledo Mércio, 220, bairro Canudos, e tem varas federais com competência previdenciária e Juizado Especial Federal. A subseção também atende moradores de municípios como São Leopoldo, Campo Bom, Sapiranga, Taquara, Parobé, Igrejinha e Três Coroas. Ações sobre acidente de trabalho tramitam na Justiça Estadual. Em caso de indeferimento, o recurso administrativo ao Conselho de Recursos da Previdência Social tem, em regra, prazo de 30 dias da ciência da decisão. O texto é informativo e não analisa casos individuais.",
    "howWeServe": "Moradores de Novo Hamburgo podem enviar o CNIS, carteiras de trabalho antigas e laudos pelo celular e conversar por vídeo, sem sair de casa. Para quem prefere atendimento presencial, há agendamento nos escritórios de Gramado e Nova Petrópolis. Atendemos também quem mora em bairros como Hamburgo Velho, Canudos, Rondônia e Lomba Grande, além de moradores das cidades vizinhas.",
    "services": [
      {
        "title": "Aposentadoria especial na indústria coureiro-calçadista",
        "text": "Setores de corte, costura, montagem, colagem e acabamento podem envolver ruído e contato com solventes e colas. Esse tempo pode contar como especial se estiver documentado no PPP e no LTCAT. Como as fábricas mudaram de processo e de dono ao longo das décadas, conferir cada período, função e laudo é parte essencial do planejamento.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Vínculos informais e ateliês de costura",
        "text": "Parte da cadeia produtiva sempre funcionou com bancas e ateliês, muitas vezes sem registro. Quem trabalhou assim pode ter lacunas no CNIS. Em alguns casos é possível comprovar o período com início de prova material, como recibos e fichas, somada a testemunhas, mas isso depende do que existe e de como o INSS e a Justiça avaliam as provas.",
        "href": "/aposentadoria-tempo"
      },
      {
        "title": "Auxílio-doença e lesões por esforço repetitivo",
        "text": "Movimentos repetitivos em costura, pesponto e esteiras costumam gerar tendinites, problemas de ombro, punho e coluna. O benefício por incapacidade depende de qualidade de segurado, carência e de laudos que descrevam a limitação para o trabalho. Atestados genéricos costumam ser insuficientes.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "Auxílio-acidente para quem ficou com sequela",
        "text": "Acidentes com máquinas de corte, prensas e facas industriais podem deixar sequelas permanentes. Quando reduzem a capacidade para o trabalho habitual, o auxílio-acidente pode ser analisado, inclusive para acidentes fora do trabalho, e pode ser recebido junto com o salário.",
        "href": "/auxilio-acidente"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "Famílias de baixa renda com idosos ou pessoas com deficiência podem avaliar o BPC, que exige Cadastro Único atualizado. Já a pensão por morte depende da condição de segurado do falecido e da prova da relação de dependência, e o prazo do pedido influencia o início do pagamento.",
        "href": "/bpc-loas"
      }
    ],
    "faq": [
      {
        "question": "Trabalhei em fábrica de calçados em Novo Hamburgo. Meu tempo pode contar como especial?",
        "answer": "Pode, quando houve exposição habitual e permanente a agentes nocivos, como ruído acima do limite ou produtos químicos, comprovada por PPP e LTCAT. Cada função e cada período são analisados, e as regras mudaram com a reforma de 2019."
      },
      {
        "question": "Trabalhei em ateliê sem carteira assinada. Esse período pode ser reconhecido?",
        "answer": "É possível tentar o reconhecimento com provas como recibos, fichas, fotos, documentos da época e testemunhas. Não há promessa de resultado: depende da qualidade da prova e do entendimento aplicado ao caso."
      },
      {
        "question": "A fábrica onde trabalhei fechou e não consigo o PPP. O que fazer?",
        "answer": "Há caminhos alternativos, como buscar documentos com a massa falida ou com ex-empregadores, usar laudos de empresas semelhantes ou pedir prova técnica na Justiça. A viabilidade depende do caso."
      },
      {
        "question": "Onde ficam as ações contra o INSS de quem mora em Novo Hamburgo?",
        "answer": "Em regra, na Justiça Federal, na Subseção de Novo Hamburgo, que tem varas previdenciárias e Juizado Especial Federal. Causas de acidente de trabalho vão para a Justiça Estadual."
      },
      {
        "question": "Fiquei com sequela de um acidente fora do trabalho. Posso ter auxílio-acidente?",
        "answer": "O auxílio-acidente pode ser concedido em acidentes de qualquer natureza, quando há sequela que reduz a capacidade para o trabalho habitual, e é devido a empregados, domésticos, avulsos e segurados especiais."
      }
    ],
    "neighbors": [
      "sao-leopoldo",
      "campo-bom",
      "sapiranga",
      "parobe",
      "porto-alegre"
    ],
    "blog": [
      {
        "slug": "aposentadoria-especial-agente-nocivo-como-comprovar",
        "label": "Aposentadoria especial: como comprovar"
      },
      {
        "slug": "ppp-ltcat-aposentadoria-especial-empresa-fechou",
        "label": "PPP e LTCAT: e se a empresa fechou?"
      },
      {
        "slug": "auxilio-acidente-sequela-permanente-o-que-e",
        "label": "Auxílio-acidente: pago junto com o salário"
      },
      {
        "slug": "inss-negou-auxilio-doenca-o-que-fazer",
        "label": "INSS negou o auxílio-doença: o que fazer"
      }
    ]
  },
  "parobe": {
    "inssInfo": "Em Parobé o pedido de benefício é feito pelo Meu INSS ou pelo telefone 135, e a agência de perícia ou atendimento consta do agendamento. Se for necessário ir à Justiça, as ações contra o INSS tramitam, em regra, na Justiça Federal, e Parobé pertence à jurisdição da Subseção Judiciária de Novo Hamburgo, na Rua Dr. Bayard de Toledo Mércio, 220, bairro Canudos. Causas de acidente de trabalho seguem para a Justiça Estadual. Em caso de indeferimento, o recurso administrativo ao Conselho de Recursos da Previdência Social tem, em regra, prazo de 30 dias da ciência da decisão, e o acompanhamento do pedido pelo Meu INSS ajuda a não perdê-lo. Este texto é informativo e não analisa nenhum caso individual.",
    "howWeServe": "Atendemos moradores de Parobé online, com reuniões por vídeo e documentos enviados pelo celular, ou presencialmente em Gramado e Nova Petrópolis, com horário marcado. Recebemos também moradores de localidades do interior e de cidades próximas, como Taquara e Sapiranga. Documentos úteis para começar incluem CNIS, certidões de casamento e nascimento dos filhos, carteiras de trabalho e comprovantes de propriedade rural da família.",
    "services": [
      {
        "title": "Aposentadoria híbrida: do campo para a fábrica",
        "text": "Quem trabalhou na lavoura em regime de economia familiar e depois passou à indústria pode somar os dois tempos na aposentadoria híbrida. A prova do período rural, feita com documentos em nome da família e testemunhas, é o ponto central. A idade exigida é diferente da aposentadoria rural pura.",
        "href": "/aposentadoria-idade"
      },
      {
        "title": "Tempo especial no calçado",
        "text": "Ruído e produtos químicos nas etapas de corte, costura, montagem e colagem podem caracterizar atividade especial, quando documentados em PPP e LTCAT. Como muitas empresas mudaram de endereço ou fecharam, a busca documental pode ser a parte mais trabalhosa.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Auxílio-doença e esforço repetitivo",
        "text": "Movimentos repetidos de costura e montagem provocam lesões nas mãos, ombros e coluna. O pedido depende de qualidade de segurado, carência e laudos claros, e a perícia leva em conta o impacto na atividade habitual.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "Auxílio-acidente",
        "text": "Quando um acidente deixa sequela permanente que reduz a capacidade para o trabalho habitual, o auxílio-acidente pode ser analisado, inclusive após acidentes fora do trabalho.",
        "href": "/auxilio-acidente"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "O BPC é destinado a idosos e pessoas com deficiência de baixa renda, e requer Cadastro Único em dia. Na pensão por morte, o ponto delicado costuma ser a comprovação da união estável ou da dependência.",
        "href": "/bpc-loas"
      },
      {
        "title": "Mulheres que trabalharam em casa e na fábrica",
        "text": "Muitas trabalhadoras do calçado conciliaram a produção de calçados em casa, a lavoura e o cuidado da família. A idade menor de aposentadoria da mulher no meio rural e as regras de carência na modalidade híbrida podem fazer diferença, e documentos de família e testemunhas tendem a ser decisivos para provar cada fase."
      }
    ],
    "faq": [
      {
        "question": "Trabalhei na roça e depois em fábrica de calçados. Posso somar os tempos?",
        "answer": "Pode ser possível pela aposentadoria híbrida, que soma tempo rural e urbano. É preciso provar o período rural e confirmar a idade e a carência exigidas."
      },
      {
        "question": "Como comprovar o tempo de roça sem carteira assinada?",
        "answer": "Documentos como certidões, notas de produtor, ficha escolar e escritura em nome da família, somados a testemunhas, podem formar a prova. O INSS e a Justiça avaliam caso a caso."
      },
      {
        "question": "Onde correm as ações contra o INSS de quem mora em Parobé?",
        "answer": "Na Justiça Federal, na Subseção de Novo Hamburgo. Acidentes de trabalho vão para a Justiça Estadual."
      },
      {
        "question": "A empresa onde trabalhei fechou. Consigo comprovar o tempo especial?",
        "answer": "Existem alternativas, como buscar documentos em arquivos, usar laudos semelhantes ou produzir perícia no processo. A viabilidade depende do caso."
      },
      {
        "question": "Preciso ir até um escritório?",
        "answer": "Não. O atendimento pode ser online, e o presencial é opcional, com agendamento em Gramado ou Nova Petrópolis."
      }
    ],
    "neighbors": [
      "taquara",
      "igrejinha",
      "sapiranga",
      "tres-coroas",
      "novo-hamburgo"
    ],
    "blog": [
      {
        "slug": "aposentadoria-idade-hibrida-rural-urbano",
        "label": "Aposentadoria híbrida: tempo rural e urbano"
      },
      {
        "slug": "aposentadoria-rural-segurado-especial-como-comprovar",
        "label": "Aposentadoria rural: como comprovar"
      },
      {
        "slug": "ppp-o-que-e-como-obter",
        "label": "PPP: o que é e como obter"
      },
      {
        "slug": "bpc-loas-como-solicitar",
        "label": "BPC/LOAS: quem tem direito e como pedir"
      }
    ]
  },
  "porto-alegre": {
    "inssInfo": "Em Porto Alegre o pedido de benefício normalmente começa pelo Meu INSS ou pelo telefone 135, e a unidade para perícia ou atendimento presencial é indicada no agendamento, de acordo com o endereço do segurado. Como endereços e horários das agências mudam com frequência, vale sempre conferir o comprovante do agendamento. Quando o caso vai para a Justiça, as ações contra o INSS tramitam, em regra, na Justiça Federal. A Subseção Judiciária de Porto Alegre funciona na Rua Otávio Francisco Caruso da Rocha, 600, bairro Praia de Belas, e reúne varas federais com competência previdenciária e varas do Juizado Especial Federal, que julga causas de até 60 salários mínimos. Ações sobre acidente de trabalho seguem para a Justiça Estadual. A mesma subseção atende outros municípios, como Alvorada, Viamão, Guaíba e Eldorado do Sul.",
    "howWeServe": "A análise do caso pode ser feita totalmente online: o morador da capital envia o CNIS e os documentos pelo celular e participa de reuniões por vídeo. Quem prefere conversar pessoalmente pode marcar horário nos escritórios de Gramado ou Nova Petrópolis. Atendemos moradores de todos os bairros, da zona norte à zona sul, e de municípios vizinhos da região metropolitana.",
    "services": [
      {
        "title": "Tempo no serviço público e no INSS: certidão e contagem recíproca",
        "text": "É comum na capital o segurado que trabalhou como servidor, saiu do cargo e depois passou a contribuir ao INSS, ou o contrário. O tempo de um regime pode ser aproveitado no outro por meio da Certidão de Tempo de Contribuição, mas há regras sobre períodos já utilizados, concomitância e sobre quem emite a certidão. Conferir esse histórico antes de qualquer pedido evita surpresas.",
        "href": "/aposentadoria-tempo"
      },
      {
        "title": "Aposentadoria especial para trabalhadores da saúde",
        "text": "Hospitais, clínicas e laboratórios concentram profissionais expostos a agentes biológicos, como enfermeiros, técnicos, auxiliares e pessoal da higienização. A exposição precisa estar descrita no PPP e no LTCAT, e a análise considera a habitualidade e a permanência da exposição, além de cada período de trabalho separadamente.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Documentos perdidos nas enchentes de 2024",
        "text": "Famílias atingidas pelas enchentes perderam carteiras de trabalho, contracheques e certidões. Parte dessas informações pode ser reconstituída pelo CNIS, por certidões de cartório, por declarações e pelos sistemas do eSocial, e a falta do papel original nem sempre impede o pedido. Cada caso exige verificar quais provas ainda existem.",
        "href": "/aposentadoria-idade"
      },
      {
        "title": "Benefícios por incapacidade e qualidade de segurado",
        "text": "Para o auxílio por incapacidade temporária, o INSS verifica se a pessoa é segurada, se cumpriu a carência e se há incapacidade para o trabalho. Autônomos e quem ficou um tempo sem contribuir devem prestar atenção ao período de graça. Laudos e exames atualizados costumam pesar na perícia ou no Atestmed.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "BPC/LOAS e pensão por morte nas famílias da capital",
        "text": "O BPC é um benefício assistencial para idosos com 65 anos ou mais e pessoas com deficiência de baixa renda, e depende do Cadastro Único atualizado no CRAS do bairro. Já a pensão por morte exige a prova da qualidade de segurado do falecido e da relação de dependência, com prazos que influenciam a data de início do pagamento.",
        "href": "/bpc-loas"
      }
    ],
    "faq": [
      {
        "question": "Moro em Porto Alegre. Preciso ir a Gramado ou Nova Petrópolis para ser atendido?",
        "answer": "Não. Todo o atendimento pode ser feito online, com envio de documentos e reuniões por vídeo. O atendimento presencial nos escritórios é opcional e feito com horário marcado."
      },
      {
        "question": "Trabalhei como servidor público e depois na iniciativa privada. Esse tempo se soma?",
        "answer": "Em regra pode haver contagem recíproca entre o regime próprio e o INSS, mediante a Certidão de Tempo de Contribuição. O que importa é verificar se o período já foi usado em outra aposentadoria e como cada regime enxerga esse tempo."
      },
      {
        "question": "Perdi minha carteira de trabalho na enchente. Ainda é possível comprovar meus vínculos?",
        "answer": "Muitas vezes sim. O CNIS, os registros do eSocial, a ficha de registro da empresa, recibos e testemunhas podem ajudar. A viabilidade depende de quais vínculos constam nos sistemas e de quais documentos ainda existem."
      },
      {
        "question": "Onde são julgadas as ações contra o INSS de quem mora em Porto Alegre?",
        "answer": "Em regra, na Justiça Federal, na Subseção Judiciária de Porto Alegre. Causas de até 60 salários mínimos seguem para o Juizado Especial Federal. Ações sobre acidente de trabalho tramitam na Justiça Estadual."
      },
      {
        "question": "Trabalho por aplicativo ou como autônomo. Posso pedir auxílio por incapacidade?",
        "answer": "Pode, desde que seja segurado, tenha cumprido a carência exigida e esteja incapacitado para o trabalho. As contribuições precisam estar em dia ou dentro do período de graça, e isso se confere no CNIS."
      }
    ],
    "neighbors": [
      "canoas",
      "novo-hamburgo",
      "sao-leopoldo",
      "gravatai",
      "campo-bom"
    ],
    "blog": [
      {
        "slug": "conferir-cnis-antes-de-solicitar-aposentadoria",
        "label": "Conferir o CNIS antes de pedir a aposentadoria"
      },
      {
        "slug": "aposentadoria-tempo-contribuicao-regras-transicao",
        "label": "Regras de transição da aposentadoria por tempo"
      },
      {
        "slug": "atestmed-auxilio-doenca",
        "label": "Atestmed e auxílio-doença"
      },
      {
        "slug": "bpc-loas-como-solicitar",
        "label": "BPC/LOAS: quem tem direito e como pedir"
      }
    ]
  },
  "sao-francisco-de-paula": {
    "inssInfo": "Em São Francisco de Paula, o pedido de benefício é feito pelo Meu INSS ou pelo telefone 135, o que ajuda quem mora longe da área urbana, e a agência de perícia ou atendimento é indicada no agendamento. Quando o caso vai à Justiça, as ações contra o INSS correm, em regra, na Justiça Federal, e o município pertence à Subseção Judiciária de Caxias do Sul, na Rua Dr. Montaury, 241, 3º andar, bairro Madureira, com varas previdenciárias e Juizado Especial Federal. Acidentes de trabalho seguem para a Justiça Estadual. Se o INSS indeferir o benefício, o recurso administrativo ao Conselho de Recursos da Previdência Social tem, em regra, prazo de 30 dias da ciência da decisão, e acompanhar o processo pelo Meu INSS evita que a distância atrapalhe esse controle. O conteúdo é informativo e não analisa casos individuais.",
    "howWeServe": "Para quem mora em São Francisco de Paula, a análise pode ser feita totalmente online, com fotos dos documentos enviadas pelo celular e reunião por vídeo, o que evita a viagem até a Serra. Se preferir, é possível agendar no escritório de Gramado, em Nova Petrópolis ou combinar o atendimento conforme a disponibilidade da família. Antes de agendar, vale reunir documentos da propriedade, o CNIS, laudos médicos e comprovantes de residência.",
    "services": [
      {
        "title": "Aposentadoria rural na pecuária e na lavoura",
        "text": "Pecuaristas e agricultores que trabalham com a família podem ser segurados especiais, desde que não tenham empregados permanentes e a atividade seja a base do sustento. O tempo é comprovado por documentos da propriedade, notas de venda de gado ou produtos e testemunhas.",
        "href": "/aposentadoria-rural"
      },
      {
        "title": "Trabalho em fazendas e reflorestamento",
        "text": "Peões, trabalhadores de silvicultura e prestadores de serviço rural muitas vezes atuaram sem carteira. Há possibilidade de tentar comprovar o período com documentos e testemunhas, sem promessa de resultado, além de verificar se a atividade pode caracterizar tempo especial.",
        "href": "/aposentadoria-tempo"
      },
      {
        "title": "Turismo e comércio com vínculos sazonais",
        "text": "A atividade turística traz contratos de temporada, que geram intervalos entre vínculos. Conferir o CNIS e o período de graça mostra se há qualidade de segurado para benefícios por incapacidade.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "Acidentes no campo e auxílio-acidente",
        "text": "Quedas de animais, acidentes com máquinas e trânsito em estradas rurais podem deixar sequelas. O auxílio-acidente pode ser avaliado para empregados e segurados especiais quando a sequela reduz a capacidade para o trabalho habitual.",
        "href": "/auxilio-acidente"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "O BPC pede Cadastro Único atualizado e renda familiar baixa. Quem mora no interior pode ter dificuldade de acesso ao CRAS, e vale planejar essa etapa antes do requerimento. A pensão por morte exige provar qualidade de segurado e dependência.",
        "href": "/bpc-loas"
      },
      {
        "title": "Trabalhadores de estradas e comunidades isoladas",
        "text": "Em municípios de grande extensão territorial, comunidades distantes dependem de estradas rurais e transporte limitado para chegar a agências, CRAS e unidades de saúde. Isso pesa para agendar perícias e reunir documentos, e planejar com antecedência a ordem das etapas pode evitar que o pedido seja arquivado por falta de comparecimento ou de resposta."
      }
    ],
    "faq": [
      {
        "question": "Moro no interior de São Francisco de Paula. É possível ser atendido sem viajar?",
        "answer": "Sim. O atendimento é online, com documentos enviados pelo celular e reunião por vídeo. O presencial é opcional."
      },
      {
        "question": "Trabalhei em fazendas sem carteira assinada. Esse tempo conta?",
        "answer": "Pode ser reconhecido com provas como recibos, documentos da época e testemunhas. Não há promessa de resultado, e a análise depende do caso."
      },
      {
        "question": "Sou pecuarista com família. Posso me aposentar como segurado especial?",
        "answer": "Pode, se a atividade é familiar e sem empregados permanentes. A idade é de 60 anos para homens e 55 para mulheres, com 15 anos de atividade rural."
      },
      {
        "question": "Onde são julgadas as ações previdenciárias de São Francisco de Paula?",
        "answer": "Na Justiça Federal, na Subseção de Caxias do Sul. Acidentes de trabalho tramitam na Justiça Estadual."
      },
      {
        "question": "Meu parente faleceu e era trabalhador rural. A família pode pedir pensão?",
        "answer": "Pode, se ele tinha qualidade de segurado e os requerentes provam a dependência. O prazo do pedido influencia a data de início do pagamento."
      }
    ],
    "neighbors": [
      "gramado",
      "canela",
      "caxias-do-sul",
      "nova-petropolis",
      "tres-coroas"
    ],
    "blog": [
      {
        "slug": "aposentadoria-rural-segurado-especial-como-comprovar",
        "label": "Aposentadoria rural: como comprovar"
      },
      {
        "slug": "trf4-amplia-tempo-rural-mantem-atividade-especial",
        "label": "TRF4 e o tempo rural"
      },
      {
        "slug": "tipos-de-acidente-que-dao-auxilio-acidente",
        "label": "Quais acidentes dão auxílio-acidente"
      },
      {
        "slug": "pensao-por-morte",
        "label": "Pensão por morte: guia completo"
      }
    ]
  },
  "sao-leopoldo": {
    "inssInfo": "Em São Leopoldo o pedido de benefício começa pelo Meu INSS ou pelo telefone 135, e a agência de perícia ou atendimento presencial consta do agendamento. Um detalhe local importa na hora de ir à Justiça: o município não é sede de subseção federal e pertence à jurisdição da Subseção Judiciária de Novo Hamburgo, na Rua Dr. Bayard de Toledo Mércio, 220, bairro Canudos, onde há varas federais previdenciárias e Juizado Especial Federal. Ações sobre acidente de trabalho seguem para a Justiça Estadual.",
    "howWeServe": "Atendemos moradores de São Leopoldo por vídeo, com envio de documentos pelo celular, o que evita deslocamentos. Quem preferir encontro presencial pode agendar nos escritórios de Gramado e Nova Petrópolis. Recebemos também moradores de bairros como Scharlau, Feitoria e Santos Dumont, e de cidades próximas como Sapucaia do Sul e Estância Velha. Antes da primeira reunião, ajuda reunir o CNIS atualizado, as carteiras de trabalho, carnês de contribuição e laudos médicos, quando houver.",
    "services": [
      {
        "title": "Aposentadoria especial no metalúrgico e na fundição",
        "text": "Corte, solda, usinagem e fundição podem expor o trabalhador a ruído, calor e fumos metálicos. Para contar como tempo especial, a exposição deve estar descrita no PPP e no LTCAT de cada empresa. O limite de ruído varia conforme a época do trabalho, o que torna a análise por período indispensável.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Conferência do CNIS para quem trocou de empresa",
        "text": "Muitos moradores trabalharam em diferentes fábricas e prestadoras ao longo da vida. Vínculos duplicados, remunerações faltantes e datas erradas no CNIS são frequentes e podem alterar a contagem e o valor do benefício. Corrigir antes do pedido costuma evitar exigências e indeferimentos.",
        "href": "/aposentadoria-tempo"
      },
      {
        "title": "Auxílio-doença para quem trabalha sentado ou em esforço repetitivo",
        "text": "Atendimento telefônico, digitação e linhas de produção têm em comum o risco de lesões por esforço repetitivo e problemas de coluna. A concessão depende de qualidade de segurado, carência e de laudos que expliquem a limitação funcional. Saúde mental também entra na análise quando bem documentada.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "Auxílio-acidente após acidente de trabalho ou de trânsito",
        "text": "Quando o acidente deixa sequela permanente que reduz a capacidade para o trabalho habitual, o auxílio-acidente pode ser analisado, mesmo que o acidente não tenha ocorrido no emprego. Ele tem natureza indenizatória e pode ser pago junto com o salário.",
        "href": "/auxilio-acidente"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "O BPC atende idosos a partir de 65 anos e pessoas com deficiência de baixa renda, com Cadastro Único atualizado. A pensão por morte exige comprovar a condição de segurado do falecido e o vínculo de dependência, sendo a união estável o ponto mais debatido.",
        "href": "/bpc-loas"
      },
      {
        "title": "Documentos de família e empresas familiares",
        "text": "Em uma cidade de colonização antiga, é comum encontrar comerciantes e artesãos que trabalharam em negócios de família, às vezes sem registro formal. Sócios, ajudantes familiares e quem contribuiu em valores mínimos devem revisar com cuidado que tipo de segurado foram em cada fase, porque isso muda a carência, o tempo computado e o benefício possível."
      }
    ],
    "faq": [
      {
        "question": "Moro em São Leopoldo. Minha ação contra o INSS seria julgada na minha cidade?",
        "answer": "Em regra, a ação previdenciária é julgada na Justiça Federal, e São Leopoldo pertence à jurisdição da Subseção de Novo Hamburgo. Acidentes de trabalho seguem para a Justiça Estadual."
      },
      {
        "question": "Trabalhei anos em metalúrgica. Como saber se tenho tempo especial?",
        "answer": "É preciso analisar o PPP e o LTCAT de cada empresa e verificar função, período e agentes nocivos. Ruído, calor e fumos metálicos são exemplos, mas cada caso depende dos documentos."
      },
      {
        "question": "Meu CNIS tem vínculos que não aparecem ou estão com data errada. O que fazer?",
        "answer": "É possível pedir a atualização com documentos como carteira de trabalho, contracheques, ficha de registro ou sentença trabalhista. Fazer isso antes do pedido reduz o risco de exigências."
      },
      {
        "question": "Posso receber auxílio-doença e continuar trabalhando?",
        "answer": "Em regra, não: o benefício é pago enquanto há incapacidade para o trabalho, e o exercício de atividade no período pode levar a cobranças. Situações específicas devem ser analisadas caso a caso."
      },
      {
        "question": "Recebi alta do INSS, mas ainda tenho dor. Há alternativa?",
        "answer": "Pode-se pedir reconsideração ou novo benefício com laudos atualizados, ou discutir o caso na Justiça. Se houver sequela permanente, o auxílio-acidente também pode ser avaliado."
      }
    ],
    "neighbors": [
      "novo-hamburgo",
      "canoas",
      "porto-alegre",
      "campo-bom",
      "sapiranga"
    ],
    "blog": [
      {
        "slug": "aposentadoria-especial-soldador-metalurgico",
        "label": "Aposentadoria especial do soldador e do metalúrgico"
      },
      {
        "slug": "conferir-cnis-antes-de-solicitar-aposentadoria",
        "label": "Conferir o CNIS antes de pedir a aposentadoria"
      },
      {
        "slug": "recebi-alta-do-inss-mas-fiquei-com-sequela",
        "label": "Recebi alta do INSS, mas fiquei com sequela"
      },
      {
        "slug": "trabalhar-recebendo-auxilio-doenca",
        "label": "Trabalhar recebendo auxílio-doença"
      }
    ]
  },
  "sapiranga": {
    "inssInfo": "Para moradores de Sapiranga, o pedido ao INSS é feito pelo Meu INSS ou pelo telefone 135, e a agência de atendimento ou perícia aparece no agendamento. Quando o caso exige ação judicial, a competência é, em regra, da Justiça Federal, e Sapiranga pertence à jurisdição da Subseção Judiciária de Novo Hamburgo, na Rua Dr. Bayard de Toledo Mércio, 220, bairro Canudos, com varas previdenciárias e Juizado Especial Federal. Acidentes de trabalho tramitam na Justiça Estadual. Se o INSS indeferir o pedido, o recurso administrativo ao Conselho de Recursos da Previdência Social tem, em regra, prazo de 30 dias contados da ciência da decisão, e acompanhar o Meu INSS evita perder esse prazo. As informações desta página são gerais e não substituem a análise do histórico de cada pessoa.",
    "howWeServe": "Atendemos moradores de Sapiranga por vídeo, com documentos enviados pelo celular, ou presencialmente em Gramado e Nova Petrópolis, com horário marcado. Quem mora em bairros afastados do centro tem na modalidade online uma forma de evitar deslocamentos. Antes do contato, vale juntar o CNIS, as carteiras de trabalho antigas, os PPPs recebidos na rescisão e laudos médicos.",
    "services": [
      {
        "title": "Tempo especial no calçado",
        "text": "Preparação, corte, costura, colagem e acabamento de calçados podem envolver ruído e produtos químicos, como colas e solventes. A comprovação passa por PPP e LTCAT e por análise de cada função ao longo dos anos. Fábricas que fecharam ou mudaram de razão social exigem uma busca documental mais cuidadosa.",
        "href": "/aposentadoria-especial"
      },
      {
        "title": "Trabalho em ateliês e como autônomo",
        "text": "Muita produção é terceirizada para ateliês, e parte dos trabalhadores atua como autônomo ou sem registro. Para o futuro, contribuir corretamente como contribuinte individual ou MEI importa. Para o passado, é possível tentar comprovar o período com documentos e testemunhas, sem promessa de resultado.",
        "href": "/aposentadoria-tempo"
      },
      {
        "title": "Auxílio-doença e dores de esforço repetitivo",
        "text": "A rotina de costura e acabamento está ligada a tendinites, dor lombar e problemas nas mãos. O benefício por incapacidade depende de laudo médico que descreva a limitação, além de qualidade de segurado e carência.",
        "href": "/auxilio-doenca"
      },
      {
        "title": "Auxílio-acidente",
        "text": "Acidentes com máquinas e no trânsito entre cidades do Vale podem deixar sequelas permanentes. Quando reduzem a capacidade para o trabalho habitual, o auxílio-acidente pode ser analisado, e é pago junto com o salário.",
        "href": "/auxilio-acidente"
      },
      {
        "title": "BPC/LOAS e pensão por morte",
        "text": "O BPC atende pessoas com deficiência e idosos de baixa renda, com Cadastro Único atualizado no CRAS. A pensão por morte exige comprovar a qualidade de segurado do falecido e a dependência dos requerentes.",
        "href": "/bpc-loas"
      },
      {
        "title": "Trabalhadores que vão e voltam entre empresas do Vale",
        "text": "Quem trabalhou em fábricas de Sapiranga, Novo Hamburgo e Campo Bom pode ter vários vínculos curtos e rescisões em épocas de baixa produção. Esse padrão exige atenção à carência, aos intervalos entre contratos e à soma do tempo especial, que precisa ser avaliada empresa por empresa e não em bloco."
      }
    ],
    "faq": [
      {
        "question": "Em Sapiranga, onde são julgadas as ações contra o INSS?",
        "answer": "Na Justiça Federal, na Subseção de Novo Hamburgo, que atende Sapiranga. Causas de acidente de trabalho seguem para a Justiça Estadual."
      },
      {
        "question": "Trabalhei em fábrica de calçados. Como saber se tenho tempo especial?",
        "answer": "É preciso verificar função, período e agentes nocivos nos PPPs e LTCATs. Ruído e produtos químicos são exemplos comuns no setor, mas cada caso depende dos documentos."
      },
      {
        "question": "Trabalhei em ateliê sem carteira. Posso comprovar esse período?",
        "answer": "Podem ajudar recibos, notas, fotos, fichas e testemunhas. A aceitação depende da qualidade das provas, e não há promessa de reconhecimento."
      },
      {
        "question": "Contribuo como MEI. Tenho direito a auxílio-acidente?",
        "answer": "O auxílio-acidente não é devido ao contribuinte individual nem ao MEI. Ele é pago a empregados, domésticos, avulsos e segurados especiais. Outros benefícios podem ser analisados."
      },
      {
        "question": "Posso fazer o atendimento sem sair de Sapiranga?",
        "answer": "Sim, o atendimento pode ser integralmente online, com documentos enviados digitalmente e reunião por vídeo."
      }
    ],
    "neighbors": [
      "novo-hamburgo",
      "campo-bom",
      "parobe",
      "taquara",
      "sao-leopoldo"
    ],
    "blog": [
      {
        "slug": "aposentadoria-especial-agente-nocivo-como-comprovar",
        "label": "Aposentadoria especial: como comprovar"
      },
      {
        "slug": "conversao-tempo-especial-comum",
        "label": "Conversão do tempo especial em comum"
      },
      {
        "slug": "pericia-medica-inss-como-preparar",
        "label": "Perícia do INSS: como se preparar"
      },
      {
        "slug": "auxilio-acidente-quem-tem-direito",
        "label": "Auxílio-acidente: quem tem direito"
      }
    ]
  },
};

export const getCityExtra = (slug: string): CityExtra | undefined => cityExtras[slug];
