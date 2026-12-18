import { expect, it } from '@jest/globals'
import { act, renderHook } from '@testing-library/react'
import { visibility } from '../../helpers/portfolio'
import { useSeen } from '../../../src/shared/lib/useSeen'

it('Should reveal only once when the visibility threshold is reached', () => {
  const ref = { current: document.createElement('p') }
  const { result } = renderHook(() => useSeen(ref, 0.5))
  act(() => visibility(0))
  act(() => visibility(0.49))
  expect(result.current).toBe(false)
  act(() => visibility(0.5))
  act(() => visibility(0))
  expect(result.current).toBe(true)
})

it('Should ignore an absent target', () => {
  const { result } = renderHook(() => useSeen({ current: null }, 0.5))
  expect(result.current).toBe(false)
})
