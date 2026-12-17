import { it, expect } from '@jest/globals'
import { render, screen, fireEvent } from '@testing-library/react'
import { Services, About } from '../../../src/features/profile/ProfileSections'
import { content } from '../../../src/i18n/content'
it.each(['es', 'en', 'pt'] as const)(
  'Should explain services and provide a localized CV in %s',
  (language) => {
    const copy = content[language]
    render(
      <>
        <Services language={language} />
        <About language={language} />
      </>,
    )
    for (const [title] of copy.services.offers)
      expect(screen.getByRole('heading', { name: title })).toBeVisible()
    for (const [question, answer] of copy.services.questions) {
      fireEvent.click(screen.getByText(question))
      expect(screen.getByText(answer)).toBeVisible()
    }
    expect(screen.getByRole('link', { name: copy.contact.cv })).toHaveAttribute(
      'href',
      '/cv/daniel-silva-' + language + '.pdf',
    )
    expect(screen.getByRole('link', { name: 'Esmax' })).toHaveAttribute('href', '#esmax-benefits')
  },
)
