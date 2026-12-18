export const navigationItems = [
  { href: '#home', labelKey: 'home' },
  { href: '#projects', labelKey: 'projects' },
  { href: '#work', labelKey: 'work' },
  { href: '#services', labelKey: 'services' },
  { href: '#principles', labelKey: 'workflow' },
  { href: '#stack', labelKey: 'stack' },
  { href: '#about', labelKey: 'about' },
  { href: '#faq', labelKey: 'faq' },
  { href: '#contact', labelKey: 'contact' },
] as const

export type NavigationTarget = (typeof navigationItems)[number]['href']

export function isNavigationTarget(value: string): value is NavigationTarget {
  return navigationItems.some((item) => item.href === value)
}
