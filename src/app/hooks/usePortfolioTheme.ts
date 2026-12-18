import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { getStoredTheme, setStoredTheme } from '../../shared/lib/storage'
import type { ThemeCode } from '../../shared/types'

function applyTheme(theme: ThemeCode) {
  const root = document.documentElement
  const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')

  root.dataset.theme = theme
  root.style.colorScheme = theme
  themeColor?.setAttribute('content', theme === 'light' ? '#f7f7f3' : '#08090b')
  if (favicon) {
    favicon.href = `${import.meta.env.BASE_URL}${theme === 'light' ? 'favicon-light.svg?v=2' : 'favicon.svg?v=2'}`
  }
}

export function usePortfolioTheme() {
  const [preference, setPreference] = useState(getStoredTheme)
  const [systemLight, setSystemLight] = useState(() => matchMedia('(prefers-color-scheme: light)').matches)
  const theme = preference ?? (systemLight ? 'light' : 'dark')

  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: light)')
    const sync = () => setSystemLight(system.matches)
    system.addEventListener('change', sync)
    sync()
    return () => system.removeEventListener('change', sync)
  }, [])

  useLayoutEffect(() => {
    applyTheme(theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setStoredTheme(next)
    setPreference(next)
  }, [theme])

  return { theme, toggleTheme }
}
