import { useEffect, useMemo, useRef, useState } from 'react'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import SearchBar from '../../components/SearchBar/SearchBar'
import Filters from '../../components/Filters/Filters'
import ProcessCard from '../../components/ProcessCard/ProcessCard'
import Pagination from '../../components/Pagination/Pagination'
import ProcessDetailsModal from '../../components/ProcessDetailsModal/ProcessDetailsModal'
import { DEFAULT_PAGE_SIZE } from '../../constants/selectionProcessConstants'
import { getCandidateProcesses } from '../../services/candidateProcessesService'
import './CandidateProcessesPage.css'

/** Candidate selection processes page integrating shared components, grid, pagination, and details modal. */
export default function CandidateProcessesPage({ onStartExam }) {
  const [searchInput, setSearchInput] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [filters, setFilters] = useState({})
  const [currentPage, setCurrentPage] = useState(1)
  const [processes, setProcesses] = useState([])
  const [totalItems, setTotalItems] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [summary, setSummary] = useState({ totalProcesses: 0, availableExams: 0 })
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [selectedProcess, setSelectedProcess] = useState(null)
  const [examNotice, setExamNotice] = useState(null)
  const [retryToken, setRetryToken] = useState(0)
  const resultsTopRef = useRef(null)

  useEffect(() => {
    let cancelled = false

    async function fetchProcesses() {
      try {
        const result = await getCandidateProcesses({
          query: submittedQuery,
          filters,
          page: currentPage,
          pageSize: DEFAULT_PAGE_SIZE,
        })
        if (cancelled) return
        setProcesses(result.items)
        setTotalItems(result.totalItems)
        setTotalPages(result.totalPages)
        if (result.currentPage !== currentPage) {
          setCurrentPage(result.currentPage)
        }
        setSummary(result.summary)
        setErrorMessage('')
      } catch (error) {
        if (cancelled) return
        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar os processos seletivos.'
        )
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    fetchProcesses()

    return () => {
      cancelled = true
    }
  }, [submittedQuery, filters, currentPage, retryToken])

  const activeFiltersCount = useMemo(
    () => Object.values(filters).filter(Boolean).length,
    [filters]
  )

  const hasActiveCriteria = Boolean(submittedQuery) || activeFiltersCount > 0

  const rangeStart = totalItems === 0 ? 0 : (currentPage - 1) * DEFAULT_PAGE_SIZE + 1
  const rangeEnd = Math.min(currentPage * DEFAULT_PAGE_SIZE, totalItems)

  function handleSearchInputChange(nextValue) {
    setSearchInput(nextValue)
    if (nextValue === '' && submittedQuery !== '') {
      setIsLoading(true)
      setErrorMessage('')
      setCurrentPage(1)
      setSubmittedQuery('')
    }
  }

  function handleSearchSubmit(trimmedQuery) {
    if (trimmedQuery !== submittedQuery || currentPage !== 1) {
      setIsLoading(true)
      setErrorMessage('')
    }
    setCurrentPage(1)
    setSubmittedQuery(trimmedQuery)
  }

  function handleFiltersChange(nextFilters) {
    setIsLoading(true)
    setErrorMessage('')
    setCurrentPage(1)
    setFilters(nextFilters)
  }

  function handleResetAll() {
    setIsLoading(true)
    setErrorMessage('')
    setSearchInput('')
    setSubmittedQuery('')
    setFilters({})
    setCurrentPage(1)
  }

  function handleRetry() {
    setIsLoading(true)
    setErrorMessage('')
    setRetryToken(prev => prev + 1)
  }

  function handlePageChange(nextPage) {
    if (nextPage === currentPage) return
    setIsLoading(true)
    setErrorMessage('')
    setCurrentPage(nextPage)
    resultsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleStartExam(process) {
    if (typeof onStartExam === 'function') {
      onStartExam(process)
      return
    }

    setSelectedProcess(null)
    setExamNotice({
      processId: process.id,
      roleTitle: process.roleTitle,
      targetPath: `${process.exam?.targetHref ?? '/prova'}/${process.id}`,
    })
  }

  return (
    <div className="mainrh-candidate-processes">
      <Header authenticated profileHref="/perfil" />

      <main className="mainrh-candidate-processes__main">
        <section className="mainrh-candidate-processes__hero" aria-labelledby="candidate-processes-heading">
          <div className="mainrh-candidate-processes__hero-text">
            <span className="mainrh-candidate-processes__kicker">Área do Candidato</span>
            <h1 id="candidate-processes-heading" className="mainrh-candidate-processes__title">
              Meus Processos Seletivos
            </h1>
            <p className="mainrh-candidate-processes__subtitle">
              Acompanhe o andamento das suas candidaturas em cada etapa e acesse suas provas disponíveis.
            </p>
          </div>

          <div className="mainrh-candidate-processes__summary" aria-label="Resumo dos processos">
            <div className="mainrh-candidate-processes__stat">
              <span className="mainrh-candidate-processes__stat-value">{summary.totalProcesses}</span>
              <span className="mainrh-candidate-processes__stat-label">Processos inscritos</span>
            </div>
            <div className="mainrh-candidate-processes__stat mainrh-candidate-processes__stat--highlight">
              <span className="mainrh-candidate-processes__stat-value">{summary.availableExams}</span>
              <span className="mainrh-candidate-processes__stat-label">Provas liberadas</span>
            </div>
          </div>
        </section>

        <section
          ref={resultsTopRef}
          className="mainrh-candidate-processes__controls"
          aria-label="Busca e filtros de processos"
        >
          <div className="mainrh-candidate-processes__search-wrap">
            <SearchBar
              value={searchInput}
              onChange={handleSearchInputChange}
              onSearch={handleSearchSubmit}
              placeholder="Pesquisar por processo, cargo ou setor"
              label="Pesquisar processos seletivos"
              variant="outlined"
            />
          </div>
          <div className="mainrh-candidate-processes__filters-wrap">
            <Filters value={filters} onChange={handleFiltersChange} />
          </div>
        </section>

        {examNotice && (
          <div className="mainrh-candidate-processes__notice" role="status">
            <div className="mainrh-candidate-processes__notice-content">
              <strong>Ação de prova preparada:</strong> redirecionamento para{' '}
              <code>{examNotice.targetPath}</code> ({examNotice.roleTitle}) pronto para integração com o roteador.
            </div>
            <button
              type="button"
              className="mainrh-candidate-processes__notice-close"
              onClick={() => setExamNotice(null)}
              aria-label="Dispensar aviso"
            >
              Fechar
            </button>
          </div>
        )}

        <div className="mainrh-candidate-processes__results-bar">
          <p className="mainrh-candidate-processes__count" role="status">
            {isLoading
              ? 'Carregando processos seletivos...'
              : totalItems > 0
                ? `Exibindo ${rangeStart}–${rangeEnd} de ${totalItems} processo(s) seletivo(s)`
                : `Exibindo 0 de ${summary.totalProcesses} processo(s) seletivo(s)`}
          </p>

          {hasActiveCriteria && !isLoading && processes.length > 0 && (
            <button
              type="button"
              className="mainrh-candidate-processes__reset"
              onClick={handleResetAll}
            >
              Limpar busca e filtros
            </button>
          )}
        </div>

        {errorMessage ? (
          <div className="mainrh-candidate-processes__empty" role="alert">
            <h2>Erro ao carregar processos</h2>
            <p>{errorMessage}</p>
            <button
              type="button"
              className="mainrh-candidate-processes__empty-button"
              onClick={handleRetry}
            >
              Tentar novamente
            </button>
          </div>
        ) : isLoading ? (
          <div className="mainrh-candidate-processes__grid" aria-busy="true">
            {[1, 2, 3, 4, 5, 6].map(item => (
              <div key={item} className="mainrh-candidate-processes__skeleton" aria-hidden="true" />
            ))}
          </div>
        ) : processes.length === 0 ? (
          <div className="mainrh-candidate-processes__empty">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <h2>Nenhum processo seletivo encontrado</h2>
            <p>
              Não encontramos candidaturas compatíveis com os critérios informados. Tente ajustar a busca ou limpar os filtros.
            </p>
            {hasActiveCriteria && (
              <button
                type="button"
                className="mainrh-candidate-processes__empty-button"
                onClick={handleResetAll}
              >
                Limpar busca e filtros
              </button>
            )}
          </div>
        ) : (
          <>
            <section
              className="mainrh-candidate-processes__grid"
              aria-label="Lista de processos seletivos do candidato"
            >
              {processes.map(process => (
                <ProcessCard
                  key={process.id}
                  process={process}
                  onSelect={setSelectedProcess}
                />
              ))}
            </section>

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                disabled={isLoading}
              />
            )}
          </>
        )}
      </main>

      <ProcessDetailsModal
        process={selectedProcess}
        onClose={() => setSelectedProcess(null)}
        onStartExam={handleStartExam}
      />

      <Footer />
    </div>
  )
}
