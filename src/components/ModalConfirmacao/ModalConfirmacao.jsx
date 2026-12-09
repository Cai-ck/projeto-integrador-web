export default function ModalConfirmacao({
  aberto,
  acao,
  selecionado,
  fechar,
  confirmar,
}) {
  if (!aberto) return null;

  return (
    <div className="overlay">
      <div className="modal">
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
            className="btn-cancelar"
            onClick={fechar}
          >
            Cancelar
          </button>

          <button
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