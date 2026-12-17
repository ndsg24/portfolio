import { it, expect } from '@jest/globals'
import { render, screen, within } from '@testing-library/react'
import { About } from '../../../src/features/profile/ProfileSections'
import { content } from '../../../src/i18n/content'

it.each(['es', 'en', 'pt'] as const)(
  'Should present the biography, CV and contact link in %s',
  (language) => {
    const { about, hero, contact } = content[language]
    render(<About language={language} />)
    const section = within(screen.getByRole('region', { name: about.lead }))
    const highlights = section.getAllByRole('mark')
    expect(highlights).toHaveLength(2)
    for (const [index, text] of [about.bio, about.approach.dark].entries()) {
      expect(highlights[index]).toHaveTextContent(text.split(/<\/?focus>/)[1] ?? '')
      expect(highlights[index]?.closest('p')?.textContent).toBe(text.replace(/<\/?focus>/g, ''))
    }
    const resume = section.getByRole('link', { name: contact.cv })
    expect(resume).toHaveAttribute('href', '/cv/daniel-silva-' + language + '.pdf')
    expect(resume).toHaveAttribute('download')
    expect(section.getByRole('link', { name: hero.ctaPrimary })).toHaveAttribute('href', '#contact')
  },
)

it('Should link each company logo to its corresponding role', () => {
  render(<About language="es" />)
  const links = within(screen.getByRole('navigation', { name: content.es.about.brands }))
  for (const [name, stage] of [
    ['Logistica Falabella', 'falabella-atlas'],
    ['Ripley Chile', 'ripley-marketplace'],
    ['Cencosud', 'cencosud-unify'],
    ['Esmax', 'esmax-benefits'],
    ['Amaris Consulting', 'itx-lead'],
  ] as const) {
    expect(links.getByRole('link', { name })).toHaveAttribute('href', '#' + stage)
  }
})
