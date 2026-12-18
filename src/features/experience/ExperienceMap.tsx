import type { CSSProperties } from 'react'
import { lineHeightAt } from './careerRoute'
import { companyMarks } from './companyMarks'
import type { ExperienceStop, Role } from './experience.types'

const railCurve = Array.from({ length: 81 }, (_, index) => {
  const progress = index / 80
  return `${index ? 'L' : 'M'}${progress * 1000} ${lineHeightAt(progress)}`
}).join(' ')

type ExperienceMapProps = {
  label: string
  stops: ExperienceStop[]
  employers: Role[]
  active: number
  goTo: (index: number) => void
}

export default function ExperienceMap({ label, stops, employers, active, goTo }: ExperienceMapProps) {
  return (
    <nav className="timeline-map" aria-label={label} style={{ '--stops': stops.length } as CSSProperties}>
      <div className="journey-line" aria-hidden="true">
        <svg viewBox="0 0 1000 32" preserveAspectRatio="none">
          <path d={railCurve} />
          <path className="journey-traveled" d={railCurve} />
        </svg>
        {stops.map(({ stage }, index) => {
          const progress = index / Math.max(1, stops.length - 1)
          return <i key={stage.id} style={{ top: lineHeightAt(progress), left: `${progress * 100}%` }} />
        })}
        <img className="journey-marker" src={`${import.meta.env.BASE_URL}dani-isotipo-carbon.svg`} alt="" />
      </div>
      {stops.map(({ stage, role, title }, index) => {
        const number = String(index + 1).padStart(2, '0')
        const destination = [stage.assignment?.period ?? role.period, title].join(' · ')
        return (
          <button
            type="button"
            key={stage.id}
            onClick={() => goTo(index)}
            aria-label={`${number}. ${role.company} · ${destination}`}
            data-destination={destination}
            aria-current={active === index ? 'step' : undefined}
          >
            <span>{number}</span>
          </button>
        )
      })}
      {employers.map((role) => (
        <span
          key={role.companyId}
          className="timeline-employer"
          data-company={role.companyId}
          style={{ gridColumn: `span ${role.stages.length}` }}
        >
          <img
            {...companyMarks[role.companyId].size}
            src={companyMarks[role.companyId].logoPath}
            alt={role.company}
            title={role.company}
          />
        </span>
      ))}
    </nav>
  )
}
