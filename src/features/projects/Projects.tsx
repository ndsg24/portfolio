import { projectImages } from './projectImages.ts'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import ReactBitsBackground from '../../shared/components/ReactBitsBackground/ReactBitsBackground'
import { dwellTime, useSectionPlayback } from '../../shared/lib/useSectionPlayback'
import { caseUrl, findCase, projects, type Project } from './catalog'
import './Projects.css'

function ProjectPreview({ project }: { project: Project }) {
  const base = import.meta.env.BASE_URL + 'projects/' + project.image
  const images = projectImages(base)
  return (
    <>
      <img
        {...images.desktop}
        sizes={'auto, ' + images.desktop.sizes}
        className="project-desktop"
        alt=""
        loading="lazy"
      />
      <img
        {...images.mobile}
        sizes={'auto, ' + images.mobile.sizes}
        className="project-phone"
        alt=""
        loading="lazy"
      />
    </>
  )
}

export default function Projects({ caseOpen = false }: { caseOpen?: boolean }) {
  const { t, currentLanguage } = usePortfolio()
  const [activeIndex, setActiveIndex] = useState(() => {
    const id =
      findCase(window.location.pathname)?.project.id ??
      new URLSearchParams(window.location.search).get('project')
    return Math.max(
      0,
      projects.findIndex((project) => project.id === id),
    )
  })
  const selected = projects[activeIndex] ?? projects[0]
  const { layoutRef, playing, running, setPlaying } = useSectionPlayback()
  const [hoveringLink, setHoveringLink] = useState(false)
  const rotating = running && !hoveringLink && !caseOpen
  const playbackLabel = t(playing ? 'projects.pause' : 'projects.play')

  useEffect(() => {
    if (!rotating) return
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % projects.length)
    }, dwellTime)
    return () => window.clearInterval(timer)
  }, [rotating])

  return (
    <section id="projects" className="projects-section" tabIndex={-1} aria-labelledby="projects-title">
      <ReactBitsBackground effect="chrome" speed={0.32} paused={!playing || caseOpen} />
      <div className="projects-layout" ref={layoutRef}>
        <h2 id="projects-title">{t('nav.projects')}</h2>
        <article className="project-detail" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
          <div key={selected.id} className="project-cover" aria-hidden="true">
            <ProjectPreview project={selected} />
          </div>
          <div className="project-copy">
            <h3>{selected.name}</h3>
            <p>{t('projects.' + selected.id)}</p>
            <div
              className="project-links"
              onFocus={() => setPlaying(false)}
              onMouseEnter={() => setHoveringLink(true)}
              onMouseLeave={() => setHoveringLink(false)}
            >
              <a
                className="project-action"
                data-event="open_project_demo"
                href={selected.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={selected.name + ' · ' + t('projects.' + selected.action)}
              >
                {t('projects.' + selected.action)} <ArrowUpRight aria-hidden="true" size={19} />
              </a>
              <a
                className="case-link"
                aria-haspopup="dialog"
                href={caseUrl(currentLanguage, selected).pathname}
                data-event="view_project"
              >
                {t('cases.read')}
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </article>
        <div className="project-controls">
          <button
            type="button"
            className="project-playback"
            aria-label={playbackLabel}
            title={playbackLabel}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <fieldset className="projects-picker" aria-labelledby="projects-title">
            {projects.map((project, index) => (
              <label key={project.id}>
                <input
                  type="radio"
                  name="project"
                  checked={project === selected}
                  aria-label={project.name}
                  onFocus={() => setPlaying(false)}
                  onChange={() => setActiveIndex(index)}
                />
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {project.name}
              </label>
            ))}
          </fieldset>
        </div>
      </div>
    </section>
  )
}
