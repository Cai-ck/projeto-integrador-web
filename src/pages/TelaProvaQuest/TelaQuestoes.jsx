import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import './TelaQuestoes.css';

const QUESTOES_EXEMPLO = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  descricao: 'Descrição da questão:',
  alternativas: [
    { letra: 'A', texto: 'Pergunta' },
    { letra: 'B', texto: 'Pergunta' },
    { letra: 'C', texto: 'Pergunta' },
    { letra: 'D', texto: 'Pergunta' },
    { letra: 'E', texto: 'Pergunta' },
  ],
}));

export function TelaQuestoes() {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostas, setRespostas] = useState({});

  const totalQuestoes = QUESTOES_EXEMPLO.length;
  const questaoAtual = QUESTOES_EXEMPLO[indiceAtual];
  const progressoPercentual = ((indiceAtual + 1) / totalQuestoes) * 100;

  const selecionarAlternativa = (letra) => {
    setRespostas((prev) => ({
      ...prev,
      [questaoAtual.id]: letra,
    }));
  };

  const irParaAnterior = () => {
    if (indiceAtual > 0) {
      setIndiceAtual(indiceAtual - 1);
    }
  };

  const irParaProxima = () => {
    if (indiceAtual < totalQuestoes - 1) {
      setIndiceAtual(indiceAtual + 1);
    }
  };

  return (
    <div className="tela-questoes-container">
      <Header />

      <main className="tela-questoes-main">
        <section className="questao-card" aria-labelledby="titulo-questao">
          <div className="progresso-trilha">
            <div
              className="progresso-preenchimento"
              style={{ width: `${progressoPercentual}%` }}
            />
          </div>

          <div className="questao-cabecalho">
            <h1 id="titulo-questao" className="questao-titulo">
              Questão {questaoAtual.id} de {totalQuestoes}
            </h1>
            <p className="questao-descricao">{questaoAtual.descricao}</p>
          </div>

          <div className="alternativas-lista">
            {questaoAtual.alternativas.map((alt) => {
              const selecionada = respostas[questaoAtual.id] === alt.letra;

              return (
                <button
                  key={alt.letra}
                  type="button"
                  className={`alternativa-item ${selecionada ? 'selecionada' : ''}`}
                  onClick={() => selecionarAlternativa(alt.letra)}
                >
                  <span className="alternativa-letra">{alt.letra}</span>
                  <span className="alternativa-texto">{alt.texto}</span>
                </button>
              );
            })}
          </div>

          <div className="questao-rodape">
            <button
              type="button"
              className="btn-navegacao"
              onClick={irParaAnterior}
              disabled={indiceAtual === 0}
            >
              <span className="seta-icone">←</span>
              <span>Anterior</span>
            </button>

            <div className="paginacao-centro">
              <div className="bolinhas-indicador">
                {[0, 1, 2, 3, 4, 5].map((dot) => (
                  <span
                    key={dot}
                    className={`bolinha ${indiceAtual % 6 === dot ? 'ativa' : ''}`}
                  />
                ))}
              </div>
              <span className="paginacao-texto">
                {questaoAtual.id} de {totalQuestoes}
              </span>
            </div>

            <button
              type="button"
              className="btn-navegacao"
              onClick={irParaProxima}
              disabled={indiceAtual === totalQuestoes - 1}
            >
              <span className="seta-icone">→</span>
              <span>Próxima</span>
            </button>
          </div>
        </section>

        <aside className="questionario-card" aria-labelledby="titulo-questionario">
          <h2 id="titulo-questionario" className="questionario-titulo">
            Questionário
          </h2>

          <div className="questionario-grid">
            {QUESTOES_EXEMPLO.map((q, index) => {
              const estaAtual = index === indiceAtual;
              const foiRespondida = Boolean(respostas[q.id]);

              return (
                <button
                  key={q.id}
                  type="button"
                  title={`Ir para a questão ${q.id}`}
                  aria-label={`Questão ${q.id}${foiRespondida ? ' (respondida)' : ''}`}
                  className={`questionario-bolinha ${estaAtual ? 'atual' : ''} ${
                    foiRespondida ? 'respondida' : ''
                  }`}
                  onClick={() => setIndiceAtual(index)}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </aside>
      </main>
    </div>
  );
}