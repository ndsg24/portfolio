import { createContext } from "react";
import type { NavigationTarget } from "./navigation";

type NavigationContextValue = {
  activeSection: NavigationTarget;
};

export const NavigationContext = createContext<NavigationContextValue | null>(null);
