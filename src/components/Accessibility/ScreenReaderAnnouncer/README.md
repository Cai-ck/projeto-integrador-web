# ScreenReaderAnnouncer e Utilitários de Acessibilidade

Camada reutilizável do MainRH para anúncios dinâmicos e ocultação visual acessível (WCAG 2.1 AA / WAI-ARIA).

## Como usar nas páginas

```jsx
import ScreenReaderAnnouncer from '../../components/Accessibility/ScreenReaderAnnouncer/ScreenReaderAnnouncer'
import { useScreenReaderAnnouncer } from '../../hooks/useScreenReaderAnnouncer'
import '../../styles/accessibility.css'

export function ExemploPage() {
  const { announcement, announce } = useScreenReaderAnnouncer()

  function handleFilter() {
    announce('Exibindo 8 vagas encontradas.')
  }

  return (
    <>
      <ScreenReaderAnnouncer announcement={announcement} />
      <main>
        <h2 className="mainrh-sr-only">Resultados</h2>
        <button type="button" onClick={handleFilter}>Filtrar</button>
      </main>
    </>
  )
}
```

## Boas práticas

- **Sempre montado:** mantenha `<ScreenReaderAnnouncer />` montado desde o render inicial (nunca condicional) e fora de containers com `aria-hidden="true"`.
- **`polite` vs `assertive`:** use `announce(msg)` (`polite`, padrão) para contagens, filtros e paginação; reserve `'assertive'` apenas para interrupções urgentes, sem duplicar elementos que já usam `role="alert"`.
- **Classe `.mainrh-sr-only`:** importe `src/styles/accessibility.css` diretamente no componente ou página que precisar ocultar rótulos apenas visualmente.
