export default function ListaCandidatos({
  candidatos,
  selecionado,
  setSelecionado,
}) {
  return (
    <aside className="candidatos">
      <h3>Candidatos</h3>

      {candidatos.map((candidato) => (
        <div
          key={candidato.id}
          className={`card ${
            selecionado?.id === candidato.id ? "ativo" : ""
          }`}
          onClick={() => setSelecionado(candidato)}
        >
          <h4>{candidato.nome}</h4>

          <p>{candidato.cargo}</p>

          <span
            className={`status ${
              candidato.status === "Aprovado"
                ? "aprovado"
                : candidato.status === "Reprovado"
                ? "reprovado"
                : "pendente"
            }`}
          >
            {candidato.status}
          </span>
        </div>
      ))}
    </aside>
  );
}