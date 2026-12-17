<div align="center">

<a href="https://danisilva.dev/"><img src="public/daniel-silva-social.jpg" alt="Daniel Silva · Senior Full Stack Engineer" width="100%" /></a>

# Portafolio · Nelson Daniel Silva Gutiérrez

Portafolio personal multilenguaje, rápido y accesible, con tema claro/oscuro y deploy continuo.

[![Ver sitio](https://img.shields.io/badge/Ver_sitio-danisilva.dev-C6F432?style=for-the-badge&logo=githubpages&logoColor=black)](https://danisilva.dev/)
[![Deploy](https://github.com/ndsg24/portfolio/actions/workflows/pages.yml/badge.svg)](https://github.com/ndsg24/portfolio/actions/workflows/pages.yml)

<img src="https://skillicons.dev/icons?i=react,ts,vite,githubactions" alt="React, TypeScript, Vite, GitHub Actions" />

</div>

---

## ✨ Características

- 🌎 **Multilenguaje (ES · EN · PT)** con i18next; el idioma se refleja en la URL y en los metadatos SEO.
- 🌗 **Tema claro y oscuro** persistente, que también actualiza el favicon y el `theme-color`.
- 🎞️ **Animaciones** con Framer Motion, con soporte para movimiento reducido.
- 🔎 **SEO multilingüe:** cada idioma tiene HTML estático, URL canónica, enlaces alternativos, metadatos sociales y datos estructurados del perfil.
- ⚡ **Rendimiento:** imágenes responsive en WebP y fuente local optimizada.
- 🚀 **Deploy continuo** a GitHub Pages con GitHub Actions en cada push a `main`.

## 🧱 Stack

| Área      | Tecnologías                               |
| --------- | ----------------------------------------- |
| UI        | React, TypeScript, CSS por feature        |
| Build     | Vite                                      |
| i18n      | i18next, react-i18next                    |
| Animación | Framer Motion                             |
| Íconos    | Lucide, Simple Icons                      |
| Calidad   | ESLint, typescript-eslint, `tsc --noEmit` |
| CI/CD     | GitHub Actions → GitHub Pages             |

## 🗂️ Estructura

Organizado **por features**, separando composición, dominio y piezas compartidas:

```text
src/
├── app/          # Composición raíz, providers (tema, idioma, contenido) y hooks globales
├── features/     # Secciones autocontenidas: hero, experience, stack, principles, contact, navigation
├── i18n/         # Configuración, idiomas, traducciones y metadatos SEO por idioma
└── shared/       # Componentes, utilidades y estilos reutilizables
```

## 🚀 Desarrollo local

```bash
npm ci --ignore-scripts
npm run prepare     # Install the local Git hooks
npm run dev         # Start Vite
npm run format      # Format source files
npm run check       # Check formatting, ESLint, Stylelint, types and unit tests
npm run test:coverage
npm run build
npx --no-install playwright install chromium --only-shell
npm run test:e2e    # Test the built site in Chromium
npm run check:site  # Check the public domain and Cloudflare headers
npm run preview
```

Unit tests use Jest and React Testing Library. Mirror each source path under `tests/`, for example
`src/features/hero/Hero.tsx` maps to `tests/features/hero/Hero.test.tsx`. Keep Playwright specs in `tests/e2e/`
and shared test utilities in `tests/helpers/`. Start each test title with `Should` and a verb in English.
Run `npm run test:unit` for Jest or `npm run test:coverage` to check the coverage thresholds.

Write commit messages in English using Conventional Commits, for example `test(navigation): cover keyboard focus`.
Husky runs `npm run check` before each commit and validates the message with commitlint.
CI also checks the commit range, coverage and browser tests. Run `npm test` after building to run both suites.

## Páginas por idioma e indexación

`npm run build` genera `dist/es/index.html`, `dist/en/index.html`, `dist/pt/index.html` y `dist/sitemap.xml`. Cada página incluye trayectoria, método, herramientas y contacto antes de cargar React. La raíz conserva los enlaces históricos con `?lang=` y los fragmentos de cada parada.

El contenido procede de `src/i18n/locales/`. La URL pública y los perfiles oficiales se configuran en `src/i18n/profile.ts`. Los títulos y descripciones por idioma están en `src/i18n/seo.ts`.

Tras publicar en GitHub Pages, el sitemap para Search Console es `https://danisilva.dev/sitemap.xml`. Las reglas de rastreo se publican en `https://danisilva.dev/robots.txt`.

## 📬 Contacto

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nelson-daniel-dev/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ndsg24)

## Descubrimiento y seguridad

La compilación genera `robots.txt`, `sitemap.xml` y `llms.txt` desde el mismo perfil. El sitemap enumera las tres URL canónicas y sus alternativas. La raíz comparte la canónica española para evitar duplicados. El archivo `llms.txt` es un índice complementario para lectores automáticos. La fuente principal es el HTML visible y sus datos estructurados.

Consulta los [controles de seguridad](SECURITY.md) y las [cabeceras de producción](scripts/securityHeaders.json).
