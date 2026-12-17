import { expect, it, jest } from '@jest/globals'
import { scrollToTimelineStop } from '../../../src/features/experience/timelineScroll'
import { section, scrollable } from '../../helpers/sections'
import { createSectionNavigator } from '../../../src/features/navigation/sectionNavigator'

it('Should allow native scrolling inside a card until its boundary', () => {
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
it('Should enter work from below at the last stop and support horizontal steps', () => {
  const work = section('work', -innerHeight)
  section('principles')
  scrollable(work, 800)
  work.innerHTML =
    '<div class="timeline-anchor" id="first"></div><div class="timeline-anchor" id="last"></div>'
  const scroll = jest.fn()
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
