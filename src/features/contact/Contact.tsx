import { useEffect, useState } from 'react'
import { ResumeLink } from '../profile/ProfileSections'
import { Copy, Check, ArrowUpRight, Languages } from 'lucide-react'
import { GitHubLogo, LinkedInLogo } from '../../shared/components/BrandIcons/BrandIcons'
import ReactBitsBackground from '../../shared/components/ReactBitsBackground/ReactBitsBackground'
import { usePortfolio } from '../../app/providers/usePortfolio'
import { profile } from '../../i18n/profile'
import './Contact.css'

export default function Contact() {
  const { copy, currentLanguage } = usePortfolio()
  const [status, setStatus] = useState<'copy' | 'copied' | 'manual'>('copy')

  useEffect(() => {
    if (status === 'copy') return
    const timer = window.setTimeout(() => setStatus('copy'), 4000)
    return () => window.clearTimeout(timer)
  }, [status])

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
      <ReactBitsBackground effect="orbit" speed={0.55} />
      <div className="contact-reveal">
        <div className="contact-invitation">
          <header className="contact-heading">
            <p>{copy.nav.contact}</p>
            <h2>{copy.contact.title}</h2>
          </header>
          <p className="contact-copy">{copy.contact.pitch}</p>
          <div className="contact-email">
            <a href={'mailto:' + profile.email} data-event="contact_email">
              {profile.email} <ArrowUpRight aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => void copyEmail()}
              aria-label={copy.contact.copy}
              title={copy.contact.copy}
            >
              {status === 'copied' ? (
                <Check aria-hidden="true" size={18} />
              ) : (
                <Copy aria-hidden="true" size={18} />
              )}
            </button>
            <span role="status">{status === 'copy' ? '' : copy.contact[status]}</span>
          </div>
          <div className="contact-actions">
            <a
              className="contact-primary"
              aria-label={copy.contact.cta}
              data-event="contact_linkedin"
              href={profile.linkedIn}
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInLogo /> LinkedIn <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GitHubLogo /> GitHub <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <ResumeLink language={currentLanguage} />
          </div>
        </div>
        <div className="contact-languages">
          <Languages size={18} aria-hidden="true" />
          <span>{copy.contact.languagesLabel}</span>
          <strong>{copy.contact.languages}</strong>
        </div>
      </div>
    </>
  )
}
