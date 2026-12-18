import type { TranslationResource } from '../i18n.types'

const en = {
  services: {
    contact: 'Discuss your project',
    title: 'What we can build together',
    previous: 'Previous service',
    next: 'Next service',
    offers: [
      {
        id: 'web',
        name: 'Web development',
        goal: 'Sell online',
        description:
          'I build websites and stores where customers can browse products, request a quote or buy from their phones.',
        example: 'View case study',
      },
      {
        id: 'custom',
        name: 'Custom software',
        goal: 'Simplify operations',
        description:
          'I turn your team’s spreadsheets into a tool for managing orders, catalogs and daily tasks.',
        example: 'My work at Ripley',
      },
      {
        id: 'integration',
        name: 'Integrations',
        goal: 'Connect your systems',
        description:
          'I connect your online store, checkouts and inventory so your team only needs to record each change once.',
        example: 'My work at Cencosud',
      },
      {
        id: 'consulting',
        name: 'Technical consulting',
        goal: 'Modernize your software',
        description:
          'I review the architecture with your team to decide what to keep, what to change and where to start.',
        example: 'My work at Falabella',
      },
    ],
  },
  faq: {
    title: 'Common questions',
    questions: [
      [
        'Where do I start?',
        'Tell me how you work today and what you want to change. One concrete example is enough to get started.',
      ],
      [
        'What will it cost and how long will it take?',
        'That depends on the features, integrations and existing system. We define the first release together to estimate cost and timing.',
      ],
      [
        'What happens after launch?',
        'Before launch, we agree on who will maintain the software and what documentation, training or support they need.',
      ],
    ],
  },
  about: {
    brands: 'My work at',
    lead: 'I’m Daniel',
    bio: 'I’m a <focus>software engineer</focus> with 8 years of experience building web apps. I help you launch your product and automate the tasks that take up hours of your team’s time.',
    approach: {
      light:
        'I also love drawing with code. I live in Chile, so I brought <focus>a little bit of home</focus> to this page with the sun rising over the Andes.',
      dark: 'I also love drawing with code. I live in Chile, so I brought <focus>a little bit of home</focus> to this page with the Andes and a sky where each star twinkles at its own pace.',
    },
  },
  caseDetails: {
    legado: {
      kind: 'Catering website',
      decision:
        'The desktop layout pairs the table photo with the text. On phones, the photo comes first and the description sits below it.',
      steps: ['Browse the menu', 'Choose a table', 'Request a quote'],
    },
    conceoutlet: {
      kind: 'Design concept',
      decision:
        'The six-unit minimum per style appears above the catalog button so shoppers see the wholesale requirement before browsing.',
      steps: ['Choose a brand', 'Browse products', 'Open WhatsApp'],
    },
  },
  cases: {
    overview: 'Overview',
    expand: 'Enlarge screenshot',
    collapse: 'Back to case study',
    desktop: 'Desktop',
    mobile: 'Mobile',
    previousPanel: 'Previous section',
    nextPanel: 'Next section',
    close: 'Close case study',
    decision: 'Design decision',
    journey: 'User journey',
    next: 'Next case',
    read: 'View case',
    challenge: 'The challenge',
    solution: 'The approach',
    legado: [
      'How can someone choose a catering option and request a quote without losing track of the menu?',
      'I organized the menu by table selection. Event planners can review the options, choose a table and request a quote in one place.',
    ],
    conceoutlet: [
      'A wholesale clothing and footwear store needs a brand catalog while keeping orders on WhatsApp.',
      'In this design proposal, shoppers start by choosing a brand. The demo follows the journey from browsing the catalog to contacting the store on WhatsApp.',
    ],
  },
  nav: {
    faq: 'FAQ',
    services: 'Services',
    about: 'About',
    home: 'Home',
    work: 'Track record',
    projects: 'Projects',
    workflow: 'How I work',
    principles: 'Judgment',
    sectionNavigation: 'Section navigation',
    stack: 'Stack',
    contact: 'Contact',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageSelector: 'Select language',
    mobileNavigation: 'Mobile navigation',
    primaryNavigation: 'Primary navigation',
    skipContent: 'Skip to content',
    themeSelector: 'Color theme',
    themeDark: 'Use dark theme',
    themeLight: 'Use light theme',
  },
  projects: {
    legado:
      'Browse a family caterer’s menu in Concepción, choose a table setting and request a quote for your event.',
    conceoutlet:
      'Wholesale clothing and footwear storefront concept with a catalog organized by brand and orders via WhatsApp.',
    site: 'Visit site',
    pause: 'Pause slideshow',
    play: 'Play slideshow',
    demo: 'View demo',
  },
  hero: {
    title: 'Daniel Silva',
    statement:
      '<focus>I turn complex workflows</focus> into software your customers and your team can use with ease.',
    years: '8 years of experience',
    ctaPrimary: 'Let’s talk',
    ctaSecondary: 'View projects',
  },
  work: {
    title: 'Professional experience',
    client: 'Client',
    previous: 'Previous role',
    latest: 'Latest role',
    next: 'Next role',
    role: 'Role and contributions',
  },
  roles: [
    {
      companyId: 'amaris',
      company: 'Amaris Consulting',
      period: 'Aug 2022 – Oct 2026',
      title: 'Senior Consultant',
      stages: [
        {
          id: 'esmax-benefits',
          contributions: [
            'Built the loyalty benefits processing system with NestJS microservices. Integrated external systems through Azure Service Bus and separated reads from writes with CQRS.',
          ],
          assignment: {
            client: 'esmax',
            period: 'Dec 2024 – Oct 2026',
            title: 'Senior Full Stack Engineer · Technical advisor',
          },
        },
        {
          id: 'itx-lead',
          contributions: [
            'Defined architecture and quality standards for React and NestJS applications. Reviewed code and helped engineers resolve implementation issues.',
          ],
          assignment: {
            client: 'cencosud-itx',
            period: 'Jan 2024 – Dec 2024',
            title: 'Technical Lead',
          },
        },
        {
          id: 'itx-store-operations',
          contributions: [
            'Built self-paced training for new IT hires in Chile. Developed React and NestJS features for daily supermarket operations.',
          ],
          assignment: {
            client: 'cencosud-itx',
            period: 'Oct 2023 – Jan 2024',
            title: 'Senior Software Engineer',
          },
        },
        {
          id: 'cencosud-unify',
          contributions: [
            'Connected in-store checkouts and online sales to a shared regional pricing and promotions system. Led backend development using Kafka, NCR Regional POS and VTEX.',
          ],
          assignment: {
            client: 'cencosud',
            period: 'Aug 2022 – Sep 2023',
            title: 'Senior Software Engineer · Deputy Tech Lead',
          },
        },
      ],
    },
    {
      companyId: 'ripley',
      company: 'Ripley Chile',
      period: 'Nov 2021 – Aug 2022',
      title: 'Senior Software Engineer',
      stages: [
        {
          id: 'ripley-marketplace',
          aliases: ['ripley-loyalty'],
          contributions: [
            'Built seller onboarding and catalog management features. Led the integration with IBM Commerce and Mirakl.',
            'Implemented gift cards and coupons in the loyalty backend.',
          ],
        },
      ],
    },
    {
      companyId: 'falabella-logistics',
      company: 'Logística Falabella',
      period: 'Jan 2021 – Nov 2021',
      title: 'Senior Software Engineer',
      stages: [
        {
          id: 'falabella-atlas',
          contributions: [
            'Led the migration of a logistics system to TypeScript across the frontend and backend. Built operations tools with React, Next.js and Node.js.',
          ],
        },
      ],
    },
    {
      companyId: 'kti',
      company: 'KTI Ingeniería',
      period: 'Jul 2019 – Jan 2021',
      title: 'Web & Mobile Developer / IT Project Manager',
      stages: [
        {
          id: 'kti-apps',
          contributions: [
            'Built web and mobile applications for healthcare and insurance clients using React, Laravel and React Native. Planned deliverables with each client and coordinated releases.',
          ],
        },
      ],
    },
  ],
  principles: {
    title: 'How we work together',
    cta: 'Let’s talk about your project',
    items: [
      {
        id: 'discover',
        title: 'Understand the problem',
        description: 'You show me how you work today and where things get stuck.',
      },
      {
        id: 'plan',
        title: 'Choose a first step',
        description: 'I lay out the options and we decide what’s worth building first.',
      },
      {
        id: 'build',
        title: 'Try a working version',
        description: 'I build a first version. You try it on a real task and we adjust what needs work.',
      },
      {
        id: 'deliver',
        title: 'Put it to work',
        description: 'We check how it runs in your environment and what your team needs to maintain it.',
      },
    ],
  },
  stack: {
    title: 'Stack',
    previousLayer: 'Previous layer',
    nextLayer: 'Next layer',
    stages: {
      methodologies: 'Plan the work',
      architecture: 'Design the system',
      repositories: 'Version the code',
      data: 'Store and exchange data',
      backend: 'Implement business logic',
      frontend: 'Build the interface',
      ai: 'Develop with AI assistance',
      quality: 'Test and monitor',
      infrastructure: 'Deploy and operate',
    },
    pauseTour: 'Pause tour',
    playTour: 'Play tour',
    toolsLabel: 'Tools in this area',
    areaLabel: 'Skill area',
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
        label: 'Architecture',
        items: ['Microservices', 'DDD', 'CQRS', 'Hexagonal architecture', 'Event-driven architecture'],
      },
      {
        id: 'data',
        label: 'Data',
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
        label: 'Infrastructure',
        items: ['Docker', 'Kubernetes', 'Rancher', 'Argo', 'AWS', 'Google Cloud (GCP)', 'Azure'],
      },
      { id: 'repositories', label: 'Repositories', items: ['Bitbucket', 'GitLab', 'GitHub', 'Azure DevOps'] },
      { id: 'methodologies', label: 'Methodologies', items: ['Scrum', 'Kanban'] },
      { id: 'ai', label: 'AI', items: ['Codex', 'Claude'] },
      {
        id: 'quality',
        label: 'Quality',
        items: [
          'TDD',
          'Jest',
          'Cypress',
          'Unit tests',
          'Integration tests',
          'End-to-end tests',
          'Elasticsearch',
          'Grafana',
        ],
      },
    ],
  },
  contact: {
    cv: 'Download CV',
    copy: 'Copy email',
    copied: 'Email copied',
    manual: 'Select the email to copy it',
    pitch: 'Have a project in mind or a role on your team? Tell me what you want to solve.',
    title: 'Let’s talk',
    text: 'Open to Senior Full Stack Engineer and Tech Lead roles, and to consulting on software architecture and systems integration.',
    cta: 'Message me on LinkedIn',
    languagesLabel: 'Languages',
    languages: 'Spanish (native) · Portuguese C1 · English B2',
  },
  footer: {
    copyright: '© 2026 Daniel Silva',
    meta: 'Chile · ES / EN / PT',
    backToTop: 'Back to top',
  },
} satisfies TranslationResource

export default en
