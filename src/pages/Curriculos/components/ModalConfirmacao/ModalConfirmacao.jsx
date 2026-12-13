import { useEffect } from "react";

export default function ModalConfirmacao({
  aberto,
  acao,
  selecionado,
  fechar,
  confirmar,
}) {
  useEffect(() => {
    if (!aberto || !selecionado) return;

    function fecharComEscape(event) {
      if (event.key === "Escape") {
        fechar();
      }
    }

    document.addEventListener("keydown", fecharComEscape);

    return () => {
      document.removeEventListener("keydown", fecharComEscape);
    };
  }, [aberto, selecionado, fechar]);

  if (!aberto || !selecionado) return null;

  return (
    <div
      className="avaliacao-curriculos__overlay"
      onClick={fechar}
    >
      <div
        className="avaliacao-curriculos__modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-confirmacao"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="titulo-modal-confirmacao">
          {acao === "aprovar"
            ? "Confirmar Aprovação"
            : "Confirmar Reprovação"}
        </h2>

        <p>
          Deseja realmente{" "}
          <strong>
            {acao === "aprovar" ? "aprovar" : "reprovar"}
          </strong>{" "}
          o candidato{" "}
          <strong>{selecionado.nome}</strong>?
        </p>

        <div className="modal-botoes">
          <button
            type="button"
            className="btn-cancelar"
            onClick={fechar}
          >
            Cancelar
          </button>

          <button
            type="button"
            className="btn-confirmar"
            onClick={confirmar}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}