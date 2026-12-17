import { useInitialHashNavigation } from '../../src/features/navigation/useInitialHashNavigation'
import { afterEach, expect, it, vi } from 'vitest'
import { getTimelineIndex, scrollToTimelineStop } from '../../src/features/experience/timelineScroll'
import { createSectionNavigator } from '../../src/features/navigation/sectionNavigator'
import { replaceNavigationFragment } from '../../src/shared/lib/navigationFragment'
import { isNavigationTarget } from '../../src/features/navigation/navigation'
import { renderHook, cleanup, fireEvent } from '@testing-library/react'
import { useSectionScroll } from '../../src/features/navigation/useSectionScroll'

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  document.body.replaceChildren()
  history.replaceState(null, '', '/')
})

function section(id: string, top = 0, height = innerHeight) {
  const element = Object.assign(document.createElement('section'), {
    scrollIntoView: vi.fn(),
    scrollTo: vi.fn(),
  })
  element.id = id
  element.getBoundingClientRect = () => new DOMRect(0, top, innerWidth, height)
  document.body.append(element)
  return element
}
function scrollable(node: HTMLElement, scrollTop: number) {
  Object.defineProperties(node, { scrollHeight: { value: 1000 }, clientHeight: { value: 200 } })
  node.scrollTop = scrollTop
  node.style.overflowY = 'auto'
}
it.each([
  [-100, 0],
  [0, 0],
  [99, 0],
  [100, 1],
  [400, 2],
  [799, 4],
  [900, 4],
])('clamps and rounds timeline position %i to stop %i', (offset, index) => {
  const work = section('work')
  scrollable(work, offset)
  expect(getTimelineIndex(work, 5)).toBe(index)
  expect(getTimelineIndex(work, 1)).toBe(0)
})
it('avoids NaN when the timeline fits on screen', () => {
  expect(getTimelineIndex(section('work'), 6)).toBe(0)
})
it('preserves history state and avoids duplicate navigation', () => {
  history.replaceState({ id: 4 }, '', '/en/?ref=cv')
  const replace = vi.spyOn(history, 'replaceState')
  replaceNavigationFragment('stack')
  replaceNavigationFragment('stack')
  expect(replace).toHaveBeenCalledExactlyOnceWith({ id: 4 }, '', '#stack')
  expect(location.pathname + location.search + location.hash).toBe('/en/?ref=cv#stack')
  expect(isNavigationTarget('#stack')).toBe(true)
  expect(isNavigationTarget('#unknown')).toBe(false)
})
it('allows native scrolling inside a card until its boundary', () => {
  const home = section('home')
  const work = section('work', innerHeight)
  const card = document.createElement('article')
  home.append(card)
  scrollable(card, 250)
  const nav = createSectionNavigator()
  expect(nav.findDestination(card, 1, false)).toBeUndefined()
  expect(nav.findDestination(card, -1, false)).toBeUndefined()
  card.scrollTop = 800
  expect(nav.findDestination(card, 1, false)).toBe(work)
  expect(nav.findDestination(card, 1, true)).toBeUndefined()
  home.className = 'mobile-menu open'
  expect(nav.findDestination(card, 1, false)).toBeUndefined()
})
it('enters work from below at the last stop and supports horizontal steps', () => {
  const work = section('work', -innerHeight)
  section('principles')
  scrollable(work, 800)
  work.innerHTML =
    '<div class="timeline-anchor" id="first"></div><div class="timeline-anchor" id="last"></div>'
  const scroll = vi.fn()
  work.scrollTo = scroll
  const nav = createSectionNavigator()
  nav.navigate(work)
  expect(scroll).toHaveBeenCalledWith({ top: 1000, behavior: 'instant' })
  expect(location.hash).toBe('#last')
  nav.settle()
  work.getBoundingClientRect = () => new DOMRect(0, 0, innerWidth, innerHeight)
  const first = document.getElementById('first')
  expect(nav.findDestination(work, -1, true)).toBe(first)
  if (!first) throw new Error('Missing timeline stop')
  Object.defineProperty(first, 'offsetTop', { value: 340 })
  first.style.scrollMarginTop = '90px'
  nav.navigate(first)
  expect(scroll).toHaveBeenLastCalledWith({ top: 250, behavior: 'instant' })
  expect(location.hash).toBe('#first')
  first.remove()
  scrollToTimelineStop(first)
  expect(scroll).toHaveBeenCalledTimes(2)
})
it('ignores modified shortcuts and inputs and cleans up listeners on unmount', () => {
  const home = section('home')
  const work = section('work', innerHeight)
  const input = document.createElement('input')
  home.append(input)
  const { unmount } = renderHook(useSectionScroll)
  fireEvent.keyDown(input, { key: 'PageDown' })
  fireEvent.keyDown(home, { key: 'PageDown', ctrlKey: true })
  fireEvent.wheel(home, { deltaY: 100, ctrlKey: true })
  expect(work.scrollIntoView.mock.calls).toHaveLength(0)
  fireEvent.keyDown(home, { key: 'PageDown' })
  expect(location.hash).toBe('#work')
  expect(work.scrollIntoView.mock.calls).toHaveLength(1)
  unmount()
  fireEvent.wheel(home, { deltaY: 100 })
  expect(work.scrollIntoView.mock.calls).toHaveLength(1)
})
it('requires a deliberate swipe and makes only one jump per touch', () => {
  const home = section('home')
  const work = section('work', innerHeight)
  renderHook(useSectionScroll)
  const swipe = (clientY: number) => ({ touches: [{ clientX: 4, clientY }], cancelable: true })
  fireEvent.touchStart(home, swipe(120))
  fireEvent.touchMove(home, swipe(103))
  expect(work.scrollIntoView.mock.calls).toHaveLength(0)
  fireEvent.touchMove(home, swipe(60))
  fireEvent.touchMove(home, swipe(15))
  expect(work.scrollIntoView.mock.calls).toHaveLength(1)
})

it('resolves historic experience links and ignores unrelated hashes', () => {
  vi.useFakeTimers()
  const work = section('work')
  const stop = section('kti-apps')
  stop.className = 'timeline-anchor'
  const jump = vi.fn()
  stop.scrollIntoView = jump
  work.append(stop)
  history.replaceState(null, '', '#kti-apps')
  const active = vi.fn()
  const hook = renderHook(() => {
    useInitialHashNavigation(active)
  })
  vi.advanceTimersByTime(30)
  expect(active).toHaveBeenCalledWith('#work')
  expect(jump).toHaveBeenCalledWith({ behavior: 'instant', block: 'start' })
  hook.unmount()
  history.replaceState(null, '', '#fake')
  active.mockClear()
  renderHook(() => {
    useInitialHashNavigation(active)
  })
  expect(active).not.toHaveBeenCalled()
})

it('aligns a deferred section when it mounts and resets repeated links', async () => {
  vi.useFakeTimers()
  history.replaceState(null, '', '#contact')
  const active = vi.fn()
  renderHook(() => {
    useInitialHashNavigation(active)
  })
  expect(active).not.toHaveBeenCalled()
  const contact = section('contact')
  const reset = vi.fn()
  contact.scrollTo = reset
  await Promise.resolve()
  vi.advanceTimersByTime(30)
  expect(active).toHaveBeenCalledWith('#contact')
  const link = document.createElement('a')
  link.href = '#contact'
  contact.append(link)
  fireEvent.click(link)
  expect(reset).toHaveBeenCalledWith({ top: 0, behavior: 'instant' })
})
