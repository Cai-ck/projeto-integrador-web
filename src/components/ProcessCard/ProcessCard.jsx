import DashboardIcon from '../DashboardIcon/DashboardIcon'
import { statusLabels } from '../../constants/dashboardData'

export default function ProcessCard({ process }) {
  return (
    <article className="process-card">
      <div className="process-card__top">
        <span className={`process-mark process-mark--${process.color}`}>{process.initials}</span>
        <span className={`process-status process-status--${process.status}`}>{statusLabels[process.status]}</span>
      </div>
      <p className="process-card__department">{process.department} <span>· {process.type}</span></p>
      <h3>{process.title}</h3>
      <p className="process-card__location"><DashboardIcon name="pin" size={15} />{process.location}</p>
      <div className="process-card__numbers">
        <span><DashboardIcon name="people" size={17} /><strong>{process.candidates}</strong> candidatos</span>
        <span><strong>{process.interviews}</strong> entrevistas</span>
      </div>
      <div className="process-card__stage"><span>{process.stage}</span><span>{process.progress}%</span></div>
      <progress className="process-progress" value={process.progress} max="100" aria-label={`Progresso do processo ${process.title}`} />
      {/* Ação aguardando implementação da página de detalhes. */}
      <button type="button" className="dashboard-button dashboard-button--outline" disabled aria-label={`Ver detalhes de ${process.title}`} title="Detalhes disponíveis em uma próxima etapa">Ver detalhes</button>
    </article>
  )
}
