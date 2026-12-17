import { expect, it } from '@jest/globals'
import { screen } from '@testing-library/react'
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
