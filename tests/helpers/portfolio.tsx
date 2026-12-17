import type { NavigationTarget } from '../../src/features/navigation/navigation'
import { stubGlobal } from './browser'
import { beforeAll, beforeEach, jest } from '@jest/globals'
import { render } from '@testing-library/react'
import { createInstance } from 'i18next'
import { I18nextProvider } from 'react-i18next'
import type { ReactNode } from 'react'
import { PortfolioProvider } from '../../src/app/providers/PortfolioProvider'
import { content } from '../../src/i18n/content'
import { NavigationContext } from '../../src/features/navigation/NavigationContext'
export const copy = content.en
export const i18n = createInstance()
beforeAll(async () => {
  await i18n.init({
    lng: 'en',
    resources: { en: { translation: copy } },
    interpolation: { escapeValue: false },
  })
})
export function mount(children: ReactNode, activeSection: NavigationTarget = '#principles') {
  return render(
    <I18nextProvider i18n={i18n}>
      <PortfolioProvider>
        <NavigationContext.Provider value={{ activeSection }}>{children}</NavigationContext.Provider>
      </PortfolioProvider>
    </I18nextProvider>,
  )
}

export const motion = Object.assign(new EventTarget(), { matches: false })
export let visibility: (ratio: number) => void
beforeEach(() => {
  motion.matches = false
  stubGlobal('matchMedia', (query: string) =>
    query.includes('reduced-motion') ? motion : Object.assign(new EventTarget(), { matches: false }),
  )
  stubGlobal(
    'ResizeObserver',
    class {
      observe = jest.fn()
      disconnect = jest.fn()
    },
  )
  stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: (entries: { intersectionRatio: number; isIntersecting: boolean }[]) => void) {
        visibility = (ratio) => {
          callback([{ intersectionRatio: ratio, isIntersecting: ratio > 0 }])
        }
      }
      observe = jest.fn()
      unobserve = jest.fn()
      disconnect = jest.fn()
    },
  )
  jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
})
