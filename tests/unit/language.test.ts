import { afterEach, expect, it, vi } from 'vitest'

afterEach(() => {
  localStorage.clear()
  vi.resetModules()
})

it.each([
  ['/pt/?lang=en#work', 'es', ['en-US'], 'pt', '/pt/#work'],
  ['/?lang=pt&ref=abc#contact', 'en', ['es-CL'], 'pt', '/pt/?ref=abc#contact'],
  ['/index.html', 'en', ['pt-BR'], 'en', '/en/'],
  ['/?lang=invalid', 'invalid', ['fr-FR', 'en-GB'], 'en', '/en/'],
  ['/', 'invalid', ['fr-FR'], 'es', '/es/'],
  ['/other/', 'en', ['es-CL'], 'en', '/other/'],
] as const)('resolves language preferences for %s', async (path, saved, languages, expected, destination) => {
  history.replaceState(null, '', path)
  document.documentElement.lang = expected
  localStorage.setItem('language', saved)
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages)
  await import('../../src/i18n/config')
  const { default: i18n } = await import('i18next')
  expect(i18n.resolvedLanguage).toBe(expected)
  expect(location.pathname + location.search + location.hash).toBe(destination)
})
