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
