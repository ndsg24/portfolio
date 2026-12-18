import { type PropsWithChildren, useMemo } from 'react'
import { content } from '../../i18n/content'
import type { LanguageCode } from '../../shared/types'
import { usePortfolioTheme } from '../hooks/usePortfolioTheme'
import { PortfolioContext } from './PortfolioContext'
import { ThemeContext } from './ThemeContext'

export function PortfolioProvider({
  children,
  currentLanguage,
}: PropsWithChildren<{ currentLanguage: LanguageCode }>) {
  const { theme, toggleTheme } = usePortfolioTheme()
  const portfolioValue = useMemo(
    () => ({ currentLanguage, copy: content[currentLanguage] }),
    [currentLanguage],
  )
  const themeValue = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return (
    <ThemeContext.Provider value={themeValue}>
      <PortfolioContext.Provider value={portfolioValue}>{children}</PortfolioContext.Provider>
    </ThemeContext.Provider>
  )
}
