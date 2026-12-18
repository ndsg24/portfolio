import type { TranslationResource } from '../i18n.types'

const pt = {
  services: {
    contact: 'Falar do meu projeto',
    title: 'O que podemos construir juntos',
    previous: 'Serviço anterior',
    next: 'Próximo serviço',
    offers: [
      {
        id: 'web',
        name: 'Sites e lojas',
        goal: 'Venda online',
        description:
          'Crio sites e lojas para seus clientes explorarem produtos, pedirem orçamentos e comprarem pelo celular.',
        example: 'Ver estudo de caso',
      },
      {
        id: 'custom',
        name: 'Software sob medida',
        goal: 'Simplifique a operação',
        description:
          'Transformo as planilhas da sua equipe em uma ferramenta para gerenciar pedidos, catálogos e tarefas diárias.',
        example: 'Meu trabalho na Ripley',
      },
      {
        id: 'integration',
        name: 'Integrações',
        goal: 'Conecte seus sistemas',
        description:
          'Integro sua loja, os caixas e o estoque para que sua equipe registre cada alteração uma única vez.',
        example: 'Meu trabalho na Cencosud',
      },
      {
        id: 'consulting',
        name: 'Consultoria técnica',
        goal: 'Modernize seu software',
        description:
          'Reviso a arquitetura com sua equipe e definimos o que manter, o que mudar e por onde começar.',
        example: 'Meu trabalho na Falabella',
      },
    ],
  },
  faq: {
    title: 'Perguntas frequentes',
    questions: [
      [
        'Por onde começo?',
        'Conte como você trabalha hoje e o que quer mudar. Um exemplo concreto já é suficiente para começar.',
      ],
      [
        'Quanto custa e quanto tempo leva?',
        'Depende das funcionalidades, das integrações e do sistema atual. Definimos juntos a primeira versão para estimar custos e prazos.',
      ],
      [
        'O que acontece após o lançamento?',
        'Antes de publicar, combinamos quem vai manter o sistema e de que documentação, treinamento ou suporte precisará.',
      ],
    ],
  },
  about: {
    brands: 'Meu trabalho na',
    lead: 'Sou Daniel',
    bio: 'Sou <focus>engenheiro de software</focus> e desenvolvo aplicações web há 8 anos. Ajudo você a lançar seu produto e a automatizar as tarefas que hoje consomem horas da sua equipe.',
    approach: {
      light:
        'Também me divirto desenhando com código. Moro no Chile e quis trazer <focus>um pedacinho de casa</focus> para esta página, com o sol nascendo entre os picos dos Andes.',
      dark: 'Também me divirto desenhando com código. Moro no Chile e quis trazer <focus>um pedacinho de casa</focus> para esta página, com a Cordilheira dos Andes e um céu onde cada estrela pisca no seu ritmo.',
    },
  },
  caseDetails: {
    legado: {
      kind: 'Site de buffet',
      decision:
        'No computador, a foto da mesa e o texto aparecem lado a lado. No celular, a foto vem primeiro e a descrição fica logo abaixo.',
      steps: ['Ver o cardápio', 'Escolher uma mesa', 'Pedir orçamento'],
    },
    conceoutlet: {
      kind: 'Proposta de design',
      decision:
        'O pedido mínimo de seis unidades por modelo aparece antes do botão do catálogo. Assim, o visitante conhece a condição de compra antes de explorar os produtos.',
      steps: ['Escolher uma marca', 'Explorar produtos', 'Abrir o WhatsApp'],
    },
  },
  cases: {
    overview: 'Resumo',
    expand: 'Ampliar captura',
    collapse: 'Voltar ao caso',
    desktop: 'Computador',
    mobile: 'Celular',
    previousPanel: 'Seção anterior',
    nextPanel: 'Próxima seção',
    close: 'Fechar estudo de caso',
    decision: 'Decisão de design',
    journey: 'Jornada do usuário',
    next: 'Próximo caso',
    read: 'Ver caso',
    challenge: 'O desafio',
    solution: 'A solução',
    legado: [
      'Como escolher uma opção de buffet e pedir um orçamento sem perder de vista o cardápio?',
      'Organizei a oferta por mesas. Quem planeja o evento pode consultar o cardápio, escolher uma mesa e solicitar um orçamento no mesmo site.',
    ],
    conceoutlet: [
      'Uma loja atacadista de roupas e calçados precisa organizar o catálogo por marca e manter os pedidos pelo WhatsApp.',
      'Nesta proposta de design, a seleção começa pela marca. A demonstração mostra o caminho do catálogo até a conversa com a loja no WhatsApp.',
    ],
  },
  nav: {
    faq: 'Perguntas',
    services: 'Serviços',
    about: 'Sobre mim',
    home: 'Início',
    work: 'Trajetória',
    projects: 'Projetos',
    workflow: 'Como trabalho',
    principles: 'Critério',
    sectionNavigation: 'Navegação por seções',
    stack: 'Stack',
    contact: 'Contato',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
    languageSelector: 'Selecionar idioma',
    mobileNavigation: 'Navegação móvel',
    primaryNavigation: 'Navegação principal',
    skipContent: 'Pular para o conteúdo',
    themeSelector: 'Tema de cor',
    themeDark: 'Usar tema escuro',
    themeLight: 'Usar tema claro',
  },
  projects: {
    legado:
      'Confira o cardápio de um buffet familiar em Concepción, escolha uma mesa e peça um orçamento para seu evento.',
    conceoutlet:
      'Proposta de loja de roupas e calçados no atacado com catálogo por marca e pedidos pelo WhatsApp.',
    site: 'Visitar site',
    pause: 'Pausar apresentação',
    play: 'Reproduzir apresentação',
    demo: 'Ver demo',
  },
  hero: {
    title: 'Daniel Silva',
    statement:
      '<focus>Transformo processos complexos</focus> em software fácil de usar para seus clientes e sua equipe.',
    years: '8 anos de experiência',
    ctaPrimary: 'Conversar',
    ctaSecondary: 'Ver projetos',
  },
  work: {
    title: 'Experiência profissional',
    client: 'Cliente',
    previous: 'Cargo anterior',
    latest: 'Cargo mais recente',
    next: 'Próximo cargo',
    role: 'Cargo e contribuições',
  },
  roles: [
    {
      companyId: 'amaris',
      company: 'Amaris Consulting',
      period: 'ago 2022 – out 2026',
      title: 'Senior Consultant',
      stages: [
        {
          id: 'esmax-benefits',
          contributions: [
            'Desenvolvi o sistema que processa benefícios de fidelidade com microsserviços em NestJS. Integrei sistemas externos via Azure Service Bus e separei consultas de operações de escrita com CQRS.',
          ],
          assignment: {
            client: 'esmax',
            period: 'dez 2024 – out 2026',
            title: 'Senior Full Stack Engineer · Referência técnica',
          },
        },
        {
          id: 'itx-lead',
          contributions: [
            'Defini critérios de arquitetura e qualidade para aplicações em React e NestJS. Revisei código e ajudei a resolver dificuldades de implementação.',
          ],
          assignment: {
            client: 'cencosud-itx',
            period: 'jan 2024 – dez 2024',
            title: 'Technical Lead',
          },
        },
        {
          id: 'itx-store-operations',
          contributions: [
            'Implementei treinamento autoinstrucional para novos profissionais de TI no Chile. Desenvolvi funcionalidades em React e NestJS para a operação diária de supermercados.',
          ],
          assignment: {
            client: 'cencosud-itx',
            period: 'out 2023 – jan 2024',
            title: 'Senior Software Engineer',
          },
        },
        {
          id: 'cencosud-unify',
          contributions: [
            'Conectei os caixas dos supermercados e a loja virtual ao mesmo sistema regional de preços e promoções. Liderei o desenvolvimento do backend com Kafka, NCR Regional POS e VTEX.',
          ],
          assignment: {
            client: 'cencosud',
            period: 'ago 2022 – set 2023',
            title: 'Senior Software Engineer · Tech Lead substituto',
          },
        },
      ],
    },
    {
      companyId: 'ripley',
      company: 'Ripley Chile',
      period: 'nov 2021 – ago 2022',
      title: 'Senior Software Engineer',
      stages: [
        {
          id: 'ripley-marketplace',
          aliases: ['ripley-loyalty'],
          contributions: [
            'Desenvolvi o cadastro de vendedores e a gestão do catálogo. Conduzi a integração com IBM Commerce e Mirakl.',
            'Implementei cartões-presente e cupons no backend de fidelidade.',
          ],
        },
      ],
    },
    {
      companyId: 'falabella-logistics',
      company: 'Logística Falabella',
      period: 'jan 2021 – nov 2021',
      title: 'Senior Software Engineer',
      stages: [
        {
          id: 'falabella-atlas',
          contributions: [
            'Conduzi a migração de um sistema logístico para TypeScript no frontend e no backend. Desenvolvi ferramentas de operação com React, Next.js e Node.js.',
          ],
        },
      ],
    },
    {
      companyId: 'kti',
      company: 'KTI Ingeniería',
      period: 'jul 2019 – jan 2021',
      title: 'Web & Mobile Developer / IT Project Manager',
      stages: [
        {
          id: 'kti-apps',
          contributions: [
            'Desenvolvi aplicações web e móveis para saúde e seguros com React, Laravel e React Native. Planejei as entregas com cada cliente e coordenei os lançamentos.',
          ],
        },
      ],
    },
  ],
  principles: {
    title: 'Como trabalhamos juntos',
    cta: 'Vamos conversar sobre seu projeto',
    items: [
      {
        id: 'discover',
        title: 'Entender o problema',
        description: 'Você me mostra como trabalha hoje e onde o processo trava.',
      },
      {
        id: 'plan',
        title: 'Escolher o primeiro passo',
        description: 'Apresento as opções e decidimos o que vale a pena construir primeiro.',
      },
      {
        id: 'build',
        title: 'Testar uma versão',
        description:
          'Construo uma primeira versão. Você testa com um caso real e ajustamos o que for preciso.',
      },
      {
        id: 'deliver',
        title: 'Colocar em operação',
        description:
          'Conferimos como a solução funciona no seu ambiente e o que sua equipe precisa para mantê-la.',
      },
    ],
  },
  stack: {
    title: 'Stack',
    previousLayer: 'Camada anterior',
    nextLayer: 'Próxima camada',
    stages: {
      methodologies: 'Planejar o trabalho',
      architecture: 'Projetar o sistema',
      repositories: 'Versionar o código',
      data: 'Armazenar e trocar dados',
      backend: 'Implementar a lógica',
      frontend: 'Construir a interface',
      ai: 'Programar com assistência',
      quality: 'Testar e monitorar',
      infrastructure: 'Implantar e operar',
    },
    pauseTour: 'Pausar percurso',
    playTour: 'Reproduzir percurso',
    toolsLabel: 'Ferramentas da área',
    areaLabel: 'Área de conhecimento',
    groups: [
      {
        id: 'frontend',
        label: 'Interfaces',
        items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'React Native', 'Redux'],
      },
      {
        id: 'backend',
        label: 'Backend',
        items: ['Node.js', 'Express', 'NestJS', 'Laravel', 'Go'],
      },
      {
        id: 'architecture',
        label: 'Arquitetura',
        items: ['Microsserviços', 'DDD', 'CQRS', 'Arquitetura hexagonal', 'Arquitetura orientada a eventos'],
      },
      {
        id: 'data',
        label: 'Dados',
        items: [
          'PostgreSQL',
          'MongoDB',
          'MySQL',
          'SQL Server',
          'MariaDB',
          'Redis',
          'Kafka',
          'Azure Service Bus',
        ],
      },
      {
        id: 'infrastructure',
        label: 'Infraestrutura',
        items: ['Docker', 'Kubernetes', 'Rancher', 'Argo', 'AWS', 'Google Cloud (GCP)', 'Azure'],
      },
      { id: 'repositories', label: 'Repositórios', items: ['Bitbucket', 'GitLab', 'GitHub', 'Azure DevOps'] },
      { id: 'methodologies', label: 'Metodologias', items: ['Scrum', 'Kanban'] },
      { id: 'ai', label: 'IA', items: ['Codex', 'Claude'] },
      {
        id: 'quality',
        label: 'Qualidade',
        items: [
          'TDD',
          'Jest',
          'Cypress',
          'Testes unitários',
          'Testes de integração',
          'Testes de ponta a ponta',
          'Elasticsearch',
          'Grafana',
        ],
      },
    ],
  },
  contact: {
    cv: 'Baixar CV',
    copy: 'Copiar e-mail',
    copied: 'E-mail copiado',
    manual: 'Selecione o e-mail para copiar',
    pitch: 'Tem um projeto em mente ou uma vaga na sua equipe? Conte o que você precisa resolver.',
    title: 'Vamos conversar',
    text: 'Disponível para posições de Senior Full Stack Engineer e Tech Lead e para consultoria em arquitetura de software e integração de sistemas.',
    cta: 'Fale comigo no LinkedIn',
    languagesLabel: 'Idiomas',
    languages: 'Espanhol nativo · Português C1 · Inglês B2',
  },
  footer: {
    copyright: '© 2026 Daniel Silva',
    meta: 'Chile · ES / EN / PT',
    backToTop: 'Voltar ao topo',
  },
} satisfies TranslationResource

export default pt
