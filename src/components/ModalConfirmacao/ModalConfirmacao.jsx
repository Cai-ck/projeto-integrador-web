export default function ModalConfirmacao({
  aberto,
  acao,
  selecionado,
  fechar,
  confirmar,
}) {
  if (!aberto || !selecionado) return null;

  return (
    <div
      className="avaliacao-curriculos__overlay"
      onClick={fechar}
    >
      <div
        className="avaliacao-curriculos__modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>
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