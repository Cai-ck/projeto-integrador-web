import '../../../styles/accessibility.css'

/**
 * Duas regiões live WAI-ARIA fixas e sempre montadas no DOM (polite e assertive),
 * evitando mutar role/aria-live no mesmo nó para detecção confiável por leitores de tela.
 */
export default function ScreenReaderAnnouncer({
  politeMessage = '',
  assertiveMessage = '',
  message = '',
  politeness = 'polite',
  announcement,
}) {
  const legacyMessage = announcement?.message ?? message
  const legacyPoliteness =
    (announcement?.politeness ?? politeness) === 'assertive' ? 'assertive' : 'polite'

  const resolvedPolite =
    politeMessage || (legacyPoliteness === 'polite' ? legacyMessage : '')
  const resolvedAssertive =
    assertiveMessage || (legacyPoliteness === 'assertive' ? legacyMessage : '')

  return (
    <>
      <div
        className="mainrh-sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {resolvedPolite}
      </div>
      <div
        className="mainrh-sr-only"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        {resolvedAssertive}
      </div>
    </>
  )
}
