export default function ModalAcessibilidade({
  aberto,
  fonteGrande,
  setFonteGrande,
  fechar,
}) {
  if (!aberto) return null;

  return (
    <div
      className="avaliacao-curriculos__overlay"
      onClick={fechar}
    >
      <div
        className="avaliacao-curriculos__modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Acessibilidade</h2>

        <p>
          Ajuste o tamanho das letras da aplicação para melhorar a
          legibilidade.
        </p>

        <div className="modal-botoes">
          <button
            type="button"
            className="btn-confirmar"
            onClick={() => setFonteGrande(!fonteGrande)}
          >
            {fonteGrande
              ? "Voltar para Fonte Normal"
              : "Ativar Fonte Grande"}
          </button>

          <button
            type="button"
            className="btn-cancelar"
            onClick={fechar}
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}