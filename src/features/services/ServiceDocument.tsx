import { Plus } from 'lucide-react'
import { content } from '../../i18n/content.ts'
import type { LanguageCode } from '../../shared/types.ts'

type Props = { language: LanguageCode }

export function Questions({ language }: Props) {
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
      {services.offers.map(({ name, description, goal }) => (
        <article key={name}>
          <h3>{name}</h3>
          <p>
            {goal}. {description}
          </p>
        </article>
      ))}
      <Questions language={language} />
    </section>
  )
}
