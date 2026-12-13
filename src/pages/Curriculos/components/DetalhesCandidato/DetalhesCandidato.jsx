export default function DetalhesCandidato({
  selecionado,
  abrirModal,
}) {
  if (!selecionado) {
    return (
      <div className="sem-selecao">
        <h2>Selecione um candidato</h2>

        <p>
          Clique em um candidato da lista para visualizar os
          detalhes.
        </p>
      </div>
    );
  }

  return (
    <>
      <h2>Detalhes do Candidato</h2>

      <div className="info">
        <p>
          <strong>Nome:</strong> {selecionado.nome}
        </p>

        <p>
          <strong>Cargo:</strong> {selecionado.cargo}
        </p>

        <p>
          <strong>Experiência:</strong> {selecionado.experiencia}
        </p>

        <p>
          <strong>E-mail:</strong> {selecionado.email}
        </p>

        <p>
          <strong>Telefone:</strong> {selecionado.telefone}
        </p>

        <p>
          <strong>Score:</strong> {selecionado.score}%
        </p>

        <p>
          <strong>Status:</strong> {selecionado.status}
        </p>
      </div>

      <div className="acoes">
        <button
          type="button"
          className="btn-aprovar"
          onClick={() => abrirModal("aprovar")}
        >
          Aprovar
        </button>

        <button
          type="button"
          className="btn-reprovar"
          onClick={() => abrirModal("reprovar")}
        >
          Reprovar
        </button>
      </div>
    </>
  );
}