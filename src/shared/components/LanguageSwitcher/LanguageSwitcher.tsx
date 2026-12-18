import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Check, ChevronDown, Languages } from 'lucide-react'
import { languages } from '../../../i18n/languages'
import type { LanguageCode } from '../../types'
import { caseUrl, findCase } from '../../../features/projects/catalog'
import { localLanguageUrl } from '../../../i18n/profile'
import { setStoredLanguage } from '../../lib/storage'
import './LanguageSwitcher.css'

type LanguageSwitcherProps = {
  label: string
  currentLanguage: LanguageCode
  onSelect?: () => void
}

export default function LanguageSwitcher({ currentLanguage, label, onSelect }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const detail = findCase(window.location.pathname)
  const activeLanguage = languages.find((language) => language.code === currentLanguage) ?? languages[0]

  useEffect(() => {
    if (!isOpen) return
    menuRef.current?.querySelector<HTMLAnchorElement>('[aria-checked="true"]')?.focus()

    const dismissOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [isOpen])

  function onMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      setIsOpen(false)
      triggerRef.current?.focus()
      return
    }
    if (event.key === ' ' && event.target instanceof HTMLAnchorElement) {
      event.preventDefault()
      event.target.click()
      return
    }
    const items = Array.from(event.currentTarget.querySelectorAll('a'))
    const index = items.indexOf(event.target as HTMLAnchorElement)
    const next = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: items.length - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    items[(next + items.length) % items.length]?.focus()
  }

  function select(language: LanguageCode) {
    triggerRef.current?.focus()
    setIsOpen(false)
    setStoredLanguage(language)
    onSelect?.()
  }

  return (
    <div
      className="language-switcher"
      ref={rootRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
    >
      <button
        className="language-current"
        aria-controls={isOpen ? menuId : undefined}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={`${activeLanguage.label} · ${label} · ${activeLanguage.name}`}
        title={label}
        onClick={() => setIsOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setIsOpen(true)
          }
        }}
        ref={triggerRef}
      >
        <Languages size={17} aria-hidden="true" />
        {activeLanguage.label}
        <ChevronDown className="language-chevron" size={13} aria-hidden="true" />
      </button>
      {isOpen && (
        <div
          className="language-menu"
          aria-label={label}
          id={menuId}
          role="menu"
          ref={menuRef}
          onKeyDown={onMenuKey}
        >
          {languages.map((language) => (
            <a
              key={language.code}
              role="menuitemradio"
              hrefLang={language.code}
              href={
                detail
                  ? caseUrl(language.code, detail.project).pathname
                  : localLanguageUrl(language.code, new URL(window.location.href)).href
              }
              aria-checked={language.code === currentLanguage}
              tabIndex={-1}
              lang={language.code}
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
                if (currentLanguage === language.code) event.preventDefault()
                select(language.code)
              }}
            >
              {language.name}
              {language.code === currentLanguage && <Check size={16} aria-hidden="true" />}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
