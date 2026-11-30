import React from 'react';
import './TelaProva.css';
import logoMainRH from '../../assets/mainrh-logo.png';

export function TelaProva({ onIniciarProva }) {
  return (
    <div className="tela-prova-container">
      <header className="tela-prova-header">
        <img 
          src={logoMainRH} 
          alt="Logo MainRH" 
          className="tela-prova-logo" 
        />
      </header>

      <main className="tela-prova-main">
        <section className="aviso-card" aria-labelledby="titulo-aviso">
          <h1 id="titulo-aviso" className="aviso-titulo">
            Aviso de Avaliação Online
          </h1>

          <div className="aviso-conteudo">
            <p>
              A prova de <strong>BACKEND</strong> está disponível.
            </p>

            <p>
              <strong>Prazo:</strong> Até 00:00 após esse horário, o sistema será encerrado
            </p>

            <p>
              <strong>Duração:</strong> 1 hora após iniciar
            </p>

            <div className="aviso-bloco-texto">
              <p>
                <strong>Regras:</strong> Conexão estável.
              </p>
              <p className="aviso-recuo">
                Em caso de problema técnico antes do prazo, comunique ao Canal de Suporte imediatamente
              </p>
            </div>

            <div className="aviso-bloco-texto">
              <p>
                <strong>Atenção antes de começar:</strong> Assim que você iniciar, o cronômetro começará a contar e não poderá ser pausado. Trocas de aba ou saídas da tela podem gerar alertas ou encerrar a tentativa automaticamente. Deseja iniciar agora?
              </p>
            </div>
          </div>

          {/* Botão de ação */}
          <div className="aviso-acoes">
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