import { projectImages } from './projectImages.ts'
import { useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Minimize2,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import { content } from '../../i18n/content'
import Header from '../navigation/Header'
import { caseUrl, nextProject, type Project } from './catalog'
import './CaseDialog.css'

export default function CaseDialog({ project, close }: { project: Project; close: () => void }) {
  const { currentLanguage } = usePortfolio()
  const { cases, projects, caseDetails, hero } = content[currentLanguage]
  const detail = caseDetails[project.id]
  const [challenge, solution] = cases[project.id]
  const panels = [
    { title: cases.overview, text: projects[project.id] },
    { title: cases.challenge, text: challenge },
    { title: cases.solution, text: solution },
    { title: cases.decision, text: detail.decision, phone: true },
    { title: cases.journey, text: null },
  ] as const
  const [index, setIndex] = useState(0)
  const [preview, setPreview] = useState<'desktop' | 'mobile' | null>(null)
  const zoom = useRef<HTMLButtonElement>(null)
  const exitPreview = () => {
    setPreview(null)
    zoom.current?.focus({ preventScroll: true })
  }
  const panel = panels[index] ?? panels[0]
  const highlightPhone = 'phone' in panel
  const next = nextProject(project)
  const swiped = useRef(false)
  const start = useRef<{ x: number; y: number } | null>(null)
  const move = (offset: number) => {
    if (preview) setPreview(preview === 'desktop' ? 'mobile' : 'desktop')
    else setIndex((value) => (value + panels.length + offset) % panels.length)
  }
  const base = '/projects/' + project.image
  const images = projectImages(base)
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = dialog.current
    element?.showModal()
    element?.querySelector<HTMLButtonElement>('.case-close')?.focus({ preventScroll: true })
    return () => element?.close()
  }, [])
  return (
    <dialog
      className="case-dialog"
      ref={dialog}
      aria-labelledby="case-title"
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        if (
          event.defaultPrevented ||
          event.altKey ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          dialog.current?.querySelector('.mobile-menu.open, .language-menu')
        )
          return
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }}
      onCancel={(event) => {
        event.preventDefault()
        if (preview) exitPreview()
        else close()
      }}
    >
      <Header forceCompact />
      <button type="button" className="case-close" aria-label={cases.close} onClick={close}>
        <X size={22} aria-hidden="true" />
      </button>
      <main
        className="case-viewer"
        data-preview={preview}
        onTouchStart={(event) => {
          swiped.current = false
          const point = event.touches[0]
          start.current = point && event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
        }}
        onTouchEnd={(event) => {
          const point = event.changedTouches[0]
          const origin = start.current
          start.current = null
          if (!point || !origin) return
          const delta = point.clientX - origin.x
          if (Math.abs(delta) > Math.max(44, Math.abs(point.clientY - origin.y) * 1.5)) {
            swiped.current = true
            move(delta < 0 ? 1 : -1)
          }
        }}
      >
        <div className="case-visual" data-phone={highlightPhone}>
          <img
            {...images.desktop}
            srcSet={preview === 'desktop' ? undefined : images.desktop.srcSet}
            fetchPriority="high"
            className="case-wide"
            alt=""
          />
          <img
            {...images.mobile}
            srcSet={preview === 'mobile' ? undefined : images.mobile.srcSet}
            className="case-phone"
            alt=""
          />
          <button
            type="button"
            className="case-zoom"
            ref={zoom}
            aria-label={preview ? cases.collapse : cases.expand}
            onPointerDown={() => {
              swiped.current = false
            }}
            onClick={(event) => {
              if (swiped.current && event.detail) return
              if (preview) exitPreview()
              else
                setPreview(
                  highlightPhone || window.matchMedia('(orientation: portrait)').matches
                    ? 'mobile'
                    : 'desktop',
                )
            }}
          >
            {preview ? <Minimize2 aria-hidden="true" /> : <Maximize2 aria-hidden="true" />}
          </button>
        </div>
        {preview && (
          <div className="case-devices">
            {(['desktop', 'mobile'] as const).map((device) => (
              <button
                key={device}
                type="button"
                aria-pressed={preview === device}
                onClick={() => setPreview(device)}
              >
                {device === 'desktop' ? <Monitor aria-hidden="true" /> : <Smartphone aria-hidden="true" />}
                {cases[device]}
              </button>
            ))}
          </div>
        )}
        <div className="case-viewer-body">
          <div className="case-heading">
            <p className="case-byline">{detail.kind}</p>
            <h1 id="case-title">{project.name}</h1>
          </div>
          <div className="case-reading" aria-live="polite" aria-atomic="true">
            <div key={index}>
              <h2>{panel.title}</h2>
              {panel.text ? (
                <p>{panel.text}</p>
              ) : (
                <ol className="case-path">
                  {detail.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
            </div>
          </div>
          <div className="case-actions">
            <a
              className="project-action"
              data-event="open_project_demo"
              href={project.url}
              rel="noreferrer"
              target="_blank"
            >
              {projects[project.action]}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact">
              {hero.ctaPrimary}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <a href={caseUrl(currentLanguage, next).pathname} aria-label={cases.next + ' · ' + next.name}>
              {cases.next}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="case-controls">
          <button
            className="case-arrow"
            type="button"
            aria-label={cases.previousPanel}
            onClick={() => move(-1)}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <div className="case-picker" role="group" aria-labelledby="case-title">
            {panels.map(({ title }, position) => (
              <button
                type="button"
                key={title}
                aria-label={title}
                aria-pressed={index === position}
                onClick={() => setIndex(position)}
              >
                <span>{title}</span>
              </button>
            ))}
          </div>
          <button className="case-arrow" type="button" aria-label={cases.nextPanel} onClick={() => move(1)}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </main>
    </dialog>
  )
}
