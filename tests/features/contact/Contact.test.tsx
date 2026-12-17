import { expect, it, jest } from '@jest/globals'
import { act, screen, fireEvent } from '@testing-library/react'
import { mount, copy } from '../../helpers/portfolio'
import Contact from '../../../src/features/contact/Contact'
import { profile } from '../../../src/i18n/profile'

it('Should show decorative logos alongside the correct social profile links', () => {
  mount(<Contact />)
  for (const [name, url] of [
    [copy.contact.cta, profile.linkedIn],
    ['GitHub', profile.github],
  ] as const) {
    const link = screen.getByRole('link', { name })
    expect(link.getAttribute('href')).toMatch(/^https:\/\//)
    expect(link).toHaveAttribute('href', url)
    expect(link.querySelector('svg.brand-logo')).toHaveAttribute('aria-hidden', 'true')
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
