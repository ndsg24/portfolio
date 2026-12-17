import { useState } from 'react'
import { ArrowUpRight, Terminal } from 'lucide-react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import { projects, type Project } from './catalog'
import './Projects.css'

function Preview({ project, thumbnail = false }: { project: Project; thumbnail?: boolean }) {
  if (project.image) {
    return <img src={import.meta.env.BASE_URL + 'projects/' + project.image} width="1280" height="800"
      alt="" loading="lazy" decoding="async" />
  }
  return (
    <span className="starter-preview" aria-hidden="true">
      <Terminal />
      {!thumbnail && <>
        <strong>project-starters</strong>
        <code>pnpm run create go-api ../mi-api-go</code>
        <span>Go · Node.js · NestJS · React · Next.js · Expo</span>
      </>}
    </span>
  )
}

export default function Projects() {
  const { t } = usePortfolio()
  const [selected, setSelected] = useState<Project>(projects[0])
  return (
    <section id="projects" className="projects-section" tabIndex={-1} aria-labelledby="projects-title">
      <div className="projects-layout">
        <div className="projects-index">
          <header className="bento-heading"><h2 id="projects-title">{t('nav.projects')}</h2></header>
          <fieldset className="projects-picker" aria-labelledby="projects-title">
            {projects.map(project => (
              <label key={project.id}>
                <input type="radio" name="project" checked={project === selected}
                  aria-label={project.name} onChange={() => setSelected(project)} />
                <span className="project-thumb"><Preview project={project} thumbnail /></span>
                <span className="project-name">{project.name}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <article className="project-detail" aria-live="polite" aria-atomic="true">
          <a href={selected.url} target="_blank" rel="noopener noreferrer"
            aria-label={selected.name + ' · ' + t('projects.' + selected.action)}>
            <span key={selected.id} className="project-cover"><Preview project={selected} /></span>
            <span className="project-caption">
              <span>
                <strong>{selected.name}</strong>
                <span>{t('projects.' + selected.id)}</span>
              </span>
              <span className="project-action">{t('projects.' + selected.action)} <ArrowUpRight aria-hidden="true" size={18} /></span>
            </span>
          </a>
        </article>
      </div>
    </section>
  )
}
