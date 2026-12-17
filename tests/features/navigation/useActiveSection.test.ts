import { act, renderHook, fireEvent } from '@testing-library/react'
import { it, expect, jest } from '@jest/globals'
import { useActiveSection, useActiveSectionState } from '../../../src/features/navigation/useActiveSection'
import { section } from '../../helpers/sections'

it('Should track the activation line on scroll and resize before reaching the footer', () => {
  jest.useFakeTimers()
  jest.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(innerHeight * 4)
  section('home')
  const work = section('work', innerHeight)
  const { result } = renderHook(useActiveSectionState)
  expect(result.current[0]).toBe('#home')
  work.getBoundingClientRect = () => new DOMRect(0, 10, innerWidth, innerHeight)
  fireEvent.scroll(window)
  fireEvent.resize(window)
  act(() => {
    jest.advanceTimersByTime(32)
  })
  expect(result.current[0]).toBe('#work')
})

it('Should reject navigation consumers without a provider', () => {
  expect(() => renderHook(useActiveSection)).toThrow(
    'useActiveSection must be used inside NavigationProvider.',
  )
})
