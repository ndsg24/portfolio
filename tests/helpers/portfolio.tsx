import type { NavigationTarget } from '../../src/features/navigation/navigation'
import { stubGlobal } from './browser'
import { beforeEach, jest } from '@jest/globals'
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { PortfolioProvider } from '../../src/app/providers/PortfolioProvider'
import { content } from '../../src/i18n/content'
import { NavigationContext } from '../../src/features/navigation/NavigationContext'
export const copy = content.en
export function mount(children: ReactNode, activeSection: NavigationTarget = '#principles') {
  return render(
    <PortfolioProvider currentLanguage="en">
      <NavigationContext.Provider value={{ activeSection }}>{children}</NavigationContext.Provider>
    </PortfolioProvider>,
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
