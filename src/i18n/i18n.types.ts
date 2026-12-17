import type { Role } from "../features/experience/experience.types";
import type { WorkflowStep } from "../features/principles/principles.types";
import type { StackGroup, StackGroupId } from "../features/stack/stack.types";
import type { Project } from "../features/projects/catalog";

export type TranslationResource = {
  projects: Record<Project["id"] | Project["action"] | "pause" | "play", string>;
  contact: {
    cta: string;
    languages: string;
    languagesLabel: string;
    text: string;
    title: string;
  };
  footer: {
    backToTop: string;
    copyright: string;
    meta: string;
  };
  hero: {
    ctaPrimary: string;
    ctaSecondary: string;
    title: string;
    statement: string;
  };
  nav: {
    contact: string;
    home: string;
    menuClose: string;
    menuOpen: string;
    languageSelector: string;
    mobileNavigation: string;
    primaryNavigation: string;
    skipContent: string;
    themeSelector: string;
    themeDark: string;
    themeLight: string;
    workflow: string;
    principles: string;
    sectionNavigation: string;
    stack: string;
    work: string;
    projects: string;
  };
  principles: {
    cta: string;
    items: WorkflowStep[];
    title: string;
  };
  roles: Role[];
  stack: {
    groups: StackGroup[];
    previousLayer: string;
    nextLayer: string;
    stages: Record<StackGroupId, string>;
    pauseTour: string;
    playTour: string;
    toolsLabel: string;
    areaLabel: string;
    title: string;
  };
  work: {
    client: string;
    previous: string;
    latest: string;
    next: string;
    role: string;
    title: string;
  };
};
