# Estratégia de testes

O projeto seguirá TDD para regras de domínio, compilação de consultas e transformação de respostas.

## Ordem de desenvolvimento

1. Escrever o teste do comportamento esperado.
2. Implementar a menor solução que faça o teste passar.
3. Refatorar preservando os testes.
4. Adicionar testes de integração quando houver fronteira HTTP ou Elasticsearch.

## Prioridades

- Contratos de analytics.
- QueryBuilder declarativo.
- Compilador para Elasticsearch.
- Mappers para gráficos, tabela e mapa.
- Autenticação e autorização das rotas.
