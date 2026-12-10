import { useState } from 'react'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import SearchBar from '../../components/SearchBar/SearchBar'
import Filters from '../../components/Filters/Filters'
import JobCard from '../../components/JobCard/JobCard'
import JobDetails from '../../components/JobDetails/JobDetails'
import AccessibilityMenu from '../../components/AccessibilityMenu/AccessibilityMenu'
import ProgressWidget from '../../components/ProgressWidget/ProgressWidget'
import './Jobs.css'

// Dados fictícios alinhados com as opções exatas do Filters.jsx
const MOCK_JOBS = [
  {
    id: 1,
    title: 'Desenvolvedor Front-end React',
    company: 'MainRH Tech',
    location: 'Remoto',
    level: 'pleno',
    levelLabel: 'Pleno',
    sector: 'tecnologia',
    sectorLabel: 'Tecnologia',
    salary: 'acima-5000',
    salaryLabel: 'Acima de R$ 5.000',
    posted: '24h',
    postedLabel: 'Últimas 24 horas',
    description: 'Atuação no desenvolvimento de interfaces web modernas, responsivas e acessíveis utilizando React e CSS puro.',
    requirements: ['Experiência sólida com React e JavaScript', 'Domínio de HTML5 e CSS3', 'Versionamento com Git e GitHub'],
  },
  {
    id: 2,
    title: 'Analista de Recursos Humanos',
    company: 'Conexão Humana',
    location: 'São Paulo, SP (Híbrido)',
    level: 'junior',
    levelLabel: 'Júnior',
    sector: 'rh',
    sectorLabel: 'Recursos humanos',
    salary: '2000-5000',
    salaryLabel: 'R$ 2.000 a R$ 5.000',
    posted: '7d',
    postedLabel: 'Últimos 7 dias',
    description: 'Condução de processos seletivos de ponta a ponta, triagem de perfis e alinhamento com gestores das áreas.',
    requirements: ['Formação em Psicologia, RH ou Administração', 'Boa comunicação e organização', 'Vivência com entrevistas'],
  },
  {
    id: 3,
    title: 'Estágio em Suporte Administrativo',
    company: 'Grupo Aliança',
    location: 'Salvador, BA (Presencial)',
    level: 'estagio',
    levelLabel: 'Estágio',
    sector: 'administrativo',
    sectorLabel: 'Administrativo',
    salary: 'ate-2000',
    salaryLabel: 'Até R$ 2.000',
    posted: '7d',
    postedLabel: 'Últimos 7 dias',
    description: 'Apoio nas rotinas administrativas, controle de planilhas, atendimento interno e organização documental.',
    requirements: ['Cursando ensino superior em Administração ou áreas afins', 'Conhecimento básico em Excel/Google Planilhas'],
  },
  {
    id: 4,
    title: 'Executivo de Contas B2B',
    company: 'Expansão Comercial',
    location: 'Remoto',
    level: 'senior',
    levelLabel: 'Sênior',
    sector: 'comercial',
    sectorLabel: 'Comercial',
    salary: 'acima-5000',
    salaryLabel: 'Acima de R$ 5.000',
    posted: '30d',
    postedLabel: 'Últimos 30 dias',
    description: 'Prospecção de clientes corporativos, negociação de contratos e gestão de carteira estratégica.',
    requirements: ['Experiência comprovada em vendas B2B', 'Domínio de CRM', 'Perfil analítico e focado em metas'],
  },
]

export default function Jobs() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({})
  const [selectedJob, setSelectedJob] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [feedback, setFeedback] = useState('')

  // Filtra por texto da SearchBar e pelos 4 campos do Filters.jsx
  const filteredJobs = MOCK_JOBS.filter((job) => {
    const matchesSearch =
      !searchQuery ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesLevel = !filters.level || job.level === filters.level
    const matchesSector = !filters.sector || job.sector === filters.sector
    const matchesSalary = !filters.salary || job.salary === filters.salary
    const matchesPosted = !filters.posted || job.posted === filters.posted

    return matchesSearch && matchesLevel && matchesSector && matchesSalary && matchesPosted
  })

  function handleApply(job) {
    // Placeholder até a página de confirmação de candidatura ser criada
    setFeedback(`Redirecionando para a confirmação da vaga: "${job.title}" (página em desenvolvimento).`)
  }

  return (
    <div className="jobs-page">
      <Header
        onLogin={() => setFeedback('Ação: ir para tela de Login.')}
        onRegister={() => setFeedback('Ação: ir para tela de Cadastro.')}
      />

      <main className="jobs-page__main">
        <AccessibilityMenu />
        <h1>Encontre sua próxima oportunidade</h1>
        <p className="jobs-page__description">
          Explore as vagas disponíveis e acompanhe o andamento das suas candidaturas.
        </p>

        <div className="jobs-page__search">
          <SearchBar onSearch={(query) => setSearchQuery(query)} />
        </div>

        <div className="jobs-page__filters">
          <Filters value={filters} onChange={(next) => setFilters(next)} />
        </div>

        {feedback && (
          <p className="jobs-page__feedback" role="status">
            {feedback}
          </p>
        )}

        {/* Área dinâmica: Estado Padrão vs. Estado Expandido */}
        <section className={`jobs-page__board${selectedJob ? ' jobs-page__board--expanded' : ''}`}>
          
          {/* 1. Detalhes da vaga (aparece na esquerda apenas quando selectedJob existir) */}
          {selectedJob && (
            <JobDetails
              job={selectedJob}
              onClose={() => setSelectedJob(null)}
              onApply={handleApply}
            />
          )}

          {/* 2. Lista de cards (esquerda por padrão; comprimida na direita quando expandida) */}
          <div className="jobs-page__list-col">
            <div className="jobs-page__list">
              {filteredJobs.length === 0 ? (
                <p className="jobs-page__empty">Nenhuma vaga encontrada com os filtros atuais.</p>
              ) : (
                filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSelected={selectedJob?.id === job.id}
                    isCompact={Boolean(selectedJob)}
                    onSelect={(clickedJob) => setSelectedJob(clickedJob)}
                  />
                ))
              )}
            </div>

            {/* Paginação visível no estado inicial */}
            {!selectedJob && filteredJobs.length > 0 && (
              <nav className="jobs-page__pagination" aria-label="Paginação de vagas">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  aria-label="Página anterior"
                >
                  ◀
                </button>
                {[1, 2, 3, 4, 5, 6].map((page) => (
                  <button
                    key={page}
                    type="button"
                    className={currentPage === page ? 'active' : ''}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
                <span>...</span>
                <button type="button" onClick={() => setCurrentPage(999)}>
                  999
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => p + 1)}
                  aria-label="Próxima página"
                >
                  ▶
                </button>
              </nav>
            )}
          </div>

          {/* 3. Bloco de Progresso (aparece na direita apenas quando NÃO há vaga selecionada) */}
          {!selectedJob && <ProgressWidget />}

        </section>
      </main>

      <Footer />
    </div>
  )
}
