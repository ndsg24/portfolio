// A gesture changes the current view without adding a history entry for every stop.
export function replaceNavigationFragment(id: string) {
  const hash = `#${id}`
  if (location.hash !== hash) history.replaceState(history.state, '', hash)
}
