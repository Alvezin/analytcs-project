# Integração com ApexCharts

- Usar `colors.chart.series-*` para dimensões categóricas.
- Usar cores de `status.*` somente quando o gráfico representar status logístico.
- Séries selecionadas usam opacidade `1` e traço de `2.5px`.
- Séries secundárias podem usar `series-muted` ou opacidade `0.35`.
- Gridlines usam `strokeDashArray: 3` e `outline-variant`.
- Valores numéricos usam Geist Mono e `tabular-nums`.
- Todo widget implementa loading, vazio e erro.
- Gráficos clicáveis devem oferecer alternativa acessível e gerar URL de drill-down.
