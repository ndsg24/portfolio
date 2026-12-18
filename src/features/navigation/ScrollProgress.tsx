import { memo, type CSSProperties, type KeyboardEvent } from 'react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import { navigationItems } from './navigation'
import { useActiveSection } from './useActiveSection'
import './ScrollProgress.css'

function focusMarker(event: KeyboardEvent<HTMLAnchorElement>) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const rail = event.currentTarget.closest('nav')
  if (!rail) return
  const links = Array.from(rail.querySelectorAll('a'))
  const index = links.indexOf(event.currentTarget)
  const positions: Record<string, number> = {
    ArrowDown: index + 1,
    ArrowRight: index + 1,
    ArrowUp: index - 1,
    ArrowLeft: index - 1,
    Home: 0,
    End: links.length - 1,
  }
  const destination = positions[event.key]
  if (destination === undefined) return
  event.preventDefault()
  links[destination]?.focus({ preventScroll: true })
}

function ScrollProgress() {
  const { copy } = usePortfolio()
  const { activeSection } = useActiveSection()
  const position = navigationItems.findIndex(({ href }) => href === activeSection)
  return (
    <nav
      data-surface={activeSection === '#work' ? 'journey' : undefined}
      className="section-rail"
      aria-label={copy.nav.sectionNavigation}
    >
      <span
        className="section-rail-line"
        aria-hidden="true"
        data-number={String(position + 1).padStart(2, '0')}
        style={{ '--rail-index': position } as CSSProperties}
      />
      {navigationItems.map(({ href, labelKey }) => {
        const label = copy.nav[labelKey]
        const isActive = activeSection === href

        return (
          <a
            aria-current={isActive ? 'location' : undefined}
            aria-label={label}
            className={`section-rail-link${isActive ? ' active' : ''}`}
            href={href}
            key={href}
            onKeyDown={focusMarker}
          >
            <span className="section-rail-label">{label}</span>
            <span className="section-rail-marker" aria-hidden="true" />
          </a>
        )
      })}
    </nav>
  )
}

export default memo(ScrollProgress)
