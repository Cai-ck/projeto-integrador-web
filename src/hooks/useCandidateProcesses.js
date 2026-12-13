import { useEffect, useState } from 'react'
import { DEFAULT_PAGE_SIZE } from '../constants/selectionProcessConstants'
import { getCandidateProcesses } from '../services/candidateProcessesService'

export function useCandidateProcesses() {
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
  const [retryToken, setRetryToken] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProcesses() {
      try {
        const result = await getCandidateProcesses({
          query: submittedQuery,
          filters,
          page: currentPage,
          pageSize: DEFAULT_PAGE_SIZE,
          signal: controller.signal,
        })
        if (controller.signal.aborted) return

        setProcesses(result.items)
        setTotalItems(result.totalItems)
        setTotalPages(result.totalPages)
        setSummary(result.summary)
        setErrorMessage('')
      } catch (error) {
        if (controller.signal.aborted || error?.name === 'AbortError') return
        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar os processos seletivos.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    fetchProcesses()

    return () => {
      controller.abort()
    }
  }, [submittedQuery, filters, currentPage, retryToken])

  const activeFiltersCount = Object.values(filters).filter(Boolean).length
  const hasActiveCriteria = Boolean(submittedQuery) || activeFiltersCount > 0
  const effectivePage = Math.min(currentPage, Math.max(1, totalPages))
  const rangeStart = totalItems === 0 ? 0 : (effectivePage - 1) * DEFAULT_PAGE_SIZE + 1
  const rangeEnd = Math.min(effectivePage * DEFAULT_PAGE_SIZE, totalItems)

  function handleSearchInputChange(nextValue) {
    setSearchInput(nextValue)
    if (nextValue !== '') return false

    if (submittedQuery !== '' || currentPage !== 1) {
      setIsLoading(true)
      setErrorMessage('')
      setCurrentPage(1)
      setSubmittedQuery('')
      return true
    }

    if (errorMessage) {
      setIsLoading(true)
      setErrorMessage('')
      setRetryToken(prev => prev + 1)
      return true
    }

    return false
  }

  function handleSearchSubmit(trimmedQuery) {
    const willChange = trimmedQuery !== submittedQuery || currentPage !== 1

    if (willChange) {
      setIsLoading(true)
      setErrorMessage('')
      setCurrentPage(1)
      setSubmittedQuery(trimmedQuery)
      return true
    }

    if (errorMessage) {
      setIsLoading(true)
      setErrorMessage('')
      setRetryToken(prev => prev + 1)
      return true
    }

    return false
  }

  function handleFiltersChange(nextFilters) {
    setIsLoading(true)
    setErrorMessage('')
    setCurrentPage(1)
    setFilters(nextFilters)
    return true
  }

  function handleResetAll() {
    const willChange = hasActiveCriteria || currentPage !== 1
    setSearchInput('')

    if (willChange) {
      setIsLoading(true)
      setErrorMessage('')
      setSubmittedQuery('')
      setFilters({})
      setCurrentPage(1)
      return true
    }

    if (errorMessage) {
      setIsLoading(true)
      setErrorMessage('')
      setRetryToken(prev => prev + 1)
      return true
    }

    return false
  }

  function handleRetry() {
    setIsLoading(true)
    setErrorMessage('')
    setRetryToken(prev => prev + 1)
    return true
  }

  function handlePageChange(nextPage) {
    if (nextPage === currentPage) return false
    setIsLoading(true)
    setErrorMessage('')
    setCurrentPage(nextPage)
    return true
  }

  return {
    searchInput,
    filters,
    currentPage: effectivePage,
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
  }
}
