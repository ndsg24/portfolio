import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { language } from '../i18n/config'
import App from './App'

export function mount(rootElement: HTMLElement) {
  // Keep the original, localized document available if React or a lazy chunk fails.
  const fallback = rootElement.cloneNode(true) as HTMLElement
  return new Promise<void>((resolve, reject) => {
    const root = createRoot(rootElement, {
      onUncaughtError(error) {
        console.error('Portfolio rendering failed. Restoring the static page.')
        document.documentElement.removeAttribute('data-starting')
        rootElement.replaceWith(fallback)
        reject(new Error('Failed to mount portfolio', { cause: error }))
      },
    })

    // Let React yield to the browser without revealing an incomplete frame.
    root.render(
      <StrictMode>
        <App language={language} ready={resolve} />
      </StrictMode>,
    )
  })
}
