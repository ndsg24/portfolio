<p align="center">
  <a href="https://danisilva.dev/en/"><img src="docs/previews/home.jpg" width="100%" alt="Daniel Silva, Senior Full Stack Engineer. Visit the portfolio." /></a>
</p>

<p align="center">
  <strong><a href="https://danisilva.dev/">danisilva.dev ↗</a></strong>
  &nbsp; · &nbsp; <a href="https://danisilva.dev/es/">Español</a>
  &nbsp; · &nbsp; <a href="https://danisilva.dev/en/">English</a>
  &nbsp; · &nbsp; <a href="https://danisilva.dev/pt/">Português</a>
</p>

<p align="center">
  <a href="https://github.com/ndsg24/portfolio/actions/workflows/pages.yml"><img src="https://github.com/ndsg24/portfolio/actions/workflows/pages.yml/badge.svg?branch=main" alt="GitHub Pages deployment status" /></a>
  <a href="https://github.com/ndsg24/portfolio/actions/workflows/monitor.yml"><img src="https://github.com/ndsg24/portfolio/actions/workflows/monitor.yml/badge.svg?branch=main" alt="Daily availability and security checks" /></a>
</p>

# Daniel Silva · Engineering portfolio

I’m a full stack engineer based in Chile. This site tells the story of my work across retail, logistics and loyalty platforms. Follow the road through my career, or pick a layer of the stack to see the tools I use.

<p align="center">
  <a href="https://danisilva.dev/en/#work"><img src="docs/previews/work.jpg" width="49%" alt="Career timeline in light mode, with a rally car climbing past company milestones" /></a>
  <a href="https://danisilva.dev/en/#stack"><img src="docs/previews/stack.jpg" width="49%" alt="Technology stack in dark mode, with the interfaces layer selected" /></a>
</p>

<p align="center">
  <a href="https://danisilva.dev/en/#work"><strong>Track record ↗</strong></a>
  &nbsp; · &nbsp; <a href="https://danisilva.dev/en/#principles">How I work</a>
  &nbsp; · &nbsp; <a href="https://danisilva.dev/en/#stack"><strong>Explore the stack ↗</strong></a>
</p>

## How it works

- **Readable from the first response.** Vite builds a complete HTML profile for each language. React adds the interactive sections. If a lazy module fails, the browser can restore the original document.
- **A shareable career timeline.** Each stop has its own URL fragment. Switching languages preserves the current stop, so you can share [a specific role in Spanish](https://danisilva.dev/es/#kti-apps) or [the same role in English](https://danisilva.dev/en/#kti-apps).
- **Motion you control.** The SVG timeline and stack support keyboard navigation. The stack tour pauses offscreen and respects reduced motion. WebGL backgrounds adapt effects from [React Bits](public/react-bits-LICENSE.txt).

## Run locally

Use **Node.js 22** and npm. From a fresh clone, install dependencies, enable the Git hooks and start Vite.

```bash
git clone https://github.com/ndsg24/portfolio.git
cd portfolio
npm ci --ignore-scripts
npm run prepare
npm run dev
```

Open the URL printed by Vite. Try `/es/`, `/en/` or `/pt/` to preview a specific translation.

## Where to make changes

| I want to change…                               | Start here                                                                                          |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Roles, project descriptions or translations     | [Language files](src/i18n/locales/)                                                                 |
| Public URLs, social profiles or search previews | [Profile](src/i18n/profile.ts) · [SEO metadata](src/i18n/seo.ts)                                    |
| The career animation or technology tour         | [Experience](src/features/experience/) · [Stack](src/features/stack/)                               |
| Navigation, keyboard controls or gestures       | [Navigation](src/features/navigation/)                                                              |
| Colors, typography or backgrounds               | [Styles](src/shared/styles/) · [React Bits backgrounds](src/shared/components/ReactBitsBackground/) |
| Static HTML, structured data or crawler files   | [Profile document](scripts/ProfileDocument.tsx) · [Vite plugin](scripts/portfolioPages.tsx)         |

## Verify a change

```bash
npx --no-install playwright install chromium --only-shell
npm run check:push
```

`npm run check` runs Prettier, ESLint, Stylelint, TypeScript and Jest. Use `npm run format` to apply formatting. Playwright runs Chromium against the build in `dist/`. To inspect it yourself, run `npm run preview`.

<details>
<summary><strong>Testing conventions and coverage thresholds</strong></summary>

Jest and React Testing Library tests mirror the source tree. For example, [Hero.tsx](src/features/hero/Hero.tsx) pairs with [Hero.test.tsx](tests/features/hero/Hero.test.tsx). Shared utilities live in [tests/helpers](tests/helpers/) and browser specs in [tests/e2e](tests/e2e/).

Start each test title with **Should** and a verb in English. Run a single suite with `npm run test:unit -- tests/features/hero/Hero.test.tsx` or both suites with `npm test` after building and installing Chromium.

| [Jest minimums](jest.config.mjs) | Statements | Branches | Functions | Lines |
| -------------------------------- | ---------: | -------: | --------: | ----: |
| Global coverage                  |        95% |      95% |       95% |   95% |

</details>

<details>
<summary><strong>Commits, deployment and production checks</strong></summary>

Husky runs `npm run check` before each commit. Before each push, `npm run check:push` checks formatting and linting, runs Jest with coverage, type-checks and builds the site, then runs Playwright against that build. Any failure blocks the push. Install Chromium once using the command above and repeat after Playwright upgrades.

Name work branches in English using a Conventional Commits type followed by a slash and a short kebab-case description, such as `feat/social-preview`, `fix/modal-controls` or `chore/remove-unused-code`. The pre-commit hook checks this format.

Write messages in English using [Conventional Commits](commitlint.config.mjs), for example `test(navigation): cover keyboard focus`.

[GitHub Actions](.github/workflows/pages.yml) checks commit messages, dependencies, formatting, linting, coverage, the build and browser tests. Successful pushes to `main` publish `dist/` to GitHub Pages.

The [daily monitor](.github/workflows/monitor.yml) checks the public site and audits dependencies. Run `npm run check:site` to check the live domain against the [expected Cloudflare headers](scripts/securityHeaders.json). See [SECURITY.md](SECURITY.md) for the controls and their limits.

The build generates a [sitemap](https://danisilva.dev/sitemap.xml), [crawler rules](https://danisilva.dev/robots.txt) and a [plain-text profile index](https://danisilva.dev/llms.txt). The root serves Spanish and points to `/es/` as its canonical URL and `x-default`. Explicit links to English and Portuguese retain their own canonical URLs. The language switcher preserves the current section.

ConceOutlet remains available in the portfolio. Its three case pages use `noindex` and are excluded from the sitemap and `llms.txt`. Keep the pages crawlable so search engines can read the directive.

Update the corresponding `lastModified` date in [portfolioPages.tsx](scripts/portfolioPages.tsx) when page content or search metadata changes significantly. Routine builds keep these dates stable.

</details>

---

<p align="center">
  <strong>Nelson Daniel Silva Gutiérrez</strong><br />
  <a href="mailto:hola@danisilva.dev">hola@danisilva.dev</a>
  &nbsp; · &nbsp; <a href="https://www.linkedin.com/in/nelson-daniel-dev/">LinkedIn</a>
  &nbsp; · &nbsp; <a href="https://github.com/ndsg24">GitHub</a>
</p>
