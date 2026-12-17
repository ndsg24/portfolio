import { expect, it } from '@jest/globals'
import { stubGlobal } from '../../helpers/browser'
import {
  getStoredLanguagePreference,
  getStoredTheme,
  setStoredLanguage,
  setStoredTheme,
} from '../../../src/shared/lib/storage'

it('Should ignore untrusted values and preserve independent preferences', () => {
  localStorage.setItem('language', '//example.com')
  localStorage.setItem('portfolio-theme-v2', 'other')
  expect(getStoredLanguagePreference()).toBeNull()
  expect(getStoredTheme()).toBeNull()
  setStoredLanguage('pt')
  setStoredTheme('light')
  expect(getStoredLanguagePreference()).toBe('pt')
  expect(getStoredTheme()).toBe('light')
})

it('Should keep working when the browser blocks reads and writes', () => {
  const blocked = () => {
    throw new DOMException('Storage blocked', 'SecurityError')
  }
  stubGlobal('localStorage', { getItem: blocked, setItem: blocked })
  expect(getStoredLanguagePreference()).toBeNull()
  expect(getStoredTheme()).toBeNull()
  expect(() => setStoredLanguage('en')).not.toThrow()
  expect(() => setStoredTheme('dark')).not.toThrow()
})
