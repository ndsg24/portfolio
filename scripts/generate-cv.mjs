// Run with Node 22.18+ after updating the translated work history.
import { mkdir, readFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { content } from '../src/i18n/content.ts'
import { profile, siteUrl } from '../src/i18n/profile.ts'
import { companyMarks } from '../src/features/experience/companyMarks.ts'

const font = await readFile('src/assets/fonts/inter-latin.woff2', 'base64')
await mkdir('public/cv', { recursive: true })
const browser = await chromium.launch()
try {
  for (const [lang, copy] of Object.entries(content)) {
    const page = await browser.newPage()
    const roles = copy.roles
      .map(
        (role) => `<section>
 <h3>${role.company} · ${role.title} <small>${role.period}</small></h3>
 ${role.stages
   .map(
     ({ assignment, contributions }) => `
 ${assignment ? `<h4>${companyMarks[assignment.client].label} · ${assignment.title} <small>${assignment.period}</small></h4>` : ''}
 <p>${contributions.join(' ')}</p>`,
   )
   .join('')}</section>`,
      )
      .join('')
    await page.setContent(`<!doctype html><html lang="${lang}"><head><title>${profile.fullName} · ${profile.role}</title>
 <style>
 @font-face{font-family:Inter;src:url(data:font/woff2;base64,${font})}
 @page{size:A4;margin:13mm 15mm}
 body{font:10pt/1.32 Inter;margin:0;color:#24282b}
 h1{font-size:23pt;letter-spacing:-.04em;margin:0}
 h2{margin:13pt 0 4pt;font-size:13pt;border-bottom:1pt solid #1f3335;padding-bottom:3pt}
 h3{margin:9pt 0 3pt;font-size:10.5pt}
 h4{margin:6pt 0 2pt;font-size:9.6pt;color:#245054}
 small{float:right;font-size:9pt;font-weight:450}
 p{margin:2pt 0}a{color:#174f55}
 </style></head><body>
 <h1>${profile.fullName}</h1>
 <p><strong>${profile.role}</strong> · Chile · <a href="mailto:${profile.email}">${profile.email}</a> · <a href="${siteUrl}">${siteUrl.hostname}</a></p>
 <p><a href="${profile.linkedIn}">linkedin.com/in/nelson-daniel-dev</a> · <a href="${profile.github}">github.com/ndsg24</a></p>
 <h2>${copy.work.title}</h2>${roles}
 <h2>${copy.stack.title}</h2>
 <p>TypeScript · React · Next.js · Node.js · NestJS · Kafka · Azure Service Bus · PostgreSQL · Docker · Jest</p>
 <h2>${copy.contact.languagesLabel}</h2><p>${copy.contact.languages}</p>
 </body></html>`)
    await page.evaluate(() => globalThis.document.fonts.ready)
    const pdf = await page.pdf({
      preferCSSPageSize: true,
      path: 'public/cv/daniel-silva-' + lang + '.pdf',
      tagged: true,
    })
    if (pdf.toString('latin1').match(/\/Type \/Page\b/g)?.length !== 1)
      throw new Error('Check page count for ' + lang)
    await page.close()
  }
} finally {
  await browser.close()
}
