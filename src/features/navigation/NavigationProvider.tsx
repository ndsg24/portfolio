import { type PropsWithChildren, useMemo } from 'react'
import { NavigationContext } from './NavigationContext'
import { useActiveSectionState } from './useActiveSection'
import { useSectionScroll } from './useSectionScroll'
import { useInitialHashNavigation } from './useInitialHashNavigation'
import './SectionCut.css'

export default function NavigationProvider({
  children,
  caseOpen = false,
}: PropsWithChildren<{ caseOpen?: boolean }>) {
  const [activeSection, setActiveSection] = useActiveSectionState()
  useInitialHashNavigation(setActiveSection)
  useSectionScroll(caseOpen)
  const value = useMemo(() => ({ activeSection }), [activeSection])

  return (
    <NavigationContext.Provider value={value}>
      <div className="section-cut" aria-hidden="true" />
      {children}
    </NavigationContext.Provider>
  )
}
