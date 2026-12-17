import type { WorkflowStep } from './principles.types'

// All four drawings share their endpoints so the thread continues from step to step.
function strand(step: WorkflowStep['id'], spread: number) {
  switch (step) {
    case 'discover':
      return `M4 ${50 + spread} C24 ${50 + spread * 2}, 41 ${50 - spread * 2.2}, 63 50 S84 ${50 + spread * 0.32}, 100 ${50 + spread * 0.32}`
    case 'plan':
      return `M0 ${50 + spread * 0.32} C24 ${50 + spread * 0.32}, 31 ${50 + spread * 2.5}, 51 ${50 + spread * 2.5} S76 ${50 + spread * 0.32}, 100 ${50 + spread * 0.32}`
    case 'build':
      return `M0 ${50 + spread * 0.32} C22 ${50 + spread * 0.32}, 24 ${15 + spread}, 44 ${42 + spread} S66 ${88 - spread}, 77 ${56 - spread} Q86 ${47 - spread}, 100 ${50 + spread * 0.32}`
    case 'deliver':
      return `M0 ${50 + spread * 0.32} C28 ${50 + spread * 0.32}, 45 ${50 + spread * 2}, 77 50 H93`
  }
}

const spreads = [-14, -10.5, -7, -3.5, 0, 3.5, 7, 10.5, 14]

export default function WorkflowThread({ step }: { step: WorkflowStep['id'] }) {
  return (
    <svg className="workflow-thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <g>
        {spreads.map((spread) => (
          <path
            key={spread}
            className={spread === 0 ? 'workflow-track' : undefined}
            d={strand(step, spread)}
          />
        ))}
        <path className="workflow-signal" d={strand(step, 0)} />
        <path className="workflow-pulse workflow-pulse-edge" d={strand(step, 0)} pathLength="1" />
        {[-7, 0, 7].map((spread) => (
          <path className="workflow-pulse" key={spread} d={strand(step, spread)} pathLength="1" />
        ))}
      </g>
    </svg>
  )
}
