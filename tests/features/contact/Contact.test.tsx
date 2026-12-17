import { expect, it, jest } from '@jest/globals'
import { act, screen, fireEvent } from '@testing-library/react'
import { mount, copy } from '../../helpers/portfolio'
import Contact from '../../../src/features/contact/Contact'

it('Should keep external links isolated', () => {
  mount(<Contact />)
  for (const name of [copy.contact.cta, 'GitHub']) {
    const link = screen.getByRole('link', { name })
    expect(link.getAttribute('href')).toMatch(/^https:\/\//)
    expect(link.getAttribute('target')).toBe('_blank')
    expect(link.getAttribute('rel')).toContain('noreferrer')
  }
})

it('Should copy the professional email and offer a manual fallback', async () => {
  const writeText = jest
    .fn<(address: string) => Promise<void>>()
    .mockResolvedValueOnce(undefined)
    .mockRejectedValueOnce(new Error('Denied'))
  const original = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
  jest.useFakeTimers()
  try {
    mount(<Contact />)
    expect(screen.getByRole('link', { name: 'hola@danisilva.dev' })).toHaveAttribute(
      'href',
      'mailto:hola@danisilva.dev',
    )
    const button = screen.getByRole('button', { name: copy.contact.copy })
    fireEvent.click(button)
    expect(await screen.findByText(copy.contact.copied)).toBeVisible()
    expect(writeText).toHaveBeenCalledWith('hola@danisilva.dev')
    act(() => {
      jest.advanceTimersByTime(4000)
    })
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    fireEvent.click(button)
    expect(await screen.findByText(copy.contact.manual)).toBeVisible()
  } finally {
    jest.useRealTimers()
    if (original) Object.defineProperty(navigator, 'clipboard', original)
    else Reflect.deleteProperty(navigator, 'clipboard')
  }
})
