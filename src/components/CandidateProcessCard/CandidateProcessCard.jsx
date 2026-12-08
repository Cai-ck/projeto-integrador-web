import { useId } from 'react'
import {
  CANDIDATE_STATUS_CONFIG,
  STAGE_STATUS_LABELS,
} from '../../constants/selectionProcessConstants'
import {
  formatCurrencyBRL,
  getExamAvailability,
  getStageProgressSummary,
} from '../../utils/selectionProcessUtils'
import '../../styles/accessibility.css'
import './CandidateProcessCard.css'

const STAGE_SR_STATUS_LABELS = {
  completed: 'Concluída',
  in_progress: 'Em andamento',
  pending: 'Pendente',
  closed: 'Encerrado',
}

/** Interactive selection process card summarizing status, metadata, and progress. */
export default function CandidateProcessCard({ process, onSelect }) {
  const titleId = useId()
  const statusInfo = CANDIDATE_STATUS_CONFIG[process.candidateStatus] ?? CANDIDATE_STATUS_CONFIG.em_analise
  const progress = getStageProgressSummary(process.stages, process.currentStageKey)
  const currentStageObj = process.stages.find(stage => stage.key === process.currentStageKey)
  const currentStageStatusKey = currentStageObj?.status ?? 'in_progress'
  const currentStageStatusLabel =
    process.candidateStatus === 'reprovado'
      ? STAGE_STATUS_LABELS.closed
      : STAGE_STATUS_LABELS[currentStageStatusKey]

  const progressValueText =
    process.candidateStatus === 'reprovado'
      ? `Encerrado na etapa ${progress.currentStepNumber} de ${progress.totalSteps}: ${progress.currentStageLabel}`
      : `Etapa ${progress.currentStepNumber} de ${progress.totalSteps}: ${progress.currentStageLabel} — ${
          STAGE_SR_STATUS_LABELS[currentStageStatusKey] ?? STAGE_SR_STATUS_LABELS.in_progress
        }`

  const {
    isAvailable: isExamAvailable,
    isPendingRelease: isExamPendingRelease,
  } = getExamAvailability(process)

  const badgeTone = isExamAvailable ? 'available' : statusInfo.tone
  const badgeLabel = isExamAvailable ? 'Prova disponível' : statusInfo.label

  const ctaText = isExamAvailable
    ? 'Prova liberada'
    : isExamPendingRelease
      ? 'Aguardando liberação da prova'
      : 'Ver andamento'

  const actionAriaLabel = isExamAvailable
    ? `Prova liberada — Ver detalhes de ${process.roleTitle}`
    : isExamPendingRelease
      ? `Aguardando liberação da prova — Ver detalhes de ${process.roleTitle}`
      : `Ver andamento de ${process.roleTitle}`

  return (
    <article
      className={`mainrh-candidate-process-card${isExamAvailable ? ' mainrh-candidate-process-card--highlight' : ''}`}
      aria-labelledby={titleId}
    >
      <div className="mainrh-candidate-process-card__body">
        <div className="mainrh-candidate-process-card__top">
          <span className="mainrh-candidate-process-card__period">
            Início: {process.startDate}
          </span>
          <span className={`mainrh-candidate-process-card__badge mainrh-candidate-process-card__badge--${badgeTone}`}>
            <span className="mainrh-sr-only">Status: </span>
            {badgeLabel}
          </span>
        </div>

        <div className="mainrh-candidate-process-card__header">
          <h3 id={titleId} className="mainrh-candidate-process-card__title">
            {process.roleTitle}
          </h3>
          <p className="mainrh-candidate-process-card__process-name">{process.processName}</p>
        </div>

        <ul
          className="mainrh-candidate-process-card__chips"
          aria-label="Nível e setor da vaga"
        >
          <li className="mainrh-candidate-process-card__chip">
            <span className="mainrh-sr-only">Nível: </span>
            {process.levelLabel}
          </li>
          <li className="mainrh-candidate-process-card__chip">
            <span className="mainrh-sr-only">Setor: </span>
            {process.sectorLabel}
          </li>
        </ul>

        <dl className="mainrh-candidate-process-card__meta">
          <div className="mainrh-candidate-process-card__meta-row">
            <dt>Salário base</dt>
            <dd>{formatCurrencyBRL(process.salaryBase)}</dd>
          </div>
          <div className="mainrh-candidate-process-card__meta-row">
            <dt>Vigência</dt>
            <dd>
              {process.startDate}
              <span aria-hidden="true"> – </span>
              <span className="mainrh-sr-only"> a </span>
              {process.endDate}
            </dd>
          </div>
        </dl>

        <div className="mainrh-candidate-process-card__progress">
          <div className="mainrh-candidate-process-card__progress-header" aria-hidden="true">
            <span className="mainrh-candidate-process-card__stage-label">
              Etapa {progress.currentStepNumber} de {progress.totalSteps} • {progress.currentStageLabel}
            </span>
            <span className="mainrh-candidate-process-card__stage-state">{currentStageStatusLabel}</span>
          </div>
          <div
            className="mainrh-candidate-process-card__segments"
            role="progressbar"
            aria-label="Progresso das etapas do processo seletivo"
            aria-valuemin={1}
            aria-valuemax={progress.totalSteps}
            aria-valuenow={progress.currentStepNumber}
            aria-valuetext={progressValueText}
          >
            {process.stages.map(stage => (
              <span
                key={stage.key}
                className={`mainrh-candidate-process-card__segment mainrh-candidate-process-card__segment--${stage.status}`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <div className="mainrh-candidate-process-card__footer">
          <button
            type="button"
            className="mainrh-candidate-process-card__trigger"
            onClick={() => onSelect(process)}
            aria-label={actionAriaLabel}
          >
            <span
              className={`mainrh-candidate-process-card__cta${
                isExamAvailable
                  ? ' mainrh-candidate-process-card__cta--exam'
                  : isExamPendingRelease
                    ? ' mainrh-candidate-process-card__cta--pending'
                    : ''
              }`}
            >
              {isExamAvailable && (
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
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              )}
              {ctaText}
            </span>

            <svg
              className="mainrh-candidate-process-card__arrow"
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
        </div>
      </div>
    </article>
  )
}
