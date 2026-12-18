import type { CSSProperties } from 'react'
import type { StackGroup } from './stack.types'
import { areaIcons } from './stackIcons'

const plate = 'M7 0H191L200 9V185L189 196H9L0 187V7Z'
const projection = 'matrix(1.10 .29 -1.22 .37 307 0)'
const traces = Array.from({ length: 8 }, (_, index) => {
  const offset = index * 10
  return `M${10 + offset} 8v${16 + offset * 0.18}l18 18v14 M${190 - offset} 188v-${14 + offset * 0.22}l-18 -18v-13`
}).join(' ')
const contacts = Array.from({ length: 16 }, (_, index) => `M${98 + index * 6.4} ${72 + index * 1.69}v4`).join(
  ' ',
)

type Props = {
  groups: StackGroup[]
  activeIndex: number
  onSelect: (index: number) => void
  disassembling: boolean
  running: boolean
  onDisassembled: () => void
}

export default function StackPlates({
  groups,
  activeIndex,
  onSelect,
  disassembling,
  running,
  onDisassembled,
}: Props) {
  // Keep the top and bottom plates aligned with the guides as layers change.
  const spacing = 260 / Math.max(1, groups.length - 1)
  return (
    <svg
      className="stack-plates"
      viewBox="0 0 600 485"
      aria-hidden="true"
      data-disassembling={disassembling}
      data-running={running}
    >
      <path className="stack-guides" d="M84 108v261M516 87v270M298 151v275" />
      {groups.map(({ id, label }, index) => {
        const state = index === activeIndex ? 'active' : index < activeIndex ? 'built' : 'future'
        const lift = state === 'future' ? 40 : state === 'active' ? 16 : 0
        const offset = 325 - index * spacing - (disassembling ? 40 : lift)
        const Icon = areaIcons[id]
        return (
          <g
            key={id}
            className="stack-plate"
            data-layer={id}
            data-state={disassembling ? 'future' : state}
            style={
              {
                transform: `translateY(${offset}px)`,
                '--unstack-distance': `${40 - lift}px`,
                '--unstack-delay': `${(groups.length - 1 - index) * 240}ms`,
              } as CSSProperties
            }
            onClick={() => onSelect(index)}
            onAnimationEnd={(event) => {
              if (
                disassembling &&
                index === 0 &&
                event.target === event.currentTarget &&
                event.animationName === 'stack-release'
              )
                onDisassembled()
            }}
          >
            <title>{label}</title>
            <path className="stack-blueprint" transform={projection} d={plate} />
            <g className="stack-board">
              <path
                className="stack-board-side"
                d="M68 68L78 74 289 130 308 129 527 61V68L308 136 289 137 78 81 68 75Z"
              />
              <g transform={projection}>
                <path className="stack-board-face" d={plate} />
                <g className="stack-board-traces">
                  <path d="M11 12h174l4 4v166l-5 5H14l-5-5V17Z" />
                  <path d={traces} />
                  <rect x="61" y="54" width="76" height="79" rx="9" />
                </g>
                {index === groups.length - 1 ? (
                  <image
                    href={`${import.meta.env.BASE_URL}dani-isotipo-carbon.svg`}
                    x="67"
                    y="61"
                    width="64"
                    height="64"
                  />
                ) : (
                  <Icon x="71" y="64" width="58" height="58" />
                )}
              </g>
              <path className="stack-board-traces" d={contacts} />
            </g>
            <path className="stack-plate-hit" transform={projection} d={plate} />
          </g>
        )
      })}
    </svg>
  )
}
