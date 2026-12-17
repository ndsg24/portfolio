import './i18n/config'
import './shared/styles/wavePalettes.css'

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

function waitForMotion(loader: HTMLElement) {
  return Promise.allSettled(loader.getAnimations({ subtree: true }).map((animation) => animation.finished))
}

async function startPage() {
  const rootElement = document.getElementById('root')
  if (!rootElement) throw new Error('Root element #root was not found.')
  const loader = document.getElementById('brand-loader')
  try {
    if (loader) {
      loader.dataset.phase = 'arriving'
      await waitForMotion(loader)
    }

    // Mount during the still frame, so layout cannot interrupt either zoom.
    const { mount } = await import('./app/mount')
    if (import.meta.env.DEV) {
      const preview = new URLSearchParams(location.search)
      if (preview.get('scroll') === 'vertical') await import('./features/navigation/VerticalPreview.css')
      if (preview.get('rail') === 'scale') await import('./features/navigation/ScalePreview.css')
    }
    mount(rootElement)
    if (loader?.isConnected && rootElement.isConnected) {
      loader.dataset.phase = 'revealing'
      await waitForMotion(loader)
    }
  } catch (error) {
    console.error('Unable to start the interactive portfolio.', error)
  } finally {
    loader?.remove()
  }
}

void startPage()
