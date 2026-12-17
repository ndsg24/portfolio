import { afterEach, expect, it, jest } from '@jest/globals'
import { fireEvent, renderHook } from '@testing-library/react'
import { stubGlobal } from '../../helpers/browser'
import { section } from '../../helpers/sections'
import { startSectionCut } from '../../../src/features/navigation/sectionCut'
import { useInitialHashNavigation } from '../../../src/features/navigation/useInitialHashNavigation'

function enableTransitions() {
  stubGlobal('matchMedia', () => ({ matches: true }))
  const skipTransition = jest.fn()
  const start = jest.fn((move: () => void) => {
    move()
    return { skipTransition, finished: Promise.resolve() }
  })
  Object.defineProperty(document, 'startViewTransition', { configurable: true, value: start })
  return { skipTransition, start }
}

afterEach(() => {
  Reflect.deleteProperty(document, 'startViewTransition')
})

it('Should leave same-section navigation and reduced motion to the browser', () => {
  const { start } = enableTransitions()
  const move = jest.fn()
  expect(startSectionCut(document.body, move)).toBe(false)
  expect(startSectionCut(section('work'), move)).toBe(false)
  stubGlobal('matchMedia', () => ({ matches: false }))
  expect(startSectionCut(section('about', innerHeight), move)).toBe(false)
  expect(start).not.toHaveBeenCalled()
})

it('Should interrupt an unfinished cut and keep the latest direction until it settles', async () => {
  const { skipTransition } = enableTransitions()
  const move = jest.fn()
  expect(startSectionCut(section('projects', innerHeight), move)).toBe(true)
  expect(document.documentElement).toHaveAttribute('data-cut', 'forward')
  expect(startSectionCut(section('home', -innerHeight), move)).toBe(true)
  expect(document.documentElement).toHaveAttribute('data-cut', 'back')
  expect(skipTransition).toHaveBeenCalledTimes(1)
  expect(move).toHaveBeenCalledTimes(2)
  await Promise.resolve()
  expect(document.documentElement).not.toHaveAttribute('data-cut')
})

it('Should cut directly to a linked role, preserve its hash and focus the work section', async () => {
  enableTransitions()
  const work = section('work', innerHeight)
  work.tabIndex = -1
  const scroll = jest.fn()
  const stop = document.createElement('div')
  stop.scrollIntoView = scroll
  stop.className = 'timeline-anchor'
  const alias = document.createElement('span')
  alias.id = 'former-role'
  stop.append(alias)
  work.append(stop)
  const link = document.createElement('a')
  link.href = '#former-role'
  document.body.append(link)
  renderHook(() => {
    useInitialHashNavigation(jest.fn())
  })
  expect(fireEvent.click(link)).toBe(false)
  expect(scroll).toHaveBeenCalledWith({ behavior: 'instant', block: 'start' })
  expect(location.hash).toBe('#former-role')
  expect(work).toHaveFocus()
  await Promise.resolve()
})
