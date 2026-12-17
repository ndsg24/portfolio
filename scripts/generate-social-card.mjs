import { chromium } from '@playwright/test'
import { fileURLToPath } from 'node:url'

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  page.on('pageerror', (error) => {
    throw error
  })
  await page.goto(new URL('social-card.html', import.meta.url).href)
  await page.evaluate(async () => {
    const { document } = globalThis
    await document.fonts.ready
    await document.querySelector('img').decode()
    if (!document.fonts.check('710 112px "Inter Tight"')) throw new Error('Missing Inter Tight')
  })
  await page.screenshot({
    path: fileURLToPath(new URL('../public/daniel-silva-andes.jpg', import.meta.url)),
    quality: 90,
  })
} finally {
  await browser.close()
}
