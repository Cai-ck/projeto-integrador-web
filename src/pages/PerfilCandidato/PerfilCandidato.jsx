import { useCallback, useEffect, useRef, useState } from 'react';
import avatarCandidato from '../../assets/avatar_do_candidato.png';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { VoiceControl } from '../../components/Accessibility/VoiceControl/VoiceControl';
import { PERFIL_VOICE_COMMANDS } from '../../constants/VoiceCommand/voiceCommands';
import './PerfilCandidato.css';

const STORAGE_KEY = 'mainrh_perfil_candidato';
const FIELD_ORDER = ['nome', 'email', 'telefone', 'dataNascimento'];

function readStorageItem(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function formatSpokenEmail(raw = '') {
  return raw
    .toLowerCase()
    .replace(/\s+arroba\s+/g, '@')
    .replace(/arroba/g, '@')
    .replace(/\s+ponto\s+/g, '.')
    .replace(/ponto/g, '.')
    .replace(/\s+/g, '');
}

function formatSpokenPhone(raw = '') {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return raw;
}

function formatSpokenDate(raw = '') {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 8) {
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  }
  return raw;
}

export function PerfilCandidato() {
  const [perfil, setPerfil] = useState(() => { 
    const salvo = readStorageItem(STORAGE_KEY);
    if (salvo) {
      try {
        const parsed = JSON.parse(salvo);
        return {
          nome: parsed.nome ?? 'João Silva Santos',
          email: parsed.email ?? 'email@gmail.com',
          telefone: parsed.telefone ?? '(00) 0000-0000',
          dataNascimento: parsed.dataNascimento ?? '11/09/2001',
          foto: parsed.foto ?? avatarCandidato,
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
      foto: avatarCandidato,
    };
  });

  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordSection, setShowPasswordSection] = useState(false);

  const [senhas, setSenhas] = useState({
    atual: '',
    nova: '',
    confirmar: '',
  });

  const initializedRef = useRef(false);

  const persistirPerfil = useCallback((dadosAtualizados) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dadosAtualizados));
    } catch {
      alert('Não foi possível salvar os dados no armazenamento local do navegador.');
    }
  }, []);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    if (!readStorageItem(STORAGE_KEY)) {
      persistirPerfil(perfil);
    }
  }, [perfil, persistirPerfil]);

  const handlePerfilChange = (e) => {
    const { name, value } = e.target;
    setPerfil((prev) => ({ ...prev, [name]: value }));
  };

  const handleSenhaChange = (e) => {
    const { name, value } = e.target;
    setSenhas((prev) => ({ ...prev, [name]: value })); 
  };

  const handleAtualizarSenha = useCallback(
    (e) => {
      if (e?.preventDefault) {
        e.preventDefault();
      }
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
    },
    [senhas]
  );

  const handleSavePerfil = useCallback(() => {
    persistirPerfil(perfil);
    setIsEditing(false);
    alert('Dados do perfil salvos com sucesso!');
  }, [perfil, persistirPerfil]);

  const nomeInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const telefoneInputRef = useRef(null);
  const nascimentoInputRef = useRef(null);
  const [pendingFocus, setPendingFocus] = useState(null);

  const applyFocusNow = useCallback((fieldName) => {
    const refsMap = {
      nome: nomeInputRef,
      email: emailInputRef,
      telefone: telefoneInputRef,
      dataNascimento: nascimentoInputRef,
    };
    const target = refsMap[fieldName]?.current;
    if (target) {
      target.focus();
      target.select?.();
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  useEffect(() => {
    if (!isEditing || !pendingFocus) return;
    applyFocusNow(pendingFocus);
    setPendingFocus(null);
  }, [isEditing, pendingFocus, applyFocusNow]);

  const focusEditableField = useCallback(
    (fieldName) => {
      if (isEditing) {
        applyFocusNow(fieldName);
      } else {
        setPendingFocus(fieldName);
        setIsEditing(true);
      }
    },
    [isEditing, applyFocusNow]
  );

  const moveFieldFocus = useCallback(
    (step) => {
      const activeName = document.activeElement?.name;
      const currentIndex = FIELD_ORDER.indexOf(activeName);
      const nextIndex =
        currentIndex === -1
          ? 0
          : (currentIndex + step + FIELD_ORDER.length) % FIELD_ORDER.length;
      focusEditableField(FIELD_ORDER[nextIndex]);
    },
    [focusEditableField]
  );

  const handleVoiceCommand = useCallback(
    (action, value) => {
      switch (action) {
        case 'TOGGLE_EDIT':
          setIsEditing((prev) => !prev);
          break;
        case 'SAVE_PROFILE':
          handleSavePerfil();
          break;
        case 'TOGGLE_PASSWORD':
          setShowPasswordSection((prev) => !prev);
          break;
        case 'UPDATE_PASSWORD':
          handleAtualizarSenha();
          break;
        case 'FOCUS_NOME':
          focusEditableField('nome');
          break;
        case 'FOCUS_EMAIL':
          focusEditableField('email');
          break;
        case 'FOCUS_TELEFONE':
          focusEditableField('telefone');
          break;
        case 'FOCUS_NASCIMENTO':
          focusEditableField('dataNascimento');
          break;
        case 'NEXT_FIELD':
          moveFieldFocus(1);
          break;
        case 'PREV_FIELD':
          moveFieldFocus(-1);
          break;
        case 'SET_NOME':
          if (value) {
            setPerfil((prev) => ({ ...prev, nome: value }));
            focusEditableField('nome');
          }
          break;
        case 'SET_EMAIL':
          if (value) {
            setPerfil((prev) => ({ ...prev, email: formatSpokenEmail(value) }));
            focusEditableField('email');
          }
          break;
        case 'SET_TELEFONE':
          if (value) {
            setPerfil((prev) => ({ ...prev, telefone: formatSpokenPhone(value) }));
            focusEditableField('telefone');
          }
          break;
        case 'SET_NASCIMENTO':
          if (value) {
            setPerfil((prev) => ({
              ...prev,
              dataNascimento: formatSpokenDate(value),
            }));
            focusEditableField('dataNascimento');
          }
          break;
        case 'SCROLL_DOWN':
          window.scrollBy({ top: 400, behavior: 'smooth' });
          break;
        case 'SCROLL_UP':
          window.scrollBy({ top: -400, behavior: 'smooth' });
          break;
        default:
          break;
      }
    },
    [handleSavePerfil, handleAtualizarSenha, focusEditableField, moveFieldFocus]
  );

  return (
    <div className="perfil-page">
      <Header
        authenticated={true}
        homeHref="/"
        profileHref="/perfil"
      />

      <main className="perfil-container">
        <VoiceControl
          commands={PERFIL_VOICE_COMMANDS}
          onCommand={handleVoiceCommand}
        />

        <section className="perfil-card">
          <div className="avatar-wrapper">
            <div className="avatar-circle">
              {perfil.foto ? (
                <img src={perfil.foto} alt={`Foto de perfil de ${perfil.nome}`} />
              ) : (
                <span className="avatar-placeholder">📷</span>
              )}
            </div>
          </div>

          <div className="perfil-header-row">
            {isEditing ? (
              <input
                ref={nomeInputRef}
                type="text"
                name="nome"
                aria-label="Nome do candidato"
                value={perfil.nome}
                onChange={handlePerfilChange}
                className="input-edit-nome"
              />
            ) : (
              <h1 className="candidato-nome">{perfil.nome}</h1>
            )}

            <button
              type="button"
              className={`btn-editar ${isEditing ? 'active' : ''}`}
              onClick={() => setIsEditing((prev) => !prev)}
            >
              {isEditing ? 'Cancelar' : 'Editar'}
            </button>
          </div>

          <div className="perfil-info-list">
            <div className="info-group">
              <label htmlFor="perfil-email">Email</label>
              {isEditing ? (
                <input
                  id="perfil-email"
                  ref={emailInputRef}
                  type="email"
                  name="email"
                  value={perfil.email}
                  onChange={handlePerfilChange}
                  className="input-field"
                />
              ) : (
                <p id="perfil-email">{perfil.email}</p>
              )}
            </div>

            <div className="info-group">
              <label htmlFor="perfil-telefone">Telefone</label>
              {isEditing ? (
                <input
                  id="perfil-telefone"
                  ref={telefoneInputRef}
                  type="tel"
                  name="telefone"
                  value={perfil.telefone}
                  onChange={handlePerfilChange}
                  className="input-field"
                />
              ) : (
                <p id="perfil-telefone">{perfil.telefone}</p>
              )}
            </div>

            <div className="info-group">
              <label htmlFor="perfil-data-nascimento">Data de Nascimento</label>
              {isEditing ? (
                <input
                  id="perfil-data-nascimento"
                  ref={nascimentoInputRef}
                  type="text"
                  name="dataNascimento"
                  value={perfil.dataNascimento}
                  onChange={handlePerfilChange}
                  className="input-field"
                />
              ) : (
                <p id="perfil-data-nascimento">{perfil.dataNascimento}</p>
              )}
            </div>
          </div>

          <div className="password-accordion">
            <button
              type="button"
              className="accordion-toggle"
              aria-expanded={showPasswordSection}
              onClick={() => setShowPasswordSection((prev) => !prev)}
            >
              <span>Trocar Senha</span>
              <span
                className={`arrow ${showPasswordSection ? 'up' : 'down'}`}
                aria-hidden="true"
              >
                {showPasswordSection ? '▲' : '▼'}
              </span>
            </button>

            {showPasswordSection && (
              <form className="password-form" onSubmit={handleAtualizarSenha}>
                <input
                  type="password"
                  name="atual"
                  aria-label="Senha Atual"
                  placeholder="Senha Atual"  
                  value={senhas.atual}
                  onChange={handleSenhaChange}
                  className="input-field"
                />
                <input
                  type="password"
                  name="nova"
                  aria-label="Senha Nova"
                  placeholder="Senha Nova"
                  value={senhas.nova}
                  onChange={handleSenhaChange}
                  className="input-field"
                />
                <div className="password-confirm-row">
                  <input
                    type="password"
                    name="confirmar"
                    aria-label="Confirmar Senha"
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

          <div className="perfil-footer">
            <button
              type="button"
              className="btn-save"
              onClick={handleSavePerfil}
            >
              Salvar
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default PerfilCandidato;