import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'

import { getTimelineIndex, getTimelineStops, scrollToTimelineStop } from './timelineScroll'
import { createCareerRoute } from './careerRoute'

export function useExperienceTimeline(count: number) {
  const routeRef = useRef<SVGSVGElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const goTo = useCallback((index: number) => {
    const section = sectionRef.current
    if (!section) return
    const stop = getTimelineStops(section)[index]
    if (stop) scrollToTimelineStop(stop)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const track = trackRef.current
    if (!section || !stage || !track) return
    const route = routeRef.current && createCareerRoute(routeRef.current, count)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previousIndex: number | undefined

    function update() {
      frame = 0
      if (!section || !stage || !track) return
      const index = getTimelineIndex(section, count)
      track.toggleAttribute(
        'data-adjacent',
        previousIndex !== undefined && Math.abs(index - previousIndex) === 1,
      )
      track.style.transform = `translate3d(${-index * 100}%, 0, 0)`
      route?.seek(index / Math.max(1, count - 1), reduced.matches || previousIndex === undefined)
      previousIndex = index
      setActive(index)
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(stage)
    observer.observe(section)
    update()
    section.addEventListener('scroll', schedule, { passive: true })
    reduced.addEventListener('change', schedule)
    return () => {
      route?.destroy()
      observer.disconnect()
      window.cancelAnimationFrame(frame)
      section.removeEventListener('scroll', schedule)
      reduced.removeEventListener('change', schedule)
    }
  }, [count])

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    goTo(active + (event.key === 'ArrowRight' ? 1 : -1))
  }

  return { sectionRef, stageRef, trackRef, routeRef, active, goTo, onKeyDown }
}
