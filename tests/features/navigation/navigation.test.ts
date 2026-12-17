import { expect, it } from '@jest/globals'
import { isNavigationTarget } from '../../../src/features/navigation/navigation'

it('Should accept section links and reject unknown targets', () => {
  expect(isNavigationTarget('#stack')).toBe(true)
  expect(isNavigationTarget('#unknown')).toBe(false)
})
