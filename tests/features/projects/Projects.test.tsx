import { expect, it, jest } from '@jest/globals'
import { act, fireEvent, screen } from '@testing-library/react'
import Projects from '../../../src/features/projects/Projects'
import { copy, motion, mount, visibility } from '../../helpers/portfolio'

function advance() {
  act(() => {
    jest.advanceTimersByTime(8000)
  })
}

it('Should rotate visible projects and pause while the visitor reads a link', () => {
  jest.useFakeTimers()
  mount(<Projects />)
  const title = () => screen.getByRole('heading', { level: 3 })
  const link = screen.getByRole('link', { name: /Legado Banquetería|ConceOutlet/ })
  advance()
  expect(title()).toHaveTextContent('Legado Banquetería')
  act(() => {
    visibility(1)
  })
  fireEvent.mouseEnter(link)
  advance()
  expect(title()).toHaveTextContent('Legado Banquetería')
  fireEvent.mouseLeave(link)
  advance()
  expect(title()).toHaveTextContent('ConceOutlet')
  expect(link).toHaveAttribute('href', 'https://ndsg24.github.io/conceoutlet/designs/modern/')
  fireEvent.focus(link)
  advance()
  expect(title()).toHaveTextContent('ConceOutlet')
  fireEvent.click(screen.getByRole('button', { name: copy.projects.play }))
  advance()
  expect(title()).toHaveTextContent('Legado Banquetería')
})

it('Should respect reduced motion and keep the manually selected preview in sync', () => {
  jest.useFakeTimers()
  motion.matches = true
  const { container } = mount(<Projects />)
  act(() => {
    visibility(1)
  })
  expect(screen.getByRole('button', { name: copy.projects.play })).toBeInTheDocument()
  const project = screen.getByRole('radio', { name: 'ConceOutlet' })
  fireEvent.focus(project)
  fireEvent.click(project)
  advance()
  expect(project).toBeChecked()
  expect(screen.getByRole('link', { name: /Legado Banquetería|ConceOutlet/ })).toHaveAccessibleName(
    'ConceOutlet · View demo',
  )
  expect(container.querySelector('.project-phone')).toHaveAttribute('src', '/projects/conceoutlet-mobile.jpg')
})
