import { expect, it } from '@jest/globals'
import { fireEvent, screen, within } from '@testing-library/react'
import { copy, mount } from '../../helpers/portfolio'
import ScrollProgress from '../../../src/features/navigation/ScrollProgress'
import { navigationItems } from '../../../src/features/navigation/navigation'

it.each(navigationItems.map(({ href }, index) => [href, index] as const))(
  'Should match the numbered indicator and current link for %s',
  (href, index) => {
    mount(<ScrollProgress />, href)
    const rail = screen.getByRole('navigation', { name: copy.nav.sectionNavigation })
    const line = rail.querySelector<HTMLElement>('.section-rail-line')
    expect(line).toHaveAttribute('aria-hidden', 'true')
    expect(line).toHaveAttribute('data-number', String(index + 1).padStart(2, '0'))
    expect(line?.style.getPropertyValue('--rail-index')).toBe(String(index))
    expect(within(rail).getByRole('link', { current: 'location' })).toHaveAttribute('href', href)
  },
)

it('Should let visitors explore the rail with arrow keys without changing the current section', () => {
  mount(<ScrollProgress />, '#home')
  const rail = screen.getByRole('navigation', { name: copy.nav.sectionNavigation })
  const home = within(rail).getByRole('link', { current: 'location' })
  const projects = within(rail).getByRole('link', { name: copy.nav.projects })
  const contact = within(rail).getByRole('link', { name: copy.nav.contact })
  home.focus()
  expect(fireEvent.keyDown(home, { key: 'ArrowUp' })).toBe(false)
  expect(home).toHaveFocus()
  expect(fireEvent.keyDown(home, { key: 'ArrowDown', altKey: true })).toBe(true)
  expect(fireEvent.keyDown(home, { key: 'ArrowDown' })).toBe(false)
  expect(projects).toHaveFocus()
  fireEvent.keyDown(projects, { key: 'End' })
  expect(contact).toHaveFocus()
  fireEvent.keyDown(contact, { key: 'ArrowRight' })
  expect(contact).toHaveFocus()
  fireEvent.keyDown(contact, { key: 'Home' })
  expect(home).toHaveFocus()
  expect(home).toHaveAttribute('aria-current', 'location')
  expect(fireEvent.keyDown(home, { key: 'Enter' })).toBe(true)
})
