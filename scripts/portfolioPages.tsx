import ProjectCase from '../src/features/projects/ProjectCase.tsx'
import {
  casePages,
  findCase,
  projects,
  caseUrl,
  robotsDirective,
  type Project,
} from '../src/features/projects/catalog.ts'
import ProfileDocument from './ProfileDocument.tsx'
import { renderToStaticMarkup } from 'react-dom/server'
import type { Plugin } from 'vite'
import { content } from '../src/i18n/content.ts'
import { languages, defaultLanguage } from '../src/i18n/languages.ts'
import { languageUrl, pathLanguage, profile, siteUrl } from '../src/i18n/profile.ts'
import { seoContent } from '../src/i18n/seo.ts'
import type { LanguageCode } from '../src/shared/types.ts'
import { brandMark } from '../src/shared/brand/mark.ts'

// Keep the entrance outside the React root so it can paint while the bundle loads.
const loader = renderToStaticMarkup(
  <div id="brand-loader" aria-hidden="true">
    <svg focusable="false" viewBox="-500 -500 1000 1000">
      <g className="brand-zoom">
        <g className="brand-shape">
          {/* The cutout and its fill share one transform and never need a full-screen SVG mask. */}
          <path
            className="brand-window"
            d={`M-4000 -4000H4000V4000H-4000Z ${brandMark}`}
            fill="currentColor"
            fillRule="evenodd"
          />
          <path className="brand-flash" d={brandMark} />
        </g>
      </g>
    </svg>
  </div>,
)

const alternates: { lang: LanguageCode | 'x-default'; href: string }[] = [
  ...languages.map(({ code }) => ({ lang: code, href: languageUrl(code).href })),
  { lang: 'x-default', href: languageUrl(defaultLanguage).href },
]

function profileHead(language: LanguageCode) {
  const { title, description, shareTitle, shareDescription, locale } = seoContent[language]
  const url = languageUrl(language).href
  const image = new URL('daniel-silva-andes.jpg', siteUrl).href
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': url + '#profile',
    url,
    inLanguage: language,
    name: title,
    description,
    isPartOf: {
      '@type': 'WebSite',
      '@id': siteUrl.href + '#website',
      name: profile.name,
      url: siteUrl.href,
      inLanguage: languages.map(({ code }) => code),
    },
    primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
    mainEntity: {
      '@type': 'Person',
      '@id': siteUrl.href + '#person',
      name: profile.name,
      alternateName: profile.fullName,
      url: siteUrl.href,
      jobTitle: profile.role,
      email: profile.email,
      description,
      knowsLanguage: languages.map(({ code }) => code),
      homeLocation: { '@type': 'Country', name: 'Chile' },
      knowsAbout: content[language].stack.groups.flatMap((group) => group.items),
      sameAs: [profile.linkedIn, profile.github],
    },
  }
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robotsDirective()} />
      <meta name="author" content={profile.fullName} />
      <link rel="canonical" href={url} />
      {alternates.map(({ lang, href }) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={href} />
      ))}
      <meta property="og:type" content="profile" />
      <meta property="og:site_name" content={profile.name} />
      <meta property="og:title" content={shareTitle} />
      <meta property="og:description" content={shareDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={locale} />
      {languages
        .filter((item) => item.code !== language)
        .map(({ code }) => (
          <meta key={code} property="og:locale:alternate" content={seoContent[code].locale} />
        ))}
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={profile.name + ' · ' + profile.role} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={shareTitle} />
      <meta name="twitter:description" content={shareDescription} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={profile.name + ' · ' + profile.role} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
      />
    </>,
  )
}

export function renderPage(template: string, language: LanguageCode) {
  return template
    .replace('<!--brand-loader-->', loader)
    .replace('<html lang="es">', `<html lang="${language}">`)
    .replace('<!--profile-head-->', () => profileHead(language))
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + renderToStaticMarkup(<ProfileDocument language={language} />) + '</div>',
    )
}

export function renderCase(template: string, language: LanguageCode, project: Project) {
  const copy = content[language]
  const title = project.name + ' · ' + profile.name
  const url = caseUrl(language, project).href
  const description = copy.projects[project.id]
  const image = new URL('projects/' + project.image + '.jpg', siteUrl).href
  const head = renderToStaticMarkup(
    <>
      <meta name="robots" content={robotsDirective(project)} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {alternates.map(({ lang }) => (
        <link
          key={lang}
          rel="alternate"
          hrefLang={lang}
          href={caseUrl(lang === 'x-default' ? defaultLanguage : lang, project).href}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: title,
            description,
            inLanguage: language,
            url,
            author: {
              '@type': 'Person',
              '@id': siteUrl.href + '#person',
              name: profile.name,
              url: languageUrl(language).href,
            },
            image,
            articleBody: [...copy.cases[project.id], copy.caseDetails[project.id].decision].join(' '),
          }).replace(/</g, '\\u003c'),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:title" content={title} />
      <meta property="og:url" content={url} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1280" />
      <meta property="og:image:height" content="800" />
      <meta property="og:image:alt" content={project.name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={project.name} />
    </>,
  )
  return template
    .replace('<html lang="es">', '<html lang="' + language + '">')
    .replace('<!--brand-loader-->', loader)
    .replace('<!--profile-head-->', () => head)
    .replace(
      '<div id="root"></div>',
      () =>
        '<div id="root">' +
        renderToStaticMarkup(<ProjectCase language={language} project={project} />) +
        '</div>',
    )
}

// Update only when the corresponding content or search metadata changes significantly.
const lastModified = {
  profile: '2026-12-18',
  legado: '2026-12-17',
}

function sitemap() {
  const records = [undefined, ...projects.filter((project) => project.indexable)].flatMap((project) => {
    const suffix = project ? 'projects/' + project.id + '/' : ''
    const links = alternates.map(
      ({ lang, href }) =>
        '    <xhtml:link rel="alternate" hreflang="' + lang + '" href="' + href + suffix + '"/>',
    )
    return languages.flatMap(({ code }) => [
      '  <url>',
      '    <loc>' + languageUrl(code).href + suffix + '</loc>',
      '    <lastmod>' + lastModified[project?.id ?? 'profile'] + '</lastmod>',
      ...links,
      '  </url>',
    ])
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...records,
    '</urlset>',
    '',
  ].join('\n')
}

export function discoveryFiles() {
  return {
    'sitemap.xml': sitemap(),
    'robots.txt': [
      'User-agent: *',
      'Allow: /',
      '',
      'Sitemap: ' + new URL('sitemap.xml', siteUrl).href,
      '',
    ].join('\n'),
    'llms.txt': [
      '# ' + profile.name + ' — ' + profile.role,
      '',
      '> ' + profile.fullName + ' · Chile',
      '',
      '## Portfolio',
      '',
      ...languages.map(
        ({ code, name }) =>
          '- [' + name + '](' + languageUrl(code).href + '): ' + seoContent[code].description,
      ),
      '',
      '## Projects',
      ...casePages
        .filter(({ project }) => project.indexable)
        .map(
          ({ project, language }) =>
            '- [' + project.name + ' (' + language + ')](' + caseUrl(language, project).href + ')',
        ),
      '',
      '## Profiles',
      '',
      '- [LinkedIn](' + profile.linkedIn + ')',
      '- [GitHub](' + profile.github + ')',
      '',
    ].join('\n'),
  }
}

export function portfolioPages(): Plugin {
  const files = discoveryFiles()
  return {
    name: 'portfolio-static-pages',
    enforce: 'post',
    configureServer(server) {
      for (const [fileName, source] of Object.entries(files)) {
        server.middlewares.use(siteUrl.pathname + fileName, (_req, res) => {
          const type = fileName.endsWith('.xml') ? 'application/xml' : 'text/plain'
          res.setHeader('Content-Type', type + '; charset=utf-8')
          res.end(source)
        })
      }
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        if (!context.server) return html
        const pathname = new URL(context.originalUrl ?? context.path, siteUrl).pathname
        const detail = findCase(pathname)
        if (detail) return renderCase(html, detail.language, detail.project)
        return renderPage(html, pathLanguage(pathname) ?? defaultLanguage)
      },
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const entry = bundle['index.html']
        if (entry?.type !== 'asset' || typeof entry.source !== 'string')
          throw new Error('Missing portfolio HTML template')
        // Start fetching the interactive bundle before the entry module executes.
        const mount = Object.values(bundle).find(
          (item) => item.type === 'chunk' && item.facadeModuleId?.endsWith('/app/mount.tsx'),
        )
        if (mount?.type !== 'chunk') throw new Error('Missing portfolio mount bundle')
        // Fetch app styles early, but let the brand animation paint independently.
        // A regular stylesheet before the profile also styles the no-script fallback.
        const styles = Array.from(mount.viteMetadata?.importedCss ?? [], (file) => siteUrl.pathname + file)
        const preloads = styles.map((url) => `<link rel="preload" as="style" href="${url}">`).join('')
        const sheets = styles.map((url) => `<link rel="stylesheet" href="${url}">`).join('')
        const template = entry.source
          .replace(
            '</head>',
            `${preloads}<link rel="modulepreload" href="${siteUrl.pathname}${mount.fileName}"></head>`,
          )
          .replace('<!--brand-loader-->', `<!--brand-loader-->${sheets}`)
        if (!template.includes('<!--profile-head-->') || !template.includes('<div id="root"></div>')) {
          throw new Error('Missing static profile insertion point in index.html')
        }
        for (const { path, project, language } of casePages) {
          this.emitFile({
            type: 'asset',
            fileName: path.slice(1) + 'index.html',
            source: renderCase(template, language, project),
          })
        }
        entry.source = renderPage(template, defaultLanguage)
        for (const { code } of languages) {
          this.emitFile({ type: 'asset', fileName: code + '/index.html', source: renderPage(template, code) })
        }
        for (const [fileName, source] of Object.entries(files)) {
          this.emitFile({ type: 'asset', fileName, source })
        }
      },
    },
  }
}
