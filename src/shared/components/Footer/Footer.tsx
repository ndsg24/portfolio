import { memo } from 'react'
import { ArrowUp } from 'lucide-react'
import { usePortfolio } from '../../../app/providers/usePortfolio'
import './Footer.css'

function Footer() {
  const { copy } = usePortfolio()

  return (
    <footer className="footer">
      <strong className="footer-identity">{copy.footer.copyright}</strong>
      <span className="footer-meta">{copy.footer.meta}</span>
      <a className="footer-back-top" href="#home">
        {copy.footer.backToTop}
        <ArrowUp size={15} aria-hidden="true" />
      </a>
    </footer>
  )
}

export default memo(Footer)
