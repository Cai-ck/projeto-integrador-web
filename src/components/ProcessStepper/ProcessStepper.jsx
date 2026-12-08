import { PROCESS_STAGES, STAGE_STATUS_LABELS } from '../../constants/selectionProcessConstants'
import '../../styles/accessibility.css'
import './ProcessStepper.css'

/** Horizontal 6-stage stepper displaying stage title and status below each node. */
export default function ProcessStepper({
  stages = [],
  candidateStatus = 'em_analise',
  className = '',
}) {
  const stageMap = new Map(stages.map(stage => [stage.key, stage]))

  return (
    <ol
      className={`mainrh-stepper ${className}`.trim()}
      aria-label="Etapas do processo seletivo"
    >
      {PROCESS_STAGES.map((stageMeta, index) => {
        const stageData = stageMap.get(stageMeta.key)
        const rawStatus = stageData?.status ?? 'pending'
        const displayStatus =
          candidateStatus === 'reprovado' && rawStatus === 'pending' ? 'closed' : rawStatus
        const label = stageData?.label ?? stageMeta.label
        const statusText = STAGE_STATUS_LABELS[displayStatus] ?? STAGE_STATUS_LABELS.pending
        const isLast = index === PROCESS_STAGES.length - 1
        const isStopped = candidateStatus === 'reprovado' && rawStatus === 'in_progress'
        const srStatusLabel =
          isStopped || displayStatus === 'closed'
            ? ', encerrado'
            : displayStatus === 'completed'
              ? ', concluída'
              : displayStatus === 'in_progress'
                ? ', etapa atual'
                : ', pendente'

        return (
          <li
            key={stageMeta.key}
            className={`mainrh-stepper__item mainrh-stepper__item--${displayStatus}${isStopped ? ' mainrh-stepper__item--stopped' : ''}`}
            aria-current={!isStopped && rawStatus === 'in_progress' ? 'step' : undefined}
          >
            <div className="mainrh-stepper__track" aria-hidden="true">
              <span className="mainrh-stepper__node">
                {rawStatus === 'completed' ? (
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
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                ) : (
                  <span>{stageMeta.stepNumber}</span>
                )}
              </span>
              {!isLast && (
                <span
                  className={`mainrh-stepper__connector${rawStatus === 'completed' ? ' mainrh-stepper__connector--completed' : ''}`}
                />
              )}
            </div>

            <div className="mainrh-stepper__content">
              <span className="mainrh-stepper__title">{label}</span>
              <span className="mainrh-sr-only">{srStatusLabel}</span>
              <span className="mainrh-stepper__status" aria-hidden="true">{statusText}</span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
