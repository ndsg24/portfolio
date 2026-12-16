import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { getStoredLanguagePreference } from '../shared/lib/storage'
import { content } from './content'
import { defaultLanguage, isLanguageCode } from './languages'
import { localLanguageUrl, pathLanguage, siteUrl } from './profile'

const url = new URL(window.location.href)
const legacy = url.searchParams.get('lang')
const explicitLanguage = pathLanguage(url.pathname)
const language = explicitLanguage ?? (isLanguageCode(legacy) ? legacy : null)
  ?? getStoredLanguagePreference() ?? navigator.languages.map(tag => tag.split('-')[0]).find(isLanguageCode)
  ?? defaultLanguage

// Project Pages serves one fallback document for legacy query-string URLs.
const destination = localLanguageUrl(language, url)
const isEntry = url.pathname === siteUrl.pathname || url.pathname === siteUrl.pathname + 'index.html'
if (destination.href !== url.href && (explicitLanguage || isEntry)) {
  if (document.documentElement.lang === language) history.replaceState(history.state, '', destination)
  else window.location.replace(destination.href)
}

void i18n.use(initReactI18next).init({
  fallbackLng: defaultLanguage,
  interpolation: { escapeValue: false },
  lng: language,
  resources: { es: { translation: content.es }, en: { translation: content.en }, pt: { translation: content.pt } },
})
