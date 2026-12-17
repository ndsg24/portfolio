import { Download } from 'lucide-react'
import { content } from '../../i18n/content.ts'
import type { LanguageCode } from '../../shared/types.ts'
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

export function About({ language }: Props) {
  const { about, nav, contact } = content[language]
  return (
    <section id="about" className="profile-section" aria-labelledby="about-title" tabIndex={-1}>
      <div className="profile-inner">
        <header className="bento-heading">
          <p>{nav.about}</p>
          <h2 id="about-title">{about.lead}</h2>
        </header>
        <div className="about-story">
          <p>{about.bio}</p>
          <p>{about.approach}</p>
          <p>{contact.text}</p>
          <ResumeLink language={language} />
        </div>
        <div className="about-brands">
          <p>{about.brands}</p>
          <div>
            {careerLinks.map(([id, anchor]) => (
              <a key={id} href={'#' + anchor} data-event="view_experience">
                <img src={companyMarks[id].logoPath} alt={companyMarks[id].label} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
