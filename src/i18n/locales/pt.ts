import type { TranslationResource } from "../i18n.types";

const pt = {
  nav: {
    home: "Início",
    work: "Trajetória",
    projects: "Projetos",
    workflow: "Como trabalho",
    principles: "Critério",
    sectionNavigation: "Navegação por seções",
    stack: "Stack",
    contact: "Contato",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    languageSelector: "Selecionar idioma",
    mobileNavigation: "Navegação móvel",
    primaryNavigation: "Navegação principal",
    skipContent: "Pular para o conteúdo",
    themeSelector: "Tema de cor",
    themeDark: "Usar tema escuro",
    themeLight: "Usar tema claro",
  },
  projects: {
    legado: "Confira o cardápio de um buffet familiar em Concepción, escolha uma mesa e peça um orçamento para seu evento.",
    conceoutlet: "Demonstração de uma loja de atacado para explorar marcas, escolher roupas e calçados e fazer pedidos pelo WhatsApp.",
    starters: "Seis modelos para iniciar uma API, um site ou um aplicativo com estrutura de código e testes prontos.",
    site: "Visitar site",
    demo: "Ver demo",
    source: "Ver no GitHub",
  },
  hero: {
    title: "Daniel Silva",
    statement: "<focus>Crio software</focus> sob medida para o seu negócio, da ideia à implantação.",
    ctaPrimary: "Vamos conversar",
    ctaSecondary: "Ver trajetória",
  },
  work: {
    title: "Experiência profissional",
    client: "Cliente",
    previous: "Cargo anterior",
    latest: "Cargo mais recente",
    next: "Próximo cargo",
    role: "Cargo e contribuições",
  },
  roles: [
    {
      companyId: "amaris",
      company: "Amaris Consulting",
      period: "ago 2022 – out 2026",
      title: "Senior Consultant",
      stages: [
        {
          id: "esmax-benefits",
          contributions: [
            "Desenvolvi microsserviços em NestJS para processar benefícios de fidelidade. Integrei sistemas externos por eventos com Azure Service Bus e separei consultas de operações de escrita com CQRS.",
          ],
          assignment: {
            client: "esmax",
            period: "dez 2024 – out 2026",
            title: "Senior Full Stack Engineer · Referência técnica"
          }
        },
        {
          id: "itx-lead",
          contributions: [
            "Defini critérios de arquitetura e qualidade para aplicações em React e NestJS. Revisei código e ajudei a resolver dificuldades de implementação.",
          ],
          assignment: {
            client: "cencosud-itx",
            period: "jan 2024 – dez 2024",
            title: "Technical Lead"
          }
        },
        {
          id: "itx-store-operations",
          contributions: [
            "Implementei treinamento autoinstrucional para novos profissionais de TI no Chile. Desenvolvi funcionalidades em React e NestJS para a operação diária de supermercados.",
          ],
          assignment: {
            client: "cencosud-itx",
            period: "out 2023 – jan 2024",
            title: "Senior Software Engineer"
          }
        },
        {
          id: "cencosud-unify",
          contributions: [
            "Conduzi o desenvolvimento do backend regional de preços e promoções. Integrei os caixas e o comércio eletrônico usando Kafka, NCR Regional POS e VTEX.",
          ],
          assignment: {
            client: "cencosud",
            period: "ago 2022 – set 2023",
            title: "Senior Software Engineer · Tech Lead substituto"
          }
        }
      ]
    },
    {
      companyId: "ripley",
      company: "Ripley Chile",
      period: "nov 2021 – ago 2022",
      title: "Senior Software Engineer",
      stages: [
        {
          id: "ripley-marketplace",
          aliases: ["ripley-loyalty"],
          contributions: [
            "Desenvolvi o cadastro de vendedores e a gestão do catálogo. Conduzi a integração com IBM Commerce e Mirakl.",
            "Implementei cartões-presente e cupons no backend de fidelidade.",
          ]
        },
      ]
    },
    {
      companyId: "falabella-logistics",
      company: "Logística Falabella",
      period: "jan 2021 – nov 2021",
      title: "Senior Software Engineer",
      stages: [
        {
          id: "falabella-atlas",
          contributions: [
            "Conduzi a migração de um sistema logístico de C# para TypeScript no frontend e no backend. Desenvolvi ferramentas de operação com React, Next.js e Node.js.",
          ]
        }
      ]
    },
    {
      companyId: "kti",
      company: "KTI Ingeniería",
      period: "jul 2019 – jan 2021",
      title: "Web & Mobile Developer / IT Project Manager",
      stages: [
        {
          id: "kti-apps",
          contributions: [
            "Desenvolvi aplicações web e móveis para saúde e seguros com React, Laravel e React Native. Planejei as entregas com cada cliente e coordenei os lançamentos.",
          ]
        }
      ]
    }
  ],
  principles: {
    title: "Como trabalhamos juntos",
    cta: "Vamos conversar sobre seu projeto",
    items: [
      {
        id: "discover",
        title: "Entender o problema",
        description: "Você me mostra como trabalha hoje e onde o processo trava.",
      },
      {
        id: "plan",
        title: "Escolher o primeiro passo",
        description: "Apresento as opções e decidimos o que vale a pena construir primeiro.",
      },
      {
        id: "build",
        title: "Testar uma versão",
        description: "Construo uma primeira versão. Você testa com um caso real e ajustamos o que for preciso.",
      },
      {
        id: "deliver",
        title: "Colocar em operação",
        description: "Conferimos como a solução funciona no seu ambiente e o que sua equipe precisa para mantê-la.",
      },
    ],
  },
  stack: {
    title: "Stack",
    previousLayer: "Camada anterior",
    nextLayer: "Próxima camada",
    stages: {
      infrastructure: "Implantar a base",
      architecture: "Definir a estrutura",
      data: "Persistir e comunicar",
      backend: "Executar a lógica",
      frontend: "Dar acesso",
      quality: "Verificar e observar",
    },
    pauseTour: "Pausar percurso",
    playTour: "Reproduzir percurso",
    toolsLabel: "Ferramentas da área",
    areaLabel: "Área de conhecimento",
    groups: [
      {
        id: "frontend",
        label: "Interfaces",
        items: [
          "React",
          "Next.js",
          "React Native",
          "Redux",
          "JavaScript",
          "TypeScript",
        ],
      },
      {
        id: "backend",
        label: "Backend",
        items: [
          "Node.js",
          "NestJS",
          "Express",
          "Go",
          "C#",
          ".NET",
          "Laravel",
        ],
      },
      {
        id: "architecture",
        label: "Arquitetura",
        items: [
          "Microsserviços",
          "DDD",
          "CQRS",
          "Arquitetura hexagonal",
        ],
      },
      {
        id: "data",
        label: "Dados",
        items: [
          "PostgreSQL",
          "MongoDB",
          "MySQL",
          "SQL Server",
          "MariaDB",
          "Redis",
          "Kafka",
          "Azure Service Bus",
        ],
      },
      {
        id: "infrastructure",
        label: "Infraestrutura",
        items: [
          "Docker",
          "Kubernetes",
          "AWS",
          "Google Cloud (GCP)",
          "Azure",
        ],
      },
      {
        id: "quality",
        label: "Qualidade",
        items: [
          "TDD",
          "Jest",
          "Testes unitários",
          "Testes de integração",
          "Testes de ponta a ponta",
          "Elasticsearch",
          "Grafana",
        ],
      },
    ],
  },
  contact: {
    title: "Vamos conversar",
    text: "Disponível para posições de Senior Full Stack Engineer e Tech Lead e para consultoria em arquitetura de software e integração de sistemas.",
    cta: "Fale comigo no LinkedIn",
    languagesLabel: "Idiomas",
    languages: "Espanhol nativo · Português C1 · Inglês B2",
  },
  footer: {
    copyright: "© 2026 Daniel Silva",
    meta: "Chile · ES / EN / PT",
    backToTop: "Voltar ao topo",
  },
} satisfies TranslationResource;

export default pt;
