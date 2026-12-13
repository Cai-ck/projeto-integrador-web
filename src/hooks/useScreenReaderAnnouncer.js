import { useCallback, useEffect, useRef, useState } from 'react'

const REANNOUNCE_DELAY_MS = 50

/**
 * Gerencia anúncios dinâmicos em regiões live (WAI-ARIA) para leitores de tela,
 * suportando reenvio de mensagens idênticas em sequência com limpeza segura no unmount.
 */
export function useScreenReaderAnnouncer() {
  const [announcement, setAnnouncement] = useState({
    message: '',
    politeness: 'polite',
  })
  const timeoutRef = useRef(null)

  const cancelPending = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const clearAnnouncement = useCallback(() => {
    cancelPending()
    setAnnouncement(prev => ({
      message: '',
      politeness: prev.politeness,
    }))
  }, [cancelPending])

  const announce = useCallback(
    (message, politeness = 'polite') => {
      const normalizedMessage = typeof message === 'string' ? message.trim() : ''
      const safePoliteness = politeness === 'assertive' ? 'assertive' : 'polite'

      cancelPending()

      if (!normalizedMessage) {
        setAnnouncement({
          message: '',
          politeness: safePoliteness,
        })
        return
      }

      setAnnouncement({
        message: '',
        politeness: safePoliteness,
      })

      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null
        setAnnouncement({
          message: normalizedMessage,
          politeness: safePoliteness,
        })
      }, REANNOUNCE_DELAY_MS)
    },
    [cancelPending]
  )

  useEffect(() => cancelPending, [cancelPending])

  return {
    announcement,
    announce,
    clearAnnouncement,
  }
}
