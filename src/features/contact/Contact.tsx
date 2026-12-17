import { useState } from 'react'
import { ResumeLink } from '../profile/ProfileSections'
import { Copy, Check, ArrowUpRight, Languages } from 'lucide-react'
import { GitHubLogo } from '../../shared/components/BrandIcons/BrandIcons'
import ReactBitsBackground from '../../shared/components/ReactBitsBackground/ReactBitsBackground'
import { usePortfolio } from '../../app/providers/usePortfolio'
import { profile } from '../../i18n/profile'
import './Contact.css'

export default function Contact() {
  const { t, currentLanguage } = usePortfolio()
  const [status, setStatus] = useState<'copy' | 'copied' | 'manual'>('copy')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }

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
          <p className="contact-copy">{t('contact.pitch')}</p>
          <div className="contact-email">
            <a href={'mailto:' + profile.email} data-event="contact_email">
              {profile.email}
            </a>
            <button
              type="button"
              onClick={() => void copyEmail()}
              aria-label={t('contact.copy')}
              title={t('contact.copy')}
            >
              {status === 'copied' ? (
                <Check aria-hidden="true" size={18} />
              ) : (
                <Copy aria-hidden="true" size={18} />
              )}
            </button>
            <span role="status">{status === 'copy' ? '' : t('contact.' + status)}</span>
          </div>
          <div className="contact-actions">
            <ResumeLink language={currentLanguage} />
            <a
              className="contact-primary"
              data-event="contact_linkedin"
              href={profile.linkedIn}
              target="_blank"
              rel="noreferrer"
            >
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
