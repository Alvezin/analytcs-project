# ADR-002: Monorepo

## Status

Aceita

## Decisão

Frontend, backend, contratos, infraestrutura e documentação serão mantidos em um único repositório GitHub, separados por responsabilidade.

## Consequências

- Alterações coordenadas ficam no mesmo histórico.
- O frontend e o backend podem ser publicados separadamente por configuração de diretório.
- Workspaces npm serão usados para compartilhar scripts e contratos.
