import { ArrowUpRight, Plus } from 'lucide-react'
import { content } from '../../i18n/content.ts'
import type { LanguageCode } from '../../shared/types.ts'

export default function Faq({ language }: { language: LanguageCode }) {
  const { faq, hero } = content[language]
  return (
    <section id="faq" className="faq-section" tabIndex={-1} aria-labelledby="faq-title">
      <div className="faq-layout">
        <h2 id="faq-title">{faq.title}</h2>
        <div className="faq-list">
          {faq.questions.map(([question, answer]) => (
            <details
              name="faq"
              key={question}
              onToggle={({ currentTarget }) => {
                if (currentTarget.open) currentTarget.scrollIntoView({ block: 'nearest' })
              }}
            >
              <summary>
                {question}
                <Plus size={20} aria-hidden="true" />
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
