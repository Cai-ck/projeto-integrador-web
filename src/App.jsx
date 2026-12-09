import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [candidatos, setCandidatos] = useState([
    {
      id: 1,
      nome: "João Silva",
      cargo: "Desenvolvedor Front-End",
      experiencia: "3 anos",
      email: "joao@email.com",
      telefone: "(11) 99999-1111",
      score: 85,
      status: "Pendente",
    },
    {
      id: 2,
      nome: "Maria Souza",
      cargo: "UX Designer",
      experiencia: "5 anos",
      email: "maria@email.com",
      telefone: "(11) 99999-2222",
      score: 91,
      status: "Pendente",
    },
    {
      id: 3,
      nome: "Carlos Lima",
      cargo: "Analista de Sistemas",
      experiencia: "4 anos",
      email: "carlos@email.com",
      telefone: "(11) 99999-3333",
      score: 78,
      status: "Pendente",
    },
  ]);

  const [selecionado, setSelecionado] = useState(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [acao, setAcao] = useState("");
  const [pesquisa, setPesquisa] = useState("");

  const [modalAcessibilidade, setModalAcessibilidade] = useState(false);
  const [fonteGrande, setFonteGrande] = useState(false);

  useEffect(() => {
    if (fonteGrande) {
      document.documentElement.classList.add("fonte-grande");
    } else {
      document.documentElement.classList.remove("fonte-grande");
    }
  }, [fonteGrande]);

  const candidatosFiltrados = candidatos.filter(
    (candidato) =>
      candidato.nome.toLowerCase().includes(pesquisa.toLowerCase()) ||
      candidato.cargo.toLowerCase().includes(pesquisa.toLowerCase())
  );

  const abrirModal = (tipo) => {
    setAcao(tipo);
    setModalAberto(true);
  };

  const confirmarAcao = () => {
    const novoStatus = acao === "aprovar" ? "Aprovado" : "Reprovado";

    const candidatosAtualizados = candidatos.map((candidato) =>
      candidato.id === selecionado.id
        ? { ...candidato, status: novoStatus }
        : candidato
    );

    setCandidatos(candidatosAtualizados);
    setSelecionado({ ...selecionado, status: novoStatus });
    setModalAberto(false);
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">
          <h1>
            MAIN<span>RH</span>
          </h1>
        </div>

        <button
          className="perfil-btn"
          onClick={() => setModalAcessibilidade(true)}
        >
          Acessibilidade
        </button>
      </header>

      <main className="pagina">
        <p className="subtitulo">ÁREA DO RH</p>

        <h2 className="titulo">Avaliação de Currículos</h2>

        <p className="descricao">
          Analise os currículos recebidos e decida quais candidatos avançarão
          para as próximas etapas do processo.
        </p>

        <div className="barra-pesquisa">
          <input
            type="text"
            placeholder="Pesquisar candidato ou cargo..."
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
          />

          <button type="button">Buscar</button>
        </div>

        <div className="layout">
          <aside className="candidatos">
            <h3>Candidatos</h3>

            {candidatosFiltrados.map((candidato) => (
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

          <section className="detalhes">
            {selecionado ? (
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
            ) : (
              <div className="sem-selecao">
                <h2>Selecione um candidato</h2>
                <p>
                  Clique em um candidato da lista para visualizar os detalhes.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      {modalAberto && selecionado && (
        <div className="overlay">
          <div className="modal">
            <h2>
              {acao === "aprovar"
                ? "Confirmar Aprovação"
                : "Confirmar Reprovação"}
            </h2>

            <p>
              Deseja realmente{" "}
              <strong>{acao === "aprovar" ? "aprovar" : "reprovar"}</strong> o
              candidato <strong>{selecionado.nome}</strong>?
            </p>

            <div className="modal-botoes">
              <button
                type="button"
                className="btn-cancelar"
                onClick={() => setModalAberto(false)}
              >
                Cancelar
              </button>

              <button
                type="button"
                className="btn-confirmar"
                onClick={confirmarAcao}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {modalAcessibilidade && (
        <div className="overlay">
          <div className="modal">
            <h2>Acessibilidade</h2>

            <p>Ajuste o tamanho das letras da aplicação.</p>

            <div className="modal-botoes">
              <button
                type="button"
                className="btn-confirmar"
                onClick={() => setFonteGrande(!fonteGrande)}
              >
                {fonteGrande ? "Fonte Normal" : "Fonte Grande"}
              </button>

              <button
                type="button"
                className="btn-cancelar"
                onClick={() => setModalAcessibilidade(false)}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
