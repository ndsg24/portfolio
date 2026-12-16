import { useTranslation } from 'react-i18next'
import { defaultLanguage, isLanguageCode } from '../../i18n/languages'
import type { PortfolioTranslator } from '../portfolio.types'

export function usePortfolioLanguage() {
  const { t, i18n } = useTranslation()
  const currentLanguage = isLanguageCode(i18n.resolvedLanguage) ? i18n.resolvedLanguage : defaultLanguage
  return { currentLanguage, t: t as PortfolioTranslator }
}
