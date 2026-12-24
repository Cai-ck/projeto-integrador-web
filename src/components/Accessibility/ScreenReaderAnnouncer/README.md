# ScreenReaderAnnouncer e Utilitários de Acessibilidade

Camada reutilizável do MainRH para anúncios dinâmicos e ocultação visual acessível (WCAG 2.1 AA / WAI-ARIA).

## Como usar nas páginas

O `<ScreenReaderAnnouncerProvider>` e o `<RouteAnnouncer />` já ficam montados globalmente em `src/App.jsx`, com regiões live fixas para `polite` e `assertive`. Nas páginas, basta consumir o hook:

```jsx
import { useScreenReaderAnnouncer } from '../../hooks/useScreenReaderAnnouncer'
import '../../styles/accessibility.css'

export function ExemploPage() {
  const { announce } = useScreenReaderAnnouncer()

  function handleFilter() {
    announce('Exibindo 8 vagas encontradas.')
  }

  return (
    <main>
      <h2 className="mainrh-sr-only">Resultados</h2>
      <button type="button" onClick={handleFilter}>Filtrar</button>
    </main>
  )
}
```

## Boas práticas

- **Canal global único:** não monte `<ScreenReaderAnnouncer />` localmente dentro das páginas; use `useScreenReaderAnnouncer()` para anunciar nos canais globais fora de containers com `inert`.
- **Troca de rota:** o `<RouteAnnouncer />` atualiza `document.title` e anuncia a nova rota em `polite` usando `src/routes/routeMeta.js`.
- **`polite` vs `assertive`:** use `announce(msg)` (`polite`, padrão) para contagens, filtros e paginação; reserve `'assertive'` apenas para interrupções urgentes, sem duplicar elementos que já usam `role="alert"`.
- **Classe `.mainrh-sr-only`:** importe `src/styles/accessibility.css` diretamente no componente ou página que precisar ocultar rótulos apenas visualmente.
