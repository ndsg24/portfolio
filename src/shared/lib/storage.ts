import type { ThemeCode } from '../types'

const THEME_STORAGE_KEY = 'portfolio-theme-v2'

export function getStoredTheme(): ThemeCode | null {
  try {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    if (storedTheme === 'dark' || storedTheme === 'light') return storedTheme
  } catch {
    // Fall through to the system preference.
  }

  return null
}

export function setStoredTheme(theme: ThemeCode): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
}
