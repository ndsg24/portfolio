import ScrollProgress from '../../../src/features/navigation/ScrollProgress'
import { expect, it } from '@jest/globals'
import { fireEvent, screen, within } from '@testing-library/react'
import { mount, copy } from '../../helpers/portfolio'
import Header from '../../../src/features/navigation/Header'

it('Should trap focus while the mobile menu is open and restore scroll and focus on Escape', () => {
  mount(
    <>
      <Header />
      <main />
    </>,
  )
  const trigger = screen.getByRole('button', { name: copy.nav.menuOpen })
  fireEvent.click(trigger)
  expect(document.body.style.overflow).toBe('hidden')
  expect(screen.getByRole('main').inert).toBe(true)
  const nav = screen.getByRole('navigation', { name: copy.nav.mobileNavigation })
  expect(within(nav).getByRole('link', { current: 'location' }).getAttribute('href')).toBe('#principles')
  trigger.focus()
  fireEvent.keyDown(trigger, { key: 'Tab', shiftKey: true })
  expect(document.activeElement?.closest('#mobile-navigation')).toBeTruthy()
  fireEvent.keyDown(window, { key: 'Tab' })
  expect(trigger).toHaveFocus()
  within(nav).getByRole('link', { current: 'location' }).focus()
  fireEvent.keyDown(window, { key: 'Escape' })
  expect(trigger).toHaveFocus()
  expect(document.body.style.overflow).toBe('')
  expect(screen.getByRole('main').inert).toBe(false)
})

it('Should switch the theme from the header and update the brand asset', () => {
  mount(<Header />)
  fireEvent.click(screen.getByRole('radio', { name: copy.nav.themeLight }))
  expect(localStorage.getItem('portfolio-theme-v2')).toBe('light')
  expect(document.querySelector('.brand img')?.getAttribute('src')).toContain('logo-mark-light.svg')
})

it('Should mark the work section consistently in the mobile menu and section rail', () => {
  const { container } = mount(
    <>
      <Header />
      <ScrollProgress />
    </>,
    '#work',
  )
  const rail = screen.getByRole('navigation', { name: copy.nav.sectionNavigation })
  expect(rail).toHaveAttribute('data-surface', 'journey')
  expect(within(rail).getByRole('link', { current: 'location' })).toHaveAttribute('href', '#work')
  fireEvent.click(screen.getByRole('button', { name: copy.nav.menuOpen }))
  expect(container.querySelector('#mobile-navigation')).toHaveAttribute('data-surface', 'journey')
})
