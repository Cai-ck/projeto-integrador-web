import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { PATHS } from '../../../routes/paths'
import { resolveRouteMeta } from '../../../routes/routeMeta'
import { useScreenReaderAnnouncer } from '../../../hooks/useScreenReaderAnnouncer'

/**
 * Sincroniza document.title e anuncia navegações SPA via região live global.
 * Ignora o redirect inicial em PATHS.HOME e não anuncia o primeiro carregamento efetivo.
 */
export default function RouteAnnouncer() {
  const { pathname } = useLocation()
  const { announce } = useScreenReaderAnnouncer()
  const lastPathnameRef = useRef(null)

  useEffect(() => {
    if (pathname === PATHS.HOME) return

    const meta = resolveRouteMeta(pathname)
    document.title = meta.title

    if (lastPathnameRef.current === null) {
      lastPathnameRef.current = pathname
      return
    }

    if (lastPathnameRef.current !== pathname) {
      lastPathnameRef.current = pathname
      announce(meta.announcement, 'polite')
    }
  }, [pathname, announce])

  return null
}
