import React, { useState, useEffect, useRef, useCallback } from 'react'; 
import Header from '../../components/Header/Header';
import { AccessibilityNav } from '../../components/Accessibility/AccessibilityNav/AccessibilityNav';
import { useTecladoProva } from './useTecladoProva';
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

const ATALHOS_TELA_QUESTOES = [
  { acao: 'Navegar entre áreas da tela', tecla: 'Tab / Shift + Tab' },
  { acao: 'Mover entre alternativas A–E', tecla: '↑ / ↓' },
  { acao: 'Confirmar alternativa ou botão', tecla: 'Enter / Espaço' },
  { acao: 'Marcar alternativa diretamente', tecla: 'Alt + A–E ou Alt + 1–5' },
  { acao: 'Próxima questão', tecla: 'Alt + →' },
  { acao: 'Questão anterior', tecla: 'Alt + ←' },
  { acao: 'Enviar prova (na última questão)', tecla: 'Alt + Enter' },
  { acao: 'Fechar janela de confirmação', tecla: 'Esc' },
  { acao: 'Abrir ou fechar este guia', tecla: 'Alt + H' },
];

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
  const [mostrarModalSucesso, setMostrarModalSucesso] = useState(false);
  const [ajudaAberta, setAjudaAberta] = useState(false);
  const [tempoRestante, setTempoRestante] = useState(TEMPO_TOTAL_SEGUNDOS);
  const [provaFinalizada, setProvaFinalizada] = useState(false);
  const [anuncioLeitor, setAnuncioLeitor] = useState('');

  const tituloQuestaoRef = useRef(null);
  const alternativasRefs = useRef([]);
  const modalConfirmacaoRef = useRef(null);
  const modalTempoRef = useRef(null);
  const modalSucessoRef = useRef(null);
  const btnEnviarRef = useRef(null);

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
      setTempoRestante((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => clearInterval(intervalo);
  }, [provaFinalizada]);

 useEffect(() => {
    if (provaFinalizada || tempoRestante > 0) return;

    const timerEnvio = setTimeout(() => {
      setProvaFinalizada(true);
      setAjudaAberta(false);
      setMostrarModalConfirmacao(false);
      setMostrarModalTempoEsgotado(true);
      setAnuncioLeitor(
        'Tempo esgotado! Suas respostas foram enviadas automaticamente.'
      );
    }, 0);

    return () => clearTimeout(timerEnvio);
  }, [tempoRestante, provaFinalizada]);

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
    setAnuncioLeitor(`Questão ${idDestino} de ${totalQuestoes}.`);

    setTimeout(() => {
      tituloQuestaoRef.current?.focus();
    }, 0);
  };

  const selecionarAlternativa = (letra) => {
    if (provaFinalizada) return;

    const novasRespostas = {
      ...respostas,
      [questaoAtual.id]: letra,
    };
    setRespostas(novasRespostas);
    setAnuncioLeitor(`Alternativa ${letra} selecionada na questão ${questaoAtual.id}.`);

    const aindaFaltaAlguma = QUESTOES_EXEMPLO.some((q) => !novasRespostas[q.id]);
    if (!aindaFaltaAlguma) {
      setTentouEnviarIncompleto(false);
    }
  };

  const handleAlternativaKeyDown = (e, indexAtualAlt) => {
    const totalAlt = questaoAtual.alternativas.length;
    let proximoIndice = null;

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      proximoIndice = (indexAtualAlt + 1) % totalAlt;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      proximoIndice = (indexAtualAlt - 1 + totalAlt) % totalAlt;
    }

    if (proximoIndice !== null) {
      const proximaLetra = questaoAtual.alternativas[proximoIndice].letra;
      selecionarAlternativa(proximaLetra);
      alternativasRefs.current[proximoIndice]?.focus();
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
      setAnuncioLeitor(
        `Atenção: você ainda possui ${qtdEmBranco} ${
          qtdEmBranco === 1 ? 'questão em branco' : 'questões em branco'
        }.`
      );
      return;
    }

    setTentouEnviarIncompleto(false);
    setMostrarModalConfirmacao(true);
  };

  const fecharModalConfirmacao = useCallback(() => {
    setMostrarModalConfirmacao(false);
    setTimeout(() => btnEnviarRef.current?.focus(), 0); 
  }, []);

  const confirmarEnvio = () => {
    setMostrarModalConfirmacao(false);
    setProvaFinalizada(true);
    setMostrarModalSucesso(true);
    setAnuncioLeitor('Parabéns! Sua prova foi enviada com sucesso.');
  };

  const fecharModalSucesso = () => {
    setMostrarModalSucesso(false);
    if (onEnviarProva) {
      onEnviarProva(respostasRef.current);
    }
  };  

 const fecharModalTempoEsgotado = () => { 
    setMostrarModalTempoEsgotado(false);
    if (onEnviarProva) {
      onEnviarProva(respostasRef.current);
    }
  };

  const abrirAjuda = useCallback(() => setAjudaAberta(true), []); 
  const fecharAjuda = useCallback(() => setAjudaAberta(false), []); 
  const alternarAjuda = useCallback(() => setAjudaAberta((prev) => !prev), []); 

  const outroModalAberto = mostrarModalConfirmacao || mostrarModalTempoEsgotado || mostrarModalSucesso;

  useTecladoProva({
    ativo: !provaFinalizada,
    modalAberto: outroModalAberto, 
    ajudaAberta, 
    onFecharModal: mostrarModalSucesso
      ? fecharModalSucesso
      : mostrarModalConfirmacao
      ? fecharModalConfirmacao
      : undefined,
    modalRef: mostrarModalConfirmacao
      ? modalConfirmacaoRef
      : mostrarModalTempoEsgotado
      ? modalTempoRef
      : mostrarModalSucesso
      ? modalSucessoRef
      : null,
    onSelecionarAlternativa: selecionarAlternativa,
    onAvancar: irParaProxima,
    onVoltar: irParaAnterior,
    onAbrirConfirmacaoEnvio: handleClicarEnviar,
    ehUltimaQuestao,
    onAlternarAjuda: alternarAjuda,
  });

  const letraSelecionadaAtual = respostas[questaoAtual.id];
  const anuncioFinal =
    !provaFinalizada && tempoRestante === 300
      ? 'Atenção: restam 5 minutos para encerrar a prova.'
      : anuncioLeitor;

  return (
    <div className="tela-questoes-container a11y-scope">
    <AccessibilityNav
        conteudoPrincipalId="questao-principal"
        anuncio={anuncioFinal}
        atalhos={ATALHOS_TELA_QUESTOES}
        abertoExternamente={ajudaAberta}
        onAbrirExterno={abrirAjuda} 
        onFecharExterno={fecharAjuda} 
      />

      <Header />

      <main id="questao-principal" tabIndex={-1} className="tela-questoes-main">
        <section className="questao-card" aria-labelledby="titulo-questao">
          <div
            className="progresso-trilha"
            role="progressbar"
            aria-label="Progresso de questões respondidas"
            aria-valuemin={0}
            aria-valuemax={totalQuestoes}
            aria-valuenow={qtdRespondidas}
          >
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
            <h1
              id="titulo-questao"
              ref={tituloQuestaoRef}
              tabIndex={-1}
              className="questao-titulo"
            >
              Questão {questaoAtual.id} de {totalQuestoes}
            </h1>
            <p className="questao-descricao">{questaoAtual.descricao}</p>
          </div>

          <div
            className="alternativas-lista"
            role="radiogroup"
            aria-labelledby="titulo-questao"
          >
            {questaoAtual.alternativas.map((alt, idx) => {
              const selecionada = letraSelecionadaAtual === alt.letra;
              const tabIndexRadio = letraSelecionadaAtual
                ? selecionada
                  ? 0
                  : -1
                : idx === 0
                ? 0
                : -1;

              return (
                <button
                  key={alt.letra}
                  ref={(el) => {
                    alternativasRefs.current[idx] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selecionada}
                  tabIndex={tabIndexRadio}
                  disabled={provaFinalizada}
                  className={`alternativa-item ${selecionada ? 'selecionada' : ''}`}
                  onClick={() => selecionarAlternativa(alt.letra)}
                  onKeyDown={(e) => handleAlternativaKeyDown(e, idx)}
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
              aria-label="Questão anterior (Alt + Seta Esquerda)"
            >
              <span className="seta-icone" aria-hidden="true">←</span>
              <span>Anterior</span>
            </button>

            <div className="paginacao-centro">
              <div className="bolinhas-indicador" aria-hidden="true">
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
                ref={btnEnviarRef}
                type="button"
                className="btn-enviar-prova"
                onClick={handleClicarEnviar}
                disabled={provaFinalizada}
                aria-label="Enviar prova (Alt + Enter)"
              >
                Enviar
              </button>
            ) : (
              <button
                type="button"
                className="btn-navegacao"
                onClick={irParaProxima}
                disabled={provaFinalizada}
                aria-label="Próxima questão (Alt + Seta Direita)"
              >
                <span className="seta-icone" aria-hidden="true">→</span>
                <span>Próxima</span>
              </button>
            )}
          </div>
        </section>

        <div className="coluna-lateral-direita">
          <div
            className={`cronometro-card ${tempoCritico ? 'critico' : ''}`}
            role="timer"
            aria-label={`Tempo restante: ${formatarTempo(tempoRestante)}`}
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
                    aria-current={estaAtual ? 'step' : undefined}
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
          <div className="modal-box" ref={modalConfirmacaoRef}>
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
          <div className="modal-box modal-tempo-esgotado" ref={modalTempoRef}>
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

      {mostrarModalSucesso && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-sucesso-titulo"
        >
          <div className="modal-box modal-sucesso" ref={modalSucessoRef}>
            <h2 id="modal-sucesso-titulo" className="modal-sucesso-titulo">
              Parabéns! Prova enviada com sucesso
            </h2>
            <p className="modal-mensagem">
              Suas respostas foram registradas com segurança. Acompanhe os próximos passos pela tela de processos seletivos.
            </p>

            <div className="modal-acoes">
              <button
                type="button"
                className="btn-modal-confirmar"
                onClick={fecharModalSucesso}
              >
                Voltar para os processos
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
           