import { ArrowUpRight, Languages } from 'lucide-react'
import { GitHubLogo } from '../../shared/components/BrandIcons/BrandIcons'
import ReactBitsBackground from '../../shared/components/ReactBitsBackground/ReactBitsBackground'
import { usePortfolio } from '../../app/providers/usePortfolio'
import { profile } from '../../i18n/profile'
import './Contact.css'

export default function Contact() {
  const { t } = usePortfolio()

  return (
    <>
      <div className="contact-watermark" aria-hidden="true">
        <ReactBitsBackground effect="bruma" speed={0.28} />
        <img src={`${import.meta.env.BASE_URL}dani-isotipo-carbon.svg`} alt="" width="369" height="336" />
      </div>
      <div className="contact-reveal">
        <div className="contact-invitation">
          <header className="bento-heading contact-heading">
            <p>{t('nav.contact')}</p>
            <h2>{t('contact.title')}</h2>
          </header>
          <p className="contact-copy">{t('contact.text')}</p>
          <div className="contact-actions">
            <a className="contact-primary" href={profile.linkedIn} target="_blank" rel="noreferrer">
              {t('contact.cta')} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GitHubLogo /> GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="contact-languages">
          <Languages size={18} aria-hidden="true" />
          <span>{t('contact.languagesLabel')}</span>
          <strong>{t('contact.languages')}</strong>
        </div>
      </div>
    </>
  )
}
