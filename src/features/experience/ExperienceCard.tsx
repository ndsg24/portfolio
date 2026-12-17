import { memo } from 'react'
import { companyMarks } from './companyMarks'
import type { ExperienceStop } from './experience.types'

type ExperienceCardProps = {
  stop: ExperienceStop
  active: boolean
  clientLabel: string
}

function ExperienceCard({ stop, active, clientLabel }: ExperienceCardProps) {
  const { role, stage, title } = stop
  const { assignment } = stage
  return (
    <article className="timeline-slide" inert={!active} aria-labelledby={`title-${stage.id}`}>
      <div className="project-reading">
        <header>
          <p className="career-period">{assignment?.period ?? role.period}</p>
          <h3 id={`title-${stage.id}`}>{title}</h3>
          <p className="career-context">
            <strong>{role.company}</strong>
            {assignment && (
              <span>
                {clientLabel} · {companyMarks[assignment.client].label}
              </span>
            )}
          </p>
        </header>
        <div className="project-contributions">
          {stage.contributions.map((action) => (
            <p key={action}>{action}</p>
          ))}
        </div>
      </div>
    </article>
  )
}

export default memo(ExperienceCard)
