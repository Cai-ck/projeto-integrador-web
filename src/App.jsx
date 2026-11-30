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

/* --- CÓDIGO TEMPORÁRIO ORIGINAL DE TESTE DOS COMPONENTES (NÃO APAGAR) ---
import { useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import SearchBar from './components/SearchBar/SearchBar'
import Filters from './components/Filters/Filters'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [filters, setFilters] = useState({})

  function handleFiltersChange(nextFilters) {
    setFilters(nextFilters)
    const activeCount = Object.values(nextFilters).filter(Boolean).length
    setMessage(activeCount ? `${activeCount} filtro(s) selecionado(s).` : 'Nenhum filtro selecionado.')
  }

  function handleSearch(query) {
    setMessage(query ? `Pesquisa enviada: “${query}”.` : 'Digite um cargo para pesquisar.')
  }

  // Montagem temporária para conferir os componentes antes da integração das páginas.
  return (
    <div className="component-test">
      <Header
        onLogin={() => setMessage('Entrar: ação aguardando integração com a página de login.')}
        onRegister={() => setMessage('Cadastrar: ação aguardando integração com a página de cadastro.')}
      />
      <main className="component-test__main">
        <h1>Encontre sua próxima oportunidade</h1>
        <p className="component-test__description">Teste temporário dos componentes compartilhados do MainRH.</p>
        <div className="component-test__search">
          <SearchBar onSearch={handleSearch} />
        </div>
        <div className="component-test__filters">
          <Filters value={filters} onChange={handleFiltersChange} />
        </div>
        <p className="component-test__feedback" role="status">{message}</p>
      </main>
      <Footer />
    </div>
  )
}

export default App
*/