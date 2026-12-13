export const PATHS = Object.freeze({
  // Rotas ativas
  HOME: '/',
  CANDIDATE_PROCESSES: '/processos-candidato',
  ADMIN_DASHBOARD: '/admin',
  RECRUITER_DASHBOARD: '/recrutador',

  // Rotas reservadas para integração futura do time
  LOGIN: '/login',
  REGISTER: '/cadastro',
  JOBS: '/vagas',
  CANDIDATE_PROFILE: '/perfil',
  CANDIDATE_RESUME: '/curriculo',
  EXAM_NOTICE: '/prova/:processId',
  EXAM_QUESTIONS: '/prova/:processId/questoes',
  HR_RESUMES: '/rh/curriculos',
})
