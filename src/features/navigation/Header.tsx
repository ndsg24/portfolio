import { memo, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import { useTheme } from '../../app/providers/useTheme'
import { useHeaderCompact } from './useHeaderCompact'
import DesktopNavigation from './DesktopNavigation'
import HeaderActions from './HeaderActions'
import MobileNavigation from './MobileNavigation'
import { useActiveSection } from './useActiveSection'
import { useMobileMenu } from './useMobileMenu'
import './Header.css'

const darkLogoSrc = `${import.meta.env.BASE_URL}logo-mark.svg`
const lightLogoSrc = `${import.meta.env.BASE_URL}logo-mark-light.svg`

function Header({ onCloseCase }: { onCloseCase?: () => void }) {
  const { t } = usePortfolio()
  const { theme } = useTheme()
  const { activeSection } = useActiveSection()
  const isCompact = useHeaderCompact(activeSection !== '#home')
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const menu = useMobileMenu({ menuRef: mobileMenuRef, triggerRef: menuButtonRef })

  return (
    <>
      <header
        data-glass={!!onCloseCase || activeSection !== '#home'}
        className={`topbar ${isCompact || onCloseCase ? 'compact' : 'full'} ${menu.isOpen ? 'menu-open' : ''}`}
      >
        <a className="brand" href="#home" aria-label={`Dani Silva, ${t('nav.home')}`}>
          <img alt="" src={theme === 'light' ? lightLogoSrc : darkLogoSrc} width={120} height={42} />
        </a>
        <DesktopNavigation activeSection={activeSection} />
        <HeaderActions />
        {onCloseCase && (
          <button type="button" className="case-close" aria-label={t('cases.close')} onClick={onCloseCase}>
            <X size={22} aria-hidden="true" />
          </button>
        )}
        <button
          aria-controls="mobile-navigation"
          aria-expanded={menu.isOpen}
          aria-label={t(menu.isOpen ? 'nav.menuClose' : 'nav.menuOpen')}
          className="menu-toggle"
          onClick={menu.toggle}
          ref={menuButtonRef}
          type="button"
        >
          {menu.isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </header>
      <MobileNavigation
        activeSection={activeSection}
        isOpen={menu.isOpen}
        menuRef={mobileMenuRef}
        onClose={menu.close}
      />
    </>
  )
}

export default memo(Header)
