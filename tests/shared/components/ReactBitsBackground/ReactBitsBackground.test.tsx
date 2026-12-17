import { stubGlobal } from '../../../helpers/browser'

import { render } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, jest } from '@jest/globals'
import { ThemeContext } from '../../../../src/app/providers/ThemeContext'
import ReactBitsBackground from '../../../../src/shared/components/ReactBitsBackground/ReactBitsBackground'

function setup() {
  const gl = {
    createProgram: jest.fn<() => WebGLProgram | null>(() => ({})),
    createShader: jest.fn<() => WebGLShader | null>(() => ({})),
    shaderSource: jest.fn(),
    compileShader: jest.fn(),
    attachShader: jest.fn(),
    deleteShader: jest.fn(),
    linkProgram: jest.fn(),
    getProgramParameter: jest.fn(() => true),
    deleteProgram: jest.fn(),
    getUniformLocation: jest.fn((_program: WebGLProgram, name: string) => name),
    isContextLost: jest.fn(() => false),
    viewport: jest.fn(),
    useProgram: jest.fn(),
    uniform1f: jest.fn(),
    uniform2f: jest.fn(),
    drawArrays: jest.fn(),
  }
  Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', { configurable: true, value: () => gl })
  const view = (paused: boolean) => (
    <ThemeContext.Provider value={{ theme: 'dark', toggleTheme: jest.fn() }}>
      <ReactBitsBackground effect="bruma" paused={paused} />
    </ThemeContext.Provider>
  )
  return { gl, view }
}
const getContext = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'getContext')
let visibility: (visible: boolean) => void
let resize: (width: number, height: number) => void
beforeEach(() => {
  jest.useFakeTimers()
  stubGlobal('matchMedia', () => Object.assign(new EventTarget(), { matches: false }))
  stubGlobal(
    'IntersectionObserver',
    class {
      constructor(notify: (entries: { isIntersecting: boolean }[]) => void) {
        visibility = (isIntersecting) => {
          notify([{ isIntersecting }])
        }
      }
      observe = jest.fn()
      disconnect = jest.fn()
    },
  )
  stubGlobal(
    'ResizeObserver',
    class {
      constructor(notify: (entries: { contentRect: DOMRect }[]) => void) {
        resize = (width, height) => {
          notify([{ contentRect: new DOMRect(0, 0, width, height) }])
        }
      }
      observe = jest.fn()
      disconnect = jest.fn()
    },
  )
})
afterEach(() => {
  if (getContext) Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', getContext)
})

it('Should advance the shooting star clock only on visible nights with motion enabled', () => {
  const { gl } = setup()
  const media = Object.assign(new EventTarget(), { matches: false })
  stubGlobal('matchMedia', () => media)
  const mountain = (theme: 'dark' | 'light') => (
    <ThemeContext.Provider value={{ theme, toggleTheme: jest.fn() }}>
      <ReactBitsBackground effect="andes" speed={0.5} />
    </ThemeContext.Provider>
  )
  const nightTime = () => gl.uniform1f.mock.calls.filter(([name]) => name === 'uNightTime').at(-1)?.[1]
  const { rerender } = render(mountain('dark'))
  visibility(true)
  jest.advanceTimersByTime(3500)
  expect(nightTime()).toBeCloseTo(3.5, 0)
  visibility(false)
  const stopped = nightTime()
  jest.advanceTimersByTime(9000)
  visibility(true)
  jest.advanceTimersByTime(20)
  expect(nightTime()).toBe(stopped)
  media.matches = true
  media.dispatchEvent(new Event('change'))
  jest.advanceTimersByTime(100)
  expect(nightTime()).toBe(0)
  media.matches = false
  media.dispatchEvent(new Event('change'))
  jest.advanceTimersByTime(1000)
  expect(nightTime()).toBeCloseTo(1, 0)
  rerender(mountain('light'))
  jest.advanceTimersByTime(3500)
  expect(nightTime()).toBe(0)
})

it('Should cap rendering resolution and stop drawing offscreen or after unmount', () => {
  const { view, gl } = setup()
  const { container, unmount, rerender } = render(view(false))
  const canvas = container.querySelector('canvas')
  if (!canvas) throw new Error('No canvas')
  resize(4000, 3000)
  expect(canvas.width * canvas.height).toBeLessThan(1502000)
  jest.advanceTimersByTime(100)
  expect(gl.drawArrays).not.toHaveBeenCalled()
  visibility(true)
  jest.advanceTimersByTime(120)
  expect(gl.drawArrays.mock.calls.length).toBeGreaterThan(1)
  expect(canvas.dataset.ready).toBe('true')
  visibility(false)
  gl.drawArrays.mockClear()
  jest.advanceTimersByTime(100)
  expect(gl.drawArrays).not.toHaveBeenCalled()
  rerender(view(true))
  visibility(true)
  jest.advanceTimersByTime(100)
  expect(gl.drawArrays).toHaveBeenCalledTimes(1)
  unmount()
  expect(gl.deleteProgram).toHaveBeenCalledTimes(1)
  expect(canvas.dataset.ready).toBeUndefined()
})
it('Should rebuild graphics resources after context loss', () => {
  const { view, gl } = setup()
  const { container } = render(view(false))
  const canvas = container.querySelector('canvas')
  if (!canvas) throw new Error('No canvas')
  visibility(true)
  jest.advanceTimersByTime(50)
  const lost = new Event('webglcontextlost', { cancelable: true })
  canvas.dispatchEvent(lost)
  expect(lost.defaultPrevented).toBe(true)
  expect(canvas.dataset.ready).toBeUndefined()
  canvas.dispatchEvent(new Event('webglcontextrestored'))
  jest.advanceTimersByTime(50)
  expect(gl.createProgram).toHaveBeenCalledTimes(2)
  expect(canvas.dataset.ready).toBe('true')
})
it('Should leave the static background in place when linking fails', () => {
  const { view, gl } = setup()
  gl.getProgramParameter.mockReturnValue(false)
  render(view(false))
  expect(gl.deleteProgram).toHaveBeenCalledTimes(1)
  expect(gl.drawArrays).not.toHaveBeenCalled()
})

it('Should avoid shader work when the driver cannot allocate a program', () => {
  const { gl, view } = setup()
  gl.createProgram.mockReturnValue(null)
  render(view(false))
  expect(gl.createShader).not.toHaveBeenCalled()
})

it('Should release the program if shader allocation fails', () => {
  const { gl, view } = setup()
  gl.createShader.mockReturnValue(null)
  render(view(false))
  expect(gl.deleteProgram).toHaveBeenCalledTimes(1)
  expect(gl.linkProgram).not.toHaveBeenCalled()
})
it('Should avoid rendering with a lost context or a failed restoration', () => {
  const { gl, view } = setup()
  const { container } = render(view(false))
  const canvas = container.querySelector('canvas')
  if (!canvas) throw new Error('Missing canvas')
  gl.isContextLost.mockReturnValue(true)
  visibility(true)
  jest.advanceTimersByTime(50)
  expect(gl.drawArrays).not.toHaveBeenCalled()
  gl.isContextLost.mockReturnValue(false)
  gl.createProgram.mockReturnValue(null)
  canvas.dispatchEvent(new Event('webglcontextrestored'))
  jest.advanceTimersByTime(50)
  expect(gl.drawArrays).not.toHaveBeenCalled()
  expect(canvas.dataset.ready).toBeUndefined()
})

it('Should render a light theme frame at native scale without a reported pixel ratio', () => {
  const { gl } = setup()
  stubGlobal('devicePixelRatio', 0)
  const target = document.createElement('section')
  const { container } = render(
    <ThemeContext.Provider value={{ theme: 'light', toggleTheme: jest.fn() }}>
      <ReactBitsBackground effect="grainient" visibilityRef={{ current: target }} paused />
    </ThemeContext.Provider>,
  )
  resize(400, 250)
  visibility(true)
  jest.advanceTimersByTime(50)
  expect(container.querySelector('canvas')?.width).toBe(400)
  expect(gl.uniform1f).toHaveBeenCalledWith('uLight', 1)
  expect(gl.drawArrays).toHaveBeenCalledTimes(1)
})
