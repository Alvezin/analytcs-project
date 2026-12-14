# Changelog

Todas as mudanças relevantes deste projeto serão documentadas neste arquivo.

O formato segue [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), e o projeto segue [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Criado `formatService` para centralizar formatação localizada de datas, números, percentuais e moedas.

### Changed

- Separadas as regras específicas de apresentação dos gráficos em `chart-formatters.js`.

## [1.3.0] - 2026-12-13

### Added

- Adicionada sincronização automática das dependências nos containers de desenvolvimento baseada no `package-lock.json`.
- Integrada a dashboard ao endpoint de analytics com filtros, estados de carregamento e gráficos ApexCharts.
- Criado componente de modal.
- Criado componente de badge.
- Criado componente countdown timer.
- Criado componentes base para o dashboard.
- Criado rota da dashboard.
- Incluido novas regras no DESIGN.md
- Incluido script para atualizar pacotes do projeto.

### Changed

- Alterado container docker de dev e vite config para aceitar o hot reload.
- Alteracao do tokens e layout do sistema para deixar as cores dos charts visiveis no dark mode.

## [1.2.0] - 2026-12-10

### Added

- Criado BaseInput e suas variantes.
- Criado Cards e suas variantes

## [1.1.0] - 2026-12-09

### Added

- Preparação inicial para os componentes Vue do RotaFlow.
- Incluido componente BaseButton.

## [1.0.0] - 2026-12-09

### Added

- Estrutura inicial do monorepo.
- Design system RotaFlow documentado em `docs/design-system`.
- Tokens de cores, tipografia, espaçamento, motion e breakpoints.
- Contratos de analytics para KPIs, agrupamentos, séries temporais e listagens paginadas.
- QueryBuilder declarativo no frontend.
- Elasticsearch Query Compiler no backend.
- API Fastify com endpoints de schema e analytics query.
- Mapping do índice `shipments`.
- Repository Elasticsearch e gerador determinístico de remessas.
- Seed local para aproximadamente 5.000 documentos sintéticos.
- Inicialização do frontend com Vue 3, Vite e Options API.
- Sistema de internacionalização com Vue I18n para `pt-BR` e `en-US`.
- `i18nService` com troca de locale, fallback e formatação localizada.
- Testes unitários com Vitest para contratos, QueryBuilder, compiler, backend e i18n.

### Changed

- Backend reduzido ao escopo de demonstração do projeto, mantendo apenas a infraestrutura necessária para o frontend e Elasticsearch.

### Security

- Nenhum dado confidencial ou de produção faz parte do projeto.

[Unreleased]: https://github.com/SEU_USUARIO/supply-chain-analytics/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/SEU_USUARIO/supply-chain-analytics/releases/tag/v0.1.0
