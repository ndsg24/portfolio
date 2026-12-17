import { highlightText } from '../../shared/lib/highlightText.tsx'
import type { PointerEvent } from 'react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '../../i18n/profile.ts'
import HeroWatermark from './HeroWatermark.tsx'

type Props = {
  title: string
  statement: string
  contact: string
  years: string
  latest: string
  work: string
}

export default function HeroIntro({ title, statement, contact, work, years, latest }: Props) {
  function followPointer(event: PointerEvent<HTMLHeadingElement>) {
    if (event.pointerType === 'touch') return
    const heading = event.currentTarget
    const bounds = heading.getBoundingClientRect()
    heading.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
    heading.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
  }

  return (
    <>
      <HeroWatermark />
      <p className="hero-byline">{profile.role}</p>
      <h1
        id="hero-title"
        onPointerMove={followPointer}
        onPointerLeave={({ currentTarget }) => {
          currentTarget.style.removeProperty('--pointer-x')
          currentTarget.style.removeProperty('--pointer-y')
        }}
      >
        {title}
      </h1>
      <p className="hero-statement">{highlightText(statement)}</p>
      <div className="hero-actions">
        <a className="hero-work" href="#projects" data-event="view_project">
          {work} <ArrowDown size={18} aria-hidden="true" />
        </a>
        <a className="hero-contact" href="#contact">
          {contact} <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
      <div className="hero-meta">
        <a
          className="hero-proof"
          data-event="view_experience"
          href="#esmax-benefits"
          aria-label={years + ' · ' + latest}
        >
          {years} <ArrowUpRight aria-hidden="true" />
        </a>
        <span className="hero-location">
          <MapPin aria-hidden="true" /> Chile
        </span>
      </div>
    </>
  )
}
