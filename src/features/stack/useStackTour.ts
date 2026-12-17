import { useEffect, useRef, useState } from 'react'

const dwellTime = 8_000
const visibilityThreshold = 0.55

export function useStackTour(layerCount: number, onBackdropPauseChange: (paused: boolean) => void) {
  // A fresh selection also renews the dwell time when the current plate is clicked again.
  const [selection, setSelection] = useState({ index: 0, disassembling: false })
  const index = selection.index
  const isLastLayer = index === layerCount - 1
  const layoutRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(false)
  const running = playing && visible

  useEffect(() => {
    onBackdropPauseChange(visible && !playing)
  }, [visible, playing, onBackdropPauseChange])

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
        setSelection((current) => (current.disassembling ? { index: 0, disassembling: false } : current))
      }
    }
    motion.addEventListener('change', respectPreference)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updateVisibility)
      motion.removeEventListener('change', respectPreference)
    }
  }, [])

  useEffect(() => {
    if (!running || selection.disassembling) return
    const timer = window.setTimeout(() => {
      if (isLastLayer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setSelection({ index: selection.index, disassembling: true })
      } else {
        setSelection({ index: isLastLayer ? 0 : selection.index + 1, disassembling: false })
      }
    }, dwellTime)
    return () => window.clearTimeout(timer)
  }, [running, selection, isLastLayer])

  function selectLayer(index: number) {
    setSelection({ index, disassembling: false })
  }

  return {
    layoutRef,
    index,
    playing,
    visible,
    running,
    isLastLayer,
    disassembling: selection.disassembling,
    selectLayer,
    togglePlayback: () => setPlaying((value) => !value),
  }
}
