import { expect, it, jest } from '@jest/globals'
import { replaceNavigationFragment } from '../../../src/shared/lib/navigationFragment'

it('Should preserve history state and avoid duplicate navigation', () => {
  history.replaceState({ id: 4 }, '', '/en/?ref=cv')
  const replace = jest.spyOn(history, 'replaceState')
  replaceNavigationFragment('stack')
  replaceNavigationFragment('stack')
  expect(replace).toHaveBeenCalledTimes(1)
  expect(replace).toHaveBeenCalledWith({ id: 4 }, '', '#stack')
  expect(location.pathname + location.search + location.hash).toBe('/en/?ref=cv#stack')
})
