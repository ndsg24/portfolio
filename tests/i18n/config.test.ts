import { afterEach, expect, it, jest } from '@jest/globals'

afterEach(() => {
  jest.resetModules()
})

it.each([
  ['/pt/?lang=en#work', 'es', ['en-US'], 'pt', '/pt/#work'],
  ['/?lang=pt&ref=abc#contact', 'en', ['es-CL'], 'pt', '/pt/?ref=abc#contact'],
  ['/index.html', 'en', ['pt-BR'], 'es', '/es/'],
  ['/?lang=invalid', 'invalid', ['fr-FR', 'en-GB'], 'es', '/es/'],
  ['/', 'en', ['en-US'], 'es', '/es/'],
  ['/en/', 'es', ['es-CL'], 'en', '/en/'],
  ['/pt/projects/legado/', 'en', [], 'pt', '/pt/projects/legado/'],
  ['/other/', 'en', ['es-CL'], 'es', '/other/'],
] as const)(
  'Should use the URL or Spanish regardless of browser preferences for %s',
  async (path, saved, languages, expected, destination) => {
    history.replaceState(null, '', path)
    document.documentElement.lang = expected
    localStorage.setItem('language', saved)
    jest.spyOn(navigator, 'languages', 'get').mockReturnValue(languages)
    const { language } = await import('../../src/i18n/config')
    expect(language).toBe(expected)
    expect(location.pathname + location.search + location.hash).toBe(destination)
  },
)
