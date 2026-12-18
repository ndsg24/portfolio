import { useEffect, useRef, useState } from 'react'

const COMPACT_SCROLL_THRESHOLD = 132
const EXPANDED_SCROLL_THRESHOLD = 72

export function useHeaderCompact(initialCompact: boolean): boolean {
  const [isCompact, setIsCompact] = useState(initialCompact)

  const compact = useRef(initialCompact)

  useEffect(() => {
    function update() {
      const next = window.scrollY > (compact.current ? EXPANDED_SCROLL_THRESHOLD : COMPACT_SCROLL_THRESHOLD)
      if (next === compact.current) return
      compact.current = next
      setIsCompact(next)
    }

    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return isCompact
}
