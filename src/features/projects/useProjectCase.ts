import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { languageUrl, profile } from '../../i18n/profile'
import { seoContent } from '../../i18n/seo'
import type { LanguageCode } from '../../shared/types'
import { caseUrl, findCase, robotsDirective } from './catalog'

function currentCase() {
  return findCase(location.pathname)?.project
}

export function useProjectCase(language: LanguageCode) {
  const [project, setProject] = useState(currentCase)
  const trigger = useRef<HTMLAnchorElement | null>(null)
  const destination = useRef<string | null>(null)
  const home = languageUrl(language)

  useLayoutEffect(() => {
    if (currentCase()) document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' })
    function restore() {
      const next = currentCase()
      if (!next) destination.current = location.hash || '#projects'
      setProject(next)
    }
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])

  useLayoutEffect(() => {
    document.title = project ? project.name + ' · ' + profile.name : seoContent[language].title
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (robots) robots.content = robotsDirective(project)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = project ? caseUrl(language, project).href : languageUrl(language).href
    if (project || !destination.current) return
    const target = document.getElementById(destination.current.slice(1))
    destination.current = null
    target?.scrollIntoView({ behavior: 'instant', block: 'start' })
    const focus = trigger.current && target?.contains(trigger.current) ? trigger.current : target
    focus?.focus({ preventScroll: true })
  }, [language, project])

  function leave(hash: string) {
    destination.current = hash
    history.replaceState(null, '', home.pathname + hash)
    setProject(undefined)
  }

  function close() {
    if (trigger.current && history.state === 'portfolio-case') history.back()
    else leave('#projects')
  }

  function follow(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return
    const link = event.target instanceof Element ? event.target.closest('a') : null
    if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return
    const next = findCase(link.pathname)
    if (next?.language === language && !link.hash) {
      event.preventDefault()
      if (!project) {
        trigger.current = link
        history.pushState('portfolio-case', '', link.pathname)
      } else {
        history.replaceState(history.state, '', link.pathname)
      }
      setProject(next.project)
    } else if (
      project &&
      link.hash &&
      (link.pathname === home.pathname || link.pathname === location.pathname)
    ) {
      event.preventDefault()
      leave(link.hash)
    }
  }

  return { project, close, follow }
}
