import React, { useState, useCallback } from 'react';
import Header from '../../components/Header/Header';
import { AccessibilityNav } from '../../components/Accessibility/AccessibilityNav/AccessibilityNav';
import { useTecladoProva } from '../TelaProvaQuest/useTecladoProva';
import './TelaProva.css';

const ATALHOS_TELA_AVISO = [
  { acao: 'Navegar entre os botões', tecla: 'Tab / Shift + Tab' },
  { acao: 'Confirmar ação focada', tecla: 'Enter / Espaço' },
  { acao: 'Iniciar a prova agora', tecla: 'Alt + Enter' },
  { acao: 'Voltar para a tela anterior', tecla: 'Alt + ←' },
  { acao: 'Abrir ou fechar este guia', tecla: 'Alt + H' },
];

export function TelaProva({ onIniciarProva, onVoltar }) {
  const [ajudaAberta, setAjudaAberta] = useState(false);

  const abrirAjuda = useCallback(() => setAjudaAberta(true), []);
  const fecharAjuda = useCallback(() => setAjudaAberta(false), []);
  const alternarAjuda = useCallback(() => setAjudaAberta((prev) => !prev), []);

  useTecladoProva({
    ativo: true,
    modalAberto: false,
    ajudaAberta,
    onVoltar, 
    onAbrirConfirmacaoEnvio: onIniciarProva, 
    ehUltimaQuestao: true, 
    onAlternarAjuda: alternarAjuda,
  });

  return (
    <div className="tela-prova-container a11y-scope">
      <AccessibilityNav
        conteudoPrincipalId="aviso-principal"
        anuncio="Tela de aviso da avaliação online de Backend carregada. Use Tab para navegar e Enter para confirmar."
        atalhos={ATALHOS_TELA_AVISO}
        abertoExternamente={ajudaAberta}
        onAbrirExterno={abrirAjuda}
        onFecharExterno={fecharAjuda}
      />

      <Header />

      <main id="aviso-principal" tabIndex={-1} className="tela-prova-main">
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

            <div className="aviso-alerta-box" role="note">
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