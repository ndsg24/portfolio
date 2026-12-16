import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './i18n/config'
import './shared/styles/index.css'
import './shared/styles/wavePalettes.css'
import App from './app/App'

const palette = new URLSearchParams(window.location.search).get('paleta')
if (palette && ['grafito', 'indigo', 'cobre'].includes(palette)) {
  document.documentElement.dataset.wave = palette
}

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root was not found.')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
