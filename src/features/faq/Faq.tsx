import type { PropsWithChildren } from 'react'
import { ArrowUpRight, Flag, Timer, Rocket } from 'lucide-react'
import { content } from '../../i18n/content.ts'
import type { LanguageCode } from '../../shared/types.ts'

const icons = [Flag, Timer, Rocket]

export default function Faq({ language, children }: PropsWithChildren<{ language: LanguageCode }>) {
  const { faq, hero } = content[language]
  return (
    <section id="faq" className="faq-section" tabIndex={-1} aria-labelledby="faq-title">
      <div className="faq-stage">
        {children}
        <div className="faq-layout">
          <h2 id="faq-title">{faq.title}</h2>
          <div className="faq-list">
            {faq.questions.map(([question, answer], index) => {
              const Icon = icons[index]
              return (
                <article key={question}>
                  {Icon && <Icon aria-hidden="true" strokeWidth={1.65} />}
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </article>
              )
            })}
          </div>
          <a href="#contact">
            {hero.ctaPrimary}
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
