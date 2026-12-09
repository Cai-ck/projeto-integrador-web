import { useId, useState } from 'react'

const shortMonths = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
const fullMonths = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

function monthLabel(month, full = false) {
  const [year, number] = month.split('-')
  return `${(full ? fullMonths : shortMonths)[Number(number) - 1]}/${year}`
}

/** Recebe totais mensais do recrutador, prontos para substituir pelos dados da API. */
export default function MonthlyCompletionsChart({ data }) {
  const id = useId()
  const [period, setPeriod] = useState('6')
  const ordered = [...data].sort((a, b) => a.month.localeCompare(b.month))
  const months = period === 'all' ? ordered : ordered.slice(-Number(period))
  const maximum = Math.max(1, ...months.map(month => month.count))
  const total = months.reduce((sum, month) => sum + month.count, 0)
  const latestMonth = ordered.at(-1)?.month

  return (
    <section className="sector-chart monthly-chart" aria-labelledby={`${id}-title`}>
      <div className="sector-chart__heading">
        <div>
          <p className="dashboard-eyebrow">Seu histórico de conclusões</p>
          <h2 id={`${id}-title`}>Processos concluídos por mês</h2>
        </div>
        <div className="sector-chart__filter">
          <label htmlFor={`${id}-period`}>Período</label>
          <select id={`${id}-period`} value={period} onChange={event => setPeriod(event.target.value)}>
            <option value="6">Últimos 6 meses</option>
            <option value="all">Todo o histórico</option>
          </select>
        </div>
      </div>
      <p className="sector-chart__summary" role="status">
        {total} {total === 1 ? 'processo concluído' : 'processos concluídos'}
        {months.length > 0 && ` · ${monthLabel(months[0].month)} a ${monthLabel(months.at(-1).month)}`}
        {' · Dados demonstrativos'}
      </p>
      {months.length ? (
        <div className="monthly-chart__scroll" role="region" aria-label="Gráfico mensal de processos concluídos" tabIndex="0">
          <ol className="monthly-chart__columns" style={{ gridTemplateColumns: `repeat(${months.length}, minmax(32px, 1fr))` }} aria-label="Quantidade de processos concluídos em cada mês">
            {months.map(month => (
              <li key={month.month}>
                <div className="monthly-chart__column" aria-hidden="true">
                  <strong>{month.count}</strong>
                  <span className={`monthly-chart__bar${month.month === latestMonth ? ' monthly-chart__bar--latest' : ''}`} style={{ height: `${month.count / maximum * 140}px` }} />
                </div>
                <span className="monthly-chart__month" aria-hidden="true">{shortMonths[Number(month.month.slice(5)) - 1]}</span>
                <span className="sector-chart__sr-only">{monthLabel(month.month, true)}: {month.count} {month.count === 1 ? 'processo concluído' : 'processos concluídos'}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : <p className="sector-chart__empty">Nenhum histórico de conclusões para exibir.</p>}
      <p className="sector-chart__caption">Histórico mensal do recrutador, incluindo processos anteriores aos cards exibidos.</p>
    </section>
  )
}
