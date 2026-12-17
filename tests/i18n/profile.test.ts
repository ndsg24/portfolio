import { expect, it } from '@jest/globals'
import { isLanguageCode } from '../../src/i18n/languages'
import { languageUrl, localLanguageUrl, pathLanguage } from '../../src/i18n/profile'

const codes = ['es', 'en', 'pt'] as const

it.each(codes)('Should recognize only supported paths for %s', (code) => {
  expect(isLanguageCode(code)).toBe(true)
  for (const suffix of ['', '/', '/index.html']) expect(pathLanguage('/' + code + suffix)).toBe(code)
  expect(languageUrl(code).href).toBe('https://danisilva.dev/' + code + '/')
})

it.each(['/esindex.html', '/es//', '/en/index.html/', '/es/nested', '/fr/', 'en', '//pt', '/EN/'])(
  'Should reject %s',
  (path) => {
    expect(pathLanguage(path)).toBeNull()
  },
)

it('Should keep the host, tracking parameters and deep link when changing language', () => {
  const input = new URL('https://localhost:5173/es/?lang=es&ref=client&lang=pt#kti-apps')
  expect(localLanguageUrl('en', input).href).toBe('https://localhost:5173/en/?ref=client#kti-apps')
  expect(input.searchParams.getAll('lang')).toEqual(['es', 'pt'])
})
