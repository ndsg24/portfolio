import { useId } from 'react'

// Original contours of the Dani Silva isotipo in brand coordinates.
const silhouette =
  'M49 32L136 0H282L349 74L318 187L239 247H147L178 196H216L250 167L269 94L242 63H127L174 126L0 265L23 177L88 125L37 65L98 32Z'
const underline = 'M118 269H295L273 316H83Z'

export default function HeroWatermark() {
  const id = useId()
  return (
    <svg className="hero-watermark" viewBox="-4 -4 357 324" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id + '-shape'}>
          <path d={silhouette + ' ' + underline} />
        </clipPath>
        <linearGradient id={id + '-light'}>
          <stop stopColor="var(--name-glow)" stopOpacity="0" />
          <stop offset="0.38" stopColor="var(--name-glow)" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="0.67" stopColor="var(--brand-lime)" />
          <stop offset="1" stopColor="var(--brand-lime)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="hero-monogram" d={silhouette} fill="currentColor" pathLength="1" />
      <path className="hero-underline" d={underline} fill="currentColor" />
      <g clipPath={'url(#' + id + '-shape)'}>
        <g transform="skewX(-24)">
          <rect className="hero-glint" x="-130" width="180" height="316" fill={'url(#' + id + '-light)'} />
        </g>
      </g>
    </svg>
  )
}
