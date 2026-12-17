import { memo, type RefObject } from 'react'
import { roadElevation, signOffset, stopSpacing } from './careerRoute'

function RallyCar() {
  return (
    <g className="rally-car">
      <g className="car-body">
        <ellipse cx="0" cy="0" rx="58" ry="3.4" fill="#03070c" opacity=".76" />
        <path className="road-night" d="M49 -18l92 -7v16l-92 -5Z" fill="url(#rally-headlight)" />
        <g stroke="#12191e" strokeWidth="1.3" strokeLinejoin="round">
          <path
            d="M-51 -22l-5 -7 3 -5 12 1 14 -11 27 -2 17 4 19 12 17 4 6 7 -1 10 -7 3 -9 -1 -4 -12 -9 -3 -7 6 -2 10h-40l-4 -12 -9 -3 -9 5 -3 9 -12 -3Z"
            fill="url(#rally-paint)"
          />
          <path d="M-31 -30l12 -11 13 -2 -2 13Z M-3 -43l17 4 16 10 -33 -1Z" fill="url(#rally-window)" />
          <path d="M-48 -29l-10 -3 -1 -4 17 1 4 4Z" fill="#344242" />
        </g>
        <path d="M-50 -22l44 -2 -9 6 -35 2Z" fill="#3d4d35" />
        <path d="M-22 -15l61 -10 7 2 -55 13Z" fill="#f2f7d5" />
        <path d="M-5 -28l-1 17h19l4 -15" fill="none" stroke="#637736" />
        <image
          href={`${import.meta.env.BASE_URL}dani-isotipo-carbon.svg`}
          x="0"
          y="-25"
          width="10"
          height="10"
        />
        <path d="M44 -23l12 2 2 4 -15 -1Z" fill="#fff4cb" />
        <path d="M-54 -24h8v4h-8Z" fill="#fa7358" />
        {[-32, 33].map((x) => (
          <g key={x} transform={`translate(${x} -8)`}>
            <circle r="10" fill="#10161b" stroke="#495156" strokeWidth="1" />
            <circle r="6.5" fill="#bec8c3" />
            <path
              className="rally-wheel"
              d="M-5 0H5 M0 -5V5 M-3.5 -3.5l7 7 M-3.5 3.5l7 -7"
              stroke="#333f43"
              strokeWidth="2"
            />
            <circle r="1.7" fill="#e3e9da" />
          </g>
        ))}
      </g>
    </g>
  )
}

function Ridge({ distant }: { distant?: boolean }) {
  const points = Array.from({ length: 106 }, (_, i) => {
    const relief = 0.45 * Math.sin(i * 1.31) + 0.32 * Math.cos(i * 0.75) + 0.23 * Math.sin(i * 2.63)
    return { x: (i - 19) * (distant ? 85 : 66), y: (distant ? -160 : -77) + relief * (distant ? 95 : 60) }
  })
  return (
    <g className={distant ? 'ridge-distant' : 'ridge-near'}>
      <polygon
        points={points.map(({ x, y }) => `${x},${y}`).join(' ') + ' 8500,320 -2000,320'}
        fill={distant ? 'var(--ridge-back, #262626)' : 'var(--ridge-front, #171717)'}
      />
      {points.map((p, i) => {
        const next = points[i + 1]
        if (!next || next.y < p.y + 9) return null
        return (
          <g key={p.x}>
            <path
              d={`M${p.x} ${p.y}L${next.x} ${next.y}l22 31Z`}
              fill={distant ? 'var(--facet-back, #363636)' : 'var(--facet-front, #242424)'}
            />
            {distant && p.y < -175 && (
              <path
                d={`M${p.x} ${p.y}l23 ${(next.y - p.y) * 0.27} -8 0 -6 -2 -4 1Z`}
                fill="var(--ridge-snow, #696969)"
              />
            )}
          </g>
        )
      })}
    </g>
  )
}

function CareerRoad({
  roadRef,
  stops,
}: {
  roadRef: RefObject<SVGSVGElement | null>
  stops: { id: string; label: string; logo: string }[]
}) {
  const end = stops.length * stopSpacing + 2400
  const road = Array.from({ length: Math.ceil((end + 2400) / 12) + 1 }, (_, i) => {
    const x = i * 12 - 2400
    return `${i ? 'L' : 'M'}${x} ${roadElevation(x).toFixed(2)}`
  }).join(' ')
  return (
    <svg ref={roadRef} className="career-road" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rally-paint" x2=".25" y2="1">
          <stop stopColor="#ecff91" />
          <stop offset=".45" stopColor="#c3f940" />
          <stop offset="1" stopColor="#789e23" />
        </linearGradient>
        <linearGradient id="rally-window" x2="1" y2="1">
          <stop stopColor="#7d969c" />
          <stop offset=".5" stopColor="#263944" />
          <stop offset="1" stopColor="#13242e" />
        </linearGradient>
        <linearGradient id="rally-headlight">
          <stop stopColor="#f5deb3" stopOpacity=".48" />
          <stop offset="1" stopColor="#f5deb3" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="summit-glow" cx=".58" cy=".60" r=".78">
          <stop stopColor="var(--sky-glow, #232323)" />
          <stop offset=".45" stopColor="var(--sky-mid, #0d0d0d)" />
          <stop offset="1" stopColor="var(--sky-edge, #000000)" />
        </radialGradient>
        <g id="pass-fir">
          <path d="M0 -30l-6 14h3l-6 10h4l-4 6H9L5 -6h4l-6 -10h3Z" fill="var(--pine, #101010)" />
          <path d="M0 -27l3 12 -3 -2 4 10 -4 -2Z" fill="var(--pine-light, #323232)" />
        </g>
        <radialGradient id="sun-halo">
          <stop stopColor="#ffdc96" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffd194" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moon-halo">
          <stop stopColor="#c6c6c6" stopOpacity=".19" />
          <stop offset="1" stopColor="#c6c6c6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect className="road-day" width="100%" height="100%" fill="url(#summit-glow)" />
      <g className="road-night">
        {Array.from({ length: 42 }, (_, i) => (
          <circle
            key={i}
            cx={`${(i * 37.3) % 100}%`}
            cy={`${(i * 13.7) % 44}%`}
            r={i % 5 === 0 ? 1.15 : 0.7}
            fill="#dddddd"
            opacity={0.24 + (i % 4) * 0.12}
          />
        ))}
        <circle cx="23%" cy="25%" r="10%" fill="url(#moon-halo)" />
        <circle cx="23%" cy="25%" r="2.2%" fill="#bebebe" opacity=".84" />
      </g>
      <g className="road-day">
        <g>
          <circle cx="58%" cy="15%" r="8%" fill="url(#sun-halo)" />
          <circle cx="58%" cy="15%" r="2.5%" fill="#fff1be" />
        </g>
        <svg width="100%" height="48%" viewBox="0 0 1000 160" preserveAspectRatio="none">
          <path
            d="M-30 104 Q110 94 206 102 T415 97 M470 51 Q551 44 641 50 M768 82 Q878 72 1030 79"
            fill="none"
            stroke="#fff"
            strokeOpacity=".74"
            strokeWidth="2"
          />
        </svg>
      </g>
      <g className="scene-camera">
        <Ridge distant />
        <Ridge />
        <g className="road-world">
          <path d={road + `L${end + 16} 4000H-2400Z`} fill="var(--ground, #090909)" />
          {Array.from({ length: stops.length * 4 + 14 }, (_, i) => {
            const x = (i - 6) * 132 + 22 * Math.sin(i * 2)
            return (
              <g
                key={i}
                transform={`translate(${x} ${roadElevation(x) - 8}) scale(${0.65 + (i % 4) * 0.17})`}
              >
                <use href="#pass-fir" />
                <use href="#pass-fir" transform="translate(13 -4) scale(.68)" />
              </g>
            )
          })}
          {[22, 34, 53].map((y) => (
            <path
              key={y}
              d={road}
              transform={`translate(0 ${y})`}
              stroke="var(--contour, #232323)"
              strokeWidth=".8"
              fill="none"
            />
          ))}
          <path d={road} stroke="var(--road-edge, #757575)" strokeWidth="17" fill="none" />
          <path d={road} stroke="var(--asphalt, #303030)" strokeWidth="14" fill="none" />
          <path
            d={road}
            stroke="var(--lane, #b9b6aa)"
            strokeWidth="1.6"
            strokeDasharray="15 14"
            fill="none"
          />
          {stops.map(({ id, label, logo }, index) => {
            const x = index * stopSpacing + signOffset
            const width = Math.max(74, label.length * 5.5 + 14)
            return (
              <g className="road-sign" key={id} transform={`translate(${x} ${roadElevation(x) - 8})`}>
                <g className="sign-face">
                  <path d="M0 0v-17" stroke="var(--sign-post, #9b9b9b)" strokeWidth="1.25" />
                  <g className="sign-label">
                    <rect x={-width / 2} y="-52" width={width} height="38" rx="3" />
                    <image
                      className="sign-logo"
                      href={logo}
                      x="-23"
                      y="-49"
                      width="46"
                      height="18"
                      preserveAspectRatio="xMidYMid meet"
                    />
                    <text
                      y="-19"
                      textAnchor="middle"
                      fontFamily="var(--sans)"
                      fontSize="10.5"
                      fontWeight="550"
                    >
                      {label}
                    </text>
                  </g>
                </g>
              </g>
            )
          })}
          <RallyCar />
        </g>
      </g>
    </svg>
  )
}
export default memo(CareerRoad)
