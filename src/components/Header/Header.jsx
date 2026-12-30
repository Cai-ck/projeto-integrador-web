import mainrhLogo from '../../assets/mainrh-logo.png'
import './Header.css'
import FontSizeToggle from '../Accessibility/FontSizeToggle/FontSizeToggle'

/** Shared navigation. Page navigation and theme state belong to the parent. */
export default function Header({
  authenticated = false,
  homeHref = '/',
  registerHref = '/cadastro',
  loginHref = '/login',
  profileHref,
  onRegister,
  onLogin,
  theme = 'light',
  onThemeToggle,
  logoSrc = mainrhLogo,
  className = '',
}) {
  return (
    <header className={`mainrh-header ${className}`}>
      <a className="mainrh-header__brand" href={homeHref} aria-label="MainRH — início">
        <img src={logoSrc} alt="MainRH" width="1498" height="499" />
      </a>

      <nav className="mainrh-header__actions" aria-label="Conta">
  <FontSizeToggle />
  {authenticated ? (
          <>
            {profileHref && (
              <a className="mainrh-header__action" href={profileHref}>Meu perfil</a>
            )}
            {onThemeToggle && (
              <button
                className="mainrh-header__theme"
                type="button"
                onClick={onThemeToggle}
                aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {theme === 'dark' ? (
                    <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>
                  ) : (
                    <path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z" />
                  )}
                </svg>
              </button>
            )}
          </>
        ) : (
          <>
            {onRegister ? (
              <button className="mainrh-header__action" type="button" onClick={onRegister}>Cadastrar</button>
            ) : (
              <a className="mainrh-header__action" href={registerHref}>Cadastrar</a>
            )}
            {onLogin ? (
              <button className="mainrh-header__action" type="button" onClick={onLogin}>Entrar</button>
            ) : (
              <a className="mainrh-header__action" href={loginHref}>Entrar</a>
            )}
          </>
        )}
      </nav>
    </header>
  )
}
