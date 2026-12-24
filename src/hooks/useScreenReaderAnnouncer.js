import { useContext } from 'react'
import { ScreenReaderAnnouncerContext } from '../contexts/screenReaderAnnouncerContext'

/**
 * Acessa os canais globais de anúncio (polite e assertive) para leitores de tela.
 */
export function useScreenReaderAnnouncer() {
  const context = useContext(ScreenReaderAnnouncerContext)

  if (context === null) {
    throw new Error(
      'useScreenReaderAnnouncer deve ser usado dentro de <ScreenReaderAnnouncerProvider>.'
    )
  }

  return context
}
