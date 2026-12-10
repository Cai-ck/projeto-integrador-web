import { useEffect, useState } from 'react'
import './AccessibilityMenu.css'

export default function AccessibilityMenu() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('mainrh-theme') || 'default'
  })
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'default') {
      root.removeAttribute('data-theme')
    } else {
      root.setAttribute('data-theme', theme)
    }
    localStorage.setItem('mainrh-theme', theme)
  }, [theme])

  function selectTheme(nextTheme) {
    setTheme(nextTheme)
    setIsOpen(false)
  }

  return (
    <div
      className="mainrh-a11y"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && isOpen) setIsOpen(false)
      }}
    >
      <button
        type="button"
        className="mainrh-a11y__trigger"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mainrh-a11y-panel"
        aria-label="Opções de acessibilidade visual"
        title="Acessibilidade"
      >
        {/* Ícone universal de acessibilidade */}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="5" r="2" />
          <path d="m5 8 7 2 7-2" />
          <path d="M12 10v5" />
          <path d="m9 21 3-6 3 6" />
        </svg>
        <span className="mainrh-a11y__trigger-text">Acessibilidade</span>
      </button>

      {isOpen && (
        <div
          id="mainrh-a11y-panel"
          className="mainrh-a11y__panel"
          role="dialog"
          aria-label="Configurações de contraste e cores"
        >
          <p className="mainrh-a11y__heading">Modo de exibição</p>

          <button
            type="button"
            className={`mainrh-a11y__option${theme === 'default' ? ' active' : ''}`}
            onClick={() => selectTheme('default')}
          >
            <span className="mainrh-a11y__swatch mainrh-a11y__swatch--default" aria-hidden="true" />
            Padrão
          </button>

          <button
            type="button"
            className={`mainrh-a11y__option${theme === 'high-contrast' ? ' active' : ''}`}
            onClick={() => selectTheme('high-contrast')}
          >
            <span className="mainrh-a11y__swatch mainrh-a11y__swatch--contrast" aria-hidden="true" />
            Alto Contraste
          </button>

          <button
            type="button"
            className={`mainrh-a11y__option${theme === 'colorblind' ? ' active' : ''}`}
            onClick={() => selectTheme('colorblind')}
          >
            <span className="mainrh-a11y__swatch mainrh-a11y__swatch--colorblind" aria-hidden="true" />
            Daltonismo
          </button>
        </div>
      )}
    </div>
  )
}
