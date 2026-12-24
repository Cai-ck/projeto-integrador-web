import { matchPath } from 'react-router-dom'
import { PATHS } from './paths'

export const APP_NAME = 'MainRH'

// Rotas mais específicas devem vir antes de padrões mais genéricos.
const ROUTE_META_PATTERNS = [
  {
    path: PATHS.CANDIDATE_PROCESSES,
    title: `Processos Seletivos | ${APP_NAME}`,
    announcement: 'Página de processos seletivos carregada.',
  },
  {
    path: PATHS.CANDIDATE_PROFILE,
    title: `Perfil do Candidato | ${APP_NAME}`,
    announcement: 'Página de perfil do candidato carregada.',
  },
  {
    path: PATHS.CANDIDATE_RESUME,
    title: `Currículo do Candidato | ${APP_NAME}`,
    announcement: 'Página de currículo do candidato carregada.',
  },
  {
    path: PATHS.EXAM_QUESTIONS,
    title: `Prova Online | ${APP_NAME}`,
    announcement: 'Página de questões da prova carregada.',
  },
  {
    path: PATHS.EXAM_NOTICE,
    title: `Aviso da Prova | ${APP_NAME}`,
    announcement: 'Página de aviso da avaliação online carregada.',
  },
  {
    path: PATHS.HR_RESUMES,
    title: `Avaliação de Currículos | ${APP_NAME}`,
    announcement: 'Página de avaliação de currículos carregada.',
  },
  {
    path: PATHS.ADMIN_DASHBOARD,
    title: `Painel Administrativo | ${APP_NAME}`,
    announcement: 'Painel administrativo carregado.',
  },
  {
    path: PATHS.RECRUITER_DASHBOARD,
    title: `Painel do Recrutador | ${APP_NAME}`,
    announcement: 'Painel do recrutador carregado.',
  },
  {
    path: PATHS.JOBS,
    title: `Vagas | ${APP_NAME}`,
    announcement: 'Página de vagas carregada.',
  },
  {
    path: PATHS.LOGIN,
    title: `Entrar | ${APP_NAME}`,
    announcement: 'Página de login carregada.',
  },
  {
    path: PATHS.REGISTER,
    title: `Cadastro | ${APP_NAME}`,
    announcement: 'Página de cadastro carregada.',
  },
]

const NOT_FOUND_META = {
  title: `Página não encontrada | ${APP_NAME}`,
  announcement: 'Página não encontrada.',
}

export function resolveRouteMeta(pathname = '') {
  for (const entry of ROUTE_META_PATTERNS) {
    if (matchPath({ path: entry.path, end: true }, pathname)) {
      return {
        title: entry.title,
        announcement: entry.announcement,
      }
    }
  }

  return NOT_FOUND_META
}
