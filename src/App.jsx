import { TelaProva } from './pages/TelaProva/TelaProva'
import './App.css'

function App() {
  function handleIniciarProva() {
    alert('Iniciando a prova!')
  }

  return (
    <TelaProva onIniciarProva={handleIniciarProva} />
  )
}

export default App