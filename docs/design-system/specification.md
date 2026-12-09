# Especificação do RotaFlow

## Identidade

O RotaFlow combina precisão técnica com clareza operacional. Superfícies frias reduzem a fadiga visual, o azul-marinho estrutura a interface e o laranja destaca atenção e prioridade.

## Tipografia

- **Space Grotesk:** títulos, cabeçalhos de página e seções.
- **Geist:** textos funcionais, rótulos, menus e descrições.
- **Geist Mono:** KPIs, códigos de remessa, coordenadas e colunas numéricas.
- Valores numéricos usam `font-variant-numeric: tabular-nums`.

## Layout

- AppShell com sidebar de `240px`, recolhível para `64px`.
- Área de conteúdo com grade fluida de 12 colunas.
- Largura máxima de conteúdo: `1440px`.
- Cards e painéis usam camadas tonais e bordas, evitando sombras pesadas.

## Formas

- Inputs e botões: `2px` a `4px`.
- Cards, tabelas e widgets: `6px`.
- Badges e chips: formato pill.

## Componentes Vue

Componentes reutilizáveis devem ficar em `apps/frontend/src/components/ui/`.
Componentes específicos de analytics devem ficar em `apps/frontend/src/components/analytics/`.

Exemplos:

```text
ui/BaseButton.vue
ui/BaseCard.vue
ui/BaseBadge.vue
ui/BaseInput.vue
ui/BaseModal.vue
analytics/KpiCard.vue
analytics/ChartWidget.vue
analytics/FilterBar.vue
analytics/DataTable.vue
analytics/MapPanel.vue
```
