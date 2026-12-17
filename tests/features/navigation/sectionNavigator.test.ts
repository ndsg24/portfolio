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

it('Should target the same section during a transition and accept a reversal', () => {
  const home = section('home')
  const work = section('work', innerHeight)
  const nav = createSectionNavigator()
  nav.navigate(work)
  expect(nav.findDestination(home, 1, false)).toBe(work)
  nav.navigate(work)
  expect(work.scrollIntoView.mock.calls).toHaveLength(1)
  expect(nav.findDestination(home, -1, false)).toBe(home)
  nav.navigate(home)
  expect(nav.findDestination(document.body, 1, false)).toBe(work)
  expect(location.hash).toBe('#home')
})

it('Should update the hash after scrolling long content unless a new link took precedence', () => {
  const home = section('home', 0, innerHeight + 200)
  const nav = createSectionNavigator()
  expect(nav.findDestination(home, 1, false)).toBeUndefined()
  nav.settle()
  expect(location.hash).toBe('#home')
  nav.findDestination(home, 1, false)
  history.replaceState(null, '', '#stack')
  nav.settle()
  expect(location.hash).toBe('#stack')
})

it('Should leave work at its last stop and handle an empty timeline when returning', () => {
  const work = section('work')
  const principles = section('principles', innerHeight)
  const nav = createSectionNavigator()
  expect(nav.findDestination(work, 1, false)).toBe(principles)
  nav.navigate(work)
  expect(location.hash).toBe('#work')
  work.getBoundingClientRect = () => new DOMRect(0, -innerHeight, innerWidth, innerHeight)
  principles.getBoundingClientRect = () => new DOMRect(0, 0, innerWidth, innerHeight)
  nav.settle()
  nav.navigate(work)
  expect(location.hash).toBe('#work')
})

it('Should navigate directly when no section is aligned', () => {
  const work = section('work', 100)
  const nav = createSectionNavigator()
  nav.navigate(work)
  expect(work.scrollIntoView.mock.calls).toHaveLength(1)
  expect(work.scrollTo.mock.calls).toHaveLength(0)
})
