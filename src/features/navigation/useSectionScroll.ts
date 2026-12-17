import { useEffect } from 'react'
import { createSectionNavigator } from './sectionNavigator'

export function useSectionScroll() {
  useEffect(() => {
    const { findDestination, navigate, settle } = createSectionNavigator()
    let lastWheel = -Infinity
    let lastJump = -Infinity
    let lastDelta = 0
    let jumpDelta = 0
    let touch: { x: number; y: number; native: boolean; jumped: boolean } | null = null

    function onWheel(event: WheelEvent) {
      if (event.defaultPrevented || event.ctrlKey || (!event.deltaX && !event.deltaY)) return
      const now = performance.now()
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      const delta = horizontal ? event.deltaX : event.deltaY
      const continuing = now - lastWheel < 150 && Math.sign(delta) === Math.sign(lastDelta)
      const accelerating = Math.abs(delta) > Math.abs(lastDelta) * 1.5
      lastWheel = now
      lastDelta = delta

      // Ignore fading momentum, but let a held wheel or a renewed push take the next step.
      const fading = !accelerating && Math.abs(delta) < Math.abs(jumpDelta) * 0.75
      if (jumpDelta && continuing && (now - lastJump < 260 || fading)) {
        event.preventDefault()
        return
      }
      const next = findDestination(event.target, Math.sign(delta), horizontal)
      if (!next) {
        jumpDelta = 0
        return
      }
      event.preventDefault()
      lastJump = now
      jumpDelta = delta
      navigate(next)
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.key !== 'PageUp' && event.key !== 'PageDown') return
      if (
        !(event.target instanceof HTMLElement) ||
        event.target.closest('input, textarea, select, [contenteditable], [role="menu"]')
      )
        return
      const next = findDestination(event.target, event.key === 'PageDown' ? 1 : -1, false)
      if (!next) return
      event.preventDefault()
      navigate(next)
      const section = next.closest('section')
      section?.focus({ preventScroll: true })
    }

    function start(event: TouchEvent) {
      const finger = event.touches[0]
      touch =
        finger && event.touches.length === 1
          ? { x: finger.clientX, y: finger.clientY, native: false, jumped: false }
          : null
    }

    function move(event: TouchEvent) {
      if (!touch || touch.native || event.touches.length !== 1 || !event.cancelable) return
      if (touch.jumped) {
        event.preventDefault()
        return
      }
      const finger = event.touches[0]
      if (!finger) return
      const dx = touch.x - finger.clientX
      const dy = touch.y - finger.clientY
      const horizontal = Math.abs(dx) > Math.abs(dy)
      const delta = horizontal ? dx : dy
      if (!delta) return
      const next = findDestination(event.target, Math.sign(delta), horizontal)
      if (!next) {
        touch.native = true
        return
      }
      event.preventDefault()
      if (Math.abs(delta) < 32) return
      touch.jumped = true
      navigate(next)
    }

    const controller = new AbortController()
    const options = { passive: false, signal: controller.signal }
    window.addEventListener('scrollend', settle, { signal: controller.signal })
    window.addEventListener('keydown', onKeyDown, { signal: controller.signal })
    window.addEventListener('wheel', onWheel, options)
    window.addEventListener('touchstart', start, { ...options, passive: true })
    window.addEventListener('touchmove', move, options)
    return () => controller.abort()
  }, [])
}
