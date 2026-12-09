import '../../../styles/accessibility.css'

/**
 * Região live WAI-ARIA sempre montada no DOM para anúncios de leitor de tela.
 * Nunca renderizar condicionalmente para garantir detecção contínua por NVDA, Narrador e ChromeVox.
 */
export default function ScreenReaderAnnouncer({
  message = '',
  politeness = 'polite',
  announcement,
}) {
  const resolvedMessage = announcement?.message ?? message
  const resolvedPoliteness =
    (announcement?.politeness ?? politeness) === 'assertive' ? 'assertive' : 'polite'
  const role = resolvedPoliteness === 'assertive' ? 'alert' : 'status'

  return (
    <div
      className="mainrh-sr-only"
      role={role}
      aria-live={resolvedPoliteness}
      aria-atomic="true"
    >
      {resolvedMessage}
    </div>
  )
}
