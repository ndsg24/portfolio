import { it, expect } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'
import { mount } from '../../helpers/portfolio'
import { Services } from '../../../src/features/services/Services'
import { ServiceDocument } from '../../../src/features/services/ServiceDocument'
import { content } from '../../../src/i18n/content'

it.each(['es', 'en', 'pt'] as const)(
  'Should match each goal to a service and a real example in %s',
  (language) => {
    const { services } = content[language]
    const { container } = mount(<Services language={language} />)
    const links = {
      web: '/' + language + '/projects/legado/',
      custom: '#ripley-marketplace',
      integration: '#cencosud-unify',
      consulting: '#falabella-atlas',
    }
    expect(container.querySelector('canvas')).toHaveAttribute('data-effect', 'filaments')
    for (const { id, name, goal, description, example } of services.offers) {
      const radio = screen.getByRole('radio', { name })
      fireEvent.click(radio)
      expect(radio).toBeChecked()
      expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(goal)
      expect(screen.getByText(description)).toBeVisible()
      expect(screen.getByRole('link', { name: example })).toHaveAttribute('href', links[id])
    }
    fireEvent.click(screen.getByRole('button', { name: services.faq }))
    for (const [question, answer] of services.questions) {
      fireEvent.click(screen.getByText(question))
      expect(screen.getByText(answer)).toBeVisible()
    }
    fireEvent.click(screen.getByRole('button', { name: services.back }))
    expect(screen.getByRole('radio', { checked: true })).toHaveAttribute('value', 'consulting')
    expect(screen.getByRole('link', { name: services.contact })).toHaveAttribute('href', '#contact')
  },
)

it('Should wrap around in both directions without changing focus', () => {
  mount(<Services language="es" />)
  const prev = screen.getByRole('button', { name: 'Servicio anterior' })
  prev.focus()
  fireEvent.click(prev)
  expect(prev).toHaveFocus()
  expect(screen.getByRole('radio', { checked: true })).toHaveAttribute('value', 'consulting')
  fireEvent.click(screen.getByRole('button', { name: 'Servicio siguiente' }))
  expect(screen.getByRole('radio', { checked: true })).toHaveAttribute('value', 'web')
})

it('Should keep all services and questions available without JavaScript', () => {
  render(<ServiceDocument language="es" />)
  for (const { name, goal, description } of content.es.services.offers) {
    const article = screen.getByRole('heading', { name }).closest('article')
    expect(article).toHaveTextContent(goal)
    expect(article).toHaveTextContent(description)
  }
  for (const [title] of content.es.services.questions) expect(screen.getByText(title)).toBeVisible()
})
