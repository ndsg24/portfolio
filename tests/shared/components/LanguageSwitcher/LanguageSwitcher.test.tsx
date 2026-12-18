import { expect, it, jest } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'
import LanguageSwitcher from '../../../../src/shared/components/LanguageSwitcher/LanguageSwitcher'

it('Should wrap keyboard focus and restore it to the language trigger on Escape', () => {
  render(<LanguageSwitcher label="Language" currentLanguage="es" />)
  const trigger = screen.getByRole('button')
  fireEvent.keyDown(trigger, { key: 'ArrowDown' })
  const current = screen.getByRole('menuitemradio', { checked: true })
  expect(current).toHaveFocus()
  fireEvent.keyDown(current, { key: 'ArrowUp' })
  const last = screen.getByRole('menuitemradio', { name: 'Português' })
  expect(last).toHaveFocus()
  fireEvent.keyDown(last, { key: 'ArrowDown' })
  expect(current).toHaveFocus()
  fireEvent.keyDown(current, { key: 'Escape' })
  expect(screen.queryByRole('menu')).toBeNull()
  expect(trigger).toHaveFocus()
})

it('Should preserve deep links and notify only on an explicit selection', () => {
  history.replaceState(null, '', '/en/?lang=en&ref=work#stack')
  const select = jest.fn()
  render(<LanguageSwitcher label="Language" currentLanguage="en" onSelect={select} />)
  const trigger = screen.getByRole('button')
  fireEvent.click(trigger)
  expect(screen.getByRole('menuitemradio', { name: 'Español' }).getAttribute('href')).toBe(
    location.origin + '/es/?ref=work#stack',
  )
  fireEvent.pointerDown(document.body)
  expect(screen.queryByRole('menu')).toBeNull()
  expect(select).not.toHaveBeenCalled()
  fireEvent.click(trigger)
  fireEvent.click(screen.getByRole('menuitemradio', { checked: true }))
  expect(select).toHaveBeenCalledTimes(1)
})

it('Should open with ArrowUp and support Home, End and Space without losing focus', () => {
  render(<LanguageSwitcher label="Language" currentLanguage="en" />)
  const trigger = screen.getByRole('button')
  fireEvent.keyDown(trigger, { key: 'ArrowUp' })
  const current = screen.getByRole('menuitemradio', { checked: true })
  fireEvent.keyDown(current, { key: 'Home' })
  const first = screen.getByRole('menuitemradio', { name: 'Español' })
  expect(first).toHaveFocus()
  fireEvent.keyDown(first, { key: 'End' })
  expect(screen.getByRole('menuitemradio', { name: 'Português' })).toHaveFocus()
  fireEvent.keyDown(current, { key: 'Enter' })
  expect(screen.getByRole('menu')).toBeInTheDocument()
  fireEvent.keyDown(current, { key: ' ' })
  expect(screen.queryByRole('menu')).toBeNull()
  expect(trigger).toHaveFocus()
})

it('Should preserve the selected language on a modified click', () => {
  render(<LanguageSwitcher label="Language" currentLanguage="en" />)
  const trigger = screen.getByRole('button')
  fireEvent.keyDown(trigger, { key: 'Tab' })
  expect(screen.queryByRole('menu')).toBeNull()
  fireEvent.click(trigger)
  const link = screen.getByRole('menuitemradio', { name: 'Español' })
  link.addEventListener('click', (event) => {
    event.preventDefault()
  })
  fireEvent.click(link, { ctrlKey: true })
  expect(screen.getByRole('menuitemradio', { checked: true })).toHaveAttribute('lang', 'en')
  expect(screen.getByRole('menu')).toBeInTheDocument()
})
