import { useEffect, useState } from 'react'
import { dwellTime, useSectionPlayback } from '../../shared/lib/useSectionPlayback'

export function useStackTour(layerCount: number, onBackdropPauseChange: (paused: boolean) => void) {
  // A fresh selection also renews the dwell time when the current plate is clicked again.
  const [selection, setSelection] = useState({ index: 0, disassembling: false })
  const index = selection.index
  const isLastLayer = index === layerCount - 1
  const { layoutRef, visible, playing, running, setPlaying } = useSectionPlayback(() => {
    setSelection((current) => (current.disassembling ? { index: 0, disassembling: false } : current))
  })

  useEffect(() => {
    onBackdropPauseChange(visible && !playing)
  }, [visible, playing, onBackdropPauseChange])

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
