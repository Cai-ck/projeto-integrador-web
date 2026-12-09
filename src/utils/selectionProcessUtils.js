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

  return {
    currentStepNumber,
    totalSteps,
    currentStageLabel,
  }
}

export function getExamAvailability(process) {
  const isExamStage =
    process?.candidateStatus === 'em_analise' &&
    process?.currentStageKey === 'prova'
  const availabilityState = process?.exam?.availabilityState

  return {
    isExamStage,
    isAvailable: isExamStage && availabilityState === 'available',
    isPendingRelease: isExamStage && availabilityState === 'pending_release',
  }
}
