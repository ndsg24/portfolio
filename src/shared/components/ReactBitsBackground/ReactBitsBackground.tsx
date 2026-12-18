import { useEffect, useRef, type RefObject } from 'react'
import { useTheme } from '../../../app/providers/useTheme'
import bruma from './bruma.frag?raw'
import grainient from './grainient.frag?raw'
import iridescence from './iridescence.frag?raw'
import './ReactBitsBackground.css'

const maxPixels = 3840 * 2160
const minMotionPixels = 1920 * 1080
const visibilityThreshold = 0.001

const fragments = {
  iridescence,
  grainient,
  andes: grainient.replace('#version 300 es', '#version 300 es\n#define ANDES'),
  orbit: grainient.replace('#version 300 es', '#version 300 es\n#define ORBIT'),
  filaments: grainient.replace('#version 300 es', '#version 300 es\n#define FILAMENTS'),
  bruma,
  ribbons: iridescence.replace('#version 300 es', '#version 300 es\n#define RIBBONS'),
  chrome: iridescence.replace('#version 300 es', '#version 300 es\n#define CHROME'),
}

// Adapted from React Bits by David Haz. Each fragment identifies its upstream effect.
// The upstream license is included in public/react-bits-LICENSE.txt.
const vertex = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1., -1.), vec2(3., -1.), vec2(-1., 3.));
void main() { gl_Position = vec4(corners[gl_VertexID], 0., 1.); }`

function createProgram(gl: WebGL2RenderingContext, fragment: string) {
  const program = gl.createProgram()
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- WebGL can fail allocation despite the DOM type.
  if (!program) return null
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return null
    }
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  return program
}

function createScene(canvas: HTMLCanvasElement, effect: keyof typeof fragments) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  })
  if (!gl) return null
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  const program = createProgram(gl, fragments[effect])
  if (!program) return null
  return { gl, program, parallel, locations: null as ReturnType<typeof uniformLocations> | null }
}

function uniformLocations(gl: WebGL2RenderingContext, program: WebGLProgram, effect: keyof typeof fragments) {
  return {
    time: gl.getUniformLocation(program, 'uTime'),
    size: gl.getUniformLocation(program, 'uResolution'),
    viewport: gl.getUniformLocation(program, 'uViewport'),
    light: gl.getUniformLocation(program, 'uLight'),
    nightTime: effect === 'andes' ? gl.getUniformLocation(program, 'uNightTime') : null,
  }
}

export default function ReactBitsBackground({
  effect,
  paused = false,
  speed = 1,
  visibilityRef,
}: {
  effect: keyof typeof fragments
  paused?: boolean
  speed?: number
  visibilityRef?: RefObject<HTMLElement | null>
}) {
  const { theme } = useTheme()
  const light = theme === 'light'
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const controls = useRef({ light, paused, speed })
  const refresh = useRef<() => void>(() => undefined)

  useEffect(() => {
    controls.current = { light, paused, speed }
    refresh.current()
  }, [light, paused, speed])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const entrance = document.getElementById('brand-loader')
    let scene: ReturnType<typeof createScene> | undefined
    let phase = 8.0
    let nightTime = 0
    let previous = 0
    let frame = 0
    let visible = false
    let width = 0
    let height = 0
    let sampleStart = 0
    let samples = 0
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')

    function resizeBuffer(target: HTMLCanvasElement, pixelBudget: number) {
      // Keep the native aspect ratio even when a high-density display exceeds the UHD budget.
      const ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(pixelBudget / Math.max(1, width * height)))
      const w = Math.max(1, Math.floor(width * ratio))
      const h = Math.max(1, Math.floor(height * ratio))
      if (target.width !== w) target.width = w
      if (target.height !== h) target.height = h
    }

    function draw(now: number) {
      frame = 0
      if (!canvas || !scene || !visible || document.hidden || scene.gl.isContextLost()) return
      // Paint the first frame behind the mark, then leave the GPU free for the zoom.
      if (previous && entrance?.isConnected) {
        previous = now
        sampleStart = now
        frame = requestAnimationFrame(draw)
        return
      }
      const { gl, program, parallel } = scene
      if (!scene.locations) {
        // Querying link status or uniforms too early blocks the UI until the driver finishes.
        if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
          frame = requestAnimationFrame(draw)
          return
        }
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.deleteProgram(program)
          scene = null
          return
        }
        scene.locations = uniformLocations(gl, program, effect)
      }
      const { locations } = scene
      const moving = !controls.current.paused && !reduced.matches
      if (!previous || now - previous >= 1000 / 32) {
        if (!previous) {
          resizeBuffer(canvas, maxPixels)
          sampleStart = now
          samples = 0
        } else if (moving && sampleStart && canvas.width * canvas.height > minMotionPixels) {
          // Sample once per run. Keep full detail for still frames and sustained 20+ fps.
          samples++
          const duration = now - sampleStart
          if (duration >= 1500) {
            const fps = (1000 * samples) / duration
            if (fps < 20) {
              const budget = canvas.width * canvas.height * (fps / 24)
              resizeBuffer(canvas, Math.max(minMotionPixels, budget))
            }
            sampleStart = 0
          }
        }
        const elapsed = moving && previous ? Math.min(now - previous, 250) : 0
        phase += elapsed * 0.00043 * controls.current.speed
        previous = now
        gl.viewport(0, 0, canvas.width, canvas.height)
        gl.useProgram(program)
        gl.uniform1f(locations.time, phase)
        gl.uniform2f(locations.size, canvas.width, canvas.height)
        gl.uniform2f(locations.viewport, width, height)
        gl.uniform1f(locations.light, controls.current.light ? 1 : 0)
        if (locations.nightTime) {
          nightTime = moving && !controls.current.light ? nightTime + elapsed / 1000 : 0
          gl.uniform1f(locations.nightTime, nightTime)
        }
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        canvas.dataset.ready ??= 'true'
      }
      if (moving) frame = requestAnimationFrame(draw)
    }

    const restart = () => {
      cancelAnimationFrame(frame)
      previous = 0
      if (!visible || document.hidden) return
      // Wait for a real intersection before allocating a context or compiling shaders.
      if (scene === undefined) scene = createScene(canvas, effect)
      if (scene) frame = requestAnimationFrame(draw)
    }

    const resize = new ResizeObserver(([entry]) => {
      if (!entry) return
      width = entry.contentRect.width
      height = entry.contentRect.height
      restart()
    })
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Adjacent snap sections can intersect at a shared edge with zero visible pixels.
        visible = (entry?.intersectionRatio ?? 0) >= visibilityThreshold
        if (!visible && canvas.dataset.ready) {
          delete canvas.dataset.ready
          canvas.width = 1
          canvas.height = 1
        }
        restart()
      },
      { threshold: visibilityThreshold },
    )
    const onLost = (event: Event) => {
      event.preventDefault()
      cancelAnimationFrame(frame)
      delete canvas.dataset.ready
    }
    const onRestored = () => {
      scene = undefined
      restart()
    }
    refresh.current = restart
    observer.observe(visibilityRef?.current ?? canvas)
    resize.observe(canvas)
    window.addEventListener('resize', restart)
    document.addEventListener('visibilitychange', restart)
    reduced.addEventListener('change', restart)
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)
    return () => {
      refresh.current = () => undefined
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      document.removeEventListener('visibilitychange', restart)
      window.removeEventListener('resize', restart)
      reduced.removeEventListener('change', restart)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      scene?.gl.deleteProgram(scene.program)
      delete canvas.dataset.ready
    }
  }, [effect, visibilityRef])

  return <canvas className="react-bits-background" data-effect={effect} ref={canvasRef} aria-hidden="true" />
}
