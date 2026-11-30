import { useState } from "react";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import "./App.css";

function App() {
  const [notaTecnica, setNotaTecnica] = useState(4);
  const [notaExperiencia, setNotaExperiencia] = useState(4);
  const [notaFormacao, setNotaFormacao] = useState(5);
  const [observacao, setObservacao] = useState("");
  const [status, setStatus] = useState("Em análise");

  const media =
    (
      Number(notaTecnica) +
      Number(notaExperiencia) +
      Number(notaFormacao)
    ) / 3;

  return (
    <div className="app">
      <Header />

      <main className="avaliacao-container">
        <div className="titulo-area">
          <span>ÁREA DO RECRUTADOR</span>
          <h1>Avaliação de Currículo</h1>
          <p>
            Analise as informações do candidato e registre sua avaliação.
          </p>
        </div>

        <div className="conteudo">
          <section className="card curriculo">
            <h2>Dados do Candidato</h2>

            <div className="info">
              <strong>Nome:</strong> João Silva
            </div>

            <div className="info">
              <strong>Email:</strong> joao@email.com
            </div>

            <div className="info">
              <strong>Cargo:</strong> Desenvolvedor Front-end
            </div>

            <div className="info">
              <strong>Experiência:</strong> 3 anos
            </div>

            <div className="info">
              <strong>Formação:</strong> ADS - SENAC
            </div>

            <div className="info">
              <strong>Competências:</strong>
              React, JavaScript, CSS, Git e Figma
            </div>
          </section>

          <section className="card avaliacao">
            <h2>Avaliação</h2>

            <label>
              Conhecimento Técnico
              <input
                type="range"
                min="1"
                max="5"
                value={notaTecnica}
                onChange={(e) => setNotaTecnica(e.target.value)}
              />
              <span>{notaTecnica}/5</span>
            </label>

            <label>
              Experiência Profissional
              <input
                type="range"
                min="1"
                max="5"
                value={notaExperiencia}
                onChange={(e) => setNotaExperiencia(e.target.value)}
              />
              <span>{notaExperiencia}/5</span>
            </label>

            <label>
              Formação Acadêmica
              <input
                type="range"
                min="1"
                max="5"
                value={notaFormacao}
                onChange={(e) => setNotaFormacao(e.target.value)}
              />
              <span>{notaFormacao}/5</span>
            </label>

            <label>
              Observações
              <textarea
                rows="6"
                placeholder="Digite observações sobre o candidato..."
                value={observacao}
                onChange={(e) => setObservacao(e.target.value)}
              />
            </label>

            <label>
              Status
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option>Em análise</option>
                <option>Aprovado</option>
                <option>Banco de Talentos</option>
                <option>Reprovado</option>
              </select>
            </label>

            <div className="resultado">
              <h3>Média Final</h3>
              <span>{media.toFixed(1)}</span>
            </div>

            <button className="btn-salvar">
              Salvar Avaliação
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;