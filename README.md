# Supply Chain Analytics

Plataforma de telemetria de operações logísticas e análise de cadeia de suprimentos global.

## Estrutura

- `apps/frontend`: aplicação Vue 3 com Vite.
- `apps/backend`: API Fastify e integração com Elasticsearch.
- `packages/contracts`: contratos compartilhados entre frontend e backend.
- `infra`: Docker Compose e configuração de infraestrutura local.
- `docs`: decisões arquiteturais, API e estratégia de testes.

## Desenvolvimento

Requisitos: Node.js 22+, npm 10+ e Docker.

```bash
npm install
npm run infra:up
```

Para executar a API localmente:

```bash
npm run dev:backend
```

As rotas analíticas usam `Authorization: Bearer local-development-token` por padrão.
O seed usa `Authorization: Bearer local-seed-token`. Esses tokens são apenas para o ambiente local/demo.

Os comandos específicos de frontend e backend serão adicionados junto com suas implementações.

## Princípios

- O frontend envia consultas analíticas declarativas, nunca DSL arbitrária do Elasticsearch.
- O backend valida e compila as consultas para Elasticsearch.
- Funcionalidades de domínio são desenvolvidas usando TDD.
- Dados de produção e informações confidenciais não fazem parte do projeto.
