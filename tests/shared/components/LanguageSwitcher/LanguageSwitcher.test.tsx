import { expect, it, jest } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'
import LanguageSwitcher from '../../../../src/shared/components/LanguageSwitcher/LanguageSwitcher'
import { getStoredLanguagePreference } from '../../../../src/shared/lib/storage'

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

it('Should preserve deep links and only store an explicit selection', () => {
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
  expect(getStoredLanguagePreference()).toBe('en')
  expect(select).toHaveBeenCalledTimes(1)
})
