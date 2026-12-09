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

Para popular o Elasticsearch com dados sintéticos:

```bash
npm run seed --workspace @supply-chain/backend
```

O seed cria o índice `shipments` quando necessário e insere 5.000 remessas por padrão.
Use `SEED_TOTAL` para alterar a quantidade durante testes.

Os comandos específicos de frontend e backend serão adicionados junto com suas implementações.

## Princípios

- O frontend envia consultas analíticas declarativas, nunca DSL arbitrária do Elasticsearch.
- O backend valida e compila as consultas para Elasticsearch.
- Funcionalidades de domínio são desenvolvidas usando TDD.
- Dados de produção e informações confidenciais não fazem parte do projeto.
