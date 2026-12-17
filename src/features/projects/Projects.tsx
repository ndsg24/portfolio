import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import ReactBitsBackground from '../../shared/components/ReactBitsBackground/ReactBitsBackground'
import { projects, type Project } from './catalog'
import './Projects.css'

function ProjectPreview({ project }: { project: Project }) {
  const base = import.meta.env.BASE_URL + 'projects/' + project.image
  return <>
    <img className="project-desktop" src={base + '.jpg'} width="1280" height="800" alt="" loading="lazy" />
    <img className="project-phone" src={base + '-mobile.jpg'} width="585" height="1266" alt="" loading="lazy" />
  </>
}

export default function Projects() {
  const { t } = usePortfolio()
  const [selected, setSelected] = useState<Project>(projects[0])
  return (
    <section id="projects" className="projects-section" tabIndex={-1} aria-labelledby="projects-title">
      <ReactBitsBackground effect="chrome" speed={0.32} />
      <div className="projects-layout">
        <h2 id="projects-title">{t('nav.projects')}</h2>
        <article className="project-detail" aria-live="polite" aria-atomic="true">
          <div key={selected.id} className="project-cover" aria-hidden="true">
            <ProjectPreview project={selected} />
          </div>
          <div className="project-copy">
            <h3>{selected.name}</h3>
            <p>{t('projects.' + selected.id)}</p>
            <a className="project-action" href={selected.url} target="_blank" rel="noopener noreferrer"
              aria-label={selected.name + ' · ' + t('projects.' + selected.action)}>
              {t('projects.' + selected.action)} <ArrowUpRight aria-hidden="true" size={19} />
            </a>
          </div>
        </article>
        <fieldset className="projects-picker" aria-labelledby="projects-title">
          {projects.map((project, index) => (
            <label key={project.id}>
              <input type="radio" name="project" checked={project === selected}
                aria-label={project.name} onChange={() => setSelected(project)} />
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {project.name}
            </label>
          ))}
        </fieldset>
      </div>
    </section>
  )
}
