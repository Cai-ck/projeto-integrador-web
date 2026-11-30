import mainrhLogo from '../../assets/mainrh-logo.png'
import './Footer.css'

const currentYear = new Date().getFullYear()

const defaultGroups = [
  {
    title: 'Candidatos',
    links: [
      { label: 'Buscar vagas', href: '/vagas' },
      { label: 'Cadastrar currículo', href: '/curriculo' },
    ],
  },
  {
    title: 'Informações',
    links: [
      { label: 'Sobre o MainRH', href: '/sobre' },
      { label: 'Contato', href: '/contato' },
    ],
  },
]

export default function Footer({
  groups = defaultGroups,
  homeHref = '/',
  privacyHref = '/privacidade',
  termsHref = '/termos-de-uso',
  logoSrc = mainrhLogo,
  year = currentYear,
  className = '',
}) {
  return (
    <footer className={`mainrh-footer ${className}`}>
      <div className="mainrh-footer__container">
      <div className="mainrh-footer__top">
        <div className="mainrh-footer__brand">
          <a href={homeHref} aria-label="MainRH — início">
            <img src={logoSrc} alt="MainRH" width="1498" height="499" />
          </a>
          <p>Conexão humana, resultados reais.</p>
        </div>

        <nav className="mainrh-footer__navigation" aria-label="Rodapé">
          {groups.map(group => (
            <div className="mainrh-footer__group" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map(link => (
                  <li key={link.href}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mainrh-footer__bottom">
        <small>© {year} MainRH. Todos os direitos reservados.</small>
        <nav className="mainrh-footer__legal" aria-label="Documentos legais">
          <a href={termsHref}>Termos de Uso</a>
          <a href={privacyHref}>Política de Privacidade</a>
        </nav>
      </div>
      </div>
    </footer>
  )
}
