// Dados fictícios para a construção das telas. Substituir pela API na integração.
export const processes = [
  { id: 'MRH-001', title: 'Desenvolvedor(a) Front-end Júnior', department: 'Tecnologia', location: 'Remoto', type: 'CLT', status: 'active', candidates: 32, interviews: 8, stage: 'Entrevistas', progress: 60, recruiter: 'mariana', initials: 'FE', color: 'blue', opened: '20/11/2026' },
  { id: 'MRH-002', title: 'Designer de Produto', department: 'Produto', location: 'Salvador, BA · Híbrido', type: 'CLT', status: 'active', candidates: 24, interviews: 4, stage: 'Triagem', progress: 30, recruiter: 'mariana', initials: 'PD', color: 'mint', opened: '23/11/2026' },
  { id: 'MRH-003', title: 'Analista de Marketing', department: 'Marketing', location: 'Remoto', type: 'PJ', status: 'active', candidates: 41, interviews: 6, stage: 'Entrevistas', progress: 60, recruiter: 'rafael', initials: 'MK', color: 'lilac', opened: '18/11/2026' },
  { id: 'MRH-004', title: 'Assistente de Recursos Humanos', department: 'Pessoas', location: 'Salvador, BA · Presencial', type: 'CLT', status: 'paused', candidates: 18, interviews: 0, stage: 'Triagem', progress: 30, recruiter: 'beatriz', initials: 'RH', color: 'peach', opened: '16/11/2026' },
  { id: 'MRH-005', title: 'Desenvolvedor(a) Back-end Pleno', department: 'Tecnologia', location: 'Remoto', type: 'CLT', status: 'closed', candidates: 27, interviews: 9, stage: 'Concluído', progress: 100, recruiter: 'mariana', initials: 'BE', color: 'blue', opened: '05/11/2026' },
  { id: 'MRH-006', title: 'Executivo(a) de Contas', department: 'Comercial', location: 'São Paulo, SP · Híbrido', type: 'CLT', status: 'active', candidates: 21, interviews: 3, stage: 'Triagem', progress: 30, recruiter: 'rafael', initials: 'EC', color: 'mint', opened: '25/11/2026' },
]

export const statusLabels = { active: 'Em andamento', paused: 'Pausado', closed: 'Concluído' }

// Histórico fictício da recrutadora, incluindo processos de meses anteriores.
// month usa o formato YYYY-MM para manter a ordenação e facilitar a integração.
export const monthlyCompletions = [
  { recruiter: 'mariana', month: '2026-01', count: 2 },
  { recruiter: 'mariana', month: '2026-02', count: 3 },
  { recruiter: 'mariana', month: '2026-03', count: 1 },
  { recruiter: 'mariana', month: '2026-04', count: 4 },
  { recruiter: 'mariana', month: '2026-05', count: 2 },
  { recruiter: 'mariana', month: '2026-06', count: 4 },
  { recruiter: 'mariana', month: '2026-07', count: 6 },
  { recruiter: 'mariana', month: '2026-08', count: 3 },
  { recruiter: 'mariana', month: '2026-09', count: 7 },
  { recruiter: 'mariana', month: '2026-10', count: 5 },
  { recruiter: 'mariana', month: '2026-11', count: 1 },
]
