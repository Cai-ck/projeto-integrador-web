import './Pagination.css'

/** Accessible pagination bar for navigating paged process results. */
export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  disabled = false,
  className = '',
}) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav
      className={`mainrh-pagination ${className}`.trim()}
      aria-label="Paginação de processos seletivos"
    >
      <button
        type="button"
        className="mainrh-pagination__nav"
        disabled={disabled || currentPage <= 1}
        onClick={() => onPageChange?.(currentPage - 1)}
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
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
        Anterior
      </button>

      <ul className="mainrh-pagination__pages">
        {pages.map(pageNumber => {
          const isActive = pageNumber === currentPage
          return (
            <li key={pageNumber}>
              <button
                type="button"
                className={`mainrh-pagination__page${isActive ? ' mainrh-pagination__page--active' : ''}`}
                aria-label={`Página ${pageNumber}`}
                aria-current={isActive ? 'page' : undefined}
                disabled={disabled}
                onClick={() => {
                  if (!isActive) onPageChange?.(pageNumber)
                }}
              >
                {pageNumber}
              </button>
            </li>
          )
        })}
      </ul>

      <button
        type="button"
        className="mainrh-pagination__nav"
        disabled={disabled || currentPage >= totalPages}
        onClick={() => onPageChange?.(currentPage + 1)}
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
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </nav>
  )
}
