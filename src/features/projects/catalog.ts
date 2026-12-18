import { languageUrl } from '../../i18n/profile.ts'
import { languages } from '../../i18n/languages.ts'
import type { LanguageCode } from '../../shared/types.ts'

export const projects = [
  {
    id: 'legado',
    indexable: true,
    name: 'Legado Banquetería',
    image: 'legado-banqueteria',
    url: 'https://ndsg24.github.io/legado-banqueteria/',
    action: 'site',
  },
  {
    id: 'conceoutlet',
    indexable: false,
    name: 'ConceOutlet',
    image: 'conceoutlet',
    url: 'https://ndsg24.github.io/conceoutlet/designs/modern/',
    action: 'demo',
  },
] as const

export type Project = (typeof projects)[number]

export function robotsDirective(project?: Project) {
  return project?.indexable === false ? 'noindex, follow' : 'index, follow, max-image-preview:large'
}

export function nextProject(project: Project) {
  const index = projects.findIndex(({ id }) => id === project.id)
  return projects[index + 1] ?? projects[0]
}

export function caseUrl(code: LanguageCode, project: Project) {
  return new URL('projects/' + project.id + '/', languageUrl(code))
}
export const casePages = projects.flatMap((project) =>
  languages.map(({ code }) => ({ project, language: code, path: caseUrl(code, project).pathname })),
)
export function findCase(path: string) {
  const pathname = path.replace(/index\.html$/, '')
  return casePages.find((item) => item.path === pathname)
}
