import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './i18n/config'
import './shared/styles/wavePalettes.css'
import App from './app/App'

// Expose local interaction marks to the browser performance panel without sending visitor data.
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return
  const action = event.target.closest<HTMLElement>('[data-event]')?.dataset.event
  if (action) performance.mark('portfolio:' + action)
})

const palette = new URLSearchParams(window.location.search).get('paleta')
if (palette && ['grafito', 'indigo', 'cobre'].includes(palette)) {
  document.documentElement.dataset.wave = palette
}

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root was not found.')
}

// Keep the original, localized document available if React or a lazy chunk fails.
const fallback = rootElement.cloneNode(true) as HTMLElement
const root = createRoot(rootElement, {
  onUncaughtError() {
    console.error('Portfolio rendering failed. Restoring the static page.')
    document.documentElement.removeAttribute('data-starting')
    rootElement.replaceWith(fallback)
  },
})

// Commit the real section positions before the browser resolves the initial fragment.
flushSync(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})

const loader = document.getElementById('brand-loader')
if (loader && rootElement.isConnected) {
  loader.dataset.ready = ''
  // Remove the overlay immediately for reduced motion, or when its exit ends or is cancelled.
  void Promise.allSettled(loader.getAnimations().map((animation) => animation.finished)).then(() =>
    loader.remove(),
  )
}
