import { expect, it } from '@jest/globals'
import { fireEvent, screen } from '@testing-library/react'
import { mount, copy } from '../../helpers/portfolio'
import Principles from '../../../src/features/principles/Principles'

it('Should connect the workflow to contact and pause the tour', () => {
  mount(<Principles />)
  expect(screen.getAllByRole('listitem')).toHaveLength(copy.principles.items.length)
  const pause = screen.getByRole('button', { name: copy.stack.pauseTour })
  fireEvent.click(pause)
  expect(screen.getByRole('button', { name: copy.stack.playTour }).closest('section')?.dataset.paused).toBe(
    'true',
  )
  expect(screen.getByRole('link', { name: copy.principles.cta }).getAttribute('href')).toBe('#contact')
})
