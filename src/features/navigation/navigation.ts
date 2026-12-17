export const navigationItems = [
  { href: '#home', labelKey: 'nav.home' },
  { href: '#projects', labelKey: 'nav.projects' },
  { href: '#work', labelKey: 'nav.work' },
  { href: '#services', labelKey: 'nav.services' },
  { href: '#principles', labelKey: 'nav.workflow' },
  { href: '#stack', labelKey: 'nav.stack' },
  { href: '#about', labelKey: 'nav.about' },
  { href: '#faq', labelKey: 'nav.faq' },
  { href: '#contact', labelKey: 'nav.contact' },
] as const

export type NavigationTarget = (typeof navigationItems)[number]['href']

export function isNavigationTarget(value: string): value is NavigationTarget {
  return navigationItems.some((item) => item.href === value)
}
