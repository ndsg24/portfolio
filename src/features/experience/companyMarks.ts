import type { CompanyId } from './experience.types.ts'

import { siteUrl } from '../../i18n/profile.ts'

const logoBasePath = `${siteUrl.pathname}logos/companies/`
const cleanLogoBasePath = `${logoBasePath}clean/`

export const companyMarks = {
  amaris: {
    label: 'Amaris Consulting',
    logoPath: `${cleanLogoBasePath}amaris-300.webp`,
  },
  esmax: {
    label: 'Esmax',
    logoPath: `${cleanLogoBasePath}esmax-300.webp`,
  },
  'cencosud-itx': {
    label: 'Cencosud ITX',
    logoPath: `${logoBasePath}cencosud.png`,
  },
  cencosud: {
    label: 'Cencosud',
    logoPath: `${logoBasePath}cencosud.png`,
  },
  ripley: {
    label: 'Ripley Chile',
    logoPath: `${cleanLogoBasePath}ripley-160.webp`,
  },
  'falabella-logistics': {
    label: 'Logistica Falabella',
    logoPath: `${cleanLogoBasePath}logistica-160.webp`,
  },
  kti: {
    label: 'KTI',
    logoPath: `${cleanLogoBasePath}kti-160.webp`,
  },
} satisfies Record<CompanyId, { label: string; logoPath: string }>
