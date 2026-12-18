import { useId } from 'react'
import { Moon, Sun } from 'lucide-react'
import { usePortfolio } from '../../../app/providers/usePortfolio'
import type { ThemeCode } from '../../types'
import './ThemeSwitcher.css'

type ThemeSwitcherProps = {
  onToggle: () => void
  theme: ThemeCode
}

export default function ThemeSwitcher({ onToggle, theme }: ThemeSwitcherProps) {
  const { copy } = usePortfolio()
  const group = useId()

  return (
    <fieldset className="theme-switcher" aria-label={copy.nav.themeSelector}>
      {(['light', 'dark'] as const).map((value) => {
        const Icon = value === 'light' ? Sun : Moon
        const label = value === 'light' ? copy.nav.themeLight : copy.nav.themeDark
        return (
          <label key={value} title={label}>
            <input
              type="radio"
              name={group}
              value={value}
              aria-label={label}
              checked={theme === value}
              onChange={onToggle}
            />
            <span>
              <Icon size={16} aria-hidden="true" />
            </span>
          </label>
        )
      })}
    </fieldset>
  )
}
