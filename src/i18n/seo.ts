import type { LanguageCode } from '../shared/types'

export const seoContent = {
  es: {
    title: 'Daniel Silva | Senior Full Stack Engineer en Chile',
    description:
      'Daniel Silva, ingeniero full stack en Chile. Experiencia en React, NestJS y liderazgo técnico en proyectos de retail, logística y fidelización.',
    shareTitle: 'Daniel Silva · Portafolio',
    shareDescription:
      'Creo software a medida, desde la idea hasta producción. Conoce mi experiencia en retail, logística y fidelización.',
    locale: 'es_CL',
  },
  en: {
    title: 'Daniel Silva | Senior Full Stack Engineer in Chile',
    description:
      'Daniel Silva is a senior full stack engineer in Chile. Explore his work with React and NestJS and his technical leadership in retail, logistics and loyalty programs.',
    shareTitle: 'Daniel Silva · Portfolio',
    shareDescription:
      'I build custom software from the first idea through production. Explore my work in retail, logistics and loyalty programs.',
    locale: 'en_US',
  },
  pt: {
    title: 'Daniel Silva | Senior Full Stack Engineer no Chile',
    description:
      'Daniel Silva é engenheiro full stack no Chile. Conheça sua experiência com React, NestJS e liderança técnica em varejo, logística e fidelidade.',
    shareTitle: 'Daniel Silva · Portfólio',
    shareDescription:
      'Desenvolvo software sob medida, da ideia à produção. Conheça minha experiência em varejo, logística e programas de fidelidade.',
    locale: 'pt_BR',
  },
} satisfies Record<
  LanguageCode,
  { title: string; description: string; shareTitle: string; shareDescription: string; locale: string }
>
