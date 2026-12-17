import { expect, it } from '@jest/globals'
import { renderHook } from '@testing-library/react'
import { useTheme } from '../../../src/app/providers/useTheme'

it('Should explain the missing provider when useTheme runs outside the app', () => {
  expect(() => renderHook(useTheme)).toThrow('useTheme must be used inside PortfolioProvider.')
})
