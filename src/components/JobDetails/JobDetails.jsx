import './JobDetails.css'

export default function JobDetails({ job, onClose, onApply }) {
  if (!job) return null

  return (
    <article className="mainrh-job-details" aria-label={`Detalhes da vaga ${job.title}`}>
      <div className="mainrh-job-details__header">
        <div>
          <div className="mainrh-job-details__badges">
            <span className="mainrh-job-details__badge">{job.levelLabel}</span>
            <span className="mainrh-job-details__badge">{job.sectorLabel}</span>
          </div>
          <h2 className="mainrh-job-details__title">{job.title}</h2>
          <p className="mainrh-job-details__company">
            {job.company} • {job.location}
          </p>
        </div>

        <button
          type="button"
          className="mainrh-job-details__close"
          onClick={onClose}
          aria-label="Fechar detalhes da vaga"
        >
          ✕ Fechar
        </button>
      </div>

      <div className="mainrh-job-details__summary">
        <div>
          <strong>Faixa salarial</strong>
          <span>{job.salaryLabel}</span>
        </div>
        <div>
          <strong>Publicação</strong>
          <span>{job.postedLabel}</span>
        </div>
      </div>

      <div className="mainrh-job-details__content">
        <h3>Descrição da vaga</h3>
        <p>{job.description}</p>

        <h3>Requisitos</h3>
        <ul>
          {job.requirements.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mainrh-job-details__actions">
        <button
          type="button"
          className="mainrh-job-details__apply"
          onClick={() => onApply?.(job)}
        >
          Candidatar-se à vaga
        </button>
      </div>
    </article>
  )
}