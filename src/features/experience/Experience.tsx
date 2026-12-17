import { memo, useMemo } from 'react'
import type { CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import ReactBitsBackground from '../../shared/components/ReactBitsBackground/ReactBitsBackground'
import { useTheme } from '../../app/providers/useTheme'
import CareerRoad from './CareerRoad'
import ExperienceMap from './ExperienceMap'
import { companyMarks } from './companyMarks'
import ExperienceCard from './ExperienceCard'
import { useExperienceTimeline } from './useExperienceTimeline'
import './Experience.css'

function Experience() {
  const { roles, t } = usePortfolio()
  const { theme } = useTheme()
  const employers = useMemo(() => [...roles].reverse(), [roles])
  const stops = useMemo(
    () =>
      employers.flatMap((role) => {
        return [...role.stages].reverse().map((stage) => ({
          role,
          stage,
          title: stage.assignment?.title ?? role.title,
        }))
      }),
    [employers],
  )
  const { sectionRef, stageRef, trackRef, routeRef, active, goTo, onKeyDown } = useExperienceTimeline(
    stops.length,
  )
  const roadStops = useMemo(
    () =>
      stops.map(({ role, stage }) => ({
        id: stage.id,
        label: stage.assignment ? companyMarks[stage.assignment.client].label : role.company,
        logo: companyMarks[stage.assignment?.client ?? role.companyId].logoPath,
      })),
    [stops],
  )
  const previous = stops[active - 1]
  const current = stops[active]
  const next = stops[active + 1]
  const counter = (value: number) => String(value).padStart(2, '0')

  return (
    <section
      id="work"
      tabIndex={-1}
      data-surface="journey"
      aria-labelledby="experience-title"
      className="experience-section"
      ref={sectionRef}
      onKeyDown={onKeyDown}
      style={{ '--intervals': Math.max(0, stops.length - 1) } as CSSProperties}
    >
      {stops.map(({ stage, role }, index) => (
        <div
          key={stage.id}
          className="timeline-anchor"
          style={{ '--stop': index } as CSSProperties}
          aria-hidden="true"
          id={stage.id}
        >
          {stage.aliases?.map((id) => (
            <span key={id} id={id} />
          ))}
          {stops[index - 1]?.role !== role && <span id={role.companyId} />}
        </div>
      ))}
      <div className="timeline-stage" ref={stageRef}>
        {theme === 'dark' && <ReactBitsBackground effect="bruma" speed={0.24} />}
        <header className="timeline-heading">
          <div>
            <h2 id="experience-title">{t('nav.work')}</h2>
            <p className="timeline-range">2019 — 2026</p>
            <button
              type="button"
              className="timeline-shortcut"
              onClick={() => goTo(stops.length - 1)}
              disabled={active === stops.length - 1}
            >
              {t('work.latest')} <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="timeline-controls">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label={t('work.previous')}
              disabled={!active}
            >
              <ArrowLeft aria-hidden="true" />
              {previous && (
                <span className="neighbor-project">
                  <small>{t('work.previous')}</small>
                  {previous.title}
                </span>
              )}
            </button>
            <span aria-hidden="true">
              {counter(active + 1)} <i>/</i> {counter(stops.length)}
            </span>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label={t('work.next')}
              disabled={active === stops.length - 1}
            >
              {next && (
                <span className="neighbor-project">
                  <small>{t('work.next')}</small>
                  {next.title}
                </span>
              )}
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </header>

        <CareerRoad roadRef={routeRef} stops={roadStops} />

        <div className="timeline-window" role="region" aria-label={t('work.role')} tabIndex={0}>
          <div className="timeline-track" ref={trackRef}>
            {stops.map((stop, index) => (
              <ExperienceCard
                key={stop.stage.id}
                stop={stop}
                active={index === active}
                clientLabel={t('work.client')}
              />
            ))}
          </div>
        </div>

        <ExperienceMap
          label={t('work.title')}
          stops={stops}
          employers={employers}
          active={active}
          goTo={goTo}
        />
        <span className="timeline-announcement" role="status">
          {current && `${current.role.company} · ${current.title}`}
        </span>
      </div>
    </section>
  )
}

export default memo(Experience)
