// Run before parsing the static profile, including on a cached reload.
{
  const root = globalThis.document.documentElement
  let theme = globalThis.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  try {
    const saved = globalThis.localStorage.getItem('portfolio-theme-v2')
    if (saved === 'light' || saved === 'dark') theme = saved
  } catch {
    // Use the system theme when storage is unavailable.
  }
  root.dataset.theme = theme
  root.dataset.starting = globalThis.location.hash.slice(1) || 'home'
  const themeColor = globalThis.document.querySelector('meta[name="theme-color"]')
  if (themeColor) themeColor.content = theme === 'light' ? '#f7f7f3' : '#08090b'

  // Deferred modules have either mounted or failed by DOMContentLoaded.
  globalThis.document.addEventListener('DOMContentLoaded', () => {
    root.removeAttribute('data-starting')
  })
}
