import { expect, test } from '@playwright/test'
import headers from '../../scripts/securityHeaders.json' with { type: 'json' }
import { languages } from '../../src/i18n/languages'
import { languageUrl, profile } from '../../src/i18n/profile'

test('Should list only canonical translations with reciprocal links', async ({ page }) => {
  await page.goto('/sitemap.xml')
  const records = await page.evaluate(() =>
    Array.from(
      document.getElementsByTagNameNS('http://www.sitemaps.org/schemas/sitemap/0.9', 'url'),
      (entry) => ({
        url: entry.querySelector('loc')?.textContent,
        links: Array.from(entry.getElementsByTagNameNS('http://www.w3.org/1999/xhtml', 'link'), (link) => [
          link.getAttribute('hreflang'),
          link.getAttribute('href'),
        ]),
      }),
    ),
  )
  expect(records).toHaveLength(6)
  for (const suffix of ['', 'projects/legado/']) {
    const translations = languages.map(({ code }) => [code, languageUrl(code).href + suffix])
    for (const [, url] of translations) {
      expect(records.find((record) => record.url === url)?.links).toEqual([
        ...translations,
        ['x-default', languageUrl('es').href + suffix],
      ])
    }
  }
})

test.describe('initial HTML without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('Should serve Spanish metadata and a crawlable square favicon at the root', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('lang', 'es')
    for (const selector of ['link[rel=canonical]', 'link[hreflang=x-default]']) {
      await expect(page.locator(selector)).toHaveAttribute('href', languageUrl('es').href)
    }
    const icon = page.locator('link[rel=icon][type="image/png"]')
    await expect(icon).toHaveAttribute('sizes', '180x180')
    await expect(icon).toHaveAttribute('href', '/apple-touch-icon.png')
    const response = await page.request.get('/apple-touch-icon.png')
    expect(response.headers()['content-type']).toContain('image/png')
    const png = await response.body()
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([180, 180])
  })
  for (const { code } of languages) {
    test(`Should render the static profile in ${code}`, async ({ page }) => {
      const url = languageUrl(code)
      const response = await page.goto(url.pathname)
      for (const [key, value] of Object.entries(headers)) expect(await response?.headerValue(key)).toBe(value)
      await expect(page.locator('html')).toHaveAttribute('lang', code)
      await expect(page.locator('h1')).toHaveText(profile.name)
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', url.href)
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', url.href)
      for (const { code: other } of languages) {
        await expect(page.locator('link[hreflang=' + other + ']')).toHaveAttribute(
          'href',
          languageUrl(other).href,
        )
      }
      const json: unknown = JSON.parse(
        (await page.locator('script[type="application/ld+json"]').textContent()) ?? 'null',
      )
      expect(json).toMatchObject({
        '@type': 'ProfilePage',
        inLanguage: code,
        url: url.href,
        mainEntity: { '@type': 'Person', name: profile.name, sameAs: [profile.linkedIn, profile.github] },
      })
      await expect(page.locator('#work')).toContainText('NestJS')
      const links = page.locator('#projects article h3 a')
      await expect(links).toHaveCount(2)
      await expect(links.first()).toHaveAttribute('href', 'https://ndsg24.github.io/legado-banqueteria/')
      await expect(links.last()).toHaveAttribute(
        'href',
        'https://ndsg24.github.io/conceoutlet/designs/modern/',
      )
      await expect(page.locator('#stack')).toContainText('React')
      const companies = page.locator('#about nav')
      await expect(companies.getByRole('link')).toHaveCount(5)
      expect(await companies.evaluate((row) => row.scrollWidth <= row.clientWidth)).toBe(true)
      await expect(page.locator('#contact a').first()).toHaveAttribute('href', profile.linkedIn)
    })
  }
})

test('Should support localized navigation, theme and lazy modules under CSP', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto('/?lang=es')
  await expect(page.locator('#home canvas')).toHaveAttribute('data-effect', 'grainient')
  await page.locator('.language-current:visible').first().click()
  await page.locator('a[lang=en]:visible').first().click()
  await expect(page).toHaveURL(/\/en\//)
  await page.getByRole('radio').first().click()
  await page.goto('/pt/#stack')
  await expect(page.locator('.stack-layout')).toBeVisible()
  await expect(page.locator('.contact-primary')).toHaveAttribute('href', profile.linkedIn)
  expect(errors).toEqual([])
})

test('Should keep Spanish as the default after an English visit', async ({ page }) => {
  await page.goto('/en/')
  await expect(page.locator('.site-shell')).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', languageUrl('en').href)
  await page.evaluate(() => localStorage.setItem('language', 'en'))
  await page.goto('/?ref=search#contact')
  await expect(page).toHaveURL(/\/es\/\?ref=search#contact$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
})

test('Should reject external redirects from invalid preferences', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('Unavailable')
      },
    })
  })
  await page.goto('/?lang=invalid#unknown')
  await expect(page.locator('.site-shell')).toBeVisible()
  await expect(page).toHaveURL('http://127.0.0.1:4173/es/#unknown')
})

test('Should reload contact without flashing the static page, another theme or other sections', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference', colorScheme: 'light' })
  await page.goto('/es/')
  await expect(page.locator('.hero-work')).toBeInViewport()
  // Reproduce a reload after the URL updates but before the scroll reaches its target.
  await page.evaluate(() => history.replaceState(null, '', '#contact'))
  await page.addInitScript(() => {
    localStorage.setItem('portfolio-theme-v2', 'dark')
    let frames = 0
    const sample = () => {
      if (document.querySelector('.profile-document')?.getClientRects().length) {
        performance.mark('static-flash')
      }
      if (document.querySelector('.site-shell')) {
        const contact = document.querySelector('#contact')
        if (
          !contact ||
          Math.abs(contact.getBoundingClientRect().top) > 1 ||
          !contact.querySelector('.contact-invitation') ||
          !document.querySelector('.section-rail a[href="#contact"][aria-current="location"]') ||
          document.documentElement.dataset.theme !== 'dark'
        ) {
          performance.mark('wrong-frame')
        }
        frames += 1
      }
      if (frames < 8) requestAnimationFrame(sample)
      else performance.mark('frames-checked')
    }
    requestAnimationFrame(sample)
  })
  await page.reload()
  await page.waitForFunction(() => performance.getEntriesByName('frames-checked').length > 0)
  const flashes = await page.evaluate(() =>
    performance
      .getEntriesByType('mark')
      .map(({ name }) => name)
      .filter((name) => name === 'static-flash' || name === 'wrong-frame'),
  )
  expect(flashes).toEqual([])
})

for (const colorScheme of ['dark', 'light'] as const) {
  test(`Should keep the ${colorScheme} contact background while the entry script loads`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    let initialBackground = ''
    await page.route('**/assets/index-*.js', async (route) => {
      // Inspect the document before React replaces the static profile.
      await page.waitForFunction(
        () => document.readyState === 'interactive' && document.styleSheets.length > 0,
        null,
        {
          polling: 20,
        },
      )
      initialBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundImage)
      await route.continue()
    })
    await page.goto('/es/#contact')
    expect(initialBackground).toContain('gradient(')
    await expect(page.locator('.contact-section')).toHaveCSS('background-image', initialBackground)
    await expect(page.locator('body')).toHaveCSS('background-image', 'none')
  })
}

test('Should hold the full mark before opening a synchronized window onto the page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      const loader = document.querySelector('#brand-loader[data-phase="revealing"]')
      if (!loader) return
      observer.disconnect()
      for (const animation of loader.getAnimations({ subtree: true })) animation.pause()
    })
    observer.observe(document, { subtree: true, attributes: true, attributeFilter: ['data-phase'] })
  })
  await page.goto('/es/')
  const loader = page.locator('#brand-loader')
  await expect(loader).toHaveAttribute('data-phase', 'revealing')
  const frames = await loader.evaluate((element) => {
    const animations = element.getAnimations({ subtree: true })
    const flash = element.querySelector('.brand-flash')
    const cutout = element.querySelector('.brand-window')
    if (!flash || !cutout) throw new Error('Missing brand window')
    return [0, 230, 540, 800].map((time) => {
      for (const animation of animations) animation.currentTime = time
      return {
        solid: getComputedStyle(flash).fillOpacity === '1',
        width: flash.getBoundingClientRect().width,
        aligned: flash.parentElement === cutout.parentElement && getComputedStyle(cutout).display !== 'none',
      }
    })
  })
  expect(frames[1]).toEqual(frames[0])
  expect(frames.map(({ solid }) => solid)).toEqual([true, true, false, false])
  expect(frames.every(({ aligned }) => aligned)).toBe(true)
  expect(frames[3]?.width).toBeGreaterThan(frames[2]?.width ?? Infinity)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(loader).toHaveCount(0)
})

test('Should open through the brand mark and cut between sections in both directions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    document.addEventListener('animationstart', (event) => {
      if (event.animationName === 'brand-exit') performance.mark('entrance')
      if (event.animationName === 'cut-sweep')
        performance.mark('cut-' + (document.documentElement.dataset.cut ?? 'unknown'))
    })
  })
  await page.goto('/es/#projects')
  await expect(page.locator('#projects')).toBeInViewport()
  await expect(page.locator('#brand-loader')).toHaveCount(0)
  await page.keyboard.press('PageUp')
  await expect(page.locator('#home')).toBeInViewport()
  await expect(page.locator('html')).not.toHaveAttribute('data-cut')
  await page.locator('.hero-proof').click()
  await expect(page.locator('#title-esmax-benefits')).toBeInViewport()
  await expect(page.locator('html')).not.toHaveAttribute('data-cut')
  await page.keyboard.press('PageDown')
  await expect(page).toHaveURL(/#itx-lead$/)
  await expect(page.locator('#work')).toBeInViewport()
  const motion = await page.evaluate(() =>
    performance
      .getEntriesByType('mark')
      .map(({ name }) => name)
      .filter((name) => name === 'entrance' || name.startsWith('cut-')),
  )
  expect(motion).toEqual(['entrance', 'cut-back', 'cut-forward'])
})

test('Should keep the section rail clickable between markers and activate focused destinations', async ({
  page,
}) => {
  await page.goto('/es/#home')
  const rail = page.locator('.section-rail')
  const links = rail.locator('a')
  await expect(links).toHaveCount(9)
  const gaps = await links.evaluateAll((items) => {
    const first = items[0]?.getBoundingClientRect()
    const last = items.at(-1)?.getBoundingClientRect()
    if (!first || !last) throw new Error('Missing section links')
    const x = first.left + first.width / 2
    let missed = 0
    for (let y = first.top; y < last.bottom; y++) {
      if (!document.elementFromPoint(x, y)?.closest('.section-rail a')) missed++
    }
    return missed
  })
  expect(gaps).toBe(0)
  const first = links.first()
  await first.focus()
  await page.keyboard.press('End')
  await expect(links.last()).toBeFocused()
  await expect(first).toHaveAttribute('aria-current', 'location')
  await page.keyboard.press('Enter')
  await expect(links.last()).toHaveAttribute('aria-current', 'location')
  await expect(page.locator('#contact')).toBeInViewport()
  const pointer = rail.locator('.section-rail-line')
  await expect(pointer).toHaveAttribute('data-number', '09')
  expect(await pointer.evaluate((element) => getComputedStyle(element, '::before').content)).toBe('"09"')
  expect(await pointer.boundingBox()).toEqual(await links.last().boundingBox())
  await first.hover()
  await first.locator('.section-rail-label').click()
  await expect(first).toHaveAttribute('aria-current', 'location')
  await expect(pointer).toHaveAttribute('data-number', '01')
  expect(await pointer.boundingBox()).toEqual(await first.boundingBox())
})

test('Should filter accidental trackpad input and keep the arrow keys aligned with the section rail', async ({
  page,
}) => {
  await page.goto('/es/#home')
  await expect(page.locator('.hero-copy')).toBeVisible()
  const active = page.locator('.section-rail [aria-current="location"]')
  await page.mouse.move(320, 300)
  await page.mouse.wheel(0, 1)
  await page.mouse.wheel(0, 6)
  await page.evaluate(() => new Promise(requestAnimationFrame))
  await expect(page).toHaveURL(/#home$/)
  await page.mouse.wheel(0, 80)
  await expect(active).toHaveAttribute('href', '#projects')
  await page.keyboard.press('ArrowDown')
  await expect(active).toHaveAttribute('href', '#work')
  await page.keyboard.press('ArrowUp')
  await expect(active).toHaveAttribute('href', '#projects')
})

test('Should ignore extra wheel and keyboard input during a section cut in either direction', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/es/#home')
  await expect(page.locator('#brand-loader')).toHaveCount(0)
  await expect(page.locator('#home')).toBeInViewport()
  await page.mouse.move(320, 300)
  for (const [direction, target] of [
    [1, 'projects'],
    [-1, 'home'],
  ] as const) {
    await page.mouse.wheel(0, direction * 100)
    await expect(page).toHaveURL(new RegExp('#' + target + '$'))
    await page.mouse.wheel(0, direction * 100)
    await page.keyboard.press(direction > 0 ? 'PageDown' : 'PageUp')
    await expect(page.locator('html')).not.toHaveAttribute('data-cut')
    await expect(page.locator('#' + target)).toBeInViewport({ ratio: 1 })
  }
})

test('Should skip the loader and section cuts when reduced motion is preferred', async ({ page }) => {
  await page.goto('/es/')
  await expect(page.locator('#brand-loader')).toHaveCount(0)
  await page.locator('.hero-work').click()
  await expect(page.locator('#projects')).toBeInViewport()
  await expect(page.locator('html')).not.toHaveAttribute('data-cut')
})

test('Should reveal the static profile if the entry script cannot load', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.route('**/assets/index-*.js', (route) => route.abort())
  await page.goto('/es/#contact')
  await expect(page.locator('#brand-loader')).toBeHidden()
  await expect(page.locator('.profile-document')).toBeVisible()
})

test('Should restore the static document when the stack chunk fails', async ({ page }) => {
  await page.route('**/assets/StackSection-*.js', (route) => route.abort())
  await page.goto('/es/#stack')
  await expect(page.locator('html')).toHaveAttribute('data-theme', /light|dark/)
  await expect(page.locator('.profile-document #contact a').first()).toHaveAttribute('href', profile.linkedIn)
  await expect(page.locator('.profile-document')).toBeVisible()
})

test('Should preserve historical mobile language and section links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/?lang=pt#contact')
  await expect(page).toHaveURL(/\/pt\/#contact$/)
  await expect(page.locator('.contact-primary')).toBeInViewport()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
})

test('Should repeat the original trace and underline only while the cover is active', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/es/')
  const mark = page.locator('.hero-watermark')
  const monogram = mark.locator('.hero-monogram')
  const underline = mark.locator('.hero-underline')
  await expect(page.locator('.hero-copy')).toHaveAttribute('data-seen', 'true')
  await expect(page.locator('#brand-loader')).toHaveCount(0)
  await expect(monogram).toHaveCSS('animation-name', 'trace-monogram')
  await expect(underline).toHaveCSS('animation-name', 'slide-underline')
  for (const path of [monogram, underline]) {
    await expect(path).toHaveCSS('animation-duration', '6s')
    await expect(path).toHaveCSS('animation-iteration-count', 'infinite')
    await expect(path).toHaveCSS('animation-play-state', 'running')
  }
  const samples = await mark.evaluate((svg) => {
    const [shape, bar] = svg.querySelectorAll('path')
    if (!shape || !bar) throw new Error('Missing brand paths')
    const animations = svg.getAnimations({ subtree: true })
    return [240, 900, 5700, 6240, 6900].map((time) => {
      for (const animation of animations) animation.currentTime = time
      const style = getComputedStyle(shape)
      return [
        parseFloat(style.strokeDashoffset),
        Number(style.fillOpacity),
        Number(getComputedStyle(bar).opacity),
      ]
    })
  })
  expect(samples[0]?.[0]).toBeGreaterThan(0)
  expect(samples[0]?.[2]).toBe(0)
  expect(samples[1]).toEqual([0, 1, 1])
  expect(samples[2]).toEqual(samples[1])
  expect(samples.slice(3)).toEqual(samples.slice(0, 2))

  await page.locator('.hero-work').click()
  await expect(monogram).toHaveCSS('animation-play-state', 'paused')
  await page.locator('.brand').click()
  await expect(monogram).toHaveCSS('animation-play-state', 'running')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(monogram).toHaveCSS('animation-name', 'none')
  await expect(underline).toHaveCSS('animation-name', 'none')
  await expect(monogram).toHaveCSS('fill-opacity', '1')
  await expect(underline).toHaveCSS('opacity', '1')
})

test('Should fit the active menu highlight around the label on tablets and small phones', async ({
  page,
}) => {
  for (const [width, height, path] of [
    [1195, 1000, '/es/#contact'],
    [320, 568, '/pt/#principles'],
  ] as const) {
    await page.setViewportSize({ width, height })
    await page.goto(path)
    await page.locator('.menu-toggle').click()
    const current = page.locator('.mobile-menu-nav a[aria-current="location"]')
    await expect(current).toHaveAttribute('href', new URL(page.url()).hash)
    await page.evaluate(() => document.fonts.ready)
    const bounds = await current.evaluate((link) => {
      const label = link.querySelector('span')
      const arrow = link.querySelector('svg')
      if (!label || !arrow) throw new Error('Missing highlighted menu item')
      const box = label.getBoundingClientRect()
      return {
        heightInEm: box.height / parseFloat(getComputedStyle(label).fontSize),
        space: link.clientHeight - box.height,
        gap: arrow.getBoundingClientRect().left - box.right,
      }
    })
    expect(bounds.heightInEm).toBeGreaterThanOrEqual(1.2)
    expect(bounds.space).toBeGreaterThan(0)
    expect(bounds.gap).toBeGreaterThan(0)
  }
})

test('Should keep navigation clear of the name and actions in portrait mode', async ({ page }) => {
  for (const [width, height, code] of [
    [320, 568, 'pt'],
    [390, 844, 'es'],
    [430, 932, 'en'],
  ] as const) {
    await page.setViewportSize({ width, height })
    await page.goto('/' + code + '/')
    await page.locator('.hero-copy').waitFor()
    await page.evaluate(() => document.fonts.ready)
    const bounds = await page.evaluate(() => {
      const box = (selector: string) => {
        const element = document.querySelector(selector)
        if (!element) throw new Error('Missing element ' + selector)
        return element.getBoundingClientRect()
      }
      return {
        above: box('.hero-copy').top - box('.topbar').bottom,
        below: box('.section-rail').top - box('.hero-meta').bottom,
        bottom: box('.section-rail').bottom,
        width: document.documentElement.scrollWidth,
      }
    })
    expect(bounds.above).toBeGreaterThan(12)
    expect(bounds.below).toBeGreaterThan(12)
    expect(bounds.bottom).toBeLessThan(height)
    expect(bounds.width).toBe(width)
  }
  await page.locator('.section-rail a[href="#work"]').click()
  await expect(page.locator('.section-rail a[href="#work"]')).toHaveAttribute('aria-current', 'location')
})

test('Should align ultrawide sections with the header and keep their controls in view', async ({ page }) => {
  for (const [width, height, language] of [
    [1280, 540, 'pt'],
    [1536, 648, 'en'],
    [2560, 1080, 'es'],
    [5120, 1440, 'pt'],
  ] as const) {
    await page.setViewportSize({ width, height })
    await page.goto('/' + language + '/#contact')
    await expect(page.locator('.footer')).toBeInViewport()
    await page.evaluate(() => document.fonts.ready)
    const layout = await page.evaluate(() => {
      const brand = document.querySelector('.brand')
      if (!brand) throw new Error('Missing header logo')
      const left = brand.getBoundingClientRect().left
      return [
        '.projects-layout',
        '.services-header',
        '.principles-layout',
        '.about-story',
        '.faq-layout h2',
        '.contact-reveal',
      ].map((selector) => {
        const content = document.querySelector(selector)
        const section = content?.closest('section')
        if (!content || !section) throw new Error('Missing section for ' + selector)
        return {
          selector,
          offset: Math.abs(content.getBoundingClientRect().left - left),
          overflow: Math.max(
            section.scrollWidth - section.clientWidth,
            section.scrollHeight - section.clientHeight,
          ),
        }
      })
    })
    for (const { selector, offset, overflow } of layout) {
      expect(offset, selector).toBeLessThan(1)
      expect(overflow, selector).toBeLessThanOrEqual(1)
    }
    await page.locator('#faq').scrollIntoViewIfNeeded()
    await expect(page.locator('.faq-layout a')).toBeInViewport({ ratio: 0.99 })
    await expect(page.locator('.faq-list')).toBeInViewport({ ratio: 0.99 })
    await page.locator('#stack').scrollIntoViewIfNeeded()
    await expect(page.locator('.stack-heading h2')).toBeVisible()
    for (const selectors of [
      '.hero h1, .project-copy h3, .timeline-heading h2, .service-reveal h3, .workflow-heading h2, .stack-heading h2, .about-story h2, .faq-layout h2, .contact-heading h2',
      '.hero-statement, .project-copy p, .project-contributions p, .service-reveal p, .workflow-copy p, .about-story > p, .faq-list p, .contact-copy',
    ]) {
      const sizes = await page
        .locator(selectors)
        .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).fontSize))
      expect(new Set(sizes).size, selectors).toBe(1)
    }
    await page.locator('#services').scrollIntoViewIfNeeded()
    await page.locator('.services-picker input').last().check()
    await expect(page.locator('.services-actions')).toBeInViewport({ ratio: 0.99 })
    await expect(page.locator('.services-header')).toBeInViewport({ ratio: 0.99 })
  }
})

test('Should select project destinations by keyboard', async ({ page }) => {
  await page.goto('/es/#projects')
  const section = page.locator('#projects')
  await expect(section).toBeInViewport()
  const first = section.getByRole('radio', { name: 'Legado Banquetería' })
  const destination = section.getByRole('link', { name: /Legado Banquetería|ConceOutlet/ })
  await expect(first).toBeChecked()
  await expect(destination).toHaveAttribute('href', 'https://ndsg24.github.io/legado-banqueteria/')
  await first.press('ArrowRight')
  await expect(destination).toHaveAttribute('href', 'https://ndsg24.github.io/conceoutlet/designs/modern/')
  await expect(section.getByRole('radio')).toHaveCount(2)
  await page.keyboard.press('ArrowRight')
  await expect(first).toBeChecked()
  await expect(destination).toHaveAttribute('rel', /noopener/)
})

test.describe('touch gallery', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 568 } })
  test('Should open the gallery and select a project on mobile', async ({ page }) => {
    await page.goto('/pt/')
    await page.locator('.menu-toggle').tap()
    await page.locator('.mobile-menu a[href="#projects"]').tap()
    const section = page.locator('#projects')
    await expect(section).toBeInViewport()
    await section.getByRole('radio', { name: 'ConceOutlet' }).tap()
    await expect(section.getByRole('link', { name: /Legado Banquetería|ConceOutlet/ })).toHaveAccessibleName(
      'ConceOutlet · Ver demo',
    )
    await expect(section.locator('.project-phone')).toHaveAttribute('src', /conceoutlet-mobile\.jpg$/)
    await expect(section.locator('.project-action')).toBeInViewport({ ratio: 1 })
  })
})

test('Should rotate, pause and resume projects while respecting reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.clock.install()
  await page.goto('/en/')
  await page.locator('.section-rail a[href="#projects"]').click()
  const gallery = page.locator('#projects')
  await expect(gallery).toBeInViewport({ ratio: 0.55 })
  const title = gallery.locator('h3')
  const play = gallery.getByRole('button', { name: 'Play slideshow' })
  await expect(gallery.locator('article')).toHaveAttribute('aria-live', 'off')
  await expect(title).toHaveText('Legado Banquetería')
  await page.clock.fastForward(8100)
  await expect(title).toHaveText('ConceOutlet')
  await gallery.getByRole('button', { name: 'Pause slideshow' }).click()
  await page.clock.fastForward(8100)
  await expect(title).toHaveText('ConceOutlet')
  await play.click()
  await page.clock.fastForward(8100)
  await expect(title).toHaveText('Legado Banquetería')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(play).toBeVisible()
  await page.clock.fastForward(8100)
  await expect(title).toHaveText('Legado Banquetería')
})

test('Should reach the latest role and serve localized PDF resumes', async ({ page }) => {
  await page.goto('/es/')
  await page.locator('.hero-proof').click()
  await expect(page.locator('#title-esmax-benefits')).toBeInViewport()
  for (const { code } of languages) {
    await page.goto('/' + code + '/#contact')
    const link = page.locator('#contact .resume-link')
    const path = '/cv/daniel-silva-' + code + '.pdf'
    await expect(link).toHaveAttribute('href', path)
    const pdf = await page.request.get(path)
    expect(pdf.headers()['content-type']).toContain('application/pdf')
    expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-')
    await expect(page.locator('.contact-email a')).toHaveAttribute('href', 'mailto:' + profile.email)
  }
})

test('Should preserve project selection across translated case pages', async ({ page }) => {
  await page.goto('/es/#projects')
  await page.getByRole('radio', { name: 'ConceOutlet' }).click()
  await page.locator('.case-link').click()
  await expect(page.getByRole('dialog')).toHaveAccessibleName('ConceOutlet')
  await page.locator('.case-dialog .topbar .language-current').click()
  await page.locator('.case-dialog .topbar a[lang=en]').click()
  await expect(page).toHaveURL(/\/en\/projects\/conceoutlet\/$/)
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.case-reading h2')).toHaveText('The challenge')
  await page.locator('.case-close').click()
  await expect(page.locator('#projects h3')).toHaveText('ConceOutlet')
  await expect(page.locator('#projects')).toBeInViewport()
})

test('Should keep all answers readable and contact reachable on a small screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/es/#faq')
  const faq = page.locator('#faq')
  await expect(faq.locator('canvas')).toHaveAttribute('data-effect', 'ribbons')
  const last = faq.locator('article p').last()
  await last.scrollIntoViewIfNeeded()
  await expect(last).toBeInViewport({ ratio: 0.99 })
  expect(await faq.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  await expect(faq).toBeInViewport({ ratio: 0.99 })
  await faq.locator('a[href="#contact"]').click()
  await expect(page.locator('#contact')).toBeInViewport()
})

test('Should switch services by keyboard and preserve the selection after reading the FAQ', async ({
  page,
}) => {
  await page.goto('/es/#services')
  const section = page.locator('#services')
  await expect(section.locator('canvas')).toHaveAttribute('data-effect', 'filaments')
  await section.getByRole('radio', { name: 'Software a medida' }).press('ArrowRight')
  const integrations = section.getByRole('radio', { name: 'Integraciones' })
  await expect(integrations).toBeChecked()
  await expect(section.locator('h3')).toHaveText('Conecta tus sistemas')
  await expect(section.locator('details')).toHaveCount(0)
  await page.locator('.nav-links a[href="#faq"]').click()
  const faq = page.locator('#faq')
  await expect(faq).toBeInViewport()
  await expect(faq.locator('canvas')).toHaveAttribute('data-effect', 'ribbons')
  const answers = faq.locator('article p')
  await expect(answers).toHaveCount(3)
  for (const answer of await answers.all()) await expect(answer).toBeInViewport({ ratio: 0.99 })
  await page.locator('.nav-links a[href="#services"]').click()
  await expect(integrations).toBeChecked()
  await section.locator('.services-contact').click()
  await expect(page.locator('#contact')).toBeInViewport()
})

test('Should link each service to the relevant case or role on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const [name, target] of [
    ['Desarrollo web', '.case-viewer h1'],
    ['Software a medida', '#title-ripley-marketplace'],
    ['Integraciones', '#title-cencosud-unify'],
    ['Consultoría técnica', '#title-falabella-atlas'],
  ] as const) {
    await page.goto('/es/#services')
    const option = page.locator('#services').getByRole('radio', { name })
    await expect(option).toBeInViewport()
    await option.check()
    await page.locator('.service-example').click()
    await expect(page.locator(target)).toBeInViewport()
  }
})

test('Should offer the CV and link to experience and contact from the mobile biography', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/es/#about')
  const section = page.locator('#about')
  await expect(section.locator('canvas')).toHaveAttribute('data-effect', 'andes')
  await expect(section.getByRole('link', { name: 'Descargar CV' })).toBeInViewport({ ratio: 1 })
  const work = section.getByRole('link', { name: 'Cencosud' })
  await expect(work).toBeInViewport({ ratio: 1 })
  await work.click()
  await expect(page.locator('#title-cencosud-unify')).toBeInViewport()
  await page.goto('/es/#about')
  await section.getByRole('link', { name: 'Hablemos' }).click()
  await expect(page.locator('#contact')).toBeInViewport()
})

test('Should match the description of the Andes to the selected theme', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es/#about')
  const story = page.locator('#about .about-approach')
  await page.getByRole('radio', { name: 'Usar tema claro' }).check()
  await expect(story).toContainText('el sol asomando')
  await page.getByRole('radio', { name: 'Usar tema oscuro' }).check()
  await expect(story).toContainText('cada estrella titila')
})

test('Should stagger the biography and show it immediately with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/es/#about')
  const paragraphs = page.locator('#about .blur-text')
  await expect(paragraphs).toHaveCount(2)
  const highlights = paragraphs.locator('mark')
  await expect(highlights).toHaveText(['ingeniero de software', 'un pedacito de casa'])
  await expect(highlights.last()).toHaveCSS('animation-name', 'text-marker')
  const words = paragraphs.locator('span')
  await expect(words.last()).toHaveCSS('animation-name', 'word-focus')
  const delays = await words.evaluateAll((nodes) =>
    nodes.map((node) => parseFloat(getComputedStyle(node).animationDelay)),
  )
  expect(delays.at(-1)).toBeGreaterThan(delays[0] ?? 0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(highlights.last()).toHaveCSS('animation-name', 'none')
  await expect(words.last()).toHaveCSS('animation-name', 'none')
  await expect(words.last()).toHaveCSS('opacity', '1')
  await expect(words.last()).toHaveCSS('filter', 'none')
})

test('Should connect both case studies in the selected language', async ({ page }) => {
  await page.setViewportSize({ width: 1211, height: 800 })
  await page.goto('/pt/projects/legado/')
  await expect(page.locator('.case-close')).toBeInViewport({ ratio: 1 })
  await page.locator('.case-picker button').last().click()
  await expect(page.locator('.case-path li')).toHaveCount(3)
  await page.locator('.case-actions a').last().click()
  await expect(page).toHaveURL(/\/pt\/projects\/conceoutlet\/$/)
  await expect(page.locator('.case-picker button').first()).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.case-byline')).toContainText('Proposta de design')
  const robots = page.locator('meta[name=robots]')
  await expect(robots).toHaveAttribute('content', 'noindex, follow')
  await page.locator('.case-close').click()
  await expect(robots).toHaveAttribute('content', /^index,/)
})

test('Should descend from the latest role and return to the summit', async ({ page }) => {
  await page.goto('/es/#work')
  const car = page.locator('.rally-car')
  const elevation = () => car.evaluate((node) => node.getBoundingClientRect().top)
  await expect(page.locator('#title-esmax-benefits')).toBeInViewport()
  const summit = await elevation()
  await page.locator('.timeline-map button').last().click()
  await expect(page.locator('#title-kti-apps')).toBeInViewport()
  await expect.poll(elevation).toBeGreaterThan(summit)
  await page.getByRole('button', { name: 'Cargo más reciente' }).click()
  await expect(page.locator('#title-esmax-benefits')).toBeInViewport()
})

test('Should lock scrolling in the full-screen case and restore the calling section on Escape and history changes', async ({
  page,
}) => {
  await page.goto('/es/#services')
  const link = page.locator('.service-example')
  await expect(link).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  const positions = () =>
    page
      .locator('.topbar .brand, .topbar .nav-links a, .topbar .topbar-actions')
      .evaluateAll((items) => items.map((item) => item.getBoundingClientRect().left))
  const before = await positions()
  await link.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toHaveAccessibleName('Legado Banquetería')
  expect(await positions()).toEqual(before)
  const y = await page.evaluate(() => scrollY)
  await page.mouse.move(480, 400)
  await page.mouse.wheel(0, 840)
  await expect(dialog).toHaveJSProperty('scrollTop', 0)
  await expect(dialog.locator('.topbar')).toBeInViewport({ ratio: 1 })
  expect(await page.evaluate(() => scrollY)).toBe(y)
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(link).toBeFocused()
  await expect(page).toHaveURL(/\/es\/#services$/)
  await page.goForward()
  await expect(dialog).toBeVisible()
  await dialog.locator('.nav-links a[href="#faq"]').click()
  await expect(dialog).toHaveCount(0)
  await expect(page.locator('#faq')).toBeInViewport()
})

test('Should keep the case open when closing its mobile navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/es/projects/conceoutlet/')
  await page.locator('.case-dialog .menu-toggle').click()
  await expect(page.locator('.mobile-menu.open')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('.case-close')).toBeVisible()
  await page.locator('.case-close').click()
  await expect(page.locator('#projects h3')).toHaveText('ConceOutlet')
  await expect(page.locator('#projects')).toBeInViewport()
})

test('Should fit every case panel without scrolling in both orientations', async ({ page }) => {
  for (const id of ['legado', 'conceoutlet']) {
    await page.goto('/es/projects/' + id + '/')
    const viewer = page.locator('.case-viewer')
    await expect(viewer).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    for (const [width, height] of [
      [320, 568],
      [480, 320],
      [568, 320],
      [412, 640],
      [700, 560],
      [390, 844],
      [1366, 768],
    ] as const) {
      await page.setViewportSize({ width, height })
      for (const control of await viewer.locator('.case-picker button').all()) {
        await control.click()
        await expect(control).toHaveAttribute('aria-pressed', 'true')
        const fits = await viewer.evaluate((el) => {
          const bounds = el.getBoundingClientRect()
          const reading = el.querySelector('.case-reading > div')?.getBoundingClientRect()
          const actions = el.querySelector('.case-actions')?.getBoundingClientRect()
          return (
            reading &&
            actions &&
            reading.bottom <= actions.top &&
            bounds.width === innerWidth &&
            bounds.height === innerHeight &&
            el.scrollHeight <= el.clientHeight + 1 &&
            el.scrollWidth <= el.clientWidth + 1 &&
            Array.from(el.querySelectorAll('h1,.case-reading > div, a, .case-controls, img')).every(
              (node) => {
                const rect = node.getBoundingClientRect()
                return (
                  rect.top >= 0 &&
                  rect.bottom <= innerHeight + 1 &&
                  rect.left >= 0 &&
                  rect.right <= innerWidth + 1
                )
              },
            )
          )
        })
        expect(fits, id + ' at ' + String(width)).toBe(true)
      }
    }
  }
})

test('Should inspect both screenshots and return to the selected case panel', async ({ page }) => {
  await page.goto('/es/projects/conceoutlet/')
  const viewer = page.locator('.case-viewer')
  const solution = viewer.locator('.case-picker button').nth(2)
  await solution.click()
  await viewer.getByRole('button', { name: 'Ampliar captura' }).click()
  await expect(viewer.locator('.case-wide')).toBeVisible()
  await expect(viewer.locator('.case-phone')).toBeHidden()
  await page.keyboard.press('ArrowRight')
  await expect(viewer.locator('.case-phone')).toBeVisible()
  await expect(viewer.locator('.case-wide')).toBeHidden()
  await page.keyboard.press('Escape')
  await expect(solution).toHaveAttribute('aria-pressed', 'true')
  await expect(viewer.locator('.case-zoom')).toBeFocused()
  await page.setViewportSize({ width: 320, height: 568 })
  await viewer.locator('.case-zoom').click()
  await expect(viewer.getByRole('button', { name: 'Móvil' })).toHaveAttribute('aria-pressed', 'true')
  await viewer.getByRole('button', { name: 'Escritorio' }).click()
  await expect(viewer.locator('.case-wide')).toBeInViewport({ ratio: 1 })
  await viewer.getByRole('button', { name: 'Volver al caso' }).click()
  await expect(solution).toHaveAttribute('aria-pressed', 'true')
})

test.describe('Stack navigation', () => {
  test.use({ hasTouch: true, isMobile: true })

  test('Should keep controls and tools in view on small touch screens', async ({ page }) => {
    for (const [width, height] of [
      [320, 568],
      [568, 320],
      [390, 844],
    ] as const) {
      await page.setViewportSize({ width, height })
      await page.goto('/es/#stack')
      const steps = page.locator('.stack-step input')
      await expect(steps).toHaveCount(9)
      await page.evaluate(() => document.fonts.ready.then(() => undefined))
      for (const [index, step] of (await steps.all()).entries()) {
        await step.tap()
        await expect(step).toBeChecked()
        await expect(step).toBeInViewport({ ratio: 0.99 })
        if (width < height) {
          const position = await step.evaluate((input) => {
            const strip = input.closest('fieldset')
            if (!strip) throw new Error('Missing stack navigation')
            const rail = strip.getBoundingClientRect()
            const item = input.getBoundingClientRect()
            return (item.left + item.width / 2 - rail.left) / rail.width
          })
          expect(position).toBeCloseTo(index === 0 ? 1 / 6 : index === 8 ? 5 / 6 : 0.5, 2)
        }
        const fits = await page.locator('#stack').evaluate((section) => {
          const bounds = (selector: string) => {
            const element = document.querySelector(selector)
            if (!element) throw new Error('Missing ' + selector)
            return element.getBoundingClientRect()
          }
          const tools = bounds('.stack-tools')
          const controls = bounds('.stack-controls')
          const strip = bounds('.stack-steps')
          return (
            controls.top >= bounds('.topbar').bottom &&
            (controls.bottom <= tools.top || controls.right <= tools.left) &&
            tools.bottom <= strip.top &&
            strip.bottom <= window.innerHeight &&
            section.scrollHeight <= section.clientHeight + 1
          )
        })
        expect(fits).toBe(true)
      }
    }
  })
})
