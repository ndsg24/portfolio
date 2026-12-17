import { expect, it } from '@jest/globals'
import { screen } from '@testing-library/react'
import { mount, copy } from '../../../helpers/portfolio'
import Footer from '../../../../src/shared/components/Footer/Footer'

it('Should link back to the cover', () => {
  mount(<Footer />)
  expect(screen.getByRole('link', { name: copy.footer.backToTop }).getAttribute('href')).toBe('#home')
})
