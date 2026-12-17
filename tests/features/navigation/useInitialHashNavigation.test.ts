import { expect, it, jest } from '@jest/globals'
import { fireEvent, renderHook } from '@testing-library/react'
import { section } from '../../helpers/sections'
import { useInitialHashNavigation } from '../../../src/features/navigation/useInitialHashNavigation'

it('Should resolve historic experience links and ignore unrelated hashes', () => {
  jest.useFakeTimers()
  const work = section('work')
  const stop = section('kti-apps')
  stop.className = 'timeline-anchor'
  const jump = jest.fn()
  stop.scrollIntoView = jump
  work.append(stop)
  history.replaceState(null, '', '#kti-apps')
  const active = jest.fn()
  const hook = renderHook(() => {
    useInitialHashNavigation(active)
  })
  jest.advanceTimersByTime(30)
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

it('Should align a deferred section when it mounts and reset repeated links', async () => {
  jest.useFakeTimers()
  history.replaceState(null, '', '#contact')
  const active = jest.fn()
  renderHook(() => {
    useInitialHashNavigation(active)
  })
  expect(active).not.toHaveBeenCalled()
  const contact = section('contact')
  const reset = jest.fn()
  contact.scrollTo = reset
  await Promise.resolve()
  jest.advanceTimersByTime(30)
  expect(active).toHaveBeenCalledWith('#contact')
  const link = document.createElement('a')
  link.href = '#contact'
  contact.append(link)
  fireEvent.click(link)
  expect(reset).toHaveBeenCalledWith({ top: 0, behavior: 'instant' })
})
