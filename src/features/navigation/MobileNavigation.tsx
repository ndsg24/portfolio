import { ArrowUpRight } from 'lucide-react'
import type { RefObject } from 'react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import HeaderActions from './HeaderActions'
import { navigationItems, type NavigationTarget } from './navigation'

type MobileNavigationProps = {
  activeSection: NavigationTarget
  isOpen: boolean
  menuRef: RefObject<HTMLDivElement | null>
  onClose: () => void
}

export default function MobileNavigation({ activeSection, isOpen, menuRef, onClose }: MobileNavigationProps) {
  const { copy } = usePortfolio()

  return (
    <div
      aria-hidden={!isOpen}
      aria-label={copy.nav.mobileNavigation}
      data-surface={activeSection === '#work' ? 'journey' : undefined}
      className={`mobile-menu ${isOpen ? 'open' : ''}`}
      id="mobile-navigation"
      ref={menuRef}
      tabIndex={-1}
    >
      <nav className="mobile-menu-nav" aria-label={copy.nav.mobileNavigation}>
        {navigationItems.map((item) => (
          <a
            aria-current={activeSection === item.href ? 'location' : undefined}
            className={activeSection === item.href ? 'active' : undefined}
            href={item.href === '#work' ? '#esmax-benefits' : item.href}
            key={item.href}
            onClick={onClose}
          >
            <span>{copy.nav[item.labelKey]}</span>
            <ArrowUpRight aria-hidden="true" size={24} />
          </a>
        ))}
      </nav>
      <div className="mobile-menu-footer">
        <span>Daniel Silva / 2026</span>
        <HeaderActions className="mobile-menu-controls" onLanguageChanged={onClose} />
      </div>
    </div>
  )
}
