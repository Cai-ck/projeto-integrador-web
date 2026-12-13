import React, { useState, useRef, useEffect, useCallback } from 'react';
import './AccessibilityNav.css';

export function AccessibilityNav({
  conteudoPrincipalId = 'conteudo-principal',
  anuncio = '',
  atalhos = [],
  abertoExternamente,
  onAbrirExterno,
  onFecharExterno,
}) {
  const [ajudaAbertaInterna, setAjudaAbertaInterna] = useState(false);
  const ajudaAberta =
    typeof abertoExternamente === 'boolean' ? abertoExternamente : ajudaAbertaInterna;

  const modalAjudaRef = useRef(null);
  const btnTriggerRef = useRef(null);

  const fecharAjuda = useCallback(() => {
    setAjudaAbertaInterna(false);
    if (onFecharExterno) onFecharExterno();
    setTimeout(() => btnTriggerRef.current?.focus(), 0);
  }, [onFecharExterno]);

  const abrirAjuda = () => {
    setAjudaAbertaInterna(true);
    if (onAbrirExterno) onAbrirExterno();
  };

  useEffect(() => {
    if (!ajudaAberta || !modalAjudaRef.current) return;

    const container = modalAjudaRef.current;
    const focaveis = container.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    if (focaveis.length > 0) {
      focaveis[0].focus();
    }

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        fecharAjuda();
        return;
      }

      if (e.key === 'Tab' && focaveis.length > 0) {
        const primeiro = focaveis[0];
        const ultimo = focaveis[focaveis.length - 1];

        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primeiro.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [ajudaAberta, fecharAjuda]);

  return (
    <>
      <a href={`#${conteudoPrincipalId}`} className="a11y-skip-link">
        Pular para o conteúdo principal
      </a>

      <div className="a11y-sr-only" aria-live="polite" aria-atomic="true">
        {anuncio}
      </div>

      {atalhos.length > 0 && (
        <button
          ref={btnTriggerRef}
          type="button"
          className="a11y-help-trigger"
          onClick={abrirAjuda}
          aria-label="Abrir guia de atalhos de teclado (Alt + H)"
          title="Guia de navegação por teclado (Alt + H)"
        >
          <span><span aria-hidden="true">⌨️</span> Atalhos de Teclado</span>
        </button>
      )}

      {ajudaAberta && (
        <div
          className="a11y-help-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="a11y-help-heading"
          onClick={(e) => {
            if (e.target === e.currentTarget) fecharAjuda();
          }}
        >
          <div className="a11y-help-box" ref={modalAjudaRef}>
            <div className="a11y-help-header">
              <h2 id="a11y-help-heading" className="a11y-help-title">
                Navegação por Teclado
              </h2>
              <button
                type="button"
                className="a11y-help-close"
                onClick={fecharAjuda}
              >
                Fechar (Esc)
              </button>
            </div>

            <ul className="a11y-shortcut-list">
              {atalhos.map((item, idx) => (
                <li key={idx} className="a11y-shortcut-item">
                  <span>{item.acao}</span>
                  <kbd className="a11y-kbd">{item.tecla}</kbd>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}