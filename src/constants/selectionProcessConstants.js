export const DEFAULT_PAGE_SIZE = 6

export const PROCESS_STAGES = [
  { key: 'inscricao', label: 'Inscrição', stepNumber: 1 },
  { key: 'analise', label: 'Análise', stepNumber: 2 },
  { key: 'prova', label: 'Prova', stepNumber: 3 },
  { key: 'entrevista', label: 'Entrevista', stepNumber: 4 },
  { key: 'dinamica', label: 'Dinâmica', stepNumber: 5 },
  { key: 'conclusao', label: 'Conclusão', stepNumber: 6 },
]

export const STAGE_STATUS_LABELS = {
  completed: 'Completo',
  in_progress: 'Em Progresso',
  pending: 'Pendente',
  closed: 'Encerrado',
}

export const CANDIDATE_STATUS_CONFIG = {
  em_analise: { label: 'Em análise', tone: 'info' },
  aprovado: { label: 'Aprovado', tone: 'success' },
  reprovado: { label: 'Reprovado', tone: 'danger' },
}

export const STAGE_CONTEXT_DESCRIPTIONS = {
  byStage: {
    inscricao: {
      title: 'Inscrição recebida',
      description: 'Sua candidatura foi registrada no processo seletivo. Aguarde a triagem inicial da equipe de recrutamento.',
    },
    analise: {
      title: 'Análise curricular em andamento',
      description: 'Seu perfil e currículo estão sendo avaliados em relação aos requisitos da vaga.',
    },
    prova: {
      title: 'Prova técnica',
      description: 'Esta etapa avalia os conhecimentos técnicos necessários para o cargo.',
    },
    entrevista: {
      title: 'Entrevista',
      description: 'Você avançou para a etapa de entrevista. Acompanhe as atualizações e orientações da equipe de RH.',
    },
    dinamica: {
      title: 'Dinâmica em grupo',
      description: 'Etapa voltada à avaliação comportamental e colaboração em atividades práticas.',
    },
    conclusao: {
      title: 'Processo concluído',
      description: 'Todas as etapas previstas para este processo seletivo foram finalizadas.',
    },
  },
  byFinalStatus: {
    aprovado: {
      title: 'Parabéns! Você foi aprovado neste processo seletivo.',
      description: 'Todas as etapas foram concluídas com sucesso. A equipe de Recursos Humanos entrará em contato com os próximos passos.',
    },
    reprovado: {
      title: 'Participação encerrada neste processo seletivo.',
      description: 'Agradecemos sua participação. Continue acompanhando novas oportunidades compatíveis com o seu perfil no MainRH.',
    },
  },
}
