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
  expect(selected()).toBe('methodologies')
  act(() => {
    visibility(0.3)
  })
  wait()
  expect(selected()).toBe('methodologies')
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
  expect(selected()).toBe('repositories')
  fireEvent.click(screen.getByRole('button', { name: copy.stack.playTour }))
  motion.matches = true
  act(() => {
    motion.dispatchEvent(new Event('change'))
  })
  wait()
  expect(selected()).toBe('repositories')
  expect(pause).toHaveBeenLastCalledWith(true)
})

it('Should list only tool names without employer links in every layer', () => {
  mount(<StackSection onBackdropPauseChange={jest.fn()} />)
  for (const group of copy.stack.groups) {
    fireEvent.click(screen.getByRole('radio', { name: group.label }))
    const list = screen.getByRole('list', { name: copy.stack.toolsLabel })
    expect(Array.from(list.children, (item) => item.textContent)).toEqual(group.items)
    expect(list.querySelector('a, [title]')).toBeNull()
  }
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
  expect(frontend).not.toBeChecked()
  expect(screen.getByText('Codex')).toBeInTheDocument()
  expect(screen.getByText('Claude')).toBeInTheDocument()
  fireEvent.click(next)
  expect(screen.getByText('Cypress')).toBeInTheDocument()
  fireEvent.click(next)
  expect(screen.getByText('Rancher')).toBeInTheDocument()
  expect(next).toBeDisabled()
  fireEvent.click(previous)
  fireEvent.click(previous)
  expect(screen.getByText('Codex')).toBeInTheDocument()
  fireEvent.click(previous)
  expect(frontend).toBeChecked()
  const base = container.querySelector('[data-layer="methodologies"]')
  if (!base) throw new Error('Missing methodology plate')
  fireEvent.click(base)
  expect(previous).toBeDisabled()
  expect(screen.queryByText('React')).not.toBeInTheDocument()
})

function startLastLayer() {
  jest.useFakeTimers()
  const { container } = mount(<StackSection onBackdropPauseChange={jest.fn()} />)
  act(() => {
    visibility(1)
  })
  const last = screen.getAllByRole('radio').at(-1)
  if (!last) throw new Error('Missing last layer')
  fireEvent.click(last)
  return { container, last }
}

it('Should restart only after the base plate completes its release animation', () => {
  const { container, last } = startLastLayer()
  act(() => {
    jest.advanceTimersByTime(7000)
  })
  fireEvent.click(last)
  act(() => {
    jest.advanceTimersByTime(2000)
  })
  expect(container.querySelector('.stack-plates')).toHaveAttribute('data-disassembling', 'false')
  act(() => {
    jest.advanceTimersByTime(6000)
  })
  expect(container.querySelector('.stack-plates')).toHaveAttribute('data-disassembling', 'true')
  const base = container.querySelector('[data-layer="methodologies"]')
  if (!base) throw new Error('Missing first layer')
  const finish = (animationName: string) =>
    fireEvent(base, Object.assign(new Event('animationend', { bubbles: true }), { animationName }))
  finish('unrelated')
  expect(last).toBeChecked()
  finish('stack-release')
  expect(screen.getByRole<HTMLInputElement>('radio', { checked: true }).value).toBe('methodologies')
})

it('Should cancel a running release immediately when reduced motion is enabled', () => {
  startLastLayer()
  act(() => {
    jest.advanceTimersByTime(8000)
  })
  motion.matches = true
  act(() => {
    motion.dispatchEvent(new Event('change'))
  })
  expect(screen.getByRole<HTMLInputElement>('radio', { checked: true }).value).toBe('methodologies')
  expect(screen.getByRole('button', { name: copy.stack.playTour })).toBeInTheDocument()
})

it('Should wrap without animation when playback is explicitly enabled in reduced motion', () => {
  motion.matches = true
  const { container } = startLastLayer()
  fireEvent.click(screen.getByRole('button', { name: copy.stack.playTour }))
  act(() => {
    jest.advanceTimersByTime(8000)
  })
  expect(screen.getByRole<HTMLInputElement>('radio', { checked: true }).value).toBe('methodologies')
  expect(container.querySelector('.stack-plates')).toHaveAttribute('data-disassembling', 'false')
})
