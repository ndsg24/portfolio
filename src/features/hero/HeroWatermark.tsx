// Original contours of the Dani Silva isotipo in brand coordinates.
const silhouette =
  'M49 32L136 0H282L349 74L318 187L239 247H147L178 196H216L250 167L269 94L242 63H127L174 126L0 265L23 177L88 125L37 65L98 32Z'

export default function HeroWatermark() {
  return (
    <svg className="hero-watermark" viewBox="-4 -4 357 324" aria-hidden="true" focusable="false">
      <path className="hero-monogram" d={silhouette} fill="currentColor" pathLength="1" />
      <path className="hero-underline" d="M118 269H295L273 316H83Z" fill="currentColor" />
    </svg>
  )
}
