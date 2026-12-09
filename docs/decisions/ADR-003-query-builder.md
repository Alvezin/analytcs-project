# ADR-003: QueryBuilder orientado ao domínio

## Status

Aceita

## Contexto

O dashboard precisa montar consultas para KPIs, agrupamentos, séries temporais e listagem de remessas. O frontend não deve conhecer nem enviar a DSL do Elasticsearch.

## Decisão

O frontend usará um QueryBuilder pequeno e fluente para produzir somente um `AnalyticsRequest` do pacote `@supply-chain/contracts`.

O builder terá quatro tipos explícitos:

- `kpis`: métricas agregadas;
- `grouped`: métricas agrupadas por dimensão;
- `timeseries`: métricas agrupadas por intervalo de data;
- `shipments`: listagem paginada de remessas.

O `build()` valida o request usando os contratos compartilhados e retorna uma cópia independente do estado interno.

## Fora do escopo

- Gerar Elasticsearch DSL no frontend.
- Executar chamadas HTTP.
- Conhecer índices ou mappings do Elasticsearch.
- Permitir consultas arbitrárias.

## Consequências

- O código do dashboard usa termos do domínio.
- O frontend permanece desacoplado do Elasticsearch.
- O backend continua responsável por autorização, limites e compilação da query.
- O builder pode ser testado sem navegador, Vue ou Elasticsearch.
