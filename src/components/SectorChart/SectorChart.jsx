import { useId, useState } from 'react'

/** Recebe a lista de processos; a origem pode ser substituída por dados da API. */
export default function SectorChart({ processes }) {
  const id = useId()
  const [scope, setScope] = useState('all')
  const included = processes.filter(process => scope === 'all' || process.status === 'active')
  const counts = included.reduce((totals, process) => {
    totals[process.department] = (totals[process.department] ?? 0) + 1
    return totals
  }, {})
  const sectors = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR'))
  const maximum = Math.max(1, ...sectors.map(([, count]) => count))

  return (
    <section className="sector-chart" aria-labelledby={`${id}-title`}>
      <div className="sector-chart__heading">
        <div>
          <p className="dashboard-eyebrow">Distribuição de oportunidades</p>
          <h2 id={`${id}-title`}>Processos seletivos por setor</h2>
        </div>
        <div className="sector-chart__filter">
          <label htmlFor={`${id}-scope`}>Exibir</label>
          <select id={`${id}-scope`} value={scope} onChange={event => setScope(event.target.value)}>
            <option value="all">Todos os processos</option>
            <option value="active">Em andamento</option>
          </select>
        </div>
      </div>
      <p className="sector-chart__summary" role="status">
        {included.length} {included.length === 1 ? 'processo' : 'processos'} em {sectors.length} {sectors.length === 1 ? 'setor' : 'setores'} · Dados demonstrativos
      </p>
      {sectors.length ? (
        <ol className="sector-chart__bars" aria-label="Setores ordenados pela quantidade de processos">
          {sectors.map(([sector, count], index) => (
            <li key={sector}>
              <span className="sector-chart__label">{sector}</span>
              <div className="sector-chart__track" aria-hidden="true">
                <span className={`sector-chart__bar${index === 0 ? ' sector-chart__bar--leading' : ''}`} style={{ width: `${count / maximum * 100}%` }} />
              </div>
              <span className="sector-chart__value">{count}<span className="sector-chart__sr-only"> {count === 1 ? 'processo' : 'processos'}</span></span>
            </li>
          ))}
        </ol>
      ) : <p className="sector-chart__empty">Nenhum processo em andamento para exibir.</p>}
      <p className="sector-chart__caption">Quantidade de processos, do setor com mais processos para o com menos.</p>
    </section>
  )
}
