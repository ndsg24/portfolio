import { createContext } from 'react'
import type { LanguageCode } from '../../shared/types'
import type { TranslationResource } from '../../i18n/i18n.types'

export type PortfolioContextValue = {
  currentLanguage: LanguageCode
  copy: TranslationResource
}

export const PortfolioContext = createContext<PortfolioContextValue | null>(null)
