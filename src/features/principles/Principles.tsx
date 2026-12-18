import { useState, type CSSProperties } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import { useActiveSection } from '../navigation/useActiveSection'
import WorkflowThread from './WorkflowThread'
import './Principles.css'

export default function Principles() {
  const { copy } = usePortfolio()
  const principles = copy.principles.items
  const { activeSection } = useActiveSection()
  const [paused, setPaused] = useState(false)
  const PlaybackIcon = paused ? Play : Pause

  return (
    <section
      className="bento-section principles-section"
      id="principles"
      tabIndex={-1}
      aria-labelledby="principles-title"
      data-active={activeSection === '#principles'}
      data-paused={paused}
    >
      <div className="principles-layout">
        <div className="workflow-intro">
          <header className="bento-heading workflow-heading">
            <p>{copy.nav.principles}</p>
            <h2 id="principles-title">{copy.principles.title}</h2>
          </header>
          <button
            className="workflow-playback"
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? copy.stack.playTour : copy.stack.pauseTour}
            aria-controls="workflow-steps"
          >
            <PlaybackIcon size={16} aria-hidden="true" />
          </button>
        </div>
        <ol className="workflow" id="workflow-steps" role="list">
          {principles.map((step, index) => (
            <li
              className="workflow-step"
              key={step.id}
              style={{ '--step-delay': `${index * 2.5}s` } as CSSProperties}
            >
              <WorkflowThread step={step.id} />
              <div className="workflow-copy">
                <span className="workflow-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <a className="workflow-contact" href="#contact">
          {copy.principles.cta} <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
