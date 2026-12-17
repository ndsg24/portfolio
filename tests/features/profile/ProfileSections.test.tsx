import { it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { About } from '../../../src/features/profile/ProfileSections'
import { content } from '../../../src/i18n/content'
it.each(['es', 'en', 'pt'] as const)('Should provide a localized CV in %s', (language) => {
  const copy = content[language]
  render(<About language={language} />)
  expect(screen.getByRole('link', { name: copy.contact.cv })).toHaveAttribute(
    'href',
    '/cv/daniel-silva-' + language + '.pdf',
  )
  expect(screen.getByRole('link', { name: 'Esmax' })).toHaveAttribute('href', '#esmax-benefits')
})
