import './ProgressWidget.css'

const MOCK_PROGRESS = [
  { id: 1, role: 'Desenvolvedor Front-end', company: 'MainRH Tech', step: 'Entrevista técnica', percent: 75 },
  { id: 2, role: 'Analista de RH', company: 'Conexão Humana', step: 'Análise de currículo', percent: 35 },
]

export default function ProgressWidget() {
  return (
    <aside className="mainrh-progress" aria-label="Progresso de candidaturas">
      <h2 className="mainrh-progress__title">Progresso</h2>
      <p className="mainrh-progress__subtitle">Processos seletivos em andamento</p>

      <div className="mainrh-progress__list">
        {MOCK_PROGRESS.map((item) => (
          <div key={item.id} className="mainrh-progress__item">
            <strong className="mainrh-progress__role">{item.role}</strong>
            <span className="mainrh-progress__company">{item.company}</span>
            <span className="mainrh-progress__step">{item.step}</span>
            <div className="mainrh-progress__bar" aria-hidden="true">
              <div className="mainrh-progress__fill" style={{ width: `${item.percent}%` }} />
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}
