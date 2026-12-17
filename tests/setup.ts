import '@testing-library/jest-dom/jest-globals'
import { afterEach, jest } from '@jest/globals'
import { cleanup } from '@testing-library/react'
import { restoreGlobals } from './helpers/browser'

afterEach(() => {
  cleanup()
  jest.useRealTimers()
  restoreGlobals()
  document.body.replaceChildren()
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.removeAttribute('style')
  localStorage.clear()
  history.replaceState(null, '', '/')
})
