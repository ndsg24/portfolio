import { useEffect, useEffectEvent, useRef, useState } from 'react'

export const dwellTime = 8_000
const visibilityThreshold = 0.55

export function useSectionPlayback(onReducedMotion?: () => void) {
  const handleReducedMotion = useEffectEvent(() => onReducedMotion?.())
  const layoutRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(false)
  const running = playing && visible

  useEffect(() => {
    const section = layoutRef.current?.closest('section') ?? layoutRef.current
    if (!section) return
    let inView = false
    const updateVisibility = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = (entry?.intersectionRatio ?? 0) >= visibilityThreshold
        updateVisibility()
      },
      { threshold: visibilityThreshold },
    )
    observer.observe(section)
    document.addEventListener('visibilitychange', updateVisibility)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const respectPreference = () => {
      if (motion.matches) {
        setPlaying(false)
        handleReducedMotion()
      }
    }
    motion.addEventListener('change', respectPreference)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updateVisibility)
      motion.removeEventListener('change', respectPreference)
    }
  }, [])

  return { layoutRef, visible, playing, running, setPlaying }
}
