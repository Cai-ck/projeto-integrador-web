import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { FontSizeProvider } from './contexts/FontSizeContext'
import './styles/accessibility.css'

function App() {
  return (
    <FontSizeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </FontSizeProvider>
  )
}

export default App