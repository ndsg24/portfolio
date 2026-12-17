import { expect, it } from '@jest/globals'
import { fireEvent, renderHook } from '@testing-library/react'
import { section } from '../../helpers/sections'
import { useSectionScroll } from '../../../src/features/navigation/useSectionScroll'

it('Should ignore modified shortcuts and inputs and clean up listeners on unmount', () => {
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
it('Should require a deliberate swipe and make only one jump per touch', () => {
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

it('Should absorb wheel momentum without skipping a section and let a reverse gesture through', () => {
  const home = section('home')
  const work = section('work', innerHeight)
  renderHook(useSectionScroll)
  expect(fireEvent.wheel(home, { deltaX: 20 })).toBe(true)
  expect(fireEvent.wheel(home, { deltaY: 0 })).toBe(true)
  expect(fireEvent.wheel(home, { deltaY: 100 })).toBe(false)
  expect(location.hash).toBe('#work')
  expect(fireEvent.wheel(home, { deltaY: 45 })).toBe(false)
  expect(work.scrollIntoView.mock.calls).toHaveLength(1)
  expect(fireEvent.wheel(home, { deltaY: -80 })).toBe(false)
  expect(location.hash).toBe('#home')
})

it('Should allow native keys at the top and leave horizontal swipes and pinch zoom alone', () => {
  const home = section('home')
  const work = section('work', innerHeight)
  renderHook(useSectionScroll)
  for (const key of ['Tab', 'PageUp']) expect(fireEvent.keyDown(home, { key })).toBe(true)
  const finger = { clientX: 100, clientY: 120 }
  fireEvent.touchStart(home, { touches: [finger, finger] })
  expect(fireEvent.touchMove(home, { touches: [finger] })).toBe(true)
  fireEvent.touchStart(home, { touches: [finger] })
  for (const point of [finger, { clientX: 10, clientY: 120 }, { clientX: 10, clientY: 20 }]) {
    expect(fireEvent.touchMove(home, { touches: [point], cancelable: true })).toBe(true)
  }
  expect(work.scrollIntoView.mock.calls).toHaveLength(0)
})
