import { expect, it, jest } from '@jest/globals'
import { createWheelGesture } from '../../../src/features/navigation/wheelGesture'

function setup() {
  jest.useFakeTimers()
  const wheel = createWheelGesture()
  return (deltaY: number, delay = 16, destination = true, blocked = false) => {
    jest.advanceTimersByTime(delay)
    return wheel(new WheelEvent('wheel', { deltaY }), false, blocked, destination)
  }
}

it('Should accumulate small trackpad movements and reject jitter at the end of a gesture', () => {
  const move = setup()
  expect([1, 5, 9, 14, 5].map((size) => move(size))).toEqual(['absorb', 'absorb', 'absorb', 'absorb', 'step'])
  expect([-2, 3, -4, 62].map((size) => move(size))).toEqual(['absorb', 'absorb', 'absorb', 'absorb'])
  expect(move(-44)).toBe('step')
})

it('Should count a slow start toward the first intentional step', () => {
  const move = setup()
  expect([6, 20, 6].map((size) => move(size))).toEqual(['absorb', 'absorb', 'step'])
})

it('Should distinguish a new push from a long inertial tail without waiting for silence', () => {
  const move = setup()
  expect(move(38)).toBe('step')
  for (const delta of [90, 70, 45, 24, 12, 6, 3, 1]) expect(move(delta, 80)).toBe('absorb')
  expect(move(24)).toBe('absorb')
  expect(move(48)).toBe('step')
})

it('Should preserve native scrolling until a fresh gesture reaches the next section', () => {
  const move = setup()
  expect(move(60, 10, false)).toBe('native')
  expect(move(52)).toBe('absorb')
  expect(move(44, 200)).toBe('step')
  expect(move(-45, 20, false, true)).toBe('absorb')
  expect(move(-55)).toBe('absorb')
})

it('Should recognize a single line or page wheel notch and horizontal timeline gestures', () => {
  for (const deltaMode of [WheelEvent.DOM_DELTA_LINE, WheelEvent.DOM_DELTA_PAGE]) {
    const wheel = createWheelGesture()
    expect(wheel(new WheelEvent('wheel', { deltaX: 1, deltaMode }), true, false, true)).toBe('step')
  }
})
