import { useState } from "react";
import "./CurriculosPage.css";

import candidatosIniciais from "../../data/candidatos";

import SearchBar from "../../components/SearchBar/SearchBar";
import ListaCandidatos from "../../components/ListaCandidatos/ListaCandidatos";
import DetalhesCandidato from "../../components/DetalhesCandidato/DetalhesCandidato";
import ModalConfirmacao from "../../components/ModalConfirmacao/ModalConfirmacao";
import ModalAcessibilidade from "../../components/ModalAcessibilidade/ModalAcessibilidade";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

export default function AvaliacaoCurriculos() {
  const [candidatos, setCandidatos] = useState(candidatosIniciais);

  const [selecionadoId, setSelecionadoId] = useState(
    candidatosIniciais[0]?.id ?? null
  );

  const [modalAberto, setModalAberto] = useState(false);
  const [acao, setAcao] = useState("");
  const [pesquisa, setPesquisa] = useState("");
  const [modalAcessibilidade, setModalAcessibilidade] = useState(false);
  const [fonteGrande, setFonteGrande] = useState(false);

  const termo = pesquisa.trim().toLowerCase();

  const candidatosFiltrados = candidatos.filter((candidato) => {
    const nome = (candidato.nome ?? "").toLowerCase();
    const cargo = (candidato.cargo ?? "").toLowerCase();

    return nome.includes(termo) || cargo.includes(termo);
  });

  const selecionado =
    candidatosFiltrados.find(
      (candidato) => candidato.id === selecionadoId
    ) ??
    candidatosFiltrados[0] ??
    null;

  const abrirModal = (tipo) => {
    if (tipo !== "aprovar" && tipo !== "reprovar") return;

    setAcao(tipo);
    setModalAberto(true);
  };

  const confirmarAcao = () => {
    if (!selecionado || (acao !== "aprovar" && acao !== "reprovar")) {
      return;
    }

    const novoStatus =
      acao === "aprovar" ? "Aprovado" : "Reprovado";

    setCandidatos((prev) =>
      prev.map((candidato) =>
        candidato.id === selecionado.id
          ? {
              ...candidato,
              status: novoStatus,
            }
          : candidato
      )
    );

    setModalAberto(false);
    setAcao("");
  };

  return (
    <div
      className={`avaliacao-curriculos ${
        fonteGrande ? "avaliacao-curriculos--fonte-grande" : ""
      }`}
    >
      <Header authenticated />

      <main className="avaliacao-curriculos__pagina">
        <p className="subtitulo">ÁREA DO RH</p>

        <h1 className="avaliacao-curriculos__titulo">
          Avaliação de Currículos
        </h1>

        <p className="descricao">
          Analise os currículos recebidos e decida quais candidatos
          avançarão para as próximas etapas do processo seletivo.
        </p>

        <div className="avaliacao-curriculos__acoes-topo">
          <button
            type="button"
            className="perfil-btn"
            aria-haspopup="dialog"
            aria-expanded={modalAcessibilidade}
            onClick={() => setModalAcessibilidade(true)}
          >
            Acessibilidade
          </button>
        </div>

        <SearchBar
          value={pesquisa}
          onChange={setPesquisa}
          onSearch={setPesquisa}
          placeholder="Pesquisar candidato ou cargo..."
          buttonLabel="Buscar"
        />

        <div className="layout">
          <div className="candidatos">
            <ListaCandidatos
              candidatos={candidatosFiltrados}
              selecionado={selecionado}
              setSelecionado={(candidato) => {
                setSelecionadoId(candidato?.id ?? null);
              }}
            />
          </div>

          <section className="detalhes">
            <DetalhesCandidato
              selecionado={selecionado}
              abrirModal={abrirModal}
            />
          </section>
        </div>
      </main>

      <Footer />

      <ModalConfirmacao
        aberto={modalAberto}
        acao={acao}
        selecionado={selecionado}
        fechar={() => {
          setModalAberto(false);
          setAcao("");
        }}
        confirmar={confirmarAcao}
      />

      <ModalAcessibilidade
        aberto={modalAcessibilidade}
        fonteGrande={fonteGrande}
        setFonteGrande={setFonteGrande}
        fechar={() => setModalAcessibilidade(false)}
      />
    </div>
  );
}