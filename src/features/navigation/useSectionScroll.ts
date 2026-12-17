import { useEffect } from 'react'
import { isSectionCutActive } from './sectionCut'
import { createSectionNavigator } from './sectionNavigator'

const wheelIdleMs = 180

export function useSectionScroll() {
  useEffect(() => {
    const { findDestination, navigate, settle } = createSectionNavigator()
    let lastWheel = -Infinity
    let wheelDirection = 0
    let touch: { x: number; y: number; native: boolean; jumped: boolean } | null = null

    function onWheel(event: WheelEvent) {
      if (event.defaultPrevented || event.ctrlKey || (!event.deltaX && !event.deltaY)) return
      const now = performance.now()
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      const direction = Math.sign(horizontal ? event.deltaX : event.deltaY)
      const continuing = now - lastWheel < wheelIdleMs && direction === wheelDirection
      lastWheel = now

      // A single trackpad gesture can outlast the cut, even at full speed.
      if (isSectionCutActive() || continuing) {
        wheelDirection = direction
        event.preventDefault()
        return
      }
      const next = findDestination(event.target, direction, horizontal)
      wheelDirection = next ? direction : 0
      if (!next) return
      event.preventDefault()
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
      if (isSectionCutActive()) {
        event.preventDefault()
        return
      }
      const next = findDestination(event.target, event.key === 'PageDown' ? 1 : -1, false)
      if (!next) return
      event.preventDefault()
      if (event.repeat) return
      navigate(next)
      const section = next.closest('section')
      section?.focus({ preventScroll: true })
    }

    function start(event: TouchEvent) {
      const finger = event.touches[0]
      touch =
        finger && event.touches.length === 1
          ? { x: finger.clientX, y: finger.clientY, native: false, jumped: isSectionCutActive() }
          : null
    }

    function move(event: TouchEvent) {
      if (!touch || touch.native || event.touches.length !== 1 || !event.cancelable) return
      if (touch.jumped || isSectionCutActive()) {
        touch.jumped = true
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
