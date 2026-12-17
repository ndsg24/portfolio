import { afterEach, expect, it, jest } from '@jest/globals'

afterEach(() => {
  jest.resetModules()
})

it.each([
  ['/pt/?lang=en#work', 'es', ['en-US'], 'pt', '/pt/#work'],
  ['/?lang=pt&ref=abc#contact', 'en', ['es-CL'], 'pt', '/pt/?ref=abc#contact'],
  ['/index.html', 'en', ['pt-BR'], 'en', '/en/'],
  ['/?lang=invalid', 'invalid', ['fr-FR', 'en-GB'], 'en', '/en/'],
  ['/', 'invalid', ['fr-FR'], 'es', '/es/'],
  ['/other/', 'en', ['es-CL'], 'en', '/other/'],
] as const)(
  'Should resolve language preferences for %s',
  async (path, saved, languages, expected, destination) => {
    history.replaceState(null, '', path)
    document.documentElement.lang = expected
    localStorage.setItem('language', saved)
    jest.spyOn(navigator, 'languages', 'get').mockReturnValue(languages)
    await import('../../src/i18n/config')
    const { default: i18n } = await import('i18next')
    expect(i18n.resolvedLanguage).toBe(expected)
    expect(location.pathname + location.search + location.hash).toBe(destination)
  },
)

it('Should use the primary browser locale when the language list is empty', async () => {
  history.replaceState(null, '', '/')
  document.documentElement.lang = 'pt'
  jest.spyOn(navigator, 'languages', 'get').mockReturnValue([])
  jest.spyOn(navigator, 'language', 'get').mockReturnValue('pt-BR')
  await import('../../src/i18n/config')
  expect(location.pathname).toBe('/pt/')
})
