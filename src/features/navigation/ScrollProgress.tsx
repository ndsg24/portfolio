import { memo } from 'react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import { navigationItems } from './navigation'
import { useActiveSection } from './useActiveSection'
import './ScrollProgress.css'

function ScrollProgress() {
  const { t } = usePortfolio()
  const { activeSection } = useActiveSection()
  return (
    <nav
      data-surface={activeSection === '#work' ? 'journey' : undefined}
      className="section-rail"
      aria-label={t('nav.sectionNavigation')}
    >
      <span className="section-rail-line" aria-hidden="true" />
      {navigationItems.map(({ href, labelKey }) => {
        const label = t(labelKey)
        const isActive = activeSection === href

        return (
          <a
            aria-current={isActive ? 'location' : undefined}
            aria-label={label}
            className={`section-rail-link${isActive ? ' active' : ''}`}
            href={href}
            key={href}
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
