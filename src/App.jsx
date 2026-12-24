import { BrowserRouter } from 'react-router-dom'
import { ScreenReaderAnnouncerProvider } from './contexts/ScreenReaderAnnouncerProvider'
import RouteAnnouncer from './components/Accessibility/ScreenReaderAnnouncer/RouteAnnouncer'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <BrowserRouter>
      <ScreenReaderAnnouncerProvider>
        <RouteAnnouncer />
        <AppRoutes />
      </ScreenReaderAnnouncerProvider>
    </BrowserRouter>
  )
}

export default App
