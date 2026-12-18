import { useLayoutEffect } from 'react'
import PortfolioLayout from './PortfolioLayout'
import { PortfolioProvider } from './providers/PortfolioProvider'
import type { LanguageCode } from '../shared/types'

function App({ language, ready }: { language: LanguageCode; ready: () => void }) {
  useLayoutEffect(ready, [ready])

  return (
    <PortfolioProvider currentLanguage={language}>
      <PortfolioLayout />
    </PortfolioProvider>
  )
}

export default App
