import type { LanguageCode } from '../shared/types'

export const seoContent = {
  es: {
    title: 'Daniel Silva | Senior Full Stack Engineer en Chile',
    description: 'Trayectoria de Daniel Silva en desarrollo full stack y liderazgo técnico. Microservicios de fidelización con NestJS, integración de precios y modernización logística.',
    shareTitle: 'Daniel Silva · Portafolio',
    shareDescription: 'Creo software a medida, desde la idea hasta producción. Conoce mi experiencia en retail, logística y fidelización.',
    locale: 'es_CL',
  },
  en: {
    title: 'Daniel Silva | Senior Full Stack Engineer in Chile',
    description: 'Daniel Silva’s full stack engineering and technical leadership experience, from NestJS loyalty services to retail pricing integrations and logistics modernization.',
    shareTitle: 'Daniel Silva · Portfolio',
    shareDescription: 'I build custom software from the first idea through production. Explore my work in retail, logistics and loyalty programs.',
    locale: 'en_US',
  },
  pt: {
    title: 'Daniel Silva | Senior Full Stack Engineer no Chile',
    description: 'Experiência de Daniel Silva em desenvolvimento full stack e liderança técnica. Microsserviços de fidelização com NestJS, integração de preços e modernização logística.',
    shareTitle: 'Daniel Silva · Portfólio',
    shareDescription: 'Desenvolvo software sob medida, da ideia à produção. Conheça minha experiência em varejo, logística e programas de fidelidade.',
    locale: 'pt_BR',
  },
} satisfies Record<LanguageCode, { title: string; description: string; shareTitle: string; shareDescription: string; locale: string }>
