import ProjectCase from '../features/projects/ProjectCase'
import { findCase } from '../features/projects/catalog'
import PortfolioLayout from './PortfolioLayout'
import { PortfolioProvider } from './providers/PortfolioProvider'

function App() {
  const detail = findCase(window.location.pathname)
  return <PortfolioProvider>{detail ? <ProjectCase {...detail} /> : <PortfolioLayout />}</PortfolioProvider>
}

export default App
