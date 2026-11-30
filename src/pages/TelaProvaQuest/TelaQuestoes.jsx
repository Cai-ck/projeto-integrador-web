import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import './TelaQuestoes.css';

// Dados simulados para testar a navegação e seleção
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

export function TelaQuestoes({ onEnviarProva }) {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostas, setRespostas] = useState({});
  const [visitadas, setVisitadas] = useState({ 1: true });
  const [tentouEnviarIncompleto, setTentouEnviarIncompleto] = useState(false);
  const [mostrarModalConfirmacao, setMostrarModalConfirmacao] = useState(false);

  const totalQuestoes = QUESTOES_EXEMPLO.length;
  const questaoAtual = QUESTOES_EXEMPLO[indiceAtual];
  const progressoPercentual = ((indiceAtual + 1) / totalQuestoes) * 100;
  const ehUltimaQuestao = indiceAtual === totalQuestoes - 1;

  // Conta quantas questões ainda estão sem resposta
  const qtdEmBranco = QUESTOES_EXEMPLO.filter((q) => !respostas[q.id]).length;

  const navegarParaQuestao = (novoIndice) => {
    if (novoIndice < 0 || novoIndice >= totalQuestoes) return;

    // Marca a questão atual e a de destino como visitadas
    const idAtual = QUESTOES_EXEMPLO[indiceAtual].id;
    const idDestino = QUESTOES_EXEMPLO[novoIndice].id;

    setVisitadas((prev) => ({
      ...prev,
      [idAtual]: true,
      [idDestino]: true,
    }));

    setIndiceAtual(novoIndice);
  };

  const selecionarAlternativa = (letra) => {
    const novasRespostas = {
      ...respostas,
      [questaoAtual.id]: letra,
    };
    setRespostas(novasRespostas);

    // Se todas foram respondidas, remove o aviso de erro automaticamente
    const aindaFaltaAlguma = QUESTOES_EXEMPLO.some((q) => !novasRespostas[q.id]);
    if (!aindaFaltaAlguma) {
      setTentouEnviarIncompleto(false);
    }
  };

  const irParaAnterior = () => {
    navegarParaQuestao(indiceAtual - 1);
  };

  const irParaProxima = () => {
    navegarParaQuestao(indiceAtual + 1);
  };

  const handleClicarEnviar = () => {
    if (qtdEmBranco > 0) {
      setTentouEnviarIncompleto(true);
      return;
    }

    setTentouEnviarIncompleto(false);
    setMostrarModalConfirmacao(true);
  };

  const fecharModalConfirmacao = () => {
    setMostrarModalConfirmacao(false);
  };

  const confirmarEnvio = () => {
    setMostrarModalConfirmacao(false);
    if (onEnviarProva) {
      onEnviarProva(respostas);
    } else {
      console.log('Respostas enviadas definitivamente:', respostas);
    }
  };

  return (
    <div className="tela-questoes-container">
      <Header />

      <main className="tela-questoes-main">
        {/* Card Principal da Questão (Subtela da esquerda) */}
        <section className="questao-card" aria-labelledby="titulo-questao">
          {/* Barra de Progresso */}
          <div className="progresso-trilha">
            <div
              className="progresso-preenchimento"
              style={{ width: `${progressoPercentual}%` }}
            />
          </div>

          {/* Alerta quando tenta enviar com questões em branco */}
          {tentouEnviarIncompleto && qtdEmBranco > 0 && (
            <div className="alerta-incompleto" role="alert">
              Atenção: você ainda possui <strong>{qtdEmBranco}</strong>{' '}
              {qtdEmBranco === 1 ? 'questão em branco' : 'questões em branco'}.
              Responda todas as questões marcadas em vermelho no gabarito antes de enviar.
            </div>
          )}

          {/* Cabeçalho da Questão */}
          <div className="questao-cabecalho">
            <h1 id="titulo-questao" className="questao-titulo">
              Questão {questaoAtual.id} de {totalQuestoes}
            </h1>
            <p className="questao-descricao">{questaoAtual.descricao}</p>
          </div>

          {/* Lista de Alternativas (A até E) */}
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

          {/* Rodapé de Navegação */}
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

            {ehUltimaQuestao ? (
              <button
                type="button"
                className="btn-enviar-prova"
                onClick={handleClicarEnviar}
              >
                Enviar
              </button>
            ) : (
              <button
                type="button"
                className="btn-navegacao"
                onClick={irParaProxima}
              >
                <span className="seta-icone">→</span>
                <span>Próxima</span>
              </button>
            )}
          </div>
        </section>

        {/* Painel Lateral "Questionário" (Gabarito / Mapa de Questões) */}
        <aside className="questionario-card" aria-labelledby="titulo-questionario">
          <h2 id="titulo-questionario" className="questionario-titulo">
            Questionário
          </h2>

          <div className="questionario-grid">
            {QUESTOES_EXEMPLO.map((q, index) => {
              const estaAtual = index === indiceAtual;
              const foiRespondida = Boolean(respostas[q.id]);
              const foiVisitadaSemResponder =
                !foiRespondida && Boolean(visitadas[q.id]) && !estaAtual;

              // Define a classe de status da bolinha no gabarito
              let statusClasse = '';
              if (foiRespondida) {
                statusClasse = 'respondida'; // Verde
              } else if (tentouEnviarIncompleto) {
                statusClasse = 'pendente-erro'; // Vermelha após tentar enviar em branco
              } else if (foiVisitadaSemResponder) {
                statusClasse = 'pulada'; // Amarela se passou reto sem responder
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  title={`Ir para a questão ${q.id}`}
                  aria-label={`Questão ${q.id}${
                    foiRespondida
                      ? ' (respondida)'
                      : tentouEnviarIncompleto
                      ? ' (não respondida)'
                      : foiVisitadaSemResponder
                      ? ' (pulada)'
                      : ''
                  }`}
                  className={`questionario-bolinha ${statusClasse} ${
                    estaAtual ? 'atual' : ''
                  }`}
                  onClick={() => navegarParaQuestao(index)}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </aside>
      </main>

      {/* Caixinha (Modal) de Confirmação de Envio */}
      {mostrarModalConfirmacao && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-titulo"
        >
          <div className="modal-box">
            <p id="modal-titulo" className="modal-mensagem">
              Tem certeza que deseja enviar suas respostas da prova? Essa ação não pode ser revertida
            </p>

            <div className="modal-acoes">
              <button
                type="button"
                className="btn-modal-cancelar"
                onClick={fecharModalConfirmacao}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn-modal-confirmar"
                onClick={confirmarEnvio}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}