import {
  CANDIDATE_STATUS_CONFIG,
  STAGE_STATUS_LABELS,
} from '../../constants/selectionProcessConstants'
import {
  formatCurrencyBRL,
  getStageProgressSummary,
} from '../../utils/selectionProcessUtils'
import './ProcessCard.css'

/** Interactive selection process card summarizing status, metadata, and progress. */
export default function ProcessCard({ process, onSelect }) {
  const statusInfo = CANDIDATE_STATUS_CONFIG[process.candidateStatus] ?? CANDIDATE_STATUS_CONFIG.em_analise
  const progress = getStageProgressSummary(process.stages, process.currentStageKey)
  const currentStageObj = process.stages.find(stage => stage.key === process.currentStageKey)
  const currentStageStatusLabel =
    process.candidateStatus === 'reprovado'
      ? STAGE_STATUS_LABELS.closed
      : STAGE_STATUS_LABELS[currentStageObj?.status ?? 'in_progress']

  const isExamAvailable =
    process.candidateStatus === 'em_analise' &&
    process.currentStageKey === 'prova' &&
    process.exam?.availabilityState === 'available'

  const isExamPendingRelease =
    process.candidateStatus === 'em_analise' &&
    process.currentStageKey === 'prova' &&
    process.exam?.availabilityState === 'pending_release'

  const badgeTone = isExamAvailable ? 'available' : statusInfo.tone
  const badgeLabel = isExamAvailable ? 'Prova disponível' : statusInfo.label

  return (
    <article className={`mainrh-process-card${isExamAvailable ? ' mainrh-process-card--highlight' : ''}`}>
      <button
        type="button"
        className="mainrh-process-card__trigger"
        onClick={() => onSelect(process)}
        aria-label={`Ver detalhes de ${process.roleTitle} (${badgeLabel})`}
      >
        <div className="mainrh-process-card__top">
          <span className="mainrh-process-card__period">
            Início: {process.startDate}
          </span>
          <span className={`mainrh-process-card__badge mainrh-process-card__badge--${badgeTone}`}>
            {badgeLabel}
          </span>
        </div>

        <div className="mainrh-process-card__header">
          <h2 className="mainrh-process-card__title">{process.roleTitle}</h2>
          <p className="mainrh-process-card__process-name">{process.processName}</p>
        </div>

        <div className="mainrh-process-card__chips">
          <span className="mainrh-process-card__chip">{process.levelLabel}</span>
          <span className="mainrh-process-card__chip">{process.sectorLabel}</span>
        </div>

        <dl className="mainrh-process-card__meta">
          <div className="mainrh-process-card__meta-row">
            <dt>Salário base</dt>
            <dd>{formatCurrencyBRL(process.salaryBase)}</dd>
          </div>
          <div className="mainrh-process-card__meta-row">
            <dt>Vigência</dt>
            <dd>{process.startDate} – {process.endDate}</dd>
          </div>
        </dl>

        <div className="mainrh-process-card__progress">
          <div className="mainrh-process-card__progress-header">
            <span className="mainrh-process-card__stage-label">
              Etapa {progress.currentStepNumber} de {progress.totalSteps} • {progress.currentStageLabel}
            </span>
            <span className="mainrh-process-card__stage-state">{currentStageStatusLabel}</span>
          </div>
          <div className="mainrh-process-card__segments" aria-hidden="true">
            {process.stages.map(stage => (
              <span
                key={stage.key}
                className={`mainrh-process-card__segment mainrh-process-card__segment--${stage.status}`}
              />
            ))}
          </div>
        </div>

        <div className="mainrh-process-card__footer">
          {isExamAvailable ? (
            <span className="mainrh-process-card__cta mainrh-process-card__cta--exam">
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
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              Prova liberada
            </span>
          ) : isExamPendingRelease ? (
            <span className="mainrh-process-card__cta mainrh-process-card__cta--pending">
              Aguardando liberação da prova
            </span>
          ) : (
            <span className="mainrh-process-card__cta">Ver andamento</span>
          )}

          <svg
            className="mainrh-process-card__arrow"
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
        </div>
      </button>
    </article>
  )
}
