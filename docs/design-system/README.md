# RotaFlow Design System

Design system técnico e acessível para análise de supply chain e operações logísticas em Vue 3.

## Objetivo

O RotaFlow oferece uma linguagem visual de alta precisão para analistas de logística, coordenadores de frota e gestores de operações que trabalham com KPIs, relatórios, tabelas e mapas de rotas.

## Fonte de verdade

Esta pasta contém a especificação documental do design system:

- `specification.md`: visão geral e regras de uso.
- `tokens/`: valores visuais estruturados.
- `guidelines/`: acessibilidade, conteúdo, responsividade e componentes.
- `integrations/`: regras de integração com ApexCharts, ApexGrid e ApexMaps.

Os componentes de produção são implementados em Vue dentro de:

```text
apps/frontend/src/components/
```

## Princípios

1. Clareza operacional acima de ornamentação.
2. Status logístico deve ser semântico, nunca apenas cromático.
3. Dados numéricos devem ser fáceis de comparar.
4. Toda interação importante deve funcionar por teclado.
5. O frontend apresenta dados; o backend controla consultas e regras analíticas.
