export default function ListaCandidatos({
  candidatos,
  selecionado,
  setSelecionado,
}) {
  return (
    <aside className="avaliacao-curriculos__lista">
      <h2>Candidatos</h2>

      {candidatos.map((candidato) => (
        <button
          key={candidato.id}
          type="button"
          className={`avaliacao-curriculos__card ${
            selecionado?.id === candidato.id
              ? "avaliacao-curriculos__card--ativo"
              : ""
          }`}
          onClick={() => setSelecionado(candidato)}
          aria-pressed={selecionado?.id === candidato.id}
        >
          <span className="avaliacao-curriculos__card-nome">
            {candidato.nome}
          </span>

          <span className="avaliacao-curriculos__card-cargo">
            {candidato.cargo}
          </span>

          <span
            className={`avaliacao-curriculos__status ${
              candidato.status === "Aprovado"
                ? "aprovado"
                : candidato.status === "Reprovado"
                ? "reprovado"
                : "pendente"
            }`}
          >
            {candidato.status}
          </span>
        </button>
      ))}
    </aside>
  );
}