import { it, expect } from '@jest/globals'
import { render, screen, fireEvent } from '@testing-library/react'
import { Services, ServiceDocument } from '../../../src/features/services/Services'
import { content } from '../../../src/i18n/content'

it.each(['es', 'en', 'pt'] as const)(
  'Should pair each service with its description and artwork in %s',
  (language) => {
    const { services } = content[language]
    const { container } = render(<Services language={language} />)
    const current = () => container.querySelector('.services-art img[data-current="true"]')
    expect(current()).toHaveAttribute('src', '/services/web.webp')
    const images = ['web', 'custom', 'integration', 'consulting']
    for (const [index, [title, description]] of services.offers.entries()) {
      const button = screen.getByRole('button', { name: title })
      fireEvent.click(button)
      expect(button).toHaveAttribute('aria-expanded', 'true')
      expect(container.querySelectorAll('.service-option [aria-expanded="true"]')).toHaveLength(1)
      expect(container.querySelectorAll('.service-description[aria-hidden="false"]')).toHaveLength(1)
      expect(screen.getByText(description).closest('.service-description')).toHaveAttribute(
        'aria-hidden',
        'false',
      )
      expect(current()).toHaveAttribute('src', '/services/' + String(images[index]) + '.webp')
    }
    const toggle = screen.getByRole('button', { name: services.faq })
    fireEvent.click(toggle)
    for (const [question, answer] of services.questions) {
      fireEvent.click(screen.getByText(question))
      expect(screen.getByText(answer)).toBeVisible()
    }
    fireEvent.click(toggle)
    expect(current()).toHaveAttribute('src', '/services/consulting.webp')
    expect(screen.getByRole('link', { name: services.contact })).toHaveAttribute('href', '#contact')
  },
)

it('Should keep all services and questions available without JavaScript', () => {
  render(<ServiceDocument language="es" />)
  for (const [title, summary] of content.es.services.offers) {
    expect(screen.getByRole('heading', { name: title })).toBeVisible()
    expect(screen.getByText(summary)).toBeVisible()
  }
  for (const [title] of content.es.services.questions) expect(screen.getByText(title)).toBeVisible()
})
