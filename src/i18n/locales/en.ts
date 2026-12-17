import type { TranslationResource } from "../i18n.types";

const en = {
  nav: {
    home: "Home",
    work: "Track record",
    projects: "Projects",
    workflow: "How I work",
    principles: "Judgment",
    sectionNavigation: "Section navigation",
    stack: "Stack",
    contact: "Contact",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    languageSelector: "Select language",
    mobileNavigation: "Mobile navigation",
    primaryNavigation: "Primary navigation",
    skipContent: "Skip to content",
    themeSelector: "Color theme",
    themeDark: "Use dark theme",
    themeLight: "Use light theme",
  },
  projects: {
    legado: "Browse a family caterer’s menu in Concepción, choose a table setting and request a quote for your event.",
    conceoutlet: "Wholesale storefront demo for browsing brands, choosing clothing and shoes in bulk and ordering via WhatsApp.",
    starters: "Six starter templates for APIs, websites and mobile apps, with project structure and tests in place.",
    site: "Visit site",
    demo: "View demo",
    source: "View on GitHub",
  },
  hero: {
    title: "Daniel Silva",
    statement: "<focus>I build custom software</focus> for your business, from the first idea to launch.",
    ctaPrimary: "Let’s talk",
    ctaSecondary: "View experience",
  },
  work: {
    title: "Professional experience",
    client: "Client",
    previous: "Previous role",
    latest: "Latest role",
    next: "Next role",
    role: "Role and contributions",
  },
  roles: [
    {
      companyId: "amaris",
      company: "Amaris Consulting",
      period: "Aug 2022 – Oct 2026",
      title: "Senior Consultant",
      stages: [
        {
          id: "esmax-benefits",
          contributions: [
            "Built NestJS microservices to process loyalty benefits. Integrated external systems through Azure Service Bus events and separated reads from writes with CQRS.",
          ],
          assignment: {
            client: "esmax",
            period: "Dec 2024 – Oct 2026",
            title: "Senior Full Stack Engineer · Technical advisor"
          }
        },
        {
          id: "itx-lead",
          contributions: [
            "Defined architecture and quality standards for React and NestJS applications. Reviewed code and helped engineers resolve implementation issues.",
          ],
          assignment: {
            client: "cencosud-itx",
            period: "Jan 2024 – Dec 2024",
            title: "Technical Lead"
          }
        },
        {
          id: "itx-store-operations",
          contributions: [
            "Built self-paced training for new IT hires in Chile. Developed React and NestJS features for daily supermarket operations.",
          ],
          assignment: {
            client: "cencosud-itx",
            period: "Oct 2023 – Jan 2024",
            title: "Senior Software Engineer"
          }
        },
        {
          id: "cencosud-unify",
          contributions: [
            "Led regional backend development for pricing and promotions. Connected checkout and e-commerce systems using Kafka, NCR Regional POS and VTEX.",
          ],
          assignment: {
            client: "cencosud",
            period: "Aug 2022 – Sep 2023",
            title: "Senior Software Engineer · Deputy Tech Lead"
          }
        }
      ]
    },
    {
      companyId: "ripley",
      company: "Ripley Chile",
      period: "Nov 2021 – Aug 2022",
      title: "Senior Software Engineer",
      stages: [
        {
          id: "ripley-marketplace",
          aliases: ["ripley-loyalty"],
          contributions: [
            "Built seller onboarding and catalog management features. Led the integration with IBM Commerce and Mirakl.",
            "Implemented gift cards and coupons in the loyalty backend.",
          ]
        },
      ]
    },
    {
      companyId: "falabella-logistics",
      company: "Logística Falabella",
      period: "Jan 2021 – Nov 2021",
      title: "Senior Software Engineer",
      stages: [
        {
          id: "falabella-atlas",
          contributions: [
            "Led the migration of a logistics system from C# to TypeScript across the frontend and backend. Built operations tools with React, Next.js and Node.js.",
          ]
        }
      ]
    },
    {
      companyId: "kti",
      company: "KTI Ingeniería",
      period: "Jul 2019 – Jan 2021",
      title: "Web & Mobile Developer / IT Project Manager",
      stages: [
        {
          id: "kti-apps",
          contributions: [
            "Built web and mobile applications for healthcare and insurance clients using React, Laravel and React Native. Planned deliverables with each client and coordinated releases.",
          ]
        }
      ]
    }
  ],
  principles: {
    title: "How we work together",
    cta: "Let’s talk about your project",
    items: [
      {
        id: "discover",
        title: "Understand the problem",
        description: "You show me how you work today and where things get stuck.",
      },
      {
        id: "plan",
        title: "Choose a first step",
        description: "I lay out the options and we decide what’s worth building first.",
      },
      {
        id: "build",
        title: "Try a working version",
        description: "I build a first version. You try it on a real task and we adjust what needs work.",
      },
      {
        id: "deliver",
        title: "Put it to work",
        description: "We check how it runs in your environment and what your team needs to maintain it.",
      },
    ],
  },
  stack: {
    title: "Stack",
    previousLayer: "Previous layer",
    nextLayer: "Next layer",
    stages: {
      infrastructure: "Deploy the foundation",
      architecture: "Define the structure",
      data: "Store and exchange data",
      backend: "Run the logic",
      frontend: "Build the interface",
      quality: "Test and observe",
    },
    pauseTour: "Pause tour",
    playTour: "Play tour",
    toolsLabel: "Tools in this area",
    areaLabel: "Skill area",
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
        label: "Architecture",
        items: [
          "Microservices",
          "DDD",
          "CQRS",
          "Hexagonal architecture",
        ],
      },
      {
        id: "data",
        label: "Data",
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
        label: "Infrastructure",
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
        label: "Quality",
        items: [
          "TDD",
          "Jest",
          "Unit tests",
          "Integration tests",
          "End-to-end tests",
          "Elasticsearch",
          "Grafana",
        ],
      },
    ],
  },
  contact: {
    title: "Let’s talk",
    text: "Open to Senior Full Stack Engineer and Tech Lead roles, and to consulting on software architecture and systems integration.",
    cta: "Message me on LinkedIn",
    languagesLabel: "Languages",
    languages: "Spanish (native) · Portuguese C1 · English B2",
  },
  footer: {
    copyright: "© 2026 Daniel Silva",
    meta: "Chile · ES / EN / PT",
    backToTop: "Back to top",
  },
} satisfies TranslationResource;

export default en;
