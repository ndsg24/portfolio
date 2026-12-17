import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { content } from '../../i18n/content.ts'
import { languages } from '../../i18n/languages.ts'
import { languageUrl, profile } from '../../i18n/profile.ts'
import type { LanguageCode } from '../../shared/types.ts'
import { caseUrl, type Project } from './catalog.ts'

export default function ProjectCase({ language, project }: { language: LanguageCode; project: Project }) {
  const { cases, projects, nav, principles } = content[language]
  const [challenge, solution] = cases[project.id]
  const home = languageUrl(language).pathname
  return (
    <main className="case-page">
      <header>
        <a href={home + '?project=' + project.id + '#projects'}>
          <ArrowLeft size={18} aria-hidden="true" /> {nav.projects}
        </a>
        <nav aria-label={nav.languageSelector}>
          {languages.map(({ code, label }) => (
            <a
              key={code}
              hrefLang={code}
              lang={code}
              aria-current={code === language ? 'page' : undefined}
              href={caseUrl(code, project).pathname}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      <article>
        <div>
          <p className="case-byline">
            {profile.name} · {nav.projects}
          </p>
          <h1>{project.name}</h1>
          <p>{projects[project.id]}</p>
          <a
            className="project-action"
            data-event="open_project_demo"
            href={project.url}
            rel="noreferrer"
            target="_blank"
          >
            {projects[project.action]}
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
        <div className="case-preview">
          <img width="1280" height="800" src={'/projects/' + project.image + '.jpg'} alt={project.name} />
          <img width="585" height="1266" src={'/projects/' + project.image + '-mobile.jpg'} alt="" />
        </div>
        <div>
          <h2>{cases.challenge}</h2>
          <p>{challenge}</p>
        </div>
        <div>
          <h2>{cases.solution}</h2>
          <p>{solution}</p>
        </div>
      </article>
      <footer>
        <a href={home + '#contact'}>
          {principles.cta}
          <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </footer>
    </main>
  )
}
