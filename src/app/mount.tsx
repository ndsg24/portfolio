import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import App from './App'

export function mount(rootElement: HTMLElement) {
  // Keep the original, localized document available if React or a lazy chunk fails.
  const fallback = rootElement.cloneNode(true) as HTMLElement
  const root = createRoot(rootElement, {
    onUncaughtError() {
      console.error('Portfolio rendering failed. Restoring the static page.')
      document.documentElement.removeAttribute('data-starting')
      rootElement.replaceWith(fallback)
    },
  })

  flushSync(() => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
}
