import { afterEach, expect, it } from '@jest/globals'
import { stubGlobal } from '../../helpers/browser'
import { act, renderHook } from '@testing-library/react'
import { usePortfolioTheme } from '../../../src/app/hooks/usePortfolioTheme'
import { getStoredTheme } from '../../../src/shared/lib/storage'

afterEach(() => {
  document.head.replaceChildren()
})

it('Should follow the OS until a manual preference is saved and restore it on remount', () => {
  const media = Object.assign(new EventTarget(), { matches: false })
  stubGlobal('matchMedia', () => media)
  document.head.innerHTML =
    '<link rel="icon" type="image/png" href="/apple-touch-icon.png"><link rel="icon" type="image/svg+xml"><meta name="theme-color">'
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
  expect(document.querySelector('link[type="image/png"]')?.getAttribute('href')).toBe('/apple-touch-icon.png')
  expect(document.querySelector('link[type="image/svg+xml"]')?.getAttribute('href')).toContain(
    'favicon-light.svg',
  )
  act(result.current.toggleTheme)
  expect(getStoredTheme()).toBe('dark')
  change(false)
  change(true)
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(document.querySelector('meta')?.content).toBe('#08090b')
  unmount()
  expect(renderHook(usePortfolioTheme).result.current.theme).toBe('dark')
})
