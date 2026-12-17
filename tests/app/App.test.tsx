import { expect, it } from '@jest/globals'
import { stubGlobal } from '../helpers/browser'
import { I18nextProvider } from 'react-i18next'
import { act, render, screen, within } from '@testing-library/react'
import { copy, visibility, i18n } from '../helpers/portfolio'
import App from '../../src/app/App'

it('Should load the stack on demand and track the section at the bottom of the page', async () => {
  stubGlobal('CSS', { ...CSS, supports: () => true })
  render(
    <I18nextProvider i18n={i18n}>
      <App />
    </I18nextProvider>,
  )
  const rail = screen.getByRole('navigation', { name: copy.nav.sectionNavigation })
  expect(within(rail).getByRole('link', { current: 'location' }).getAttribute('href')).toBe('#contact')
  expect(screen.queryByRole('group', { name: copy.stack.areaLabel })).toBeNull()
  act(() => {
    visibility(1)
  })
  const group = await screen.findByRole('group', { name: copy.stack.areaLabel })
  expect(within(group).getAllByRole('radio')).toHaveLength(copy.stack.groups.length)
  expect(screen.getByRole('link', { name: copy.footer.backToTop }).getAttribute('href')).toBe('#home')
})
