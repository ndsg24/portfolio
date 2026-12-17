import { expect, it, jest } from '@jest/globals'
import { act, fireEvent, renderHook } from '@testing-library/react'
import { useMobileMenu } from '../../../src/features/navigation/useMobileMenu'
import { stubGlobal } from '../../helpers/browser'

function setup() {
  const desktop = Object.assign(new EventTarget(), { matches: false })
  stubGlobal('matchMedia', () => desktop)
  const trigger = document.createElement('button')
  const menu = document.createElement('div')
  const link = document.createElement('button')
  menu.append(link)
  document.body.append(trigger, menu)
  const { result } = renderHook(() =>
    useMobileMenu({ menuRef: { current: menu }, triggerRef: { current: trigger } }),
  )
  act(result.current.toggle)
  return { desktop, link, trigger, result }
}

it('Should close on desktop resize without focusing the hidden mobile trigger', () => {
  jest.useFakeTimers()
  const { desktop, link, trigger, result } = setup()
  act(() => {
    jest.advanceTimersByTime(32)
  })
  expect(link).toHaveFocus()
  fireEvent.keyDown(link, { key: 'ArrowDown' })
  expect(result.current.isOpen).toBe(true)
  desktop.matches = true
  act(() => {
    desktop.dispatchEvent(new Event('change'))
  })
  expect(result.current.isOpen).toBe(false)
  expect(trigger).not.toHaveFocus()
  expect(document.body.style.overflow).toBe('')
})

it('Should give focus back to the menu trigger on browser back', () => {
  const { link, trigger, result } = setup()
  link.focus()
  fireEvent.popState(window)
  expect(result.current.isOpen).toBe(false)
  expect(trigger).toHaveFocus()
})
