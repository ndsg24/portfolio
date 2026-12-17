import { expect, it, jest } from '@jest/globals'
import { stubGlobal } from '../../helpers/browser'
import { createCareerRoute } from '../../../src/features/experience/careerRoute'

it('Should resize the road, animate to a new stop and cancel pending frames on teardown', () => {
  jest.useFakeTimers()
  let measure: () => void = () => {
    throw new Error('Missing observer')
  }
  const disconnect = jest.fn()
  stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: typeof measure) {
        measure = callback
      }
      observe = jest.fn()
      disconnect = disconnect
    },
  )
  document.body.innerHTML =
    '<div class="timeline-stage"><div class="journey-line"></div><svg><g class="scene-camera"><g class="rally-car"><g class="car-body"/></g></g></svg></div>'
  const svg = document.querySelector('svg')
  const rail = document.querySelector<HTMLElement>('.journey-line')
  if (!svg || !rail) throw new Error('Missing scene')
  const route = createCareerRoute(svg, 3)
  const resize = (width: number, height: number) => {
    svg.getBoundingClientRect = () => new DOMRect(0, 0, width, height)
    measure()
  }
  resize(0, 100)
  resize(800, 10)
  expect(svg).not.toHaveAttribute('viewBox')
  resize(800, 240)
  expect(svg).toHaveAttribute('viewBox', '0 0 800 240')
  expect(svg.querySelector('.scene-camera')?.getAttribute('transform')).toContain('scale(')
  const progress = () => parseFloat(rail.style.getPropertyValue('--journey-position'))
  route.seek(1, false)
  jest.advanceTimersByTime(48)
  expect(progress()).toBeGreaterThan(0)
  expect(progress()).toBeLessThan(100)
  route.seek(0.5, false)
  jest.advanceTimersByTime(1200)
  expect(progress()).toBe(50)
  route.seek(1, false)
  route.destroy()
  jest.advanceTimersByTime(1200)
  expect(progress()).toBe(50)
  expect(disconnect).toHaveBeenCalledTimes(1)
})
