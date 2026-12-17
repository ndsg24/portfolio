import type { LanguageCode } from '../shared/types.ts'
import { isLanguageCode } from './languages.ts'

export const siteUrl = new URL('https://danisilva.dev/')
export const profile = {
  email: 'hola@danisilva.dev',
  fullName: 'Nelson Daniel Silva Gutiérrez',
  name: 'Daniel Silva',
  role: 'Senior Full Stack Engineer',
  linkedIn: 'https://www.linkedin.com/in/nelson-daniel-dev/',
  github: 'https://github.com/ndsg24',
}

export function languageUrl(language: LanguageCode) {
  return new URL(language + '/', siteUrl)
}

export function pathLanguage(pathname: string) {
  if (!pathname.startsWith(siteUrl.pathname)) return null
  const segment = pathname.slice(siteUrl.pathname.length).replace(/\/(?:index\.html)?$/, '')
  return isLanguageCode(segment) ? segment : null
}

export function localLanguageUrl(language: LanguageCode, current: URL) {
  const url = new URL(current)
  url.pathname = languageUrl(language).pathname
  url.searchParams.delete('lang')
  return url
}
