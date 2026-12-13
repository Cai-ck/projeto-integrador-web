import { useEffect, useRef } from 'react';

const LETRAS_ALTERNATIVAS = ['A', 'B', 'C', 'D', 'E'];

export function useTecladoProva({
  ativo = true,
  modalAberto = false,
  ajudaAberta = false,
  onFecharModal,
  modalRef,
  onSelecionarAlternativa,
  onAvancar,
  onVoltar,
  onAbrirConfirmacaoEnvio,
  ehUltimaQuestao = false,
  onAlternarAjuda,
}) {
  const onFecharModalRef = useRef(onFecharModal); 

  useEffect(() => {
    onFecharModalRef.current = onFecharModal;
  }, [onFecharModal]);

  useEffect(() => {
    if (!modalAberto || !modalRef?.current) return;

    const container = modalRef.current;
    const focaveis = container.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    if (focaveis.length > 0) {
      focaveis[0].focus();
    }

    const handleModalKeyDown = (e) => {
      if (e.key === 'Escape' && onFecharModalRef.current) { 
        e.preventDefault();
        onFecharModalRef.current();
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

    document.addEventListener('keydown', handleModalKeyDown);
    return () => document.removeEventListener('keydown', handleModalKeyDown);
  }, [modalAberto, modalRef]);

  useEffect(() => {
    if (!ativo) return;

    const handleGlobalKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.altKey && e.key.toLowerCase() === 'h' && onAlternarAjuda) {
        if (modalAberto) return;
        e.preventDefault();
        onAlternarAjuda();
        return;
      }

      if (modalAberto || ajudaAberta) return;

      if (e.altKey && e.key === 'ArrowRight' && onAvancar) {
        e.preventDefault();
        onAvancar();
        return;
      }

      if (e.altKey && e.key === 'ArrowLeft' && onVoltar) {
        e.preventDefault();
        onVoltar();
        return;
      }

      if (e.altKey && e.key === 'Enter' && onAbrirConfirmacaoEnvio) {
        if (ehUltimaQuestao) {
          e.preventDefault();
          onAbrirConfirmacaoEnvio();
        }
        return;
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey && onSelecionarAlternativa) {
        const tecla = e.key.toUpperCase();
        if (LETRAS_ALTERNATIVAS.includes(tecla)) {
          e.preventDefault();
          onSelecionarAlternativa(tecla);
          return;
        }

        const matchNumero = e.code?.match(/^Digit([1-5])$/);
        const numero = matchNumero ? Number(matchNumero[1]) : Number(e.key);
        const indiceNumero = numero - 1;
        if (indiceNumero >= 0 && indiceNumero < LETRAS_ALTERNATIVAS.length) {
          e.preventDefault();
          onSelecionarAlternativa(LETRAS_ALTERNATIVAS[indiceNumero]);
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [
    ativo,
    modalAberto,
    ajudaAberta,
    onSelecionarAlternativa,
    onAvancar,
    onVoltar,
    onAbrirConfirmacaoEnvio,
    ehUltimaQuestao,
    onAlternarAjuda,
  ]);
}