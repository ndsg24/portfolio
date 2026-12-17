import { type RefObject, useCallback, useLayoutEffect, useState } from 'react'

type MobileMenuOptions = {
  menuRef: RefObject<HTMLDivElement | null>
  triggerRef: RefObject<HTMLButtonElement | null>
}

const focusableSelector = 'a[href], button:not([disabled]), input:checked, [tabindex]:not([tabindex="-1"])'

export function useMobileMenu({ menuRef, triggerRef }: MobileMenuOptions) {
  const [isOpen, setIsOpen] = useState(false)
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((current) => !current), [])

  useLayoutEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    const desktop = window.matchMedia('(min-width: 1211px)')
    const closeOnDesktop = () => {
      if (desktop.matches) close()
    }
    const menu = menuRef.current
    const trigger = triggerRef.current
    const restoreFocus = () => {
      if (
        !desktop.matches &&
        (menu?.contains(document.activeElement) || document.activeElement === document.body)
      ) {
        trigger?.focus({ preventScroll: true })
      }
    }
    const closeOnHistoryChange = () => {
      restoreFocus()
      close()
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        trigger?.focus({ preventScroll: true })
        close()
        return
      }

      if (event.key !== 'Tab' || !menuRef.current) return

      const menuFocusable = Array.from(menuRef.current.querySelectorAll<HTMLElement>(focusableSelector))
      const focusable = trigger ? [trigger, ...menuFocusable] : menuFocusable

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const background = document.querySelectorAll<HTMLElement>(
      '.case-close:not([inert]), .skip-link:not([inert]), .section-rail:not([inert]), .brand:not([inert]), main:not([inert])',
    )
    background.forEach((element) => {
      element.inert = true
    })
    document.body.style.overflow = 'hidden'
    desktop.addEventListener('change', closeOnDesktop)
    window.addEventListener('popstate', closeOnHistoryChange)
    window.addEventListener('keydown', handleKeyDown)
    const focusFrame = window.requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>(focusableSelector)?.focus()
    })

    return () => {
      background.forEach((element) => {
        element.inert = false
      })
      window.cancelAnimationFrame(focusFrame)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', closeOnDesktop)
      window.removeEventListener('popstate', closeOnHistoryChange)
      restoreFocus()
    }
  }, [close, isOpen, menuRef, triggerRef])

  return { close, isOpen, toggle }
}
