import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { content } from '../../i18n/content.ts'
import type { LanguageCode } from '../../shared/types.ts'

const sculptures = ['web', 'custom', 'integration', 'consulting'] as const
type Props = { language: LanguageCode }

function Questions({ language }: Props) {
  const { services } = content[language]
  return (
    <div className="services-questions">
      <h3>{services.faq}</h3>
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
  )
}

// Keep every service and answer readable if the interactive application cannot load.
export function ServiceDocument({ language }: Props) {
  const { services } = content[language]
  return (
    <section id="services">
      <h2>{services.title}</h2>
      {services.offers.map(([name, summary]) => (
        <article key={name}>
          <h3>{name}</h3>
          <p>{summary}</p>
        </article>
      ))}
      <Questions language={language} />
    </section>
  )
}

export function Services({ language }: Props) {
  const { services, nav } = content[language]
  const [active, setActive] = useState(0)
  const [showQuestions, setShowQuestions] = useState(false)

  return (
    <section id="services" className="services-section" aria-labelledby="services-title" tabIndex={-1}>
      <div className="services-stage">
        <header className="services-header">
          <h2 id="services-title">{nav.services}</h2>
          <button
            className="services-switch"
            type="button"
            aria-controls="services-panel"
            aria-expanded={showQuestions}
            onClick={() => setShowQuestions((value) => !value)}
          >
            {services.faq}
            <Plus size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="services-art" aria-hidden="true">
          {sculptures.map((name, index) => (
            <img
              key={name}
              data-current={active === index}
              src={'/services/' + name + '.webp'}
              loading="lazy"
              width="1200"
              height="1200"
              alt=""
            />
          ))}
        </div>
        <div className="services-panel" id="services-panel">
          {showQuestions ? (
            <Questions language={language} />
          ) : (
            <div className="services-options">
              {services.offers.map(([name, description], index) => {
                const selected = index === active
                return (
                  <article key={name} className="service-option">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={selected}
                        aria-disabled={selected}
                        aria-controls={'service-' + String(index)}
                        onClick={() => setActive(index)}
                      >
                        <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                        {name}
                        <ArrowRight aria-hidden="true" strokeWidth={2.3} />
                      </button>
                    </h3>
                    <div
                      className="service-description"
                      id={'service-' + String(index)}
                      aria-hidden={!selected}
                    >
                      <div>
                        <p>{description}</p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
        <a className="services-contact" href="#contact">
          {services.contact}
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
