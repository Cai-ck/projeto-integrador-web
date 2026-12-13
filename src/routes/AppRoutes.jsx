import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { PATHS } from './paths'
import CandidateProcessesPage from '../pages/CandidateProcesses/CandidateProcessesPage'
import AdminDashboard from '../pages/AdminDashboard/AdminDashboard'
import RecruiterDashboard from '../pages/RecruiterDashboard/RecruiterDashboard'
import NotFoundPage from '../pages/NotFound/NotFoundPage'
import CurriculosPage from "../pages/Curriculos/CurriculosPage";
import PerfilCandidato from "../pages/PerfilCandidato/PerfilCandidato"
import { TelaProva } from '../pages/TelaProva/TelaProva' 
import { TelaQuestoes } from '../pages/TelaProvaQuest/TelaQuestoes'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function TelaProvaRoute() {
  const { processId } = useParams()
  const navigate = useNavigate()

  const destinoQuestoes = PATHS.EXAM_QUESTIONS.replace(':processId', processId ?? '')

  return (
    <TelaProva
      onVoltar={() => navigate(PATHS.CANDIDATE_PROCESSES)}
      onIniciarProva={() => navigate(destinoQuestoes)}
    />
  )
}

function TelaQuestoesRoute() {
  const navigate = useNavigate()

  return (
    <TelaQuestoes
      onEnviarProva={() => {
        navigate(PATHS.CANDIDATE_PROCESSES)       
      }}
    />
  )
}

export default function AppRoutes() {
  const navigate = useNavigate()

  function handleManagementRoleChange(nextRole) {
    if (nextRole === 'admin') {
      navigate(PATHS.ADMIN_DASHBOARD)
    } else if (nextRole === 'recruiter') {
      navigate(PATHS.RECRUITER_DASHBOARD)
    }
  }

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Público */}
        <Route path={PATHS.HOME} element={<Navigate to={PATHS.CANDIDATE_PROCESSES} replace />} />

        {/* Candidato */}
        <Route path={PATHS.CANDIDATE_PROFILE} element={<PerfilCandidato/>} />
        <Route path={PATHS.CANDIDATE_PROCESSES} element={<CandidateProcessesPage />} />
        <Route path={PATHS.EXAM_NOTICE} element={<TelaProvaRoute />} /> 
        <Route path={PATHS.EXAM_QUESTIONS} element={<TelaQuestoesRoute />} /> 

        {/* Gestão */}
        <Route
          path={PATHS.ADMIN_DASHBOARD}
          element={<AdminDashboard onRoleChange={handleManagementRoleChange} />}
        />
        <Route
          path={PATHS.RECRUITER_DASHBOARD}
          element={<RecruiterDashboard onRoleChange={handleManagementRoleChange} />}
        />
        {/* curriculos */}
         <Route
          path={PATHS.HR_RESUMES}
          element={<CurriculosPage />}
        />
        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
    
  )
}
