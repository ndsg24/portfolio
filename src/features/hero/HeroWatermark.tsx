import { useId } from 'react'
import { brandMark, silhouette, underline } from '../../shared/brand/mark.ts'

export default function HeroWatermark() {
  const id = useId()
  return (
    <svg className="hero-watermark" viewBox="-4 -4 357 324" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id + '-shape'}>
          <path d={brandMark} />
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
