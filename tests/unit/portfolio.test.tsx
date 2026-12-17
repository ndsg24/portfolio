import App from '../../src/app/App'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createInstance } from 'i18next'
import { I18nextProvider } from 'react-i18next'
import { PortfolioProvider } from '../../src/app/providers/PortfolioProvider'
import { content } from '../../src/i18n/content'
import { NavigationContext } from '../../src/features/navigation/NavigationContext'
import Header from '../../src/features/navigation/Header'
import Hero from '../../src/features/hero/Hero'
import Principles from '../../src/features/principles/Principles'
import Contact from '../../src/features/contact/Contact'
import Footer from '../../src/shared/components/Footer/Footer'
import Experience from '../../src/features/experience/Experience'
import StackSection from '../../src/features/stack/StackSection'
import type { ReactNode } from 'react'

const copy = content.en
const i18n = createInstance()
await i18n.init({
  lng: 'en',
  resources: { en: { translation: copy } },
  interpolation: { escapeValue: false },
})
function mount(children: ReactNode) {
  return render(
    <I18nextProvider i18n={i18n}>
      <PortfolioProvider>
        <NavigationContext.Provider value={{ activeSection: '#principles' }}>
          {children}
        </NavigationContext.Provider>
      </PortfolioProvider>
    </I18nextProvider>,
  )
}

const motion = Object.assign(new EventTarget(), { matches: false })
let visibility: (ratio: number) => void
beforeEach(() => {
  motion.matches = false
  vi.stubGlobal('matchMedia', (query: string) =>
    query.includes('reduced-motion') ? motion : Object.assign(new EventTarget(), { matches: false }),
  )
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn()
      disconnect = vi.fn()
    },
  )
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: (entries: { intersectionRatio: number; isIntersecting: boolean }[]) => void) {
        visibility = (ratio) => {
          callback([{ intersectionRatio: ratio, isIntersecting: ratio > 0 }])
        }
      }
      observe = vi.fn()
      unobserve = vi.fn()
      disconnect = vi.fn()
    },
  )
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  localStorage.clear()
  history.replaceState(null, '', '/')
})

it('keeps primary links usable without WebGL and fades the cover on scroll', () => {
  vi.stubGlobal('CSS', { ...CSS, supports: () => false })
  mount(<Hero />)
  const home = screen.getByRole('heading', { level: 1 }).closest('section')
  if (!home) throw new Error('Missing cover')
  expect(screen.getByRole('link', { name: copy.hero.ctaPrimary }).getAttribute('href')).toBe('#contact')
  expect(screen.getByRole('link', { name: copy.hero.ctaSecondary }).getAttribute('href')).toBe('#work')
  home.getBoundingClientRect = () => new DOMRect(0, -800, 390, 800)
  fireEvent.scroll(window)
  expect(home.style.getPropertyValue('--cover-visibility')).toBe('hidden')
  home.getBoundingClientRect = () => new DOMRect(0, 0, 390, 800)
  fireEvent.scroll(window)
  expect(home.style.getPropertyValue('--cover-opacity')).toBe('1')
})

it('traps focus while the mobile menu is open and restores scroll and focus on Escape', () => {
  mount(
    <>
      <Header />
      <main />
    </>,
  )
  const trigger = screen.getByRole('button', { name: copy.nav.menuOpen })
  fireEvent.click(trigger)
  expect(document.body.style.overflow).toBe('hidden')
  expect(screen.getByRole('main').inert).toBe(true)
  const nav = screen.getByRole('navigation', { name: copy.nav.mobileNavigation })
  expect(within(nav).getByRole('link', { current: 'location' }).getAttribute('href')).toBe('#principles')
  trigger.focus()
  fireEvent.keyDown(trigger, { key: 'Tab', shiftKey: true })
  expect(document.activeElement?.closest('#mobile-navigation')).toBeTruthy()
  fireEvent.keyDown(window, { key: 'Tab' })
  expect(document.activeElement).toBe(trigger)
  within(nav).getByRole('link', { current: 'location' }).focus()
  fireEvent.keyDown(window, { key: 'Escape' })
  expect(document.activeElement).toBe(trigger)
  expect(document.body.style.overflow).toBe('')
  expect(screen.getByRole('main').inert).toBe(false)
})

it('switches the theme from the header and updates the brand asset', () => {
  mount(<Header />)
  fireEvent.click(screen.getByRole('radio', { name: copy.nav.themeLight }))
  expect(localStorage.getItem('portfolio-theme-v2')).toBe('light')
  expect(document.querySelector('.brand img')?.getAttribute('src')).toContain('logo-mark-light.svg')
})

it('connects the workflow to contact and keeps external links isolated', () => {
  mount(
    <>
      <Principles />
      <Contact />
      <Footer />
    </>,
  )
  expect(screen.getAllByRole('listitem')).toHaveLength(copy.principles.items.length)
  const pause = screen.getByRole('button', { name: copy.stack.pauseTour })
  fireEvent.click(pause)
  expect(screen.getByRole('button', { name: copy.stack.playTour }).closest('section')?.dataset.paused).toBe(
    'true',
  )
  expect(screen.getByRole('link', { name: copy.principles.cta }).getAttribute('href')).toBe('#contact')
  expect(screen.getByRole('link', { name: copy.footer.backToTop }).getAttribute('href')).toBe('#home')
  for (const name of [copy.contact.cta, 'GitHub']) {
    const link = screen.getByRole('link', { name })
    expect(link.getAttribute('href')).toMatch(/^https:\/\//)
    expect(link.getAttribute('target')).toBe('_blank')
    expect(link.getAttribute('rel')).toContain('noreferrer')
  }
})

it('advances the timeline, updates the accessible slide and ignores modified keys', () => {
  vi.useFakeTimers()
  motion.matches = true
  mount(<Experience />)
  const work = screen.getByRole('region', { name: copy.nav.work })
  const stops = work.querySelectorAll<HTMLElement>('.timeline-anchor')
  const next = stops[1]
  if (!next) throw new Error('Missing second timeline stop')
  const scroll = vi.fn()
  work.scrollTo = scroll
  Object.defineProperties(work, { scrollHeight: { value: stops.length * 100 }, clientHeight: { value: 100 } })
  expect(screen.getByRole('button', { name: copy.work.previous }).hasAttribute('disabled')).toBe(true)
  fireEvent.keyDown(work, { key: 'ArrowRight', altKey: true })
  expect(scroll).not.toHaveBeenCalled()
  fireEvent.keyDown(work, { key: 'ArrowRight' })
  expect(location.hash).toBe('#' + next.id)
  work.scrollTop = 100
  fireEvent.scroll(work)
  act(() => {
    vi.advanceTimersByTime(40)
  })
  expect(work.querySelector('article:not([inert])')?.getAttribute('aria-labelledby')).toBe('title-' + next.id)
  expect(work.querySelector('.road-sign[data-state=current]')).not.toBeNull()
  fireEvent.click(screen.getByRole('button', { name: copy.work.latest }))
  expect(location.hash.slice(1)).toBe(Array.from(stops).at(-1)?.id)
})

it('advances only in view, pauses on demand and respects reduced motion changes', () => {
  vi.useFakeTimers()
  const pause = vi.fn()
  mount(
    <section>
      <StackSection onBackdropPauseChange={pause} />
    </section>,
  )
  const selected = () => screen.getByRole<HTMLInputElement>('radio', { checked: true }).value
  const wait = () => {
    act(() => {
      vi.advanceTimersByTime(8000)
    })
  }
  expect(selected()).toBe('infrastructure')
  act(() => {
    visibility(0.3)
  })
  wait()
  expect(selected()).toBe('infrastructure')
  act(() => {
    visibility(1)
  })
  wait()
  expect(selected()).toBe('architecture')
  fireEvent.click(screen.getByRole('button', { name: copy.stack.pauseTour }))
  expect(pause).toHaveBeenLastCalledWith(true)
  wait()
  expect(selected()).toBe('architecture')
  fireEvent.click(screen.getByRole('button', { name: copy.stack.nextLayer }))
  expect(selected()).toBe('data')
  fireEvent.click(screen.getByRole('button', { name: copy.stack.playTour }))
  motion.matches = true
  act(() => {
    motion.dispatchEvent(new Event('change'))
  })
  wait()
  expect(selected()).toBe('data')
  expect(pause).toHaveBeenLastCalledWith(true)
})

it('loads the stack on demand and tracks the section at the bottom of the page', async () => {
  vi.stubGlobal('CSS', { ...CSS, supports: () => true })
  render(
    <I18nextProvider i18n={i18n}>
      <App />
    </I18nextProvider>,
  )
  const rail = screen.getByRole('navigation', { name: copy.nav.sectionNavigation })
  expect(within(rail).getByRole('link', { current: 'location' }).getAttribute('href')).toBe('#contact')
  expect(screen.queryByRole('group', { name: copy.stack.areaLabel })).toBeNull()
  act(() => {
    visibility(1)
  })
  const group = await screen.findByRole('group', { name: copy.stack.areaLabel })
  expect(within(group).getAllByRole('radio')).toHaveLength(copy.stack.groups.length)
  expect(screen.getByRole('link', { name: copy.footer.backToTop }).getAttribute('href')).toBe('#home')
})
