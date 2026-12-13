import { Link, useLocation } from 'react-router-dom'
import { PATHS } from '../../routes/paths'
import './NotFoundPage.css'

export default function NotFoundPage() {
  const { pathname } = useLocation()

  return (
    <main className="mainrh-not-found">
      <section className="mainrh-not-found__card" aria-labelledby="not-found-title">
        <p className="mainrh-not-found__code" aria-hidden="true">404</p>
        <h1 id="not-found-title" className="mainrh-not-found__title">
          Página não encontrada
        </h1>
        <p className="mainrh-not-found__message">
          A rota <code className="mainrh-not-found__path">{pathname}</code> não existe ou ainda não foi disponibilizada.
        </p>
        <Link to={PATHS.HOME} className="mainrh-not-found__link">
          Voltar ao início
        </Link>
      </section>
    </main>
  )
}
