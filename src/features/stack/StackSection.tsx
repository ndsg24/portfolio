import { useEffect, useMemo, useRef } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  GitBranch,
  IterationCw,
  Layers,
  Mail,
  Pause,
  Play,
  SquareTerminal,
  TestTubeDiagonal,
  type Workflow,
} from 'lucide-react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import StackPlates from './StackPlates'
import { areaIcons } from './stackIcons'
import { techLogos } from './techLogos'
import { stackLayerOrder } from './stack.types'
import { useStackTour } from './useStackTour'
import './StackSection.css'

const conceptIcons: Record<string, typeof Workflow> = {
  Scrum: IterationCw,
  Codex: SquareTerminal,
  DDD: Layers,
  CQRS: GitBranch,
  TDD: TestTubeDiagonal,
  'Azure Service Bus': Mail,
}
const stepNumber = (index: number) => String(index + 1).padStart(2, '0')

export default function StackSection({
  onBackdropPauseChange,
}: {
  onBackdropPauseChange: (paused: boolean) => void
}) {
  const { copy } = usePortfolio()
  const stackGroups = copy.stack.groups
  const groups = useMemo(
    () => [...stackGroups].sort((a, b) => stackLayerOrder.indexOf(a.id) - stackLayerOrder.indexOf(b.id)),
    [stackGroups],
  )
  const {
    layoutRef,
    index,
    visible,
    playing,
    running,
    disassembling,
    isLastLayer,
    selectLayer,
    togglePlayback,
  } = useStackTour(groups.length, onBackdropPauseChange)
  const stepsRef = useRef<HTMLFieldSetElement>(null)
  useEffect(() => {
    const strip = stepsRef.current
    const step = strip?.querySelector<HTMLElement>('.stack-step:has(:checked)')
    if (!visible || !strip || !step) return
    const center = () => {
      if (strip.scrollWidth <= strip.clientWidth) return
      strip.scrollLeft = step.offsetLeft - (strip.clientWidth - step.offsetWidth) / 2
    }
    center()
    window.addEventListener('resize', center)
    return () => window.removeEventListener('resize', center)
  }, [index, visible, groups])
  const selected = groups[index]
  if (!selected) return null
  const PlaybackIcon = playing ? Pause : Play
  const playbackLabel = playing ? copy.stack.pauseTour : copy.stack.playTour

  return (
    <div className="stack-layout" ref={layoutRef} data-visible={visible}>
      <header className="stack-heading">
        <h2>{copy.stack.title}</h2>
        <div className="stack-controls">
          <span className="stack-count">
            {stepNumber(index)} / {stepNumber(groups.length - 1)}
          </span>
          <button
            type="button"
            disabled={index === 0}
            onClick={() => selectLayer(index - 1)}
            aria-label={copy.stack.previousLayer}
          >
            <ArrowLeft />
          </button>
          <button type="button" onClick={togglePlayback} aria-label={playbackLabel} title={playbackLabel}>
            <PlaybackIcon />
          </button>
          <button
            type="button"
            disabled={isLastLayer}
            onClick={() => selectLayer(index + 1)}
            aria-label={copy.stack.nextLayer}
          >
            <ArrowRight />
          </button>
        </div>
      </header>
      <div className="stack-scene">
        <StackPlates
          groups={groups}
          activeIndex={index}
          onSelect={selectLayer}
          disassembling={disassembling}
          running={running}
          onDisassembled={() => selectLayer(0)}
        />
        <div className="stack-tools" id="stack-tools" key={selected.id}>
          <p>{copy.stack.stages[selected.id]}</p>
          <h3>{selected.label}</h3>
          <ul aria-label={copy.stack.toolsLabel}>
            {selected.items.map((name) => {
              const logo = techLogos[name]
              const Icon = conceptIcons[name] ?? areaIcons[selected.id]
              return (
                <li key={name}>
                  {logo ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={logo.path} />
                    </svg>
                  ) : (
                    <Icon aria-hidden="true" />
                  )}
                  <span>{name}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <fieldset ref={stepsRef} className="stack-steps" aria-label={copy.stack.areaLabel}>
        {groups.map((group, step) => (
          <label key={group.id} className="stack-step" data-built={step <= index}>
            <input
              type="radio"
              name="stack-area"
              value={group.id}
              checked={step === index}
              aria-controls="stack-tools"
              onChange={() => selectLayer(step)}
              onClick={() => {
                if (step === index) selectLayer(step)
              }}
            />
            <small aria-hidden="true">{stepNumber(step)}</small>
            <span>{group.label}</span>
          </label>
        ))}
      </fieldset>
    </div>
  )
}
