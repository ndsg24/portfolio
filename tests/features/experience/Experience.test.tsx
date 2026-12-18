import { expect, it, jest } from '@jest/globals'
import { act, fireEvent, screen } from '@testing-library/react'
import { mount, copy, motion } from '../../helpers/portfolio'
import Experience from '../../../src/features/experience/Experience'

it('Should advance the timeline, update the accessible slide and ignore modified keys', () => {
  jest.useFakeTimers()
  motion.matches = true
  mount(<Experience />)
  const work = screen.getByRole('region', { name: copy.nav.work })
  const stops = work.querySelectorAll<HTMLElement>('.timeline-anchor')
  const next = stops[1]
  if (!next) throw new Error('Missing second timeline stop')
  const scroll = jest.fn()
  work.scrollTo = scroll
  Object.defineProperties(work, { scrollHeight: { value: stops.length * 100 }, clientHeight: { value: 100 } })
  expect(
    screen
      .getByRole('button', { name: (name) => name.startsWith(copy.work.previous) })
      .hasAttribute('disabled'),
  ).toBe(true)
  fireEvent.keyDown(work, { key: 'ArrowRight', altKey: true })
  expect(scroll).not.toHaveBeenCalled()
  fireEvent.keyDown(work, { key: 'ArrowRight' })
  expect(location.hash).toBe('#' + next.id)
  work.scrollTop = 100
  fireEvent.scroll(work)
  act(() => {
    jest.advanceTimersByTime(40)
  })
  expect(work.querySelector('article:not([inert])')?.getAttribute('aria-labelledby')).toBe('title-' + next.id)
  expect(work.querySelector('.road-sign[data-state=current]')).not.toBeNull()
  fireEvent.click(screen.getByRole('button', { name: copy.work.latest }))
  expect(stops[0]?.id).toBe('esmax-benefits')
  expect(location.hash).toBe('#esmax-benefits')
})

it('Should link map markers and next controls to the same career stop', () => {
  mount(<Experience />)
  const work = screen.getByRole('region', { name: copy.nav.work })
  work.scrollTo = jest.fn()
  const stops = work.querySelectorAll('.timeline-anchor')
  fireEvent.click(screen.getByRole('button', { name: /^02\. / }))
  expect(location.hash.slice(1)).toBe(stops[1]?.id)
  fireEvent.click(screen.getByRole('button', { name: /^01\. / }))
  expect(location.hash.slice(1)).toBe(stops[0]?.id)
  fireEvent.click(screen.getByRole('button', { name: (name) => name.startsWith(copy.work.next) }))
  expect(location.hash.slice(1)).toBe(stops[1]?.id)
})

it('Should return to the previous stop and leave unrelated keys alone', () => {
  jest.useFakeTimers()
  mount(<Experience />)
  const work = screen.getByRole('region', { name: copy.nav.work })
  work.scrollTo = jest.fn()
  const stops = work.querySelectorAll('.timeline-anchor')
  Object.defineProperties(work, { scrollHeight: { value: stops.length * 100 }, clientHeight: { value: 100 } })
  work.scrollTop = 100
  fireEvent.scroll(work)
  act(() => {
    jest.advanceTimersByTime(32)
  })
  expect(fireEvent.keyDown(work, { key: 'Tab' })).toBe(true)
  expect(fireEvent.keyDown(work, { key: 'ArrowLeft' })).toBe(false)
  expect(location.hash.slice(1)).toBe(stops[0]?.id)
  history.replaceState(null, '', '/')
  fireEvent.click(screen.getByRole('button', { name: (name) => name.startsWith(copy.work.previous) }))
  expect(location.hash.slice(1)).toBe(stops[0]?.id)
})
