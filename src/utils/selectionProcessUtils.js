import { PROCESS_STAGES } from '../constants/selectionProcessConstants'

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatCurrencyBRL(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return 'A combinar'
  }
  return brlFormatter.format(value)
}

export function getStageProgressSummary(stages = [], currentStageKey) {
  const totalSteps = PROCESS_STAGES.length
  const matchedMeta = PROCESS_STAGES.find(stage => stage.key === currentStageKey)
  const matchedStage = stages.find(stage => stage.key === currentStageKey)

  const currentStepNumber = matchedMeta?.stepNumber ?? 1
  const currentStageLabel = matchedStage?.label ?? matchedMeta?.label ?? PROCESS_STAGES[0].label
  const completedCount = stages.filter(stage => stage.status === 'completed').length
  const progressPercent = Math.round((completedCount / totalSteps) * 100)

  return {
    currentStepNumber,
    totalSteps,
    currentStageLabel,
    completedCount,
    progressPercent,
  }
}
