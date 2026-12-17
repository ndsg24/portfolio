import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { usePortfolioTheme } from '../../src/app/hooks/usePortfolioTheme'
import LanguageSwitcher from '../../src/shared/components/LanguageSwitcher/LanguageSwitcher'
import {
  getStoredLanguagePreference,
  getStoredTheme,
  setStoredLanguage,
  setStoredTheme,
} from '../../src/shared/lib/storage'

afterEach(() => {
  cleanup()
  document.head.replaceChildren()
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.removeAttribute('style')
  vi.unstubAllGlobals()
  localStorage.clear()
})

it('ignores untrusted values and preserves independent preferences', () => {
  localStorage.setItem('language', '//example.com')
  localStorage.setItem('portfolio-theme-v2', 'other')
  expect(getStoredLanguagePreference()).toBeNull()
  expect(getStoredTheme()).toBeNull()
  setStoredLanguage('pt')
  setStoredTheme('light')
  expect(getStoredLanguagePreference()).toBe('pt')
  expect(getStoredTheme()).toBe('light')
})

it('keeps working when the browser blocks reads and writes', () => {
  const blocked = () => {
    throw new DOMException('Storage blocked', 'SecurityError')
  }
  vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked })
  expect(getStoredLanguagePreference()).toBeNull()
  expect(getStoredTheme()).toBeNull()
  expect(() => setStoredLanguage('en')).not.toThrow()
  expect(() => setStoredTheme('dark')).not.toThrow()
})

it('follows the OS until a manual preference is saved and restores it on remount', () => {
  const media = Object.assign(new EventTarget(), { matches: false })
  vi.stubGlobal('matchMedia', () => media)
  document.head.innerHTML = '<link rel="icon"><meta name="theme-color">'
  const { result, unmount } = renderHook(usePortfolioTheme)
  expect(result.current.theme).toBe('dark')
  function change(matches: boolean) {
    media.matches = matches
    act(() => {
      media.dispatchEvent(new Event('change'))
    })
  }
  change(true)
  expect(document.documentElement.style.colorScheme).toBe('light')
  expect(document.querySelector('link')?.href).toContain('favicon-light.svg')
  act(result.current.toggleTheme)
  expect(getStoredTheme()).toBe('dark')
  change(false)
  change(true)
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(document.querySelector('meta')?.content).toBe('#08090b')
  unmount()
  expect(renderHook(usePortfolioTheme).result.current.theme).toBe('dark')
})

it('wraps keyboard focus and restores it to the language trigger on Escape', () => {
  render(<LanguageSwitcher label="Language" currentLanguage="es" />)
  const trigger = screen.getByRole('button')
  fireEvent.keyDown(trigger, { key: 'ArrowDown' })
  const current = screen.getByRole('menuitemradio', { checked: true })
  expect(document.activeElement).toBe(current)
  fireEvent.keyDown(current, { key: 'ArrowUp' })
  const last = screen.getByRole('menuitemradio', { name: 'Português' })
  expect(document.activeElement).toBe(last)
  fireEvent.keyDown(last, { key: 'ArrowDown' })
  expect(document.activeElement).toBe(current)
  fireEvent.keyDown(current, { key: 'Escape' })
  expect(screen.queryByRole('menu')).toBeNull()
  expect(document.activeElement).toBe(trigger)
})

it('preserves deep links and only stores an explicit selection', () => {
  history.replaceState(null, '', '/en/?lang=en&ref=work#stack')
  const select = vi.fn()
  render(<LanguageSwitcher label="Language" currentLanguage="en" onSelect={select} />)
  const trigger = screen.getByRole('button')
  fireEvent.click(trigger)
  expect(screen.getByRole('menuitemradio', { name: 'Español' }).getAttribute('href')).toBe(
    location.origin + '/es/?ref=work#stack',
  )
  fireEvent.pointerDown(document.body)
  expect(screen.queryByRole('menu')).toBeNull()
  expect(select).not.toHaveBeenCalled()
  fireEvent.click(trigger)
  fireEvent.click(screen.getByRole('menuitemradio', { checked: true }))
  expect(getStoredLanguagePreference()).toBe('en')
  expect(select).toHaveBeenCalledOnce()
})
