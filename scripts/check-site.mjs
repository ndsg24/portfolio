import assert from 'node:assert/strict'
import headers from './securityHeaders.json' with { type: 'json' }

const site = new URL('https://danisilva.dev/')
async function check(path, status = 200) {
  const url = new URL(path, site)
  const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) })
  assert.equal(response.status, status, url.href)
  return response
}

for (const code of ['es', 'en', 'pt']) {
  const url = new URL(code + '/', site)
  const page = await check(url)
  for (const [name, value] of Object.entries(headers)) {
    assert.equal(page.headers.get(name), value, name + ' on ' + url.href)
  }
  assert.ok((await page.text()).includes('rel="canonical" href="' + url.href + '"'))
}
assert.ok((await (await check('robots.txt')).text()).includes('Sitemap: ' + new URL('sitemap.xml', site)))
assert.ok((await (await check('sitemap.xml')).text()).includes('xhtml:link'))
await check('llms.txt')
await check('daniel-silva-social.jpg')
assert.equal((await check('https://www.danisilva.dev/es/', 301)).headers.get('location'), site + 'es/')
console.log('Production checks passed')
