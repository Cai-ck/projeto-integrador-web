import React from 'react';
import Header from '../../components/Header/Header';
import './TelaProva.css';

export function TelaProva({ onIniciarProva, onVoltar }) {
  return (
    <div className="tela-prova-container">
      <Header />

      <main className="tela-prova-main">
        <section className="aviso-card" aria-labelledby="titulo-aviso">
          <div className="aviso-faixa-topo" aria-hidden="true" />

          <div className="aviso-cabecalho">
            <span className="aviso-badge">BACKEND</span>
            <h1 id="titulo-aviso" className="aviso-titulo">
              Aviso de Avaliação Online
            </h1>
            <p className="aviso-subtitulo">
              A prova de <strong>BACKEND</strong> está disponível. Leia as instruções abaixo antes de iniciar:
            </p>
          </div>

          <div className="aviso-conteudo">
            <div className="aviso-item-box">
              <p>
                <strong>Prazo:</strong> Até 00:00 após esse horário, o sistema será encerrado
              </p>
            </div>

            <div className="aviso-item-box">
              <p>
                <strong>Duração:</strong> 1 hora após iniciar
              </p>
            </div>

            <div className="aviso-item-box aviso-bloco-texto">
              <p>
                <strong>Regras:</strong> Conexão estável.
              </p>
              <p className="aviso-recuo">
                Em caso de problema técnico antes do prazo, comunique ao Canal de Suporte imediatamente
              </p>
            </div>

            <div className="aviso-alerta-box">
              <p>
                <strong>Atenção antes de começar:</strong> Assim que você iniciar, o cronômetro começará a contar e não poderá ser pausado. Trocas de aba ou saídas da tela podem gerar alertas ou encerrar a tentativa automaticamente. Deseja iniciar agora?
              </p>
            </div>
          </div>

          <div className="aviso-acoes">
            <button
              type="button"
              className="btn-voltar"
              onClick={onVoltar}
            >
              Voltar
            </button>

            <button
              type="button"
              className="btn-iniciar-prova"
              onClick={onIniciarProva}
            >
              Fazer Prova
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}