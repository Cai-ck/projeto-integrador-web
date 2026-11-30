import { useEffect, useId, useRef } from 'react'
import {
  CANDIDATE_STATUS_CONFIG,
  STAGE_CONTEXT_DESCRIPTIONS,
} from '../../constants/selectionProcessConstants'
import {
  formatCurrencyBRL,
  getExamAvailability,
} from '../../utils/selectionProcessUtils'
import ProcessStepper from '../ProcessStepper/ProcessStepper'
import './ProcessDetailsModal.css'

/** Accessible modal showing vacancy details, 6-step progress, and contextual action. */
export default function ProcessDetailsModal({ process, onClose, onStartExam }) {
  const titleId = useId()
  const closeButtonRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!process) return undefined

    const previousActiveElement = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCloseRef.current?.()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      if (previousActiveElement instanceof HTMLElement) {
        previousActiveElement.focus()
      }
    }
  }, [process])

  if (!process) return null

  const statusInfo = CANDIDATE_STATUS_CONFIG[process.candidateStatus] ?? CANDIDATE_STATUS_CONFIG.em_analise
  const {
    isAvailable: isExamAvailable,
    isPendingRelease: isExamPendingRelease,
  } = getExamAvailability(process)

  const contextInfo =
    process.candidateStatus === 'aprovado' || process.candidateStatus === 'reprovado'
      ? STAGE_CONTEXT_DESCRIPTIONS.byFinalStatus[process.candidateStatus]
      : STAGE_CONTEXT_DESCRIPTIONS.byStage[process.currentStageKey] ?? STAGE_CONTEXT_DESCRIPTIONS.byStage.inscricao

  return (
    <div
      className="mainrh-modal-backdrop"
      role="presentation"
      onClick={event => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="mainrh-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="mainrh-modal__header">
          <div className="mainrh-modal__title-group">
            <div className="mainrh-modal__badges">
              <span className={`mainrh-modal__status mainrh-modal__status--${statusInfo.tone}`}>
                {statusInfo.label}
              </span>
              <span className="mainrh-modal__process-subtitle">{process.processName}</span>
            </div>
            <h2 id={titleId} className="mainrh-modal__title">{process.roleTitle}</h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="mainrh-modal__close"
            onClick={onClose}
            aria-label="Fechar detalhes do processo seletivo"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="mainrh-modal__body">
          <section className="mainrh-modal__section" aria-label="Detalhes da vaga">
            <h3 className="mainrh-modal__section-title">Detalhes da vaga</h3>
            <dl className="mainrh-modal__details-grid">
              <div className="mainrh-modal__detail-item">
                <dt>Nível</dt>
                <dd>{process.levelLabel}</dd>
              </div>
              <div className="mainrh-modal__detail-item">
                <dt>Setor</dt>
                <dd>{process.sectorLabel}</dd>
              </div>
              <div className="mainrh-modal__detail-item">
                <dt>Salário base</dt>
                <dd>{formatCurrencyBRL(process.salaryBase)}</dd>
              </div>
              <div className="mainrh-modal__detail-item">
                <dt>Período do processo</dt>
                <dd>{process.startDate} a {process.endDate}</dd>
              </div>
            </dl>

            {(process.requirements.length > 0 || process.activities.length > 0) && (
              <details className="mainrh-modal__accordion">
                <summary className="mainrh-modal__accordion-summary">
                  <span>Requisitos e Atividades da vaga</span>
                  <svg
                    className="mainrh-modal__accordion-icon"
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
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>

                <div className="mainrh-modal__accordion-content">
                  {process.requirements.length > 0 && (
                    <div className="mainrh-modal__list-block">
                      <h4>Requisitos</h4>
                      <ul>
                        {process.requirements.map((req, index) => (
                          <li key={`${index}-${req}`}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {process.activities.length > 0 && (
                    <div className="mainrh-modal__list-block">
                      <h4>Atividades</h4>
                      <ul>
                        {process.activities.map((act, index) => (
                          <li key={`${index}-${act}`}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </details>
            )}
          </section>

          <section className="mainrh-modal__section" aria-label="Andamento do processo">
            <h3 className="mainrh-modal__section-title">Andamento do processo</h3>
            <div className="mainrh-modal__stepper-box">
              <ProcessStepper
                stages={process.stages}
                candidateStatus={process.candidateStatus}
              />
            </div>
          </section>

          <section className="mainrh-modal__section" aria-label="Ação da etapa atual">
            {isExamAvailable || isExamPendingRelease ? (
              <div
                className={`mainrh-modal__action-box${isExamAvailable ? ' mainrh-modal__action-box--available' : ''}`}
              >
                <div className="mainrh-modal__action-info">
                  <h3 className="mainrh-modal__action-title">Prova</h3>
                  <p className="mainrh-modal__action-highlight">
                    {isExamAvailable ? 'Prova liberada' : 'Aguardando liberação'}
                  </p>
                  <p className="mainrh-modal__action-description">
                    {isExamAvailable
                      ? 'Sua avaliação técnica está liberada. Clique no botão ao lado para iniciar a prova.'
                      : 'A prova técnica desta etapa será liberada pelo recrutador responsável pelo processo seletivo.'}
                  </p>
                </div>

                <button
                  type="button"
                  className="mainrh-modal__exam-button"
                  disabled={isExamPendingRelease}
                  aria-disabled={isExamPendingRelease ? 'true' : undefined}
                  onClick={() => {
                    if (isExamAvailable) onStartExam?.(process)
                  }}
                >
                  Fazer Prova
                </button>
              </div>
            ) : (
              <div
                className={`mainrh-modal__action-box mainrh-modal__action-box--${statusInfo.tone}`}
              >
                <div className="mainrh-modal__action-info">
                  <h3 className="mainrh-modal__action-title">{contextInfo.title}</h3>
                  <p className="mainrh-modal__action-description">{contextInfo.description}</p>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
