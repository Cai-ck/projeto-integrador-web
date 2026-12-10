import './JobCard.css'

export default function JobCard({ job, isSelected = false, isCompact = false, onSelect }) {
  return (
    <article
      className={`mainrh-job-card${isSelected ? ' mainrh-job-card--selected' : ''}`}
      onClick={() => onSelect?.(job)}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect?.(job)
        }
      }}
    >
      <div className="mainrh-job-card__top">
        <h3 className="mainrh-job-card__title">{job.title}</h3>
        <span className="mainrh-job-card__posted">{job.postedLabel}</span>
      </div>

      <p className="mainrh-job-card__company">
        {job.company} • {job.location}
      </p>

      {/* Mostra as tags apenas quando a lista não estiver comprimida na direita */}
      {!isCompact && (
        <div className="mainrh-job-card__tags">
          <span className="mainrh-job-card__tag">{job.levelLabel}</span>
          <span className="mainrh-job-card__tag">{job.sectorLabel}</span>
          <span className="mainrh-job-card__tag">{job.salaryLabel}</span>
        </div>
      )}
    </article>
  )
}