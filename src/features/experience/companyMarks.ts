import type { CompanyId } from './experience.types.ts'

import { siteUrl } from '../../i18n/profile.ts'

const logoBasePath = `${siteUrl.pathname}logos/companies/`
const cleanLogoBasePath = `${logoBasePath}clean/`

export const companyMarks = {
  amaris: {
    label: 'Amaris Consulting',
    size: { width: 300, height: 115 },
    logoPath: `${cleanLogoBasePath}amaris-300.webp`,
  },
  esmax: {
    label: 'Esmax',
    size: { width: 300, height: 93 },
    logoPath: `${cleanLogoBasePath}esmax-300.webp`,
  },
  'cencosud-itx': {
    label: 'Cencosud ITX',
    size: { width: 300, height: 164 },
    logoPath: `${logoBasePath}cencosud-300.webp`,
  },
  cencosud: {
    label: 'Cencosud',
    size: { width: 300, height: 164 },
    logoPath: `${logoBasePath}cencosud-300.webp`,
  },
  ripley: {
    label: 'Ripley Chile',
    size: { width: 160, height: 231 },
    logoPath: `${cleanLogoBasePath}ripley-160.webp`,
  },
  'falabella-logistics': {
    label: 'Logistica Falabella',
    size: { width: 160, height: 32 },
    logoPath: `${cleanLogoBasePath}logistica-160.webp`,
  },
  kti: {
    label: 'KTI',
    size: { width: 160, height: 129 },
    logoPath: `${cleanLogoBasePath}kti-160.webp`,
  },
} satisfies Record<CompanyId, { label: string; logoPath: string; size: { width: number; height: number } }>
