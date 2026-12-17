import { getTimelineIndex, getTimelineStops, scrollToTimelineStop } from '../experience/timelineScroll'
import { replaceNavigationFragment } from '../../shared/lib/navigationFragment'
import { navigationItems } from './navigation'
import { startSectionCut } from './sectionCut'

// Snap positions can fall between CSS pixels on zoomed or mobile viewports.
const snapTolerance = 2

export function createSectionNavigator() {
  const sections = navigationItems
    .map((item) => document.querySelector<HTMLElement>(item.href))
    .filter((section) => section !== null)
  let readingFragment: string | null = null
  let transition: { from: HTMLElement; to: HTMLElement } | null = null

  function findAlignedSection() {
    return sections.find((section) => Math.abs(section.getBoundingClientRect().top) < snapTolerance)
  }

  function findDestination(target: EventTarget | null, direction: number, horizontal: boolean) {
    if (!(target instanceof Element) || document.querySelector('.mobile-menu.open')) return
    if (transition) {
      const { from, to } = transition
      const top = to.getBoundingClientRect().top
      const distance = Math.abs(top)
      if (distance >= snapTolerance && distance < window.innerHeight + snapTolerance) {
        return Math.sign(top) === direction ? to : from
      }
      transition = null
    }
    const viewportHeight = window.innerHeight
    const index = sections.findIndex((section) => {
      const box = section.getBoundingClientRect()
      return box.top <= snapTolerance && box.bottom >= viewportHeight - snapTolerance
    })
    const section = sections[index]
    if (!section || (horizontal && section.id !== 'work')) return
    const box = section.getBoundingClientRect()
    const remainingContent = direction > 0 ? box.bottom - viewportHeight : -box.top
    if (remainingContent > snapTolerance) {
      readingFragment = location.hash
      return
    }
    let node = section.contains(target) ? target : section
    while (section.contains(node)) {
      const remaining =
        direction > 0 ? node.scrollHeight - node.clientHeight - node.scrollTop : node.scrollTop
      if (node === section && section.id === 'work') {
        const stops = getTimelineStops(section)
        const next = stops[getTimelineIndex(section, stops.length) + direction]
        if (next || horizontal) return next
        break
      }
      if (!horizontal && remaining > 1 && /auto|scroll/.test(getComputedStyle(node).overflowY)) return
      if (node === section) break
      node = node.parentElement ?? section
    }
    return sections[index + direction]
  }

  function navigate(next: HTMLElement) {
    readingFragment = null
    if (next.classList.contains('timeline-anchor')) {
      scrollToTimelineStop(next)
      return
    }
    if (transition?.to === next) return

    const from = transition?.to ?? findAlignedSection()
    transition = from ? { from, to: next } : null
    let fragment = next.id
    if (next.id === 'work' && from) {
      const enteringFromBelow = from.getBoundingClientRect().top > next.getBoundingClientRect().top
      next.scrollTo({ top: enteringFromBelow ? next.scrollHeight : 0, behavior: 'instant' })
      if (enteringFromBelow) {
        const stops = getTimelineStops(next)
        fragment = stops[stops.length - 1]?.id ?? fragment
      }
    }
    const move = (behavior: ScrollBehavior) => {
      next.scrollIntoView({ block: 'start', behavior })
      replaceNavigationFragment(fragment)
    }
    if (!startSectionCut(next, () => move('instant'))) move('auto')
  }

  function settle() {
    transition = null
    if (readingFragment !== null && location.hash === readingFragment) {
      const aligned = findAlignedSection()
      if (aligned) replaceNavigationFragment(aligned.id)
    }
    readingFragment = null
  }

  return { findDestination, navigate, settle }
}
