import { usePortfolio } from '../../app/providers/usePortfolio'
import { useTheme } from '../../app/providers/useTheme'
import LanguageSwitcher from '../../shared/components/LanguageSwitcher/LanguageSwitcher'
import ThemeSwitcher from '../../shared/components/ThemeSwitcher/ThemeSwitcher'

type HeaderActionsProps = {
  className?: string
  onLanguageChanged?: () => void
}

export default function HeaderActions({
  className = 'topbar-actions',
  onLanguageChanged,
}: HeaderActionsProps) {
  const { currentLanguage, copy } = usePortfolio()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className={`header-preferences ${className}`}>
      <ThemeSwitcher onToggle={toggleTheme} theme={theme} />
      <LanguageSwitcher
        currentLanguage={currentLanguage}
        label={copy.nav.languageSelector}
        onSelect={onLanguageChanged}
      />
    </div>
  )
}
