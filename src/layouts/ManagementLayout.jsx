import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import '../styles/ManagementDashboard.css'

export default function ManagementLayout({ role, onRoleChange, children }) {
  const isAdmin = role === 'admin'

  return (
    <div className="management-app">
      <a className="dashboard-skip-link" href="#dashboard-content">Ir para o conteúdo</a>
      <div className="management-topbar">
        <Header authenticated homeHref="#dashboard-content" className="management-header" />
        <div className="dashboard-role-switch" role="group" aria-label="Prévia das telas">
          <span>Visualizar como</span>
          <button type="button" aria-pressed={isAdmin} onClick={() => onRoleChange('admin')}>Administrador</button>
          <button type="button" aria-pressed={!isAdmin} onClick={() => onRoleChange('recruiter')}>Recrutador</button>
        </div>
      </div>
      <div className="management-body">
        <main id="dashboard-content" className="management-content" tabIndex="-1">{children}</main>
      </div>
      <Footer className="management-footer" />
    </div>
  )
}
