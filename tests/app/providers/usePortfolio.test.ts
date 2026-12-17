import { expect, it } from '@jest/globals'
import { renderHook } from '@testing-library/react'
import { usePortfolio } from '../../../src/app/providers/usePortfolio'

it('Should explain the missing provider when usePortfolio runs outside the app', () => {
  expect(() => renderHook(usePortfolio)).toThrow('usePortfolio must be used inside PortfolioProvider.')
})
