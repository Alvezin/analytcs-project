# Repository instructions

## Scope

RotaFlow is a frontend-focused portfolio project for logistics analytics. Keep the backend and infrastructure intentionally small and demonstrable.

## Architecture

- `apps/frontend`: Vue 3, Vite, Options API and the RotaFlow UI.
- `apps/backend`: small Fastify API and Elasticsearch integration.
- `packages/contracts`: shared analytics request and response contracts.
- `infra`: local Elasticsearch Docker configuration.
- `docs/design-system`: detailed design system documentation.

## Development rules

- Follow TDD for domain logic, query building, mappers and interactive components.
- Keep JavaScript readable and use JSDoc where it improves editor assistance.
- Do not expose confidential company data.
- Do not add backend complexity that does not support the frontend demonstration.
- Do not modify the frontend design system by guessing when a Stitch specification exists.
- Update tests when behavior changes.

## Validation

Run the relevant workspace tests after changes:

```bash
npm test
```

For frontend changes also run:

```bash
npm run build --workspace @supply-chain/frontend
```

## Documentation

Update `CHANGELOG.md` for meaningful project changes. Record architectural decisions in `docs/decisions/`.

Frontend-specific rules are in [`apps/frontend/AGENTS.md`](apps/frontend/AGENTS.md).
