import type { TranslationResource } from '../i18n.types'

const es = {
  services: {
    contact: 'Hablemos de tu proyecto',
    title: 'Qué puedo construir contigo',
    previous: 'Servicio anterior',
    next: 'Servicio siguiente',
    offers: [
      {
        id: 'web',
        name: 'Desarrollo web',
        goal: 'Vende en línea',
        description:
          'Diseño sitios y tiendas donde tus clientes pueden explorar productos, pedir una cotización o comprar desde el teléfono.',
        example: 'Ver caso de estudio',
      },
      {
        id: 'custom',
        name: 'Software a medida',
        goal: 'Simplifica tu operación',
        description:
          'Convierto las planillas de tu equipo en una herramienta para gestionar pedidos, catálogos y tareas diarias.',
        example: 'Mi trabajo en Ripley',
      },
      {
        id: 'integration',
        name: 'Integraciones',
        goal: 'Conecta tus sistemas',
        description:
          'Integro tu tienda con las cajas y el inventario para que tu equipo registre cada cambio una sola vez.',
        example: 'Mi trabajo en Cencosud',
      },
      {
        id: 'consulting',
        name: 'Consultoría técnica',
        goal: 'Moderniza tu software',
        description:
          'Reviso la arquitectura con tu equipo y definimos qué conservar, qué cambiar y por dónde empezar.',
        example: 'Mi trabajo en Falabella',
      },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes',
    questions: [
      [
        '¿Por dónde empiezo?',
        'Cuéntame cómo trabajas hoy y qué te gustaría cambiar. Un ejemplo concreto es suficiente para empezar.',
      ],
      [
        '¿Cuánto cuesta y cuánto tarda?',
        'Depende de las funciones, las integraciones y el estado del sistema. Primero delimitamos una versión inicial para estimar costo y plazo.',
      ],
      [
        '¿Qué pasa después del lanzamiento?',
        'Antes de publicar, acordamos quién mantendrá el sistema y qué documentación, capacitación o soporte necesitará.',
      ],
    ],
  },
  about: {
    brands: 'Mi trabajo en',
    lead: 'Soy Daniel',
    bio: 'Soy <focus>ingeniero de software</focus> y llevo 8 años creando aplicaciones web. Te ayudo a lanzar tu producto y a automatizar las tareas que hoy le quitan horas a tu equipo.',
    approach: {
      light:
        'También me entretiene dibujar con código. Vivo en Chile y quise traer <focus>un pedacito de casa</focus> a esta página, con el sol asomando entre las cumbres de los Andes.',
      dark: 'También me entretiene dibujar con código. Vivo en Chile y quise traer <focus>un pedacito de casa</focus> a esta página, con la cordillera y un cielo donde cada estrella titila a su ritmo.',
    },
  },
  caseDetails: {
    legado: {
      kind: 'Sitio de banquetería',
      decision:
        'En escritorio, la fotografía y el texto comparten la pantalla. En el teléfono, la foto de la mesa aparece primero y la descripción se lee debajo.',
      steps: ['Revisar la carta', 'Elegir una mesa', 'Solicitar cotización'],
    },
    conceoutlet: {
      kind: 'Propuesta de diseño',
      decision:
        'El mínimo de seis unidades por modelo aparece antes de «Ver catálogo». Así, quien llega desde el teléfono conoce la condición de compra antes de explorar los productos.',
      steps: ['Elegir una marca', 'Explorar productos', 'Abrir WhatsApp'],
    },
  },
  cases: {
    overview: 'Resumen',
    expand: 'Ampliar captura',
    collapse: 'Volver al caso',
    desktop: 'Escritorio',
    mobile: 'Móvil',
    previousPanel: 'Apartado anterior',
    nextPanel: 'Apartado siguiente',
    close: 'Cerrar caso',
    decision: 'Decisión de diseño',
    journey: 'Recorrido del usuario',
    next: 'Siguiente caso',
    read: 'Ver caso',
    challenge: 'El desafío',
    solution: 'La solución',
    legado: [
      '¿Cómo elegir una propuesta de banquetería y pedir un presupuesto sin perder de vista el menú?',
      'Organicé la oferta por mesas. Quien planifica un evento puede revisar la carta, elegir una mesa y solicitar una cotización desde el mismo sitio.',
    ],
    conceoutlet: [
      'Una tienda mayorista necesita mostrar un catálogo de ropa y calzado por marca y conservar WhatsApp como canal de pedidos.',
      'En esta propuesta de diseño, la selección comienza por la marca y termina en WhatsApp. La demo muestra el recorrido desde el catálogo hasta la conversación con la tienda.',
    ],
  },
  nav: {
    faq: 'Preguntas',
    services: 'Servicios',
    about: 'Sobre mí',
    home: 'Inicio',
    work: 'Trayectoria',
    projects: 'Proyectos',
    workflow: 'Cómo trabajo',
    principles: 'Criterio',
    sectionNavigation: 'Navegación de secciones',
    stack: 'Stack',
    contact: 'Contacto',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    languageSelector: 'Seleccionar idioma',
    mobileNavigation: 'Navegación móvil',
    primaryNavigation: 'Navegación principal',
    skipContent: 'Saltar al contenido',
    themeSelector: 'Tema de color',
    themeDark: 'Usar tema oscuro',
    themeLight: 'Usar tema claro',
  },
  projects: {
    legado:
      'Explora la carta de una banquetería familiar de Concepción, elige una mesa y solicita una cotización para tu evento.',
    conceoutlet:
      'Propuesta de tienda mayorista de ropa y calzado con catálogo por marca y pedidos por WhatsApp.',
    site: 'Visitar sitio',
    pause: 'Pausar presentación',
    play: 'Reproducir presentación',
    demo: 'Ver demo',
  },
  hero: {
    title: 'Daniel Silva',
    statement:
      '<focus>Convierto procesos complejos</focus> en software fácil de usar para tus clientes y tu equipo.',
    years: '8 años de experiencia',
    ctaPrimary: 'Hablemos',
    ctaSecondary: 'Ver proyectos',
  },
  work: {
    title: 'Experiencia profesional',
    client: 'Cliente',
    previous: 'Cargo anterior',
    latest: 'Cargo más reciente',
    next: 'Cargo siguiente',
    role: 'Cargo y aportes',
  },
  roles: [
    {
      companyId: 'amaris',
      company: 'Amaris Consulting',
      period: 'ago 2022 – oct 2026',
      title: 'Senior Consultant',
      stages: [
        {
          id: 'esmax-benefits',
          contributions: [
            'Desarrollé el sistema que procesa beneficios de fidelización con microservicios en NestJS. Integré los sistemas externos con Azure Service Bus y separé consultas y escrituras con CQRS.',
          ],
          assignment: {
            client: 'esmax',
            period: 'dic 2024 – oct 2026',
            title: 'Senior Full Stack Engineer · Referente técnico',
          },
        },
        {
          id: 'itx-lead',
          contributions: [
            'Definí criterios de arquitectura y calidad para aplicaciones en React y NestJS. Revisé código y ayudé a resolver bloqueos de implementación.',
          ],
          assignment: {
            client: 'cencosud-itx',
            period: 'ene 2024 – dic 2024',
            title: 'Technical Lead',
          },
        },
        {
          id: 'itx-store-operations',
          contributions: [
            'Implementé capacitación autoguiada para quienes ingresaban a TI en Chile. Desarrollé funciones en React y NestJS para la operación diaria de supermercados.',
          ],
          assignment: {
            client: 'cencosud-itx',
            period: 'oct 2023 – ene 2024',
            title: 'Senior Software Engineer',
          },
        },
        {
          id: 'cencosud-unify',
          contributions: [
            'Conecté las cajas de supermercado y la tienda en línea al mismo sistema regional de precios y promociones. Lideré el desarrollo del backend con Kafka, NCR Regional POS y VTEX.',
          ],
          assignment: {
            client: 'cencosud',
            period: 'ago 2022 – sep 2023',
            title: 'Senior Software Engineer · Suplente del Tech Lead',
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
            'Desarrollé el alta de vendedores y la gestión del catálogo. Dirigí la integración con IBM Commerce y Mirakl.',
            'Implementé tarjetas de regalo y cupones en el backend de fidelización.',
          ],
        },
      ],
    },
    {
      companyId: 'falabella-logistics',
      company: 'Logística Falabella',
      period: 'ene 2021 – nov 2021',
      title: 'Senior Software Engineer',
      stages: [
        {
          id: 'falabella-atlas',
          contributions: [
            'Dirigí la migración de un sistema logístico a TypeScript, tanto en el frontend como en el backend. Construí herramientas de operación con React, Next.js y Node.js.',
          ],
        },
      ],
    },
    {
      companyId: 'kti',
      company: 'KTI Ingeniería',
      period: 'jul 2019 – ene 2021',
      title: 'Web & Mobile Developer / IT Project Manager',
      stages: [
        {
          id: 'kti-apps',
          contributions: [
            'Desarrollé aplicaciones web y móviles para salud y seguros con React, Laravel y React Native. Planifiqué los entregables con cada cliente y coordiné las entregas.',
          ],
        },
      ],
    },
  ],
  principles: {
    title: 'Cómo trabajamos juntos',
    cta: 'Hablemos de tu proyecto',
    items: [
      {
        id: 'discover',
        title: 'Entender el problema',
        description: 'Me muestras cómo trabajas hoy y dónde se atasca el proceso.',
      },
      {
        id: 'plan',
        title: 'Elegir el primer paso',
        description: 'Te propongo opciones y decidimos qué vale la pena construir primero.',
      },
      {
        id: 'build',
        title: 'Probar una versión',
        description:
          'Construyo una primera versión. La pruebas con un caso real y ajustamos lo que haga falta.',
      },
      {
        id: 'deliver',
        title: 'Ponerla en marcha',
        description: 'Revisamos cómo funciona en tu entorno y qué necesita tu equipo para mantenerla.',
      },
    ],
  },
  stack: {
    title: 'Stack',
    previousLayer: 'Capa anterior',
    nextLayer: 'Capa siguiente',
    stages: {
      methodologies: 'Planificar el trabajo',
      architecture: 'Diseñar el sistema',
      repositories: 'Versionar el código',
      data: 'Guardar y comunicar datos',
      backend: 'Implementar la lógica',
      frontend: 'Construir la interfaz',
      ai: 'Programar con asistencia',
      quality: 'Probar y monitorizar',
      infrastructure: 'Desplegar y operar',
    },
    pauseTour: 'Pausar recorrido',
    playTour: 'Reproducir recorrido',
    toolsLabel: 'Herramientas del área',
    areaLabel: 'Área de conocimiento',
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
        label: 'Arquitectura',
        items: [
          'Microservicios',
          'DDD',
          'CQRS',
          'Arquitectura hexagonal',
          'Arquitectura orientada a eventos',
        ],
      },
      {
        id: 'data',
        label: 'Datos',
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
        label: 'Infraestructura',
        items: ['Docker', 'Kubernetes', 'Rancher', 'Argo', 'AWS', 'Google Cloud (GCP)', 'Azure'],
      },
      { id: 'repositories', label: 'Repositorios', items: ['Bitbucket', 'GitLab', 'GitHub', 'Azure DevOps'] },
      { id: 'methodologies', label: 'Metodologías', items: ['Scrum', 'Kanban'] },
      { id: 'ai', label: 'IA', items: ['Codex', 'Claude'] },
      {
        id: 'quality',
        label: 'Calidad',
        items: [
          'TDD',
          'Jest',
          'Cypress',
          'Pruebas unitarias',
          'Pruebas de integración',
          'Pruebas de extremo a extremo',
          'Elasticsearch',
          'Grafana',
        ],
      },
    ],
  },
  contact: {
    cv: 'Descargar CV',
    copy: 'Copiar correo',
    copied: 'Correo copiado',
    manual: 'Selecciona el correo para copiarlo',
    pitch: '¿Tienes un proyecto en mente o buscas a alguien para tu equipo? Cuéntame qué quieres resolver.',
    title: 'Hablemos',
    text: 'Disponible para roles de Senior Full Stack Engineer y Tech Lead, y para consultoría en arquitectura de software e integración de sistemas.',
    cta: 'Escríbeme en LinkedIn',
    languagesLabel: 'Idiomas',
    languages: 'Español nativo · Portugués C1 · Inglés B2',
  },
  footer: {
    copyright: '© 2026 Daniel Silva',
    meta: 'Chile · ES / EN / PT',
    backToTop: 'Volver arriba',
  },
} satisfies TranslationResource

export default es
