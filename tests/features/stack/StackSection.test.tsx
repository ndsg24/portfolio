import { expect, it, jest } from '@jest/globals'
import { act, fireEvent, screen } from '@testing-library/react'
import { mount, copy, motion, visibility } from '../../helpers/portfolio'
import StackSection from '../../../src/features/stack/StackSection'

it('Should advance only in view, pause on demand and respect reduced motion changes', () => {
  jest.useFakeTimers()
  const pause = jest.fn()
  mount(
    <section>
      <StackSection onBackdropPauseChange={pause} />
    </section>,
  )
  const selected = () => screen.getByRole<HTMLInputElement>('radio', { checked: true }).value
  const wait = () => {
    act(() => {
      jest.advanceTimersByTime(8000)
    })
  }
  expect(selected()).toBe('infrastructure')
  act(() => {
    visibility(0.3)
  })
  wait()
  expect(selected()).toBe('infrastructure')
  act(() => {
    visibility(1)
  })
  wait()
  expect(selected()).toBe('architecture')
  fireEvent.click(screen.getByRole('button', { name: copy.stack.pauseTour }))
  expect(pause).toHaveBeenLastCalledWith(true)
  wait()
  expect(selected()).toBe('architecture')
  fireEvent.click(screen.getByRole('button', { name: copy.stack.nextLayer }))
  expect(selected()).toBe('data')
  fireEvent.click(screen.getByRole('button', { name: copy.stack.playTour }))
  motion.matches = true
  act(() => {
    motion.dispatchEvent(new Event('change'))
  })
  wait()
  expect(selected()).toBe('data')
  expect(pause).toHaveBeenLastCalledWith(true)
})

it('Should keep layer controls, tools and diagram selection in sync', () => {
  const { container } = mount(
    <section>
      <StackSection onBackdropPauseChange={jest.fn()} />
    </section>,
  )
  const previous = screen.getByRole('button', { name: copy.stack.previousLayer })
  const next = screen.getByRole('button', { name: copy.stack.nextLayer })
  expect(previous).toBeDisabled()
  const frontend = screen.getByRole('radio', { name: /Interfaces/ })
  fireEvent.click(frontend)
  expect(frontend).toBeChecked()
  expect(screen.getByText('React')).toBeInTheDocument()
  fireEvent.click(next)
  expect(next).toBeDisabled()
  expect(frontend).not.toBeChecked()
  fireEvent.click(previous)
  expect(frontend).toBeChecked()
  const base = container.querySelector('[data-layer="infrastructure"]')
  if (!base) throw new Error('Missing infrastructure plate')
  fireEvent.click(base)
  expect(previous).toBeDisabled()
  expect(screen.queryByText('React')).not.toBeInTheDocument()
})
