import { highlightText } from '../../shared/lib/highlightText.tsx'
import type { ComponentType, ReactNode } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { content } from '../../i18n/content.ts'
import type { LanguageCode, ThemeCode } from '../../shared/types.ts'
import { companyMarks } from '../experience/companyMarks.ts'

const careerLinks = [
  ['falabella-logistics', 'falabella-atlas'],
  ['ripley', 'ripley-marketplace'],
  ['cencosud', 'cencosud-unify'],
  ['esmax', 'esmax-benefits'],
  ['amaris', 'itx-lead'],
] as const

type Props = { language: LanguageCode }

export function ResumeLink({ language }: Props) {
  return (
    <a
      className="resume-link"
      href={'/cv/daniel-silva-' + language + '.pdf'}
      download
      data-event="download_cv"
    >
      {content[language].contact.cv}
      <Download size={17} aria-hidden="true" />
    </a>
  )
}

type AboutProps = Props & {
  theme?: ThemeCode
  children?: ReactNode
  Paragraph?: 'p' | ComponentType<{ children: ReactNode; className?: string }>
}

export function About({ language, children, theme = 'dark', Paragraph = 'p' }: AboutProps) {
  const { about, nav, hero } = content[language]
  return (
    <section id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="profile-landscape">
        {children}
        <div className="profile-inner">
          <div className="about-story">
            <div className="about-meta">{nav.about}</div>
            <h2 id="about-title">{about.lead}</h2>
            <Paragraph>{highlightText(about.bio)}</Paragraph>
            <Paragraph className="about-approach">{highlightText(about.approach[theme])}</Paragraph>
            <div className="about-actions">
              <ResumeLink language={language} />
              <a className="about-contact" href="#contact">
                {hero.ctaPrimary} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <nav className="about-brands" aria-labelledby="about-brands-title">
            <p id="about-brands-title">{about.brands}</p>
            <div>
              {careerLinks.map(([id, anchor]) => (
                <a key={id} href={'#' + anchor} data-event="view_experience">
                  <img
                    {...companyMarks[id].size}
                    src={companyMarks[id].logoPath}
                    alt={companyMarks[id].label}
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </section>
  )
}
