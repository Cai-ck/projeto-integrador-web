import React, { useEffect, useState } from 'react';
import avatarCandidato from '../../assets/avatar_do_candidato.png';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './PerfilCandidato.css';

const STORAGE_KEY = 'mainrh_perfil_candidato';

export function PerfilCandidato() {
  const [theme, setTheme] = useState('light');

  const [perfil, setPerfil] = useState(() => {
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (salvo) {
      try {
        const parsed = JSON.parse(salvo);
        return {
          nome: parsed.nome ?? 'João Silva Santos',
          email: parsed.email ?? 'email@gmail.com',
          telefone: parsed.telefone ?? '(00) 0000-0000',
          dataNascimento: parsed.dataNascimento ?? '11/09/2001',
          foto: parsed.foto ?? avatarCandidato
        };
      } catch {
        // Fallback caso o JSON esteja corrompido
      }
    }

    return {
      nome: 'João Silva Santos',
      email: 'email@gmail.com',
      telefone: '(00) 0000-0000',
      dataNascimento: '11/09/2001',
      foto: avatarCandidato
    };
  });

  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordSection, setShowPasswordSection] = useState(false);

  const [senhas, setSenhas] = useState({
    atual: '',
    nova: '',
    confirmar: ''
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const persistirPerfil = (dadosAtualizados) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dadosAtualizados));
    } catch {
      alert('Não foi possível salvar os dados no armazenamento local do navegador.');
    }
  };

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      persistirPerfil(perfil);
    }
  }, []);

  const handlePerfilChange = (e) => {
    const { name, value } = e.target;
    setPerfil((prev) => ({ ...prev, [name]: value }));
  };

  const handleSenhaChange = (e) => {
    const { name, value } = e.target;
    setSenhas((prev) => ({ ...prev, [name]: value }));
  };

  const handleAtualizarSenha = (e) => {
    e.preventDefault();
    if (!senhas.atual || !senhas.nova) {
      alert('Preencha a senha atual e a nova senha.');
      return;
    }
    if (senhas.nova !== senhas.confirmar) {
      alert('A nova senha e a confirmação não coincidem!');
      return;
    }
    alert('Senha atualizada com sucesso!');
    setSenhas({ atual: '', nova: '', confirmar: '' });
    setShowPasswordSection(false);
  };

  const handleSavePerfil = () => {
    persistirPerfil(perfil);
    setIsEditing(false);
    alert('Dados do perfil salvos com sucesso!');
  };

  return (
    <div className={`perfil-page ${theme === 'dark' ? 'dark-mode' : ''}`}>
      <Header
        authenticated={true}
        homeHref="/"
        profileHref="/perfil"
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <main className="perfil-container">
        <section className="perfil-card">
          {/* Avatar Superior */}
          <div className="avatar-wrapper">
            <div className="avatar-circle">
              {perfil.foto ? (
                <img src={perfil.foto} alt={`Foto de perfil de ${perfil.nome}`} />
              ) : (
                <span className="avatar-placeholder">📷</span>
              )}
            </div>
          </div>

          {/* Cabeçalho do Card: Nome e Botão Editar */}
          <div className="perfil-header-row">
            {isEditing ? (
              <input
                type="text"
                name="nome"
                value={perfil.nome}
                onChange={handlePerfilChange}
                className="input-edit-nome"
              />
            ) : (
              <h2 className="candidato-nome">{perfil.nome}</h2>
            )}

            <button
              type="button"
              className={`btn-editar ${isEditing ? 'active' : ''}`}
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Cancelar' : 'Editar'}
            </button>
          </div>

          {/* Lista de Informações */}
          <div className="perfil-info-list">
            <div className="info-group">
              <label>Email</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={perfil.email}
                  onChange={handlePerfilChange}
                  className="input-field"
                />
              ) : (
                <p>{perfil.email}</p>
              )}
            </div>

            <div className="info-group">
              <label>Telefone</label>
              {isEditing ? (
                <input
                  type="tel"
                  name="telefone"
                  value={perfil.telefone}
                  onChange={handlePerfilChange}
                  className="input-field"
                />
              ) : (
                <p>{perfil.telefone}</p>
              )}
            </div>

            <div className="info-group">
              <label>Data de Nascimento</label>
              {isEditing ? (
                <input
                  type="text"
                  name="dataNascimento"
                  value={perfil.dataNascimento}
                  onChange={handlePerfilChange}
                  className="input-field"
                />
              ) : (
                <p>{perfil.dataNascimento}</p>
              )}
            </div>
          </div>

          {/* Seção Expansível: Trocar Senha */}
          <div className="password-accordion">
            <button
              type="button"
              className="accordion-toggle"
              onClick={() => setShowPasswordSection(!showPasswordSection)}
            >
              <span>Trocar Senha</span>
              <span className={`arrow ${showPasswordSection ? 'up' : 'down'}`}>
                {showPasswordSection ? '▲' : '▼'}
              </span>
            </button>

            {showPasswordSection && (
              <form className="password-form" onSubmit={handleAtualizarSenha}>
                <input
                  type="password"
                  name="atual"
                  placeholder="Senha Atual"
                  value={senhas.atual}
                  onChange={handleSenhaChange}
                  className="input-field"
                />
                <input
                  type="password"
                  name="nova"
                  placeholder="Senha Nova"
                  value={senhas.nova}
                  onChange={handleSenhaChange}
                  className="input-field"
                />
                <div className="password-confirm-row">
                  <input
                    type="password"
                    name="confirmar"
                    placeholder="Confirmar Senha"
                    value={senhas.confirmar}
                    onChange={handleSenhaChange}
                    className="input-field"
                  />
                  <button type="submit" className="btn-atualizar">
                    Atualizar
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Rodapé do Card: Botão Save */}
          <div className="perfil-footer">
            <button
              type="button"
              className="btn-save"
              onClick={handleSavePerfil}
            >
              Save
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default PerfilCandidato;