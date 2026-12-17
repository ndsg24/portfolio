import { content } from '../../i18n/content.ts'
import type { LanguageCode } from '../../shared/types.ts'

type Props = { language: LanguageCode }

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
    </section>
  )
}
