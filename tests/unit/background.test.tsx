import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { ThemeContext } from '../../src/app/providers/ThemeContext'
import ReactBitsBackground from '../../src/shared/components/ReactBitsBackground/ReactBitsBackground'

function setup() {
  const gl = {
    createProgram: vi.fn<() => WebGLProgram | null>(() => ({})),
    createShader: vi.fn(() => ({})),
    shaderSource: vi.fn(),
    compileShader: vi.fn(),
    attachShader: vi.fn(),
    deleteShader: vi.fn(),
    linkProgram: vi.fn(),
    getProgramParameter: vi.fn(() => true),
    deleteProgram: vi.fn(),
    getUniformLocation: vi.fn(),
    isContextLost: vi.fn(() => false),
    viewport: vi.fn(),
    useProgram: vi.fn(),
    uniform1f: vi.fn(),
    uniform2f: vi.fn(),
    drawArrays: vi.fn(),
  }
  Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', { configurable: true, value: () => gl })
  const view = (paused: boolean) => (
    <ThemeContext.Provider value={{ theme: 'dark', toggleTheme: vi.fn() }}>
      <ReactBitsBackground effect="bruma" paused={paused} />
    </ThemeContext.Provider>
  )
  return { gl, view }
}
const getContext = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'getContext')
let visibility: (visible: boolean) => void
let resize: (width: number, height: number) => void
beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => Object.assign(new EventTarget(), { matches: false }))
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(notify: (entries: { isIntersecting: boolean }[]) => void) {
        visibility = (isIntersecting) => {
          notify([{ isIntersecting }])
        }
      }
      observe = vi.fn()
      disconnect = vi.fn()
    },
  )
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(notify: (entries: { contentRect: DOMRect }[]) => void) {
        resize = (width, height) => {
          notify([{ contentRect: new DOMRect(0, 0, width, height) }])
        }
      }
      observe = vi.fn()
      disconnect = vi.fn()
    },
  )
})
afterEach(() => {
  cleanup()
  if (getContext) Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', getContext)
  vi.useRealTimers()
})

it('caps rendering resolution and stops drawing offscreen or after unmount', () => {
  const { view, gl } = setup()
  const { container, unmount, rerender } = render(view(false))
  const canvas = container.querySelector('canvas')
  if (!canvas) throw new Error('No canvas')
  resize(4000, 3000)
  expect(canvas.width * canvas.height).toBeLessThan(1502000)
  vi.advanceTimersByTime(100)
  expect(gl.drawArrays).not.toHaveBeenCalled()
  visibility(true)
  vi.advanceTimersByTime(120)
  expect(gl.drawArrays.mock.calls.length).toBeGreaterThan(1)
  expect(canvas.dataset.ready).toBe('true')
  visibility(false)
  gl.drawArrays.mockClear()
  vi.advanceTimersByTime(100)
  expect(gl.drawArrays).not.toHaveBeenCalled()
  rerender(view(true))
  visibility(true)
  vi.advanceTimersByTime(100)
  expect(gl.drawArrays).toHaveBeenCalledOnce()
  unmount()
  expect(gl.deleteProgram).toHaveBeenCalledOnce()
  expect(canvas.dataset.ready).toBeUndefined()
})
it('rebuilds graphics resources after context loss', () => {
  const { view, gl } = setup()
  const { container } = render(view(false))
  const canvas = container.querySelector('canvas')
  if (!canvas) throw new Error('No canvas')
  visibility(true)
  vi.advanceTimersByTime(50)
  const lost = new Event('webglcontextlost', { cancelable: true })
  canvas.dispatchEvent(lost)
  expect(lost.defaultPrevented).toBe(true)
  expect(canvas.dataset.ready).toBeUndefined()
  canvas.dispatchEvent(new Event('webglcontextrestored'))
  vi.advanceTimersByTime(50)
  expect(gl.createProgram).toHaveBeenCalledTimes(2)
  expect(canvas.dataset.ready).toBe('true')
})
it('leaves the static background in place when linking fails', () => {
  const { view, gl } = setup()
  gl.getProgramParameter.mockReturnValue(false)
  render(view(false))
  expect(gl.deleteProgram).toHaveBeenCalledOnce()
  expect(gl.drawArrays).not.toHaveBeenCalled()
})

it('avoids shader work when the driver cannot allocate a program', () => {
  const { gl, view } = setup()
  gl.createProgram.mockReturnValue(null)
  render(view(false))
  expect(gl.createShader).not.toHaveBeenCalled()
})
