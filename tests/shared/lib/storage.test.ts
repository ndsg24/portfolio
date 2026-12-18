import { expect, it } from '@jest/globals'
import { stubGlobal } from '../../helpers/browser'
import { getStoredTheme, setStoredTheme } from '../../../src/shared/lib/storage'

it('Should ignore invalid theme values and preserve a valid choice', () => {
  localStorage.setItem('portfolio-theme-v2', 'other')
  expect(getStoredTheme()).toBeNull()
  setStoredTheme('light')
  expect(getStoredTheme()).toBe('light')
})

it('Should keep working when the browser blocks reads and writes', () => {
  const blocked = () => {
    throw new DOMException('Storage blocked', 'SecurityError')
  }
  stubGlobal('localStorage', { getItem: blocked, setItem: blocked })
  expect(getStoredTheme()).toBeNull()
  expect(() => setStoredTheme('dark')).not.toThrow()
})
