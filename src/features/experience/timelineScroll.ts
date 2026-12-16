import { replaceNavigationFragment } from '../../shared/lib/navigationFragment'

export function getTimelineStops(section: HTMLElement) {
  return section.querySelectorAll<HTMLElement>('.timeline-anchor')
}

export function getTimelineIndex(section: HTMLElement, count: number) {
  const travel = section.scrollHeight - section.clientHeight
  if (travel <= 0 || count < 2) return 0

  const progress = Math.max(0, Math.min(1, section.scrollTop / travel))
  return Math.round(progress * (count - 1))
}

export function scrollToTimelineStop(stop: HTMLElement) {
  const section = stop.parentElement
  if (!section) return

  const inset = parseFloat(getComputedStyle(stop).scrollMarginTop)
  section.scrollTo({ top: stop.offsetTop - inset, behavior: 'instant' })
  replaceNavigationFragment(stop.id)
}
