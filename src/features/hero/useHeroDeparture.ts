import { useEffect, useRef } from 'react'

export function useHeroDeparture() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = ref.current
    if (!hero) return
    const layout = hero.querySelector<HTMLElement>('.hero-layout')
    const scene = hero.querySelector<HTMLElement>('.hero-scene')
    if (!layout || !scene) return
    const sizeCover = () => {
      const style = getComputedStyle(scene)
      const required = layout.offsetHeight + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
      hero.toggleAttribute('data-pinned', required <= window.innerHeight)
    }
    const observer = new ResizeObserver(sizeCover)
    observer.observe(layout)
    window.addEventListener('resize', sizeCover)
    sizeCover()
    const release = () => {
      observer.disconnect()
      window.removeEventListener('resize', sizeCover)
    }
    if (CSS.supports('animation-timeline: scroll(root block)') && CSS.supports('animation-range: 0px 100dvh'))
      return release

    // Sticky handles positioning even on browsers without scroll-driven animations.
    let lastProgress = -1
    function update() {
      if (!hero) return
      const { top, height } = hero.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, -top / height))
      if (progress === lastProgress) return
      lastProgress = progress
      hero.style.setProperty('--cover-opacity', String(1 - progress))
      hero.style.setProperty('--cover-copy', String(Math.max(0, 1 - progress / 0.65)))
      hero.style.setProperty('--cover-visibility', progress === 1 ? 'hidden' : 'visible')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      release()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return ref
}
