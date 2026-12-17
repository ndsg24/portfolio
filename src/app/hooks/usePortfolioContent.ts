import { useMemo } from 'react'
import type { LanguageCode } from '../../shared/types'
import type { PortfolioContent, PortfolioTranslator } from '../portfolio.types'

export function usePortfolioContent(t: PortfolioTranslator, language: LanguageCode): PortfolioContent {
  return useMemo(
    () => ({
      roles: t('roles', { lng: language, returnObjects: true }),
      principles: t('principles.items', { lng: language, returnObjects: true }),
      stackGroups: t('stack.groups', { lng: language, returnObjects: true }),
    }),
    [language, t],
  )
}
