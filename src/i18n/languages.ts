import type { LanguageCode, LanguageOption } from '../shared/types'

export const defaultLanguage: LanguageCode = 'es'

export const languages = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'pt', label: 'PT', name: 'Português' },
] satisfies [LanguageOption, ...LanguageOption[]]

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === 'string' && languages.some((language) => language.code === value)
}
