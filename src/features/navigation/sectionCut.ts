let current: ViewTransition | undefined

export function isSectionCutActive() {
  return current !== undefined
}

// Only snapshot a change of section. Leave nested scroll areas and timeline stops alone.
export function startSectionCut(destination: HTMLElement, move: () => void): boolean {
  if (
    typeof document.startViewTransition !== 'function' ||
    !matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)').matches
  )
    return false

  const section = destination.closest('section')
  if (!section) return false
  const { top, bottom } = section.getBoundingClientRect()
  if (top < innerHeight / 2 && bottom > innerHeight / 2) return false

  current?.skipTransition()
  document.getElementById('brand-loader')?.remove()
  const root = document.documentElement
  root.dataset.cut = top > 0 ? 'forward' : 'back'
  const transition = document.startViewTransition(move)
  current = transition
  const clear = () => {
    if (current !== transition) return
    current = undefined
    root.removeAttribute('data-cut')
  }
  void transition.finished.then(clear, clear)
  return true
}
