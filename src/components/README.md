# Componentes compartilhados

Cada componente importa seu próprio CSS. As classes usam o prefixo `mainrh-` para evitar conflitos com as páginas da equipe. Não é necessário instalar dependências adicionais.

## Header

```jsx
import Header from './components/Header/Header'

<Header loginHref="/login" registerHref="/cadastro" homeHref="/" />
```

`onLogin` e `onRegister`, quando fornecidos, substituem os respectivos links por botões que executam essas funções. Isso permite conectar o roteador ou abrir um modal na página.

Para a variação autenticada:

```jsx
<Header
  authenticated
  theme={theme}
  onThemeToggle={toggleTheme}
  profileHref="/perfil"
/>
```

O controle de tema aparece quando `onThemeToggle` é fornecido; o estado e a aplicação do tema pertencem à página. `profileHref` é opcional. `logoSrc` permite usar a arte oficial da marca, e `className` permite ajustar o posicionamento.

## Footer

```jsx
import Footer from './components/Footer/Footer'

<Footer homeHref="/" privacyHref="/privacidade" termsHref="/termos-de-uso" />
```

Os links padrão apontam para `/vagas`, `/curriculo`, `/sobre` e `/contato`. Essas páginas devem ser implementadas e conectadas pela equipe. Para trocar os links, passe `groups` no formato:

```jsx
<Footer groups={[
  { title: 'Candidatos', links: [{ label: 'Buscar vagas', href: '/vagas' }] },
]} />
```

Também aceita `logoSrc`, `year` e `className`. A seção inferior contém os links Termos de Uso e Política de Privacidade. `termsHref` e `privacyHref` permitem ajustar os destinos quando as páginas forem implementadas pela equipe; o componente não inclui o conteúdo desses documentos.

## SearchBar

```jsx
import SearchBar from './components/SearchBar/SearchBar'

<SearchBar onSearch={query => buscarVagas(query)} />
```

O componente mantém o texto internamente ou pode ser controlado pela página:

```jsx
const [query, setQuery] = useState('')

<SearchBar value={query} onChange={setQuery} onSearch={buscarVagas} />
```

`onChange` recebe uma string. `onSearch` recebe o texto sem espaços nas extremidades ao clicar em Buscar ou pressionar Enter, inclusive uma string vazia para permitir limpar uma busca. A consulta ao backend pertence à página ou ao serviço de vagas.

Outras props: `defaultValue`, `placeholder`, `label`, `buttonLabel`, `name`, `disabled`, `className` e `variant="outlined"`. A barra ocupa a largura do elemento que a contém. Como ela usa um formulário próprio, coloque-a fora de outros formulários.

## Filters

```jsx
import Filters from './components/Filters/Filters'

const [filters, setFilters] = useState({})

<Filters value={filters} onChange={setFilters} />
```

Filtros de nível do cargo (`level`), setor (`sector`), salário (`salary`) e data de abertura (`posted`). `onChange` recebe o objeto completo de valores selecionados. Selecionar novamente o nome do filtro atribui uma string vazia àquele campo, removendo a seleção. A consulta às vagas pertence à página ou ao serviço, assim como a combinação dos filtros com o texto da busca.

Também funciona sem `value`, mantendo o estado interno. Aceita `defaultValue`, `disabled`, `className` e `fields` para personalizar as opções. Cada entrada em `fields` usa `{ name, label, options: [{ value, label }] }`. As opções iniciais são exemplos e devem ser alinhadas aos dados do projeto na integração.

As seleções exibem o nome e o valor do filtro, com destaque azul. `shortLabel` pode ser adicionado à definição de um campo para abreviar esse nome. O botão Limpar filtros remove as seleções dos campos configurados. Em telas de até 600px, o botão Filtros mostra a quantidade de seleções e abre um painel; as mudanças são imediatas e Concluir fecha o painel. Escape também fecha o painel e devolve o foco ao botão de abertura.

## Marca

O arquivo `src/assets/mainrh-logo.png` é o logo fornecido para o projeto e é importado pelo Header e pelo Footer. A imagem mantém suas proporções originais. A prop `logoSrc` permite substituir a marca quando necessário.
