import PortfolioLayout from './PortfolioLayout'
import { PortfolioProvider } from './providers/PortfolioProvider'

function App() {
  return (
    <PortfolioProvider>
      <PortfolioLayout />
    </PortfolioProvider>
  )
}

export default App
