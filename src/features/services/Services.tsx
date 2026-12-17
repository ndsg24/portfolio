import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { content } from '../../i18n/content'
import type { LanguageCode } from '../../shared/types'
import ReactBitsBackground from '../../shared/components/ReactBitsBackground/ReactBitsBackground'
import { caseUrl, projects } from '../projects/catalog'
import { Questions } from './ServiceDocument'

export function Services({ language }: { language: LanguageCode }) {
  const { services, nav } = content[language]
  const [active, setActive] = useState(0)
  const [showQuestions, setShowQuestions] = useState(false)
  const { offers } = services
  const selected = offers[active] ?? offers[0]
  if (!selected) return null
  const examples = {
    web: caseUrl(language, projects[0]).pathname,
    custom: '#ripley-marketplace',
    integration: '#cencosud-unify',
    consulting: '#falabella-atlas',
  }
  const step = (offset: number) => setActive((value) => (value + offset + offers.length) % offers.length)

  return (
    <section id="services" className="services-section" aria-labelledby="services-title" tabIndex={-1}>
      <div className="services-stage">
        <ReactBitsBackground effect="filaments" speed={0.55} />
        <header className="services-header">
          <h2 id="services-title">{nav.services}</h2>
          <button
            className="services-switch"
            type="button"
            aria-controls="services-panel"
            aria-expanded={showQuestions}
            onClick={() => setShowQuestions((value) => !value)}
          >
            {showQuestions ? services.back : services.faq} <Plus size={18} aria-hidden="true" />
          </button>
        </header>
        <div id="services-panel" className="services-panel">
          {showQuestions ? (
            <Questions language={language} />
          ) : (
            <>
              <div className="services-feature">
                <button
                  type="button"
                  className="services-step"
                  aria-label={services.previous}
                  onClick={() => step(-1)}
                >
                  <ArrowLeft aria-hidden="true" />
                </button>
                <div className="service-message" aria-live="polite" aria-atomic="true">
                  <div key={selected.id} className="service-reveal">
                    <h3>{selected.goal}</h3>
                    <p>{selected.description}</p>
                    <div className="services-actions">
                      <a className="services-contact" href="#contact">
                        {services.contact}
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                      <a
                        className="service-example"
                        href={examples[selected.id]}
                        data-event={selected.id === 'web' ? 'view_project' : 'view_experience'}
                      >
                        {selected.example}
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="services-step"
                  aria-label={services.next}
                  onClick={() => step(1)}
                >
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
              <fieldset className="services-picker" aria-labelledby="services-title">
                {offers.map(({ id, name }, index) => (
                  <label key={id}>
                    <input
                      type="radio"
                      name="service"
                      value={id}
                      checked={index === active}
                      onChange={() => setActive(index)}
                    />
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {name}
                  </label>
                ))}
              </fieldset>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
