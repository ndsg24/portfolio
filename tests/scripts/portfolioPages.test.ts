import type { TranslationResource } from '../../src/i18n/i18n.types'
import { readFileSync } from 'node:fs'
import { expect, it } from '@jest/globals'
import { discoveryFiles, renderCase, renderPage } from '../../scripts/portfolioPages'
import { casePages, caseUrl, findCase } from '../../src/features/projects/catalog'
import { content } from '../../src/i18n/content'
import { languageUrl } from '../../src/i18n/profile'
import { navigationItems } from '../../src/features/navigation/navigation'
import { stackLayerOrder } from '../../src/features/stack/stack.types'

const codes = ['es', 'en', 'pt'] as const
const template = readFileSync('index.html', 'utf8')

it.each(codes)('Should build unique share metadata and structured data in %s', (code) => {
  const doc = new DOMParser().parseFromString(renderPage(template, code), 'text/html')
  expect(doc.documentElement.lang).toBe(code)
  const card = 'https://danisilva.dev/daniel-silva-andes.jpg'
  expect(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(card)
  expect(doc.querySelector('meta[name="twitter:image"]')?.getAttribute('content')).toBe(card)
  expect(doc.querySelectorAll('meta[property="og:image:alt"]')).toHaveLength(1)
  expect(doc.querySelector('link[rel=canonical]')?.getAttribute('href')).toBe(languageUrl(code).href)
  const json: unknown = JSON.parse(
    doc.querySelector('script[type="application/ld+json"]')?.textContent ?? 'null',
  )
  expect(json).toMatchObject({
    '@type': 'ProfilePage',
    primaryImageOfPage: { url: card, width: 1200, height: 630 },
    inLanguage: code,
    mainEntity: { name: 'Daniel Silva' },
  })
  expect(json).toHaveProperty('mainEntity.knowsAbout', expect.arrayContaining(['React', 'NestJS']))
})

it.each(codes)(
  'Should keep anchors, roles, principles and stack accessible without scripts in %s',
  (code) => {
    const doc = new DOMParser().parseFromString(renderPage(template, code), 'text/html')
    const ids = Array.from(doc.querySelectorAll('[id]'), (el) => el.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const { href } of navigationItems) expect(doc.querySelector(href)).not.toBeNull()
    for (const link of doc.querySelectorAll('#about a[href^="#"]')) {
      expect(ids).toContain(link.getAttribute('href')?.slice(1))
    }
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
      for (const line of stage.contributions)
        expect(doc.getElementById(stage.id)?.textContent).toContain(line)
    }
    expect(copy.stack.groups.map((group) => group.id).sort()).toEqual([...stackLayerOrder].sort())
    for (const group of copy.stack.groups)
      for (const item of group.items) expect(doc.querySelector('#stack')?.textContent).toContain(item)
  },
)

it('Should publish only indexable translations in crawler discovery files', () => {
  const files = discoveryFiles()
  expect(files['robots.txt']).toContain('Sitemap: https://danisilva.dev/sitemap.xml')
  const xml = new DOMParser().parseFromString(files['sitemap.xml'], 'application/xml')
  expect(xml.querySelectorAll('url')).toHaveLength(6)
  for (const file of [files['sitemap.xml'], files['llms.txt']]) {
    expect(file).not.toContain('conceoutlet')
    for (const code of codes) expect(file).toContain(languageUrl(code).href + 'projects/legado/')
  }
  for (const entry of xml.querySelectorAll('url')) {
    const date = entry.querySelector('lastmod')?.textContent
    expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(Date.parse(date ?? '')).toBeLessThanOrEqual(Date.now())
  }
  for (const code of codes) {
    const href = languageUrl(code).href
    expect(files['llms.txt']).toContain('(' + href + ')')
    expect(xml.querySelectorAll('[hreflang="' + code + '"][href="' + href + '"]')).toHaveLength(3)
  }
})

it.each(casePages)('Should render the localized project at $path', ({ language, project, path }) => {
  expect(findCase(path + 'index.html')?.project).toBe(project)
  const doc = new DOMParser().parseFromString(renderCase(template, language, project), 'text/html')
  expect(doc.documentElement.lang).toBe(language)
  const robots = doc.querySelectorAll('meta[name="robots"]')
  expect(robots).toHaveLength(1)
  expect(robots[0]?.getAttribute('content')).toBe(
    project.id === 'conceoutlet' ? 'noindex, follow' : 'index, follow, max-image-preview:large',
  )
  const card = 'https://danisilva.dev/projects/' + project.image + '.jpg'
  expect(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(card)
  expect(doc.querySelector('meta[name="twitter:image"]')?.getAttribute('content')).toBe(card)
  expect(doc.querySelector('.case-preview img')?.getAttribute('srcset')).toContain('-768.webp 768w')
  expect(doc.querySelector('h1')?.textContent).toBe(project.name)
  expect(doc.querySelector('link[rel=canonical]')?.getAttribute('href')).toBe(caseUrl(language, project).href)
  expect(doc.querySelector('.project-action')?.getAttribute('href')).toBe(project.url)
  expect(doc.body.textContent).toContain(content[language].cases[project.id][1])
  for (const code of codes)
    expect(doc.querySelector('link[hreflang=' + code + ']')?.getAttribute('href')).toBe(
      caseUrl(code, project).href,
    )
})
