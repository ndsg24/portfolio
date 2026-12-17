import { ArrowUpRight, Download, Plus } from 'lucide-react'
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

export function Services({ language }: Props) {
  const { services, nav, principles } = content[language]
  return (
    <section id="services" className="profile-section" aria-labelledby="services-title" tabIndex={-1}>
      <div className="profile-inner">
        <div className="service-heading">
          <header className="bento-heading">
            <p>{nav.services}</p>
            <h2 id="services-title">{services.title}</h2>
          </header>
          <a className="profile-link" href="#contact">
            {principles.cta}
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
        <div className="service-list">
          {services.offers.map(([title, description]) => (
            <div className="service-item" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
          <h3 className="service-faq">{services.faq}</h3>
          {services.questions.map(([title, description]) => (
            <details
              name="faq"
              key={title}
              onToggle={({ currentTarget }) => {
                if (currentTarget.open) currentTarget.scrollIntoView({ block: 'nearest' })
              }}
            >
              <summary>
                {title}
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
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
