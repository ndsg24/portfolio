import Faq from '../src/features/faq/Faq.tsx'
import { ServiceDocument } from '../src/features/services/ServiceDocument.tsx'
import { About, ResumeLink } from '../src/features/profile/ProfileSections.tsx'
import { projects, caseUrl } from '../src/features/projects/catalog.ts'
import { content } from '../src/i18n/content.ts'
import { companyMarks } from '../src/features/experience/companyMarks.ts'
import type { LanguageCode } from '../src/shared/types.ts'
import type { TranslationResource } from '../src/i18n/i18n.types.ts'
import { stackLayerOrder } from '../src/features/stack/stack.types.ts'
import { languages } from '../src/i18n/languages.ts'
import { languageUrl, profile, siteUrl } from '../src/i18n/profile.ts'
import HeroIntro from '../src/features/hero/HeroIntro.tsx'

// A readable document for the first response, also usable if the interactive bundle never loads.
export default function ProfileDocument({ language }: { language: LanguageCode }) {
  const copy: TranslationResource = content[language]
  return (
    <main>
      <header className="profile-nav">
        <a href="#home" aria-label={profile.name}>
          <img src={siteUrl.pathname + 'logo-mark.svg'} alt="" width="112" height="42" />
        </a>
        <nav aria-label={copy.nav.languageSelector}>
          {languages.map(({ code, label, name }) => (
            <a
              key={code}
              href={languageUrl(code).pathname}
              hrefLang={code}
              lang={code}
              aria-label={name}
              aria-current={code === language ? 'page' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-scene">
          <div aria-hidden="true" className="react-bits-background" data-effect="grainient" />
          <div className="hero-layout">
            <HeroIntro
              title={copy.hero.title}
              years={copy.hero.years}
              latest={copy.work.latest}
              statement={copy.hero.statement}
              work={copy.hero.ctaSecondary}
              contact={copy.hero.ctaPrimary}
            />
          </div>
        </div>
      </section>
      <div className="profile-document">
        <section id="projects">
          <h2>{copy.nav.projects}</h2>
          {projects.map((project) => (
            <article key={project.id}>
              <h3>
                <a href={project.url}>{project.name}</a>
              </h3>
              <p>{copy.projects[project.id]}</p>
              <a href={caseUrl(language, project).pathname}>{copy.cases.read}</a>
            </article>
          ))}
        </section>
        <section id="work">
          <h2>{copy.work.title}</h2>
          {copy.roles.map((role) => (
            <section key={role.companyId} id={role.companyId}>
              <h3>{role.company}</h3>
              <p>
                {role.title} · {role.period}
              </p>
              {role.stages.map((stage) => (
                <article key={stage.id} id={stage.id}>
                  {stage.aliases?.map((alias) => (
                    <span key={alias} id={alias} />
                  ))}
                  {stage.assignment && (
                    <>
                      <h4>{stage.assignment.title}</h4>
                      <p>
                        {stage.assignment.period} · {copy.work.client}:{' '}
                        {companyMarks[stage.assignment.client].label}
                      </p>
                    </>
                  )}
                  {stage.contributions.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </article>
              ))}
            </section>
          ))}
        </section>
        <ServiceDocument language={language} />
        <section id="principles">
          <h2>{copy.principles.title}</h2>
          <ol>
            {copy.principles.items.map((step) => (
              <li key={step.id}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>
        <section id="stack">
          <h2>{copy.stack.title}</h2>
          {stackLayerOrder.map((id) => {
            const group = copy.stack.groups.find((group) => group.id === id)
            if (!group) throw new Error('Missing stack group ' + id + ' in ' + language)
            return (
              <section key={id}>
                <h3>{group.label}</h3>
                <p>{group.items.join(', ')}</p>
              </section>
            )
          })}
        </section>
        <About language={language} />
        <Faq language={language} />
        <section id="contact">
          <h2>{copy.contact.title}</h2>
          <p>{copy.contact.text}</p>
          <p>
            {copy.contact.languagesLabel}: {copy.contact.languages}
          </p>
          <a href={profile.linkedIn}>{copy.contact.cta}</a> · <a href={profile.github}>GitHub</a> ·{' '}
          <a href={'mailto:' + profile.email}>{profile.email}</a> · <ResumeLink language={language} />
        </section>
        <footer>
          {profile.fullName} · {copy.footer.meta}
        </footer>
      </div>
    </main>
  )
}
