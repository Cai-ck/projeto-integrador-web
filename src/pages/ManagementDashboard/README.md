# Painéis de gestão

`AdminDashboard` e `RecruiterDashboard` são telas separadas que reutilizam `ManagementDashboard` e o layout `ManagementLayout`.

- Administrador: Dashboard com gráfico por setor, identificação e cards dos processos.
- Recrutador: Dashboard com histórico mensal de processos concluídos, processos vinculados e três indicadores de resumo. O gráfico permite alternar entre os últimos seis meses disponíveis e todo o histórico fictício.
- Busca por título ou setor e filtro de status dos cards. O botão Ver detalhes permanece desativado, aguardando implementação futura.
- Conteúdo centralizado e responsivo, sem barra lateral nem páginas adicionais de processos, equipe ou relatórios.
- O gráfico do administrador ordena os setores pela quantidade de processos e permite visualizar todos ou somente os que estão em andamento. Os números são calculados a partir da lista recebida por props, sem consulta ao banco. O filtro do gráfico é independente da busca e dos filtros dos cards.
- O histórico mensal do recrutador está em `monthlyCompletions`, com registros `{ recruiter, month: 'YYYY-MM', count }`. Inclui conclusões anteriores aos processos atualmente exibidos nos cards, até novembro de 2026. Para integrar a API, passar os totais mensais ao componente `MonthlyCompletionsChart` pela prop `data`.

Os dados fictícios ficam em `src/constants/dashboardData.js`. Nomes, quantidades e datas são exemplos para o desenvolvimento visual. Não há autenticação, autorização ou integração com backend. O seletor no topo é apenas uma ferramenta para visualizar as duas telas e não implementa controle de acesso.

Os estilos da nova interface ficam em `src/styles/ManagementDashboard.css`. Header, Footer e SearchBar existentes continuam compartilhados. As páginas dos links do rodapé e do perfil definitivo serão conectadas na integração.
