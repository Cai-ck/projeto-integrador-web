import { useCallback, useEffect, useId, useRef, useState } from 'react'
import {
  CANDIDATE_STATUS_CONFIG,
  STAGE_CONTEXT_DESCRIPTIONS,
} from '../../constants/selectionProcessConstants'
import {
  formatCurrencyBRL,
  getExamAvailability,
} from '../../utils/selectionProcessUtils'
import ProcessStepper from '../ProcessStepper/ProcessStepper'
import '../../styles/accessibility.css'
import './ProcessDetailsModal.css'

/** Accessible modal showing vacancy details, 6-step progress, and contextual action. */
export default function ProcessDetailsModal({ process, onClose, onStartExam }) {
  const titleId = useId()
  const descriptionId = useId()
  const detailsHeadingId = useId()
  const progressHeadingId = useId()
  const actionHeadingId = useId()
  const accordionButtonId = useId()
  const accordionPanelId = useId()
  const examDescriptionId = useId()

  const closeButtonRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const [expandedProcessId, setExpandedProcessId] = useState(null)

  const isAccordionOpen = Boolean(process && expandedProcessId === process.id)

  const handleRequestClose = useCallback(() => {
    setExpandedProcessId(null)
    onCloseRef.current?.()
  }, [])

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
        handleRequestClose()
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
  }, [process, handleRequestClose])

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
        if (event.target === event.currentTarget) handleRequestClose()
      }}
    >
      <div
        className="mainrh-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
      >
        <header className="mainrh-modal__header">
          <div className="mainrh-modal__title-group">
            <div id={descriptionId} className="mainrh-modal__badges">
              <span className={`mainrh-modal__status mainrh-modal__status--${statusInfo.tone}`}>
                <span className="mainrh-sr-only">Status: </span>
                {statusInfo.label}
                <span className="mainrh-sr-only">. </span>
              </span>
              <span className="mainrh-modal__process-subtitle">{process.processName}</span>
            </div>
            <h2 id={titleId} className="mainrh-modal__title">{process.roleTitle}</h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="mainrh-modal__close"
            onClick={handleRequestClose}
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
              focusable="false"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="mainrh-modal__body">
          <section className="mainrh-modal__section" aria-labelledby={detailsHeadingId}>
            <h3 id={detailsHeadingId} className="mainrh-modal__section-title">Detalhes da vaga</h3>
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
              <div className="mainrh-modal__accordion">
                <button
                  id={accordionButtonId}
                  type="button"
                  className="mainrh-modal__accordion-summary"
                  aria-expanded={isAccordionOpen}
                  aria-controls={accordionPanelId}
                  onClick={() =>
                    setExpandedProcessId(prev => (prev === process.id ? null : process.id))
                  }
                >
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
                    focusable="false"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                <div
                  id={accordionPanelId}
                  className="mainrh-modal__accordion-content"
                  role="region"
                  aria-labelledby={accordionButtonId}
                  hidden={!isAccordionOpen}
                >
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
              </div>
            )}
          </section>

          <section className="mainrh-modal__section" aria-labelledby={progressHeadingId}>
            <h3 id={progressHeadingId} className="mainrh-modal__section-title">Andamento do processo</h3>
            <div className="mainrh-modal__stepper-box">
              <ProcessStepper
                stages={process.stages}
                candidateStatus={process.candidateStatus}
              />
            </div>
          </section>

          <section className="mainrh-modal__section" aria-labelledby={actionHeadingId}>
            {isExamAvailable || isExamPendingRelease ? (
              <div
                className={`mainrh-modal__action-box${isExamAvailable ? ' mainrh-modal__action-box--available' : ''}`}
              >
                <div className="mainrh-modal__action-info">
                  <h3 id={actionHeadingId} className="mainrh-modal__action-title">Prova</h3>
                  <p className="mainrh-modal__action-highlight">
                    {isExamAvailable ? 'Prova liberada' : 'Aguardando liberação'}
                  </p>
                  <p id={examDescriptionId} className="mainrh-modal__action-description">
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
                  aria-describedby={examDescriptionId}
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
                  <h3 id={actionHeadingId} className="mainrh-modal__action-title">{contextInfo.title}</h3>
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
