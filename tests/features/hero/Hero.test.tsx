import { expect, it } from '@jest/globals'
import { stubGlobal } from '../../helpers/browser'
import { fireEvent, screen } from '@testing-library/react'
import { mount, copy } from '../../helpers/portfolio'
import Hero from '../../../src/features/hero/Hero'

it('Should link experience to the latest role and keep the location separate', () => {
  stubGlobal('CSS', { ...CSS, supports: () => true })
  mount(<Hero />)
  const experience = screen.getByRole('link', { name: copy.hero.years + ' · ' + copy.work.latest })
  expect(experience).toHaveTextContent(copy.hero.years)
  expect(experience).toHaveAttribute('href', '#esmax-benefits')
  expect(screen.getByText('Chile').closest('a')).toBeNull()
})

it('Should keep primary links usable without WebGL and fade the cover on scroll', () => {
  stubGlobal('CSS', { ...CSS, supports: () => false })
  mount(<Hero />)
  const home = screen.getByRole('heading', { level: 1 }).closest('section')
  if (!home) throw new Error('Missing cover')
  expect(screen.getByRole('link', { name: copy.hero.ctaPrimary }).getAttribute('href')).toBe('#contact')
  expect(screen.getByRole('link', { name: copy.hero.ctaSecondary }).getAttribute('href')).toBe('#projects')
  home.getBoundingClientRect = () => new DOMRect(0, -800, 390, 800)
  fireEvent.scroll(window)
  expect(home.style.getPropertyValue('--cover-visibility')).toBe('hidden')
  home.getBoundingClientRect = () => new DOMRect(0, 0, 390, 800)
  fireEvent.scroll(window)
  expect(home.style.getPropertyValue('--cover-opacity')).toBe('1')
})

it('Should honor the iridescence option and skip redundant progress updates', () => {
  stubGlobal('CSS', { ...CSS, supports: () => false })
  history.replaceState(null, '', '/?fondo=iridescence')
  const { container } = mount(<Hero />)
  expect(container.querySelector('canvas')).toHaveAttribute('data-effect', 'iridescence')
  const home = screen.getByRole('heading', { level: 1 }).closest('section')
  if (!home) throw new Error('Missing cover')
  home.getBoundingClientRect = () => new DOMRect(0, -400, 390, 800)
  fireEvent.scroll(window)
  fireEvent.resize(window)
  expect(home.style.getPropertyValue('--cover-opacity')).toBe('0.5')
})
