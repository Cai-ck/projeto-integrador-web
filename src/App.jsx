import { useState, useEffect } from "react";
import "./App.css";

import candidatosIniciais from "./data/candidatos";

import SearchBar from "./components/SearchBar/SearchBar";
import ListaCandidatos from "./components/ListaCandidatos/ListaCandidatos";
import DetalhesCandidato from "./components/DetalhesCandidato/DetalhesCandidato";
import ModalConfirmacao from "./components/ModalConfirmacao/ModalConfirmacao";
import ModalAcessibilidade from "./components/ModalAcessibilidade/ModalAcessibilidade";

export default function App() {
  const [candidatos, setCandidatos] = useState(
    candidatosIniciais
  );

  const [selecionado, setSelecionado] =
    useState(candidatosIniciais[0] || null);

  const [modalAberto, setModalAberto] =
    useState(false);

  const [acao, setAcao] = useState("");

  const [pesquisa, setPesquisa] =
    useState("");

  const [
    modalAcessibilidade,
    setModalAcessibilidade,
  ] = useState(false);

  const [fonteGrande, setFonteGrande] =
    useState(false);

  useEffect(() => {
    if (fonteGrande) {
      document.documentElement.classList.add(
        "fonte-grande"
      );
    } else {
      document.documentElement.classList.remove(
        "fonte-grande"
      );
    }
  }, [fonteGrande]);

  const candidatosFiltrados =
    candidatos.filter(
      (candidato) =>
        candidato.nome
          .toLowerCase()
          .includes(
            pesquisa.toLowerCase()
          ) ||
        candidato.cargo
          .toLowerCase()
          .includes(
            pesquisa.toLowerCase()
          )
    );

  const abrirModal = (tipo) => {
    setAcao(tipo);
    setModalAberto(true);
  };

  const confirmarAcao = () => {
    if (!selecionado) return;

    const novoStatus =
      acao === "aprovar"
        ? "Aprovado"
        : "Reprovado";

    const atualizados =
      candidatos.map((candidato) =>
        candidato.id === selecionado.id
          ? {
              ...candidato,
              status: novoStatus,
            }
          : candidato
      );

    setCandidatos(atualizados);

    setSelecionado({
      ...selecionado,
      status: novoStatus,
    });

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
          onClick={() =>
            setModalAcessibilidade(true)
          }
        >
          Acessibilidade
        </button>
      </header>

      <main className="pagina">
        <p className="subtitulo">
          ÁREA DO RH
        </p>

        <h2 className="titulo">
          Avaliação de Currículos
        </h2>

        <p className="descricao">
          Analise os currículos recebidos e
          decida quais candidatos
          avançarão para as próximas
          etapas do processo seletivo.
        </p>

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
              candidatos={
                candidatosFiltrados
              }
              selecionado={
                selecionado
              }
              setSelecionado={
                setSelecionado
              }
            />
          </div>

          <section className="detalhes">
            <DetalhesCandidato
              selecionado={
                selecionado
              }
              abrirModal={
                abrirModal
              }
            />
          </section>
        </div>
      </main>

      <ModalConfirmacao
        aberto={modalAberto}
        acao={acao}
        selecionado={
          selecionado
        }
        fechar={() =>
          setModalAberto(false)
        }
        confirmar={
          confirmarAcao
        }
      />

      <ModalAcessibilidade
        aberto={
          modalAcessibilidade
        }
        fonteGrande={
          fonteGrande
        }
        setFonteGrande={
          setFonteGrande
        }
        fechar={() =>
          setModalAcessibilidade(
            false
          )
        }
      />
    </div>
  );
}