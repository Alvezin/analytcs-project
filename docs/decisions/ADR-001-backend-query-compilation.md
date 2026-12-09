# ADR-001: Compilação de consultas no backend

## Status

Aceita

## Contexto

O produto precisa permitir filtros, métricas, dimensões, ordenação e drill-down sem expor a DSL do Elasticsearch ao navegador.

## Decisão

O frontend enviará um contrato analítico declarativo. O backend validará esse contrato e o compilará para uma consulta Elasticsearch usando uma allowlist de campos e operações.

## Consequências

- O Elasticsearch não será acessado diretamente pelo frontend.
- Segurança, limites e custos das consultas serão controlados no backend.
- O frontend ficará desacoplado da implementação de armazenamento.
- O compilador terá testes unitários determinísticos.
