import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Header from '../features/navigation/Header'
import { Services } from '../features/services/Services'
import '../features/services/Services.css'
import Faq from '../features/faq/Faq'
import '../features/faq/Faq.css'
import Contact from '../features/contact/Contact'
import Footer from '../shared/components/Footer/Footer'
import { About } from '../features/profile/ProfileSections'
import '../features/profile/ProfileSections.css'
import Hero from '../features/hero/Hero'
import Experience from '../features/experience/Experience'
import CaseDialog from '../features/projects/CaseDialog'
import { useProjectCase } from '../features/projects/useProjectCase'
import Projects from '../features/projects/Projects'
import Principles from '../features/principles/Principles'
import ReactBitsBackground from '../shared/components/ReactBitsBackground/ReactBitsBackground'
import BlurText from '../shared/components/BlurText/BlurText'
import ScrollProgress from '../features/navigation/ScrollProgress'
import LazySectionFallback from '../shared/components/LazySectionFallback/LazySectionFallback'
import NavigationProvider from '../features/navigation/NavigationProvider'
import { usePortfolio } from './providers/usePortfolio'
import { useTheme } from './providers/useTheme'

const StackSection = lazy(() => import('../features/stack/StackSection'))

export default function PortfolioLayout() {
  const { t, currentLanguage } = usePortfolio()
  const { project, close, follow } = useProjectCase(currentLanguage)
  const { theme } = useTheme()
  const [backdropPaused, setBackdropPaused] = useState(false)

  const stackRef = useRef<HTMLElement>(null)
  const [loadStack, setLoadStack] = useState(() => window.location.hash === '#stack')

  useEffect(() => {
    const section = stackRef.current
    if (loadStack || !section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setLoadStack(true)
      },
      { rootMargin: '100% 0px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [loadStack])

  return (
    <div className="site-shell" onClick={follow}>
      <a className="skip-link" href="#main-content">
        {t('nav.skipContent')}
      </a>
      <div aria-hidden="true" className="ambient-background" />
      <NavigationProvider caseOpen={!!project}>
        {project ? (
          <CaseDialog key={project.id} project={project} close={close} />
        ) : (
          <>
            <ScrollProgress />
            <Header />
          </>
        )}
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Projects caseOpen={!!project} />
          <Experience />
          <Services language={currentLanguage} caseOpen={!!project} />
          <div className="bruma-sections">
            <div className="bruma-backdrop" aria-hidden="true">
              <ReactBitsBackground effect="bruma" speed={0.42} paused={backdropPaused} />
            </div>
            <Principles />
            <section
              className="bento-section stack-section"
              id="stack"
              ref={stackRef}
              tabIndex={loadStack ? -1 : 0}
              onFocus={() => setLoadStack(true)}
              aria-label={t('nav.stack')}
            >
              <Suspense fallback={<LazySectionFallback />}>
                {loadStack ? (
                  <StackSection onBackdropPauseChange={setBackdropPaused} />
                ) : (
                  <h2>{t('stack.title')}</h2>
                )}
              </Suspense>
            </section>
          </div>
          <About language={currentLanguage} theme={theme} Paragraph={BlurText}>
            <ReactBitsBackground effect="andes" speed={0.5} />
          </About>
          <Faq language={currentLanguage}>
            <ReactBitsBackground effect="ribbons" speed={0.78} />
          </Faq>
          <section className="contact-section" id="contact" tabIndex={-1} aria-label={t('nav.contact')}>
            <Contact />
            <Footer />
          </section>
        </main>
      </NavigationProvider>
    </div>
  )
}
