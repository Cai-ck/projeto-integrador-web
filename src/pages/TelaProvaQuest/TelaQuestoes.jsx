import React, { useState, useEffect, useRef } from 'react';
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

const TEMPO_TOTAL_SEGUNDOS = 60 * 60; // 1 hora = 3600 segundos

function formatarTempo(segundosTotais) {
  const horas = Math.floor(segundosTotais / 3600);
  const minutos = Math.floor((segundosTotais % 3600) / 60);
  const segundos = segundosTotais % 60;

  return [horas, minutos, segundos]
    .map((unidade) => String(unidade).padStart(2, '0'))
    .join(':');
}

export function TelaQuestoes({ onEnviarProva }) {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostas, setRespostas] = useState({});
  const [visitadas, setVisitadas] = useState({ 1: true });
  const [tentouEnviarIncompleto, setTentouEnviarIncompleto] = useState(false);
  const [mostrarModalConfirmacao, setMostrarModalConfirmacao] = useState(false);
  const [mostrarModalTempoEsgotado, setMostrarModalTempoEsgotado] = useState(false);
  const [tempoRestante, setTempoRestante] = useState(TEMPO_TOTAL_SEGUNDOS);
  const [provaFinalizada, setProvaFinalizada] = useState(false);

  const respostasRef = useRef(respostas);
  useEffect(() => {
    respostasRef.current = respostas;
  }, [respostas]);

  const totalQuestoes = QUESTOES_EXEMPLO.length;
  const questaoAtual = QUESTOES_EXEMPLO[indiceAtual];
  const qtdRespondidas = QUESTOES_EXEMPLO.filter((q) => Boolean(respostas[q.id])).length;
  const progressoPercentual = (qtdRespondidas / totalQuestoes) * 100;
  const ehUltimaQuestao = indiceAtual === totalQuestoes - 1;
  const tempoCritico = tempoRestante <= 300; // Últimos 5 minutos

  const qtdEmBranco = totalQuestoes - qtdRespondidas;

  useEffect(() => {
    if (provaFinalizada) return;

    const intervalo = setInterval(() => {
      setTempoRestante((prev) => {
        if (prev <= 1) {
          clearInterval(intervalo);
          setProvaFinalizada(true);
          setMostrarModalConfirmacao(false);
          setMostrarModalTempoEsgotado(true);

          if (onEnviarProva) {
            onEnviarProva(respostasRef.current);
          } else {
            console.log(
              'Tempo esgotado! Prova enviada automaticamente do jeito que está:',
              respostasRef.current
            );
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalo);
  }, [provaFinalizada, onEnviarProva]);

  const navegarParaQuestao = (novoIndice) => {
    if (provaFinalizada || novoIndice < 0 || novoIndice >= totalQuestoes) return;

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
    if (provaFinalizada) return;

    const novasRespostas = {
      ...respostas,
      [questaoAtual.id]: letra,
    };
    setRespostas(novasRespostas);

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
    if (provaFinalizada) return;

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
    setProvaFinalizada(true);
    if (onEnviarProva) {
      onEnviarProva(respostas);
    } else {
      console.log('Respostas enviadas definitivamente:', respostas);
    }
  };

  const fecharModalTempoEsgotado = () => {
    setMostrarModalTempoEsgotado(false);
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

          {tentouEnviarIncompleto && qtdEmBranco > 0 && !provaFinalizada && (
            <div className="alerta-incompleto" role="alert">
              Atenção: você ainda possui <strong>{qtdEmBranco}</strong>{' '}
              {qtdEmBranco === 1 ? 'questão em branco' : 'questões em branco'}.
              Responda todas as questões marcadas em vermelho no gabarito antes de enviar.
            </div>
          )}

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
                  disabled={provaFinalizada}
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
              disabled={indiceAtual === 0 || provaFinalizada}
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
                disabled={provaFinalizada}
              >
                Enviar
              </button>
            ) : (
              <button
                type="button"
                className="btn-navegacao"
                onClick={irParaProxima}
                disabled={provaFinalizada}
              >
                <span className="seta-icone">→</span>
                <span>Próxima</span>
              </button>
            )}
          </div>
        </section>

        <div className="coluna-lateral-direita">
          <div
            className={`cronometro-card ${tempoCritico ? 'critico' : ''}`}
            aria-live="polite"
          >
            <h2 className="cronometro-titulo">Cronômetro</h2>
            <p className="cronometro-tempo">{formatarTempo(tempoRestante)}</p>
          </div>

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

                let statusClasse = '';
                if (foiRespondida) {
                  statusClasse = 'respondida';
                } else if (tentouEnviarIncompleto) {
                  statusClasse = 'pendente-erro';
                } else if (foiVisitadaSemResponder) {
                  statusClasse = 'pulada';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    disabled={provaFinalizada}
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
        </div>
      </main>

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

      {mostrarModalTempoEsgotado && (
        <div
          className="modal-overlay"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="modal-tempo-titulo"
        >
          <div className="modal-box modal-tempo-esgotado">
            <h3 id="modal-tempo-titulo" className="modal-tempo-titulo">
              Tempo esgotado!
            </h3>
            <p className="modal-mensagem">
              O seu tempo de prova terminou e suas respostas foram enviadas automaticamente do jeito que estão.
            </p>

            <div className="modal-acoes">
              <button
                type="button"
                className="btn-modal-confirmar"
                onClick={fecharModalTempoEsgotado}
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}