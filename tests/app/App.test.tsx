import { expect, it, jest } from '@jest/globals'
import { stubGlobal } from '../helpers/browser'
import { act, render, screen, within } from '@testing-library/react'
import { copy, visibility } from '../helpers/portfolio'
import App from '../../src/app/App'

it('Should load the stack on demand and track the section at the bottom of the page', async () => {
  stubGlobal('CSS', { ...CSS, supports: () => true })
  const ready = jest.fn<() => void>()
  render(<App language="en" ready={ready} />)
  expect(ready).toHaveBeenCalledTimes(1)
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
