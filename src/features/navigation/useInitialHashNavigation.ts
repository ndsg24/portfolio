import { useEffect, useLayoutEffect } from 'react'
import { isNavigationTarget, type NavigationTarget } from './navigation'

export function useInitialHashNavigation(setActiveSection: (target: NavigationTarget) => void) {
  useEffect(() => {
    let frame = 0
    const alignFragment = () => {
      const hash = window.location.hash
      const element = document.getElementById(hash.slice(1))
      const target = isNavigationTarget(hash) ? element : element?.closest('.timeline-anchor')
      window.cancelAnimationFrame(frame)
      if (!target) return
      frame = window.requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }))
    }
    const resetSection = (event: MouseEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const href = event.target instanceof Element ? event.target.closest('a')?.getAttribute('href') : null
      if (href && isNavigationTarget(href))
        document.querySelector(href)?.scrollTo({ top: 0, behavior: 'instant' })
    }
    document.addEventListener('click', resetSection)
    window.addEventListener('hashchange', alignFragment)
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('click', resetSection)
      window.removeEventListener('hashchange', alignFragment)
    }
  }, [])

  useLayoutEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    const id = hash.slice(1)
    const target = isNavigationTarget(hash) ? hash : '#work'
    if (target !== hash && !document.getElementById(id)?.closest('#work')) return

    // A reload during smooth scrolling can otherwise restore a position between sections.
    window.history.scrollRestoration = 'manual'

    const scrollToTarget = () => {
      const element = document.getElementById(id)
      if (!element) return false

      setActiveSection(target)
      element.scrollIntoView({ behavior: 'instant', block: 'start' })
      return true
    }

    if (scrollToTarget()) return

    const observer = new MutationObserver(() => {
      if (scrollToTarget()) observer.disconnect()
    })
    observer.observe(document.getElementById('main-content') ?? document.body, {
      childList: true,
      subtree: true,
    })

    const timeout = window.setTimeout(() => observer.disconnect(), 5000)
    return () => {
      window.clearTimeout(timeout)
      observer.disconnect()
    }
  }, [setActiveSection])
}
