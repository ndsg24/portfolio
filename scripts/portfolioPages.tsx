import ProfileDocument from './ProfileDocument'
import { renderToStaticMarkup } from 'react-dom/server'
import type { Plugin } from 'vite'
import { content } from '../src/i18n/content'
import { languages, defaultLanguage } from '../src/i18n/languages'
import { languageUrl, pathLanguage, profile, siteUrl } from '../src/i18n/profile'
import { seoContent } from '../src/i18n/seo'
import type { LanguageCode } from '../src/shared/types'

function profileHead(language: LanguageCode) {
  const { title, description, shareTitle, shareDescription, locale } = seoContent[language]
  const url = languageUrl(language).href
  const image = new URL('daniel-silva-social.jpg', siteUrl).href
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': url + '#profile',
    url, inLanguage: language, name: title, description,
    mainEntity: {
      '@type': 'Person', '@id': siteUrl.href + '#person',
      name: profile.name, alternateName: profile.fullName,
      url: siteUrl.href, jobTitle: profile.role,
      homeLocation: { '@type': 'Country', name: 'Chile' },
      knowsLanguage: ['es', 'pt', 'en'],
      knowsAbout: content[language].stack.groups.flatMap(group => group.items),
      sameAs: [profile.linkedIn, profile.github],
    },
  }
  return renderToStaticMarkup(<>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="author" content={profile.fullName} />
    <link rel="canonical" href={url} />
    {languages.map(({ code }) => <link key={code} rel="alternate" hrefLang={code} href={languageUrl(code).href} />)}
    <link rel="alternate" hrefLang="x-default" href={languageUrl(defaultLanguage).href} />
    <meta property="og:type" content="profile" />
    <meta property="og:site_name" content={profile.name} />
    <meta property="og:title" content={shareTitle} />
    <meta property="og:description" content={shareDescription} />
    <meta property="og:url" content={url} />
    <meta property="og:locale" content={locale} />
    {languages.filter(item => item.code !== language).map(({ code }) =>
      <meta key={code} property="og:locale:alternate" content={seoContent[code].locale} />)}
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
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  </>)
}

function renderPage(template: string, language: LanguageCode) {
  return template.replace('<html lang="es">', `<html lang="${language}">`)
    .replace('<!--profile-head-->', () => profileHead(language))
    .replace('<div id="root"></div>', () => '<div id="root">' + renderToStaticMarkup(<ProfileDocument language={language} />) + '</div>')
}

function sitemap() {
  const entries = languages.map(({ code }) => '  <url><loc>' + languageUrl(code).href + '</loc></url>')
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join('\n')
}

export function portfolioPages(): Plugin {
  return {
    name: 'portfolio-static-pages',
    enforce: 'post',
    configureServer(server) {
      server.middlewares.use(siteUrl.pathname + 'sitemap.xml', (_req, res) => {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8')
        res.end(sitemap())
      })
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        if (!context.server) return html
        const pathname = new URL(context.originalUrl ?? context.path, siteUrl).pathname
        return renderPage(html, pathLanguage(pathname) ?? defaultLanguage)
      },
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const entry = bundle['index.html']
        if (entry?.type !== 'asset' || typeof entry.source !== 'string') throw new Error('Missing portfolio HTML template')
        const template = entry.source
        if (!template.includes('<!--profile-head-->') || !template.includes('<div id="root"></div>')) {
          throw new Error('Missing static profile insertion point in index.html')
        }
        entry.source = renderPage(template, defaultLanguage)
        for (const { code } of languages) {
          this.emitFile({ type: 'asset', fileName: code + '/index.html', source: renderPage(template, code) })
        }
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() })
      },
    },
  }
}
