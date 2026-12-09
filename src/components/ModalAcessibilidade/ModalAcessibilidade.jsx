export default function ModalAcessibilidade({
  aberto,
  fonteGrande,
  setFonteGrande,
  fechar,
}) {
  if (!aberto) return null;

  return (
    <div className="overlay">
      <div className="modal">
        <h2>Acessibilidade</h2>

        <p>Ajuste o tamanho das letras da aplicação.</p>

        <div className="modal-botoes">
          <button
            className="btn-confirmar"
            onClick={() =>
              setFonteGrande(!fonteGrande)
            }
          >
            {fonteGrande
              ? "Fonte Normal"
              : "Fonte Grande"}
          </button>

          <button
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