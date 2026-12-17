import { silhouette, underline } from '../../shared/brand/mark.ts'

export default function HeroWatermark() {
  return (
    <svg className="hero-watermark" viewBox="-4 -4 357 324" aria-hidden="true" focusable="false">
      <path className="hero-monogram" d={silhouette} fill="currentColor" pathLength="1" />
      <path className="hero-underline" d={underline} fill="currentColor" />
    </svg>
  )
}
