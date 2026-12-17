import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { content } from '../../i18n/content.ts'
import { languages } from '../../i18n/languages.ts'
import { languageUrl, profile } from '../../i18n/profile.ts'
import type { LanguageCode } from '../../shared/types.ts'
import { caseUrl, projects as catalog, type Project } from './catalog.ts'

export default function ProjectCase({
  language,
  project,
  overlay = false,
}: {
  language: LanguageCode
  project: Project
  overlay?: boolean
}) {
  const { cases, caseDetails, projects, nav, principles } = content[language]
  const [challenge, solution] = cases[project.id]
  const detail = caseDetails[project.id]
  const next = catalog[(catalog.indexOf(project) + 1) % catalog.length]
  const home = languageUrl(language).pathname
  return (
    <main className="case-page">
      {!overlay && (
        <header>
          <div className="case-brand">
            <a href={home} aria-label={profile.name + ' · ' + nav.home}>
              <img src="/logo-mark.svg" alt="" width="110" height="39" />
            </a>
          </div>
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
      )}
      <article>
        <div className="case-intro">
          <div>
            <p className="case-byline">{detail.kind}</p>
            <h1 id="case-title">{project.name}</h1>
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
          </div>
        </div>
        <div className="case-story">
          <div className="case-copy">
            {[
              [cases.challenge, challenge],
              [cases.solution, solution],
              [cases.decision, detail.decision],
            ].map(([heading, body]) => (
              <div key={heading}>
                <h2>{heading}</h2>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <div className="case-mobile">
            <img
              width="585"
              height="1266"
              loading="lazy"
              src={'/projects/' + project.image + '-mobile.jpg'}
              alt=""
            />
          </div>
        </div>
        <div className="case-flow">
          <h2>{cases.journey}</h2>
          <ol className="case-journey">
            {detail.steps.map((step, index) => (
              <li key={step}>
                <span className="case-step" aria-hidden="true">
                  0{index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </article>
      <footer>
        <a href={home + '#contact'}>
          {principles.cta}
          <ArrowUpRight aria-hidden="true" size={18} />
        </a>
        {next && (
          <a href={caseUrl(language, next).pathname}>
            <span>
              <small>{cases.next}</small>
              {next.name}
            </span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        )}
      </footer>
    </main>
  )
}
