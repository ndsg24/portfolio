import { expect, it, jest } from '@jest/globals'
import { fireEvent, renderHook } from '@testing-library/react'
import { useHeaderCompact } from '../../../src/features/navigation/useHeaderCompact'

it('Should keep the header stable between the collapse and expansion thresholds', () => {
  const scroll = jest.replaceProperty(window, 'scrollY', 0)
  const { result, rerender } = renderHook((initial: boolean) => useHeaderCompact(initial), {
    initialProps: false,
  })
  try {
    scroll.replaceValue(133)
    fireEvent.scroll(window)
    expect(result.current).toBe(true)
    rerender(true)
    scroll.replaceValue(100)
    fireEvent.scroll(window)
    expect(result.current).toBe(true)
    scroll.replaceValue(72)
    fireEvent.scroll(window)
    expect(result.current).toBe(false)
  } finally {
    scroll.restore()
  }
})
