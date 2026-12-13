import { DEFAULT_PAGE_SIZE } from '../constants/selectionProcessConstants'
import { getExamAvailability } from '../utils/selectionProcessUtils'
import { CANDIDATE_PROCESSES_MOCK } from './mocks/candidateProcesses.mock'

const USE_MOCK = true
const API_ENDPOINT = '/api/candidato/processos.php'

function normalizeText(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

function adaptProcessFromApi(raw) {
  return {
    id: String(raw.id),
    processName: raw.processName ?? '',
    roleTitle: raw.roleTitle ?? '',
    level: raw.level ?? '',
    levelLabel: raw.levelLabel ?? '',
    sector: raw.sector ?? '',
    sectorLabel: raw.sectorLabel ?? '',
    salaryBase: Number(raw.salaryBase ?? 0),
    salaryRangeKey: raw.salaryRangeKey ?? '',
    startDate: raw.startDate ?? '',
    endDate: raw.endDate ?? '',
    postedKey: raw.postedKey ?? '',
    requirements: Array.isArray(raw.requirements) ? raw.requirements : [],
    activities: Array.isArray(raw.activities) ? raw.activities : [],
    candidateStatus: raw.candidateStatus ?? 'em_analise',
    currentStageKey: raw.currentStageKey ?? 'inscricao',
    stages: Array.isArray(raw.stages) ? raw.stages : [],
    exam: {
      availabilityState: raw.exam?.availabilityState ?? 'unavailable',
      targetHref: raw.exam?.targetHref ?? '/prova',
    },
  }
}

function computeSummary(allProcesses) {
  const totalProcesses = allProcesses.length
  const availableExams = allProcesses.filter(item => getExamAvailability(item).isAvailable).length

  return {
    totalProcesses,
    availableExams,
  }
}

function filterProcesses(processes, { query = '', filters = {} } = {}) {
  const normalizedQuery = normalizeText(query)

  return processes.filter(item => {
    if (normalizedQuery) {
      const searchable = normalizeText(
        `${item.processName} ${item.roleTitle} ${item.sectorLabel} ${item.levelLabel}`
      )
      if (!searchable.includes(normalizedQuery)) return false
    }

    if (filters.level && item.level !== filters.level) return false
    if (filters.sector && item.sector !== filters.sector) return false
    if (filters.salary && item.salaryRangeKey !== filters.salary) return false
    if (filters.posted && item.postedKey !== filters.posted) return false

    return true
  })
}

export async function getCandidateProcesses({
  query = '',
  filters = {},
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE,
  signal,
} = {}) {
  const safePageSize = Math.max(1, Number(pageSize) || DEFAULT_PAGE_SIZE)

  if (signal?.aborted) {
    throw new DOMException('A requisição foi cancelada.', 'AbortError')
  }

  if (USE_MOCK) {
    const normalizedList = CANDIDATE_PROCESSES_MOCK.map(adaptProcessFromApi)
    const summary = computeSummary(normalizedList)
    const filtered = filterProcesses(normalizedList, { query, filters })
    const totalItems = filtered.length
    const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize))
    const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages)
    const startIndex = (currentPage - 1) * safePageSize
    const items = filtered.slice(startIndex, startIndex + safePageSize)

    return {
      items,
      totalItems,
      totalPages,
      currentPage,
      summary,
    }
  }

  const params = new URLSearchParams()
  if (query.trim()) params.set('q', query.trim())
  if (filters.level) params.set('level', filters.level)
  if (filters.sector) params.set('sector', filters.sector)
  if (filters.salary) params.set('salary', filters.salary)
  if (filters.posted) params.set('posted', filters.posted)
  params.set('page', String(Math.max(1, Number(page) || 1)))
  params.set('pageSize', String(safePageSize))

  const url = `${API_ENDPOINT}?${params.toString()}`
  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Erro ao carregar processos seletivos (${response.status}).`)
  }

  let payload
  try {
    payload = await response.json()
  } catch {
    throw new Error('Resposta inválida do servidor ao carregar os processos seletivos.')
  }

  const rawItems = Array.isArray(payload) ? payload : payload.items ?? []
  const items = rawItems.map(adaptProcessFromApi)
  const totalItems = typeof payload.totalItems === 'number' ? payload.totalItems : items.length
  const totalPages =
    typeof payload.totalPages === 'number'
      ? Math.max(1, payload.totalPages)
      : Math.max(1, Math.ceil(totalItems / safePageSize))
  const currentPage =
    typeof payload.currentPage === 'number'
      ? Math.min(Math.max(1, payload.currentPage), totalPages)
      : Math.min(Math.max(1, Number(page) || 1), totalPages)

  return {
    items,
    totalItems,
    totalPages,
    currentPage,
    summary: {
      totalProcesses:
        typeof payload.summary?.totalProcesses === 'number'
          ? payload.summary.totalProcesses
          : totalItems,
      availableExams:
        typeof payload.summary?.availableExams === 'number'
          ? payload.summary.availableExams
          : computeSummary(items).availableExams,
    },
  }
}
