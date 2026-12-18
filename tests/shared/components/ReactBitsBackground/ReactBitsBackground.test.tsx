import { stubGlobal } from '../../../helpers/browser'

import { render } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, jest } from '@jest/globals'
import { ThemeContext } from '../../../../src/app/providers/ThemeContext'
import ReactBitsBackground from '../../../../src/shared/components/ReactBitsBackground/ReactBitsBackground'

function setup() {
  const gl = {
    getExtension: jest.fn<() => { COMPLETION_STATUS_KHR: number } | null>(() => null),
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
let visibility: (visible: boolean, ratio?: number) => void
let resize: (width: number, height: number) => void
beforeEach(() => {
  jest.useFakeTimers()
  stubGlobal('matchMedia', () => Object.assign(new EventTarget(), { matches: false }))
  stubGlobal(
    'IntersectionObserver',
    class {
      constructor(notify: (entries: { isIntersecting: boolean; intersectionRatio: number }[]) => void) {
        visibility = (isIntersecting, intersectionRatio = isIntersecting ? 1 : 0) => {
          notify([{ isIntersecting, intersectionRatio }])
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

it.each([
  [3440, 1440, 1, 3440, 1440],
  [5120, 1440, 1, 5120, 1440],
  [1920, 1080, 2, 3840, 2160],
  [7680, 4320, 1, 3840, 2160],
  [3440, 1440, 2, 4451, 1863],
])('Should fit a %i × %i viewport at %ix within the UHD pixel budget', (width, height, density, w, h) => {
  const { view, gl } = setup()
  stubGlobal('devicePixelRatio', density)
  render(view(true))
  resize(width, height)
  visibility(true)
  jest.advanceTimersByTime(50)
  expect(gl.viewport).toHaveBeenCalledWith(0, 0, w, h)
  expect(gl.uniform2f).toHaveBeenCalledWith('uResolution', w, h)
  expect(gl.uniform2f).toHaveBeenCalledWith('uViewport', width, height)
})

it.each([
  [32, 3840, 2160],
  [100, 2478, 1394],
  [200, 1920, 1080],
])(
  'Should adapt slow animation at %i ms per frame and restore full detail when paused',
  (delay, width, height) => {
    const { view, gl } = setup()
    stubGlobal('devicePixelRatio', 1)
    stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) =>
      window.setTimeout(() => callback(performance.now()), delay),
    )
    stubGlobal('cancelAnimationFrame', window.clearTimeout.bind(window))
    const { rerender } = render(view(false))
    resize(3840, 2160)
    visibility(true)
    jest.advanceTimersByTime(1000)
    expect(gl.viewport).toHaveBeenLastCalledWith(0, 0, 3840, 2160)
    jest.advanceTimersByTime(1500)
    expect(gl.viewport).toHaveBeenLastCalledWith(0, 0, width, height)
    rerender(view(true))
    jest.advanceTimersByTime(delay)
    expect(gl.viewport).toHaveBeenLastCalledWith(0, 0, 3840, 2160)
  },
)

it('Should release offscreen buffers and redraw at the current display density', () => {
  const { view, gl } = setup()
  const { container, unmount, rerender } = render(view(false))
  const canvas = container.querySelector('canvas')
  if (!canvas) throw new Error('No canvas')
  stubGlobal('devicePixelRatio', 1)
  resize(1920, 1080)
  visibility(true, 0)
  jest.advanceTimersByTime(100)
  expect(gl.drawArrays).not.toHaveBeenCalled()
  expect(gl.createProgram).not.toHaveBeenCalled()
  visibility(true)
  expect(gl.createProgram).toHaveBeenCalledTimes(1)
  jest.advanceTimersByTime(120)
  expect(gl.drawArrays.mock.calls.length).toBeGreaterThan(1)
  expect(canvas.dataset.ready).toBe('true')
  expect(canvas.width).toBe(1920)
  stubGlobal('devicePixelRatio', 2)
  window.dispatchEvent(new Event('resize'))
  jest.advanceTimersByTime(50)
  expect(canvas.width).toBe(3840)
  visibility(false)
  expect(canvas.width * canvas.height).toBe(1)
  expect(canvas.dataset.ready).toBeUndefined()
  gl.drawArrays.mockClear()
  jest.advanceTimersByTime(100)
  expect(gl.drawArrays).not.toHaveBeenCalled()
  rerender(view(true))
  visibility(true)
  jest.advanceTimersByTime(100)
  expect(gl.drawArrays).toHaveBeenCalledTimes(1)
  expect(canvas.width).toBe(3840)
  unmount()
  expect(gl.deleteProgram).toHaveBeenCalledTimes(1)
  expect(canvas.dataset.ready).toBeUndefined()
})
it('Should paint a single backdrop during the entrance and resume after it clears', () => {
  const loader = document.createElement('div')
  loader.id = 'brand-loader'
  document.body.append(loader)
  const { view, gl } = setup()
  render(view(false))
  visibility(true)
  jest.advanceTimersByTime(900)
  expect(gl.drawArrays).toHaveBeenCalledTimes(1)
  loader.remove()
  jest.advanceTimersByTime(120)
  expect(gl.drawArrays.mock.calls.length).toBeGreaterThan(1)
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
it('Should wait for parallel shader compilation before reading uniforms and drawing a paused frame', () => {
  const { view, gl } = setup()
  gl.getExtension.mockReturnValue({ COMPLETION_STATUS_KHR: 0x91b1 })
  gl.getProgramParameter.mockReturnValueOnce(false)
  render(view(true))
  visibility(true)
  jest.advanceTimersToNextFrame()
  expect(gl.getUniformLocation).not.toHaveBeenCalled()
  expect(gl.drawArrays).not.toHaveBeenCalled()
  jest.advanceTimersToNextFrame()
  expect(gl.drawArrays).toHaveBeenCalledTimes(1)
  expect(gl.createProgram).toHaveBeenCalledTimes(1)
})

it('Should leave the static background in place when linking fails', () => {
  const { view, gl } = setup()
  gl.getProgramParameter.mockReturnValue(false)
  render(view(false))
  visibility(true)
  jest.advanceTimersToNextFrame()
  expect(gl.deleteProgram).toHaveBeenCalledTimes(1)
  expect(gl.drawArrays).not.toHaveBeenCalled()
})

it('Should avoid shader work when the driver cannot allocate a program', () => {
  const { gl, view } = setup()
  gl.createProgram.mockReturnValue(null)
  render(view(false))
  visibility(true)
  expect(gl.createShader).not.toHaveBeenCalled()
})

it('Should release the program if shader allocation fails', () => {
  const { gl, view } = setup()
  gl.createShader.mockReturnValue(null)
  render(view(false))
  visibility(true)
  jest.advanceTimersToNextFrame()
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
