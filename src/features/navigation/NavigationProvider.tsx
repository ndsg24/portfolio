import { type PropsWithChildren, useMemo } from "react";
import { NavigationContext } from "./NavigationContext";
import { useActiveSectionState } from "./useActiveSection";
import { useSectionScroll } from "./useSectionScroll";
import { useInitialHashNavigation } from "./useInitialHashNavigation";

export default function NavigationProvider({ children }: PropsWithChildren) {
  const [activeSection, setActiveSection] = useActiveSectionState();
  useInitialHashNavigation(setActiveSection);
  useSectionScroll();
  const value = useMemo(
    () => ({ activeSection }),
    [activeSection],
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}
