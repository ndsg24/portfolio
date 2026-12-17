import type { TranslationResource } from '../../src/i18n/i18n.types'
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { discoveryFiles, renderPage } from '../../scripts/portfolioPages'
import { content } from '../../src/i18n/content'
import { isLanguageCode } from '../../src/i18n/languages'
import { languageUrl, localLanguageUrl, pathLanguage } from '../../src/i18n/profile'
import { navigationItems } from '../../src/features/navigation/navigation'
import { stackLayerOrder } from '../../src/features/stack/stack.types'

const codes = ['es', 'en', 'pt'] as const
const template = readFileSync('index.html', 'utf8')

it.each(codes)('recognizes only supported paths for %s', (code) => {
  expect(isLanguageCode(code)).toBe(true)
  for (const suffix of ['', '/', '/index.html']) expect(pathLanguage('/' + code + suffix)).toBe(code)
  expect(languageUrl(code).href).toBe('https://danisilva.dev/' + code + '/')
})

it.each(['/esindex.html', '/es//', '/en/index.html/', '/es/nested', '/fr/', 'en', '//pt', '/EN/'])(
  'rejects %s',
  (path) => {
    expect(pathLanguage(path)).toBeNull()
  },
)

it('keeps the host, tracking parameters and deep link when changing language', () => {
  const input = new URL('https://localhost:5173/es/?lang=es&ref=client&lang=pt#kti-apps')
  expect(localLanguageUrl('en', input).href).toBe('https://localhost:5173/en/?ref=client#kti-apps')
  expect(input.searchParams.getAll('lang')).toEqual(['es', 'pt'])
})

it.each(codes)('builds unique share metadata and structured data in %s', (code) => {
  const doc = new DOMParser().parseFromString(renderPage(template, code), 'text/html')
  expect(doc.documentElement.lang).toBe(code)
  expect(doc.querySelectorAll('meta[property="og:image:alt"]')).toHaveLength(1)
  expect(doc.querySelector('link[rel=canonical]')?.getAttribute('href')).toBe(languageUrl(code).href)
  const json: unknown = JSON.parse(
    doc.querySelector('script[type="application/ld+json"]')?.textContent ?? 'null',
  )
  expect(json).toMatchObject({
    '@type': 'ProfilePage',
    inLanguage: code,
    mainEntity: { name: 'Daniel Silva' },
  })
  expect(json).toHaveProperty('mainEntity.knowsAbout', expect.arrayContaining(['React', 'NestJS']))
})

it.each(codes)('keeps anchors, roles, principles and stack accessible without scripts in %s', (code) => {
  const doc = new DOMParser().parseFromString(renderPage(template, code), 'text/html')
  const ids = Array.from(doc.querySelectorAll('[id]'), (el) => el.id)
  expect(new Set(ids).size).toBe(ids.length)
  for (const { href } of navigationItems) expect(doc.querySelector(href)).not.toBeNull()
  const copy: TranslationResource = content[code]
  expect(doc.querySelector('#home mark')?.textContent).toBeTruthy()
  expect(doc.querySelectorAll('#principles li')).toHaveLength(copy.principles.items.length)
  expect(doc.querySelector('#contact a')?.getAttribute('href')).toMatch(/^https:\/\/www.linkedin.com\//)
  const stages = copy.roles.flatMap((role) => role.stages)
  expect(stages.map((stage) => stage.id)).toEqual(
    content.es.roles.flatMap((role) => role.stages.map((stage) => stage.id)),
  )
  for (const stage of stages) {
    expect(stage.contributions.length).toBeGreaterThan(0)
    for (const line of stage.contributions) expect(doc.getElementById(stage.id)?.textContent).toContain(line)
  }
  expect(copy.stack.groups.map((group) => group.id).sort()).toEqual([...stackLayerOrder].sort())
  for (const group of copy.stack.groups)
    for (const item of group.items) expect(doc.querySelector('#stack')?.textContent).toContain(item)
})

it('publishes all translations in crawler discovery files', () => {
  const files = discoveryFiles()
  expect(files['robots.txt']).toContain('Sitemap: https://danisilva.dev/sitemap.xml')
  const xml = new DOMParser().parseFromString(files['sitemap.xml'], 'application/xml')
  expect(xml.querySelectorAll('url')).toHaveLength(3)
  for (const code of codes) {
    const href = languageUrl(code).href
    expect(files['llms.txt']).toContain('(' + href + ')')
    expect(xml.querySelectorAll('[hreflang="' + code + '"][href="' + href + '"]')).toHaveLength(3)
  }
})
