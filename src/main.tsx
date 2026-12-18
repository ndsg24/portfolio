import './i18n/config'

// Expose local interaction marks to the browser performance panel without sending visitor data.
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return
  const action = event.target.closest<HTMLElement>('[data-event]')?.dataset.event
  if (action) performance.mark('portfolio:' + action)
})

function waitForMotion(loader: HTMLElement) {
  return Promise.allSettled(loader.getAnimations({ subtree: true }).map((animation) => animation.finished))
}

async function startPage() {
  const rootElement = document.getElementById('root')
  if (!rootElement) throw new Error('Root element #root was not found.')
  const loader = document.getElementById('brand-loader')
  try {
    if (loader) loader.dataset.phase = 'arriving'

    // Download and evaluate the app during the zoom, then mount in the still frame.
    const [{ mount }] = await Promise.all([import('./app/mount'), loader && waitForMotion(loader)])
    await mount(rootElement)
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
