import type { Role } from '../features/experience/experience.types'
import type { WorkflowStep } from '../features/principles/principles.types'
import type { StackGroup, StackGroupId } from '../features/stack/stack.types'
import type { Project } from '../features/projects/catalog'
import type { ThemeCode } from '../shared/types'

export type TranslationResource = {
  services: {
    contact: string
    title: string
    previous: string
    next: string
    offers: {
      id: 'web' | 'custom' | 'integration' | 'consulting'
      name: string
      goal: string
      description: string
      example: string
    }[]
  }
  faq: {
    title: string
    questions: [string, string][]
  }
  about: { brands: string; lead: string; bio: string; approach: Record<ThemeCode, string> }
  caseDetails: Record<Project['id'], { kind: string; decision: string; steps: [string, string, string] }>
  cases: {
    overview: string
    expand: string
    collapse: string
    desktop: string
    mobile: string
    previousPanel: string
    nextPanel: string
    close: string
    decision: string
    journey: string
    next: string
  } & Record<Project['id'], [string, string]> & {
      read: string
      challenge: string
      solution: string
    }
  projects: Record<Project['id'] | Project['action'] | 'pause' | 'play', string>
  contact: {
    cv: string
    copy: string
    copied: string
    manual: string
    pitch: string
    cta: string
    languages: string
    languagesLabel: string
    text: string
    title: string
  }
  footer: {
    backToTop: string
    copyright: string
    meta: string
  }
  hero: { years: string; ctaPrimary: string; ctaSecondary: string; title: string; statement: string }
  nav: {
    faq: string
    services: string
    about: string
    contact: string
    home: string
    menuClose: string
    menuOpen: string
    languageSelector: string
    mobileNavigation: string
    primaryNavigation: string
    skipContent: string
    themeSelector: string
    themeDark: string
    themeLight: string
    workflow: string
    principles: string
    sectionNavigation: string
    stack: string
    work: string
    projects: string
  }
  principles: {
    cta: string
    items: WorkflowStep[]
    title: string
  }
  roles: Role[]
  stack: {
    groups: StackGroup[]
    previousLayer: string
    nextLayer: string
    stages: Record<StackGroupId, string>
    pauseTour: string
    playTour: string
    toolsLabel: string
    areaLabel: string
    title: string
  }
  work: {
    client: string
    previous: string
    latest: string
    next: string
    role: string
    title: string
  }
}
