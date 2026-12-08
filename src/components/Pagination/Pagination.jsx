import './Pagination.css'

function buildPaginationItems(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, 'ellipsis-end', total]
  }

  if (current >= total - 3) {
    return [1, 'ellipsis-start', total - 4, total - 3, total - 2, total - 1, total]
  }

  return [1, 'ellipsis-start', current - 1, current, current + 1, 'ellipsis-end', total]
}

/** Accessible pagination bar for navigating paged lists. */
export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  disabled = false,
  ariaLabel = 'Paginação',
  className = '',
}) {
  const safeTotalPages = Number.isFinite(Number(totalPages)) ? Math.floor(Number(totalPages)) : 0
  if (safeTotalPages <= 1) return null

  const rawCurrent = Number.isFinite(Number(currentPage)) ? Math.floor(Number(currentPage)) : 1
  const safeCurrentPage = Math.min(Math.max(1, rawCurrent), safeTotalPages)
  const items = buildPaginationItems(safeCurrentPage, safeTotalPages)

  return (
    <nav
      className={`mainrh-pagination ${className}`.trim()}
      aria-label={ariaLabel}
    >
      <button
        type="button"
        className="mainrh-pagination__nav"
        aria-label="Página anterior"
        disabled={disabled || safeCurrentPage <= 1}
        onClick={() => onPageChange?.(safeCurrentPage - 1)}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
        Anterior
      </button>

      <ul className="mainrh-pagination__pages">
        {items.map(item => {
          if (typeof item === 'string') {
            return (
              <li key={item} className="mainrh-pagination__ellipsis" aria-hidden="true">
                …
              </li>
            )
          }

          const isActive = item === safeCurrentPage
          return (
            <li key={item}>
              <button
                type="button"
                className={`mainrh-pagination__page${isActive ? ' mainrh-pagination__page--active' : ''}`}
                aria-label={isActive ? `Página ${item}, página atual` : `Ir para página ${item}`}
                aria-current={isActive ? 'page' : undefined}
                disabled={disabled}
                onClick={() => {
                  if (!isActive) onPageChange?.(item)
                }}
              >
                {item}
              </button>
            </li>
          )
        })}
      </ul>

      <button
        type="button"
        className="mainrh-pagination__nav"
        aria-label="Próxima página"
        disabled={disabled || safeCurrentPage >= safeTotalPages}
        onClick={() => onPageChange?.(safeCurrentPage + 1)}
      >
        Próxima
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </nav>
  )
}
