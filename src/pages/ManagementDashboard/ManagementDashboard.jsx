import { useState } from 'react'
import ManagementLayout from '../../layouts/ManagementLayout'
import SearchBar from '../../components/SearchBar/SearchBar'
import DashboardIcon from '../../components/DashboardIcon/DashboardIcon'
import ProcessCard from '../../components/ProcessCard/ProcessCard'
import SectorChart from '../../components/SectorChart/SectorChart'
import MonthlyCompletionsChart from '../../components/MonthlyCompletionsChart/MonthlyCompletionsChart'
import { processes, statusLabels, monthlyCompletions } from '../../constants/dashboardData'

function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

export default function ManagementDashboard({ role, onRoleChange }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const isAdmin = role === 'admin'
  const available = isAdmin ? processes : processes.filter(process => process.recruiter === 'mariana')
  const active = available.filter(process => process.status === 'active').length
  const candidateCount = available.reduce((sum, process) => sum + process.candidates, 0)
  const interviews = available.reduce((sum, process) => sum + process.interviews, 0)
  const filtered = available.filter(process =>
    (status === 'all' || process.status === status) &&
    normalize(`${process.title} ${process.department}`).includes(normalize(query.trim()))
  )
  const stats = [
    { label: 'Processos em andamento', value: active, icon: 'briefcase', note: `de ${available.length} processos no total`, color: 'blue' },
    { label: 'Candidatos inscritos', value: candidateCount, icon: 'people', note: 'nos processos acompanhados', color: 'mint' },
    { label: 'Entrevistas realizadas', value: interviews, icon: 'clock', note: 'ao longo dos processos', color: 'lilac' },
  ]

  return (
    <ManagementLayout role={role} onRoleChange={onRoleChange}>
      <div className="dashboard-breadcrumb">Gestão <span>/</span> Dashboard</div>
      <div className="dashboard-page-heading">
        <div>
          <p className="dashboard-eyebrow">{isAdmin ? 'Painel do administrador' : 'Painel do recrutador'}</p>
          <h1>Dashboard</h1>
          <p className="dashboard-muted">
            {isAdmin ? 'Uma visão completa dos processos seletivos da sua equipe.' : 'Acompanhe seus processos e encontre a próxima conexão.'}
          </p>
        </div>
        <span className="dashboard-workspace-badge"><DashboardIcon name="briefcase" size={15} />MainRH Workspace</span>
      </div>

      <div className="dashboard-overview-row">
        {isAdmin
          ? <SectorChart processes={available} />
          : <MonthlyCompletionsChart data={monthlyCompletions.filter(item => item.recruiter === 'mariana')} />}
        <aside className="dashboard-profile" id="perfil" aria-label="Identificação do usuário">
          <span className="dashboard-avatar">{isAdmin ? 'AC' : 'MC'}</span>
          <h2>{isAdmin ? 'Ana Carvalho' : 'Mariana Costa'}</h2>
          <span className="dashboard-profile__role">{isAdmin ? 'Administradora' : 'Recrutadora'}</span>
          <div className="dashboard-profile__divider" />
          <p>{isAdmin ? 'Visão de toda a equipe' : 'Tecnologia e Produto'}</p>
          <span className="dashboard-profile__caption">Seu espaço de gestão de talentos</span>
        </aside>
      </div>

      {!isAdmin && (
        <section className="dashboard-stats" aria-label="Resumo dos processos">
          {stats.map(stat => (
            <article className="dashboard-stat" key={stat.label}>
              <span className={`process-mark process-mark--${stat.color}`}><DashboardIcon name={stat.icon} /></span>
              <div><p>{stat.label}</p><strong>{stat.value}</strong><small>{stat.note}</small></div>
            </article>
          ))}
        </section>
      )}

      <section className="dashboard-processes" aria-labelledby="processes-title">
        <div className="dashboard-section-heading">
          <div>
            <h2 id="processes-title">{isAdmin ? 'Processos seletivos' : 'Processos seletivos vinculados'}</h2>
            <p className="dashboard-muted">{isAdmin ? 'Acompanhe as oportunidades e o trabalho da equipe.' : 'As oportunidades que estão sob seus cuidados.'}</p>
          </div>
          <span className="dashboard-count">{available.length} processos</span>
        </div>
        <div className="dashboard-process-toolbar">
          <div className="dashboard-search">
            <SearchBar value={query} onChange={setQuery} onSearch={setQuery} placeholder="Buscar vaga por título ou setor" label="Buscar processos seletivos" />
          </div>
          <div className="dashboard-status-tabs" role="group" aria-label="Filtrar processos por status">
            {[{ value: 'all', label: 'Todos' }, ...Object.entries(statusLabels).map(([value, label]) => ({ value, label }))].map(item => (
              <button type="button" key={item.value} aria-pressed={status === item.value} onClick={() => setStatus(item.value)}>{item.label}</button>
            ))}
          </div>
        </div>
        <p className="dashboard-result-count" role="status">{filtered.length} {filtered.length === 1 ? 'processo encontrado' : 'processos encontrados'}</p>
        {filtered.length ? (
          <div className="dashboard-process-grid">{filtered.map(process => <ProcessCard key={process.id} process={process} />)}</div>
        ) : (
          <div className="dashboard-empty">
            <DashboardIcon name="search" size={32} />
            <h3>Nenhum processo encontrado</h3>
            <p>Experimente outro título ou ajuste o status selecionado.</p>
            <button type="button" className="dashboard-button dashboard-button--outline" onClick={() => { setQuery(''); setStatus('all') }}>Limpar busca e filtros</button>
          </div>
        )}
      </section>
    </ManagementLayout>
  )
}
