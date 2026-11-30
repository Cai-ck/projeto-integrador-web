import { useId, useRef, useState } from 'react'
import './Filters.css'

const defaultFields = [
  {
    name: 'level',
    label: 'Nível do cargo',
    shortLabel: 'Nível',
    options: [
      { value: 'estagio', label: 'Estágio' },
      { value: 'junior', label: 'Júnior' },
      { value: 'pleno', label: 'Pleno' },
      { value: 'senior', label: 'Sênior' },
      { value: 'gestao', label: 'Gestão' },
    ],
  },
  {
    name: 'sector',
    label: 'Setor',
    options: [
      { value: 'tecnologia', label: 'Tecnologia' },
      { value: 'administrativo', label: 'Administrativo' },
      { value: 'comercial', label: 'Comercial' },
      { value: 'rh', label: 'Recursos humanos' },
    ],
  },
  {
    name: 'salary',
    label: 'Salário',
    options: [
      { value: 'ate-2000', label: 'Até R$ 2.000' },
      { value: '2000-5000', label: 'R$ 2.000 a R$ 5.000' },
      { value: 'acima-5000', label: 'Acima de R$ 5.000' },
    ],
  },
  {
    name: 'posted',
    label: 'Data de Abertura',
    shortLabel: 'Abertura',
    options: [
      { value: '24h', label: 'Últimas 24 horas' },
      { value: '7d', label: 'Últimos 7 dias' },
      { value: '30d', label: 'Últimos 30 dias' },
    ],
  },
]

/** onChange receives all selected values. An empty string removes a filter. */
export default function Filters({
  value,
  defaultValue = {},
  onChange,
  fields = defaultFields,
  disabled = false,
  className = '',
}) {
  const id = useId()
  const [internalValue, setInternalValue] = useState(defaultValue)
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef(null)
  const selected = value ?? internalValue
  const activeCount = fields.filter(field => Boolean(selected[field.name])).length

  function updateValues(next) {
    if (value === undefined) setInternalValue(next)
    onChange?.(next)
  }

  function clearFilters() {
    const next = { ...selected }
    fields.forEach(field => { next[field.name] = '' })
    updateValues(next)
  }

  function closePanel() {
    setIsOpen(false)
    toggleRef.current?.focus()
  }

  return (
    <fieldset className={`mainrh-filters ${className}`} disabled={disabled}>
      <legend className="mainrh-filters__label">Filtrar vagas</legend>
      <button
        ref={toggleRef}
        type="button"
        className="mainrh-filters__toggle"
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 17h16" /><circle cx="9" cy="7" r="3" fill="white" /><circle cx="15" cy="17" r="3" fill="white" />
        </svg>
        Filtros{activeCount > 0 ? ` (${activeCount})` : ''}
      </button>

      <div
        id={`${id}-panel`}
        className={`mainrh-filters__panel${isOpen ? ' mainrh-filters__panel--open' : ''}`}
        onKeyDown={event => {
          if (event.key === 'Escape' && isOpen) closePanel()
        }}
      >
        <p className="mainrh-filters__heading">Refine sua busca</p>
        <div className="mainrh-filters__options">
          {fields.map(field => {
            const selectedOption = field.options.find(option => option.value === selected[field.name])
            const displayText = selectedOption
              ? `${field.shortLabel ?? field.label}: ${selectedOption.label}`
              : field.label

            return (
              <div className={`mainrh-filters__field${selectedOption ? ' mainrh-filters__field--active' : ''}`} key={field.name}>
                <label className="mainrh-filters__label" htmlFor={`${id}-${field.name}`}>{field.label}</label>
                <span className="mainrh-filters__text" aria-hidden="true">{displayText}</span>
                <select
                  id={`${id}-${field.name}`}
                  name={field.name}
                  value={selected[field.name] ?? ''}
                  onChange={event => updateValues({ ...selected, [field.name]: event.target.value })}
                  title={displayText}
                >
                  <option value="">{field.label}</option>
                  {field.options.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                <svg className="mainrh-filters__chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            )
          })}
        </div>
        {activeCount > 0 && <button className="mainrh-filters__clear" type="button" onClick={clearFilters}>Limpar filtros</button>}
        <button className="mainrh-filters__done" type="button" onClick={closePanel}>Concluir</button>
      </div>
    </fieldset>
  )
}
