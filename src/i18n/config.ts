import { getStoredLanguagePreference } from '../shared/lib/storage'
import { findCase } from '../features/projects/catalog'
import { defaultLanguage, isLanguageCode } from './languages'
import { localLanguageUrl, pathLanguage, siteUrl } from './profile'

const url = new URL(window.location.href)
const legacy = url.searchParams.get('lang')
const explicitLanguage = pathLanguage(url.pathname)
export const language =
  findCase(url.pathname)?.language ??
  explicitLanguage ??
  (isLanguageCode(legacy) ? legacy : null) ??
  getStoredLanguagePreference() ??
  (navigator.languages.length ? navigator.languages : [navigator.language])
    .map((tag) => tag.split('-')[0])
    .find(isLanguageCode) ??
  defaultLanguage

// Preserve explicit language URLs and historical ?lang= links.
const destination = localLanguageUrl(language, url)
const isEntry = url.pathname === siteUrl.pathname || url.pathname === siteUrl.pathname + 'index.html'
if (destination.href !== url.href && (explicitLanguage || isEntry)) {
  if (document.documentElement.lang === language) history.replaceState(history.state, '', destination)
  else window.location.replace(destination.href)
}
