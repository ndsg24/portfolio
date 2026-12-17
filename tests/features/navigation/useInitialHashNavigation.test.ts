import { expect, it, jest } from '@jest/globals'
import { fireEvent, renderHook } from '@testing-library/react'
import { section } from '../../helpers/sections'
import { useInitialHashNavigation } from '../../../src/features/navigation/useInitialHashNavigation'

it('Should align the home fragment before the first animation frame', () => {
  const home = section('home')
  history.replaceState(null, '', '#home')
  renderHook(() => {
    useInitialHashNavigation(jest.fn())
  })
  expect(home.scrollIntoView.mock.calls).toEqual([[{ behavior: 'instant', block: 'start' }]])
})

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

it('Should follow hash changes to an alias and ignore modified clicks', () => {
  jest.useFakeTimers()
  const work = section('work')
  work.className = 'timeline-anchor'
  work.innerHTML = '<span id="older-role"></span><a href="#work">Work</a>'
  renderHook(() => {
    useInitialHashNavigation(jest.fn())
  })
  function change(hash: string) {
    history.replaceState(null, '', hash)
    window.dispatchEvent(new Event('hashchange'))
    jest.advanceTimersByTime(32)
  }
  change('#unknown')
  expect(work.scrollIntoView.mock.calls).toHaveLength(0)
  change('#older-role')
  change('#work')
  expect(work.scrollIntoView.mock.calls).toHaveLength(2)
  const link = work.querySelector('a')
  if (!link) throw new Error('Missing link')
  fireEvent.click(link, { ctrlKey: true })
  fireEvent.click(document)
  expect(work.scrollTo.mock.calls).toHaveLength(0)
})
