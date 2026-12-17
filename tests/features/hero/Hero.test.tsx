import { expect, it } from '@jest/globals'
import { stubGlobal } from '../../helpers/browser'
import { fireEvent, screen } from '@testing-library/react'
import { mount, copy } from '../../helpers/portfolio'
import Hero from '../../../src/features/hero/Hero'

it('Should keep primary links usable without WebGL and fade the cover on scroll', () => {
  stubGlobal('CSS', { ...CSS, supports: () => false })
  mount(<Hero />)
  const home = screen.getByRole('heading', { level: 1 }).closest('section')
  if (!home) throw new Error('Missing cover')
  expect(screen.getByRole('link', { name: copy.hero.ctaPrimary }).getAttribute('href')).toBe('#contact')
  expect(screen.getByRole('link', { name: copy.hero.ctaSecondary }).getAttribute('href')).toBe('#work')
  home.getBoundingClientRect = () => new DOMRect(0, -800, 390, 800)
  fireEvent.scroll(window)
  expect(home.style.getPropertyValue('--cover-visibility')).toBe('hidden')
  home.getBoundingClientRect = () => new DOMRect(0, 0, 390, 800)
  fireEvent.scroll(window)
  expect(home.style.getPropertyValue('--cover-opacity')).toBe('1')
})
