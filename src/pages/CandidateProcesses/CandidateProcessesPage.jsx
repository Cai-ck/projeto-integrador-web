import { useCallback, useEffect, useRef, useState } from 'react'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import SearchBar from '../../components/SearchBar/SearchBar'
import Filters from '../../components/Filters/Filters'
import CandidateProcessCard from '../../components/CandidateProcessCard/CandidateProcessCard'
import Pagination from '../../components/Pagination/Pagination'
import ProcessDetailsModal from '../../components/ProcessDetailsModal/ProcessDetailsModal'
import ScreenReaderAnnouncer from '../../components/Accessibility/ScreenReaderAnnouncer/ScreenReaderAnnouncer'
import { useCandidateProcesses } from '../../hooks/useCandidateProcesses'
import { useScreenReaderAnnouncer } from '../../hooks/useScreenReaderAnnouncer'
import '../../styles/accessibility.css'
import './CandidateProcessesPage.css'

function formatProcessCount(count) {
  return count === 1
    ? '1 processo seletivo'
    : `${count} processos seletivos`
}

function buildResultsAnnouncement({
  shownCount,
  totalItems,
  currentPage,
  totalPages,
  action,
}) {
  if (totalItems === 0) {
    if (action === 'reset') {
      return 'Busca e filtros limpos. Nenhum processo seletivo encontrado.'
    }

    if (action === 'clear_filters') {
      return 'Filtros limpos. Nenhum processo seletivo encontrado.'
    }

    return 'Nenhum processo seletivo encontrado para os filtros aplicados.'
  }

  const base = `Exibindo ${shownCount} de ${formatProcessCount(totalItems)}. Página ${currentPage} de ${totalPages}.`

  if (action === 'reset') {
    return `Busca e filtros limpos. ${base}`
  }

  if (action === 'clear_filters') {
    return `Filtros limpos. ${base}`
  }

  return base
}

export default function CandidateProcessesPage({ onStartExam }) {
  const [fonteGrande, setFonteGrande] = useState(false)

  const alternarFonte = useCallback(() => {
    setFonteGrande(prev => !prev)
  }, [])

  const {
    searchInput,
    filters,
    currentPage,
    processes,
    totalItems,
    totalPages,
    summary,
    isLoading,
    errorMessage,
    hasActiveCriteria,
    rangeStart,
    rangeEnd,
    handleSearchInputChange,
    handleSearchSubmit,
    handleFiltersChange,
    handleResetAll,
    handleRetry,
    handlePageChange,
  } = useCandidateProcesses()

  const {
    announcement,
    announce,
    clearAnnouncement,
  } = useScreenReaderAnnouncer()

  const [selectedProcess, setSelectedProcess] = useState(null)
  const [examNotice, setExamNotice] = useState(null)

  const resultsTopRef = useRef(null)
  const pendingActionRef = useRef(null)

  useEffect(() => {
    if (isLoading || !pendingActionRef.current) return

    const completedAction = pendingActionRef.current
    pendingActionRef.current = null

    if (errorMessage) {
      clearAnnouncement()
      return
    }

    announce(
      buildResultsAnnouncement({
        shownCount: processes.length,
        totalItems,
        currentPage,
        totalPages,
        action: completedAction,
      })
    )
  }, [
    isLoading,
    errorMessage,
    processes.length,
    totalItems,
    currentPage,
    totalPages,
    announce,
    clearAnnouncement,
  ])

  const handleCloseModal = useCallback(() => {
    setSelectedProcess(null)
  }, [])

  function handleSearchInput(nextValue) {
    const triggered = handleSearchInputChange(nextValue)

    if (triggered) {
      pendingActionRef.current = 'search'
      announce('Carregando processos seletivos...')
    }
  }

  function handleSearch(trimmedQuery) {
    const triggered = handleSearchSubmit(trimmedQuery)

    if (triggered) {
      pendingActionRef.current = 'search'
      announce('Carregando processos seletivos...')
      return
    }

    if (!isLoading && !errorMessage) {
      announce(
        buildResultsAnnouncement({
          shownCount: processes.length,
          totalItems,
          currentPage,
          totalPages,
          action: 'search',
        })
      )
    }
  }

  function handleFilters(nextFilters) {
    const hadActiveFilters = Object.values(filters).some(Boolean)
    const hasNextFilters = Object.values(nextFilters).some(Boolean)

    pendingActionRef.current =
      hadActiveFilters && !hasNextFilters
        ? 'clear_filters'
        : 'filter'

    announce('Carregando processos seletivos...')
    handleFiltersChange(nextFilters)
  }

  function handleReset() {
    const triggered = handleResetAll()

    if (triggered) {
      pendingActionRef.current = 'reset'
      announce('Limpando busca e filtros...')
      return
    }

    if (!isLoading && !errorMessage) {
      announce(
        buildResultsAnnouncement({
          shownCount: processes.length,
          totalItems,
          currentPage,
          totalPages,
          action: 'reset',
        })
      )
    }
  }

  function handleRetryLoad() {
    pendingActionRef.current = 'retry'

    announce('Tentando carregar processos seletivos novamente...')
    handleRetry()
  }

  function handlePageSelect(nextPage) {
    const changed = handlePageChange(nextPage)

    if (changed) {
      pendingActionRef.current = 'page'

      announce('Carregando processos seletivos...')

      resultsTopRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  function handleStartExam(process) {
    if (typeof onStartExam === 'function') {
      announce(
        `Iniciando prova do processo seletivo ${process.roleTitle}.`
      )

      onStartExam(process)
      return
    }

    const targetPath =
      `${process.exam?.targetHref ?? '/prova'}/${process.id}`

    setSelectedProcess(null)

    setExamNotice({
      processId: process.id,
      roleTitle: process.roleTitle,
      targetPath,
    })

    announce(
      `Ação de prova preparada para ${process.roleTitle}. Redirecionamento pronto para ${targetPath}.`
    )
  }

  const isModalOpen = Boolean(selectedProcess)

  return (
    <div
      className={`mainrh-candidate-processes ${
        fonteGrande ? 'fonte-grande' : ''
      }`}
    >
      <ScreenReaderAnnouncer announcement={announcement} />

      <div
        className="mainrh-candidate-processes__shell"
        inert={isModalOpen}
      >
        <Header authenticated profileHref="/perfil" />

        <main className="mainrh-candidate-processes__main">
          <section
            className="mainrh-candidate-processes__hero"
            aria-labelledby="candidate-processes-heading"
          >
            <div className="mainrh-candidate-processes__hero-text">
              <span className="mainrh-candidate-processes__kicker">
                Área do Candidato
              </span>

              <h1
                id="candidate-processes-heading"
                className="mainrh-candidate-processes__title"
              >
                Meus Processos Seletivos
              </h1>

              <p className="mainrh-candidate-processes__subtitle">
                Acompanhe o andamento das suas candidaturas
                em cada etapa e acesse suas provas disponíveis.
              </p>

              <button
                type="button"
                className="mainrh-candidate-processes__font-button"
                onClick={alternarFonte}
                aria-pressed={fonteGrande}
              >
                {fonteGrande
                  ? 'Fonte Normal'
                  : 'Fonte Grande'}
              </button>
            </div>

            <ul
              className="mainrh-candidate-processes__summary"
              aria-label="Resumo dos processos seletivos"
            >
              <li className="mainrh-candidate-processes__stat">
                <span className="mainrh-sr-only">
                  Processos inscritos: {summary.totalProcesses}
                </span>

                <span
                  className="mainrh-candidate-processes__stat-value"
                  aria-hidden="true"
                >
                  {summary.totalProcesses}
                </span>

                <span
                  className="mainrh-candidate-processes__stat-label"
                  aria-hidden="true"
                >
                  Processos inscritos
                </span>
              </li>

              <li className="mainrh-candidate-processes__stat mainrh-candidate-processes__stat--highlight">
                <span className="mainrh-sr-only">
                  Provas liberadas: {summary.availableExams}
                </span>

                <span
                  className="mainrh-candidate-processes__stat-value"
                  aria-hidden="true"
                >
                  {summary.availableExams}
                </span>

                <span
                  className="mainrh-candidate-processes__stat-label"
                  aria-hidden="true"
                >
                  Provas liberadas
                </span>
              </li>
            </ul>
          </section>

          <section
            ref={resultsTopRef}
            className="mainrh-candidate-processes__controls"
            aria-labelledby="candidate-processes-controls-heading"
          >
            <h2
              id="candidate-processes-controls-heading"
              className="mainrh-sr-only"
            >
              Busca e filtros de processos seletivos
            </h2>

            <div className="mainrh-candidate-processes__search-wrap">
              <SearchBar
                value={searchInput}
                onChange={handleSearchInput}
                onSearch={handleSearch}
                placeholder="Pesquisar por processo, cargo ou setor"
                label="Pesquisar processos seletivos"
                variant="outlined"
              />
            </div>

            <div className="mainrh-candidate-processes__filters-wrap">
              <Filters
                value={filters}
                onChange={handleFilters}
              />
            </div>
          </section>

          {examNotice && (
            <div
              className="mainrh-candidate-processes__notice"
              role="region"
              aria-label="Aviso de ação de prova"
            >
              <div className="mainrh-candidate-processes__notice-content">
                <strong>Ação de prova preparada:</strong>{' '}
                redirecionamento para{' '}
                <code>{examNotice.targetPath}</code>{' '}
                ({examNotice.roleTitle}) pronto para
                integração com o roteador.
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

          <section
            className="mainrh-candidate-processes__results"
            aria-labelledby="candidate-processes-results-heading"
            aria-busy={isLoading}
          >
            <h2
              id="candidate-processes-results-heading"
              className="mainrh-sr-only"
            >
              Resultados dos processos seletivos
            </h2>

            <div className="mainrh-candidate-processes__results-bar">
              <p className="mainrh-candidate-processes__count">
                {isLoading
                  ? 'Carregando processos seletivos...'
                  : totalItems > 0
                    ? `Exibindo ${rangeStart} a ${rangeEnd} de ${formatProcessCount(totalItems)}`
                    : `Exibindo 0 de ${formatProcessCount(summary.totalProcesses)}`}
              </p>

              {hasActiveCriteria &&
                !isLoading &&
                processes.length > 0 && (
                  <button
                    type="button"
                    className="mainrh-candidate-processes__reset"
                    onClick={handleReset}
                  >
                    Limpar busca e filtros
                  </button>
                )}
            </div>

            {errorMessage ? (
              <div
                className="mainrh-candidate-processes__empty"
                role="alert"
              >
                <h3>Erro ao carregar processos</h3>

                <p>{errorMessage}</p>

                <button
                  type="button"
                  className="mainrh-candidate-processes__empty-button"
                  onClick={handleRetryLoad}
                >
                  Tentar novamente
                </button>
              </div>
            ) : isLoading ? (
              <div
                className="mainrh-candidate-processes__grid"
                aria-hidden="true"
              >
                {[1, 2, 3, 4, 5, 6].map(item => (
                  <div
                    key={item}
                    className="mainrh-candidate-processes__skeleton"
                    aria-hidden="true"
                  />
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
                  focusable="false"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>

                <h3>
                  Nenhum processo seletivo encontrado
                </h3>

                <p>
                  Não encontramos candidaturas compatíveis
                  com os critérios informados. Tente ajustar
                  a busca ou limpar os filtros.
                </p>

                {hasActiveCriteria && (
                  <button
                    type="button"
                    className="mainrh-candidate-processes__empty-button"
                    onClick={handleReset}
                  >
                    Limpar busca e filtros
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="mainrh-candidate-processes__grid">
                  {processes.map(process => (
                    <CandidateProcessCard
                      key={process.id}
                      process={process}
                      onSelect={setSelectedProcess}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageSelect}
                    disabled={isLoading}
                    ariaLabel="Paginação de processos seletivos"
                  />
                )}
              </>
            )}
          </section>
        </main>

        <Footer />
      </div>

      <ProcessDetailsModal
        process={selectedProcess}
        onClose={handleCloseModal}
        onStartExam={handleStartExam}
      />
    </div>
  )
}