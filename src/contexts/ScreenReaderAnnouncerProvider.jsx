import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import ScreenReaderAnnouncer from '../components/Accessibility/ScreenReaderAnnouncer/ScreenReaderAnnouncer'
import { ScreenReaderAnnouncerContext } from './screenReaderAnnouncerContext'

const REANNOUNCE_DELAY_MS = 50

/**
 * Provider global com dois canais live independentes (polite e assertive),
 * evitando que um anúncio urgente cancele ou sobrescreva o outro nível de prioridade.
 */
export function ScreenReaderAnnouncerProvider({ children }) {
  const [politeMessage, setPoliteMessage] = useState('')
  const [assertiveMessage, setAssertiveMessage] = useState('')
  const [announcement, setAnnouncement] = useState({
    message: '',
    politeness: 'polite',
  })

  const politeTimeoutRef = useRef(null)
  const assertiveTimeoutRef = useRef(null)

  const cancelTimer = useCallback((timerRef) => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const clearAnnouncement = useCallback(() => {
    cancelTimer(politeTimeoutRef)
    cancelTimer(assertiveTimeoutRef)
    setPoliteMessage('')
    setAssertiveMessage('')
    setAnnouncement((prev) => ({
      message: '',
      politeness: prev.politeness,
    }))
  }, [cancelTimer])

  const announce = useCallback(
    (message, politeness = 'polite') => {
      const normalizedMessage = typeof message === 'string' ? message.trim() : ''
      const safePoliteness = politeness === 'assertive' ? 'assertive' : 'polite'
      const isAssertive = safePoliteness === 'assertive'
      const targetTimerRef = isAssertive ? assertiveTimeoutRef : politeTimeoutRef
      const setTargetMessage = isAssertive ? setAssertiveMessage : setPoliteMessage

      cancelTimer(targetTimerRef)
      setTargetMessage('')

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

      targetTimerRef.current = setTimeout(() => {
        targetTimerRef.current = null
        setTargetMessage(normalizedMessage)
        setAnnouncement({
          message: normalizedMessage,
          politeness: safePoliteness,
        })
      }, REANNOUNCE_DELAY_MS)
    },
    [cancelTimer]
  )

  useEffect(() => {
    return () => {
      cancelTimer(politeTimeoutRef)
      cancelTimer(assertiveTimeoutRef)
    }
  }, [cancelTimer])

  const value = useMemo(
    () => ({
      announcement,
      announce,
      clearAnnouncement,
    }),
    [announcement, announce, clearAnnouncement]
  )

  return (
    <ScreenReaderAnnouncerContext.Provider value={value}>
      {children}
      {/* Regiões live sempre montadas fora de containers com inert */}
      <ScreenReaderAnnouncer
        politeMessage={politeMessage}
        assertiveMessage={assertiveMessage}
      />
    </ScreenReaderAnnouncerContext.Provider>
  )
}
