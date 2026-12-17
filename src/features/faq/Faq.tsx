import type { PropsWithChildren } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { content } from '../../i18n/content.ts'
import type { LanguageCode } from '../../shared/types.ts'

export default function Faq({ language, children }: PropsWithChildren<{ language: LanguageCode }>) {
  const { faq, hero } = content[language]
  const [first, ...rest] = faq.title.split(' ')
  return (
    <section id="faq" className="faq-section" tabIndex={-1} aria-labelledby="faq-title">
      {children}
      <div className="faq-layout">
        <h2 id="faq-title">
          {first} <span>{rest.join(' ')}</span>
        </h2>
        <div className="faq-list">
          {faq.questions.map(([question, answer], index) => (
            <details
              name="faq"
              open={index === 0}
              key={question}
              onToggle={({ currentTarget }) => {
                if (!currentTarget.open) return
                const section = currentTarget.closest('section')
                if (!section || section.scrollHeight <= section.clientHeight) return
                const overflow =
                  currentTarget.getBoundingClientRect().bottom - section.getBoundingClientRect().bottom
                if (overflow > 0) section.scrollBy({ top: overflow + 12, behavior: 'instant' })
              }}
            >
              <summary>
                {question}
                <Plus size={28} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <a href="#contact">
          {hero.ctaPrimary}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
