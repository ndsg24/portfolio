import { useRef } from 'react'
import { useSeen } from '../../shared/lib/useSeen'
import { usePortfolio } from '../../app/providers/usePortfolio'
import ReactBitsBackground from '../../shared/components/ReactBitsBackground/ReactBitsBackground'
import { useActiveSection } from '../navigation/useActiveSection'
import HeroIntro from './HeroIntro'
import { useHeroDeparture } from './useHeroDeparture'
import './Hero.css'

export default function Hero() {
  const { copy } = usePortfolio()
  const { activeSection } = useActiveSection()
  const heroRef = useHeroDeparture()
  const copyRef = useRef<HTMLDivElement>(null)
  const seen = useSeen(copyRef, 0.5)
  return (
    <section ref={heroRef} className="hero" id="home" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero-runway">
        <div className="hero-scene">
          <ReactBitsBackground effect="grainient" visibilityRef={heroRef} speed={0.7} />
          <div className="hero-layout">
            <div className="hero-copy" ref={copyRef} data-seen={seen} data-active={activeSection === '#home'}>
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
        </div>
      </div>
    </section>
  )
}
