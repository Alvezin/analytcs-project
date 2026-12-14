# RotaFlow Design System

This file contains the mandatory design and frontend implementation rules for AI agents working on RotaFlow.

The complete reference is available in [`docs/design-system/`](docs/design-system/).

## Product language

- Use direct, precise and operational language.
- Use sentence case for headings, buttons, labels and table headers.
- Use the domain terms `Remessa`, `Centro de Distribuição (CD)`, `Em trânsito` and `Rota`.
- User-facing content must be available in Portuguese (`pt-BR`) and English (`en-US`).

## Vue component structure

Every Vue component must use this order:

```vue
<template>
  <!-- markup -->
</template>

<script>
// component logic
</script>

<style scoped>
/* component styles */
</style>
```

Do not place `<script>` before `<template>` or `<style>` before `<script>`.

Use Vue 3 Options API in application components unless a specific technical reason requires another API.

## Internationalization

All user-facing text must use `vue-i18n` and the `i18nService`.

Translation keys must always use `snake_case`, for example `apply_filters`, never `applyFilters`.

Never write translated content directly in templates, scripts or component attributes.

```vue
<!-- Wrong -->
<button>Aplicar filtros</button>

<!-- Correct -->
<BaseButton>{{ $trans("common.actions.applyFilters") }}</BaseButton>
```

This rule applies to labels, buttons, links, placeholders, tooltips, accessible labels, empty/loading/error states, chart labels, table headers and validation messages.

Every translation key must exist in both locale trees:

```text
apps/frontend/src/translation/pt-BR/
apps/frontend/src/translation/en-US/
```

Use `$trans` in templates and `i18nService.trans()` in JavaScript outside templates.

## Frontend services

All HTTP communication must use Axios through the shared client in:

```text
apps/frontend/src/services/apiClient.js
```

Every domain module must have a service that extends `BaseService`:

```text
apps/frontend/src/services/BaseService.js
apps/frontend/src/services/<module>/<Module>Service.js
```

The domain service registers the routes it owns. Base CRUD methods such as `get`, `list`, `getById`, `post`, `put`, `patch` and `delete` should be inherited from `BaseService`. Add custom methods only when the operation cannot be expressed by the inherited methods.

Rules:

- a route must have exactly one owning domain service;
- a service must not call routes owned by another service;
- routes must not be duplicated across services;
- custom Axios options may be passed to the base operation;
- components must never call Axios directly;
- all HTTP errors must be normalized as `ServiceError`;
- services return the API payload on success and throw `ServiceError` on failure.

## Frontend formatting service

All user-facing formatting must be centralized in:

```text
apps/frontend/src/services/formatService.js
```

The service is responsible for generic locale-aware dates, numbers, percentages and currency. Components, chart builders and feature modules must reuse an existing `formatService` method instead of implementing generic formatting inline.

When a new generic formatting rule is needed, add a named method to `formatService.js`, cover it with tests, and then consume that method from the calling module. Domain-specific presentation modules, such as chart formatters, may compose these methods and own semantic mappings, but must not duplicate the underlying date, number, percentage or currency logic. Formatting must respect the locale selected in the application through `i18nService`.

## Vue Router and view modules

The frontend must use Vue Router for navigation.

The central router is initialized only in:

```text
apps/frontend/src/router/router.js
```

Route definitions belong to their feature module under `views/`:

```text
apps/frontend/src/views/<module>/partials/routes.ts
```

The central `router.js` must discover route files automatically with `import.meta.glob` and must not manually import each module route file.

Every view module must follow this structure:

```text
views/<module>/
├── View.vue
├── List.vue       # when the module has a list screen
├── Form.vue       # when the module has a form screen
└── partials/
    └── routes.ts
```

Rules:

- `View.vue` is the default base view for every module;
- `List.vue` is used for list screens;
- `Form.vue` is used for create/edit forms;
- additional views use PascalCase names that describe their responsibility;
- `partials/routes.ts` exports an array of Vue Router route records;
- route names use `snake_case`;
- route files must lazy-load their view components when appropriate;
- feature navigation must use `RouterLink` instead of hardcoded links;
- every route view must follow the Vue component, i18n, token and accessibility rules in this document.

## Design tokens

Use RotaFlow tokens for all visual decisions. Do not introduce raw colors, spacing, radius, typography or motion values when an existing token applies.

```css
/* Wrong */
color: #022448;
padding: 16px;

/* Correct */
color: var(--color-primary);
padding: var(--space-md);
```

Token sources:

```text
apps/frontend/src/styles/tokens.css
docs/design-system/tokens/
```

Important visual rules:

- controls use `2px` to `4px` radius;
- cards and panels use `6px` radius;
- badges and filter chips use full radius;
- standard borders use `1px` and `outline-variant`;
- spacing follows the `4px`/`8px` scale;
- focus uses a visible `2px` ring with `2px` offset;
- respect `prefers-reduced-motion`.

## Visual components

Use existing RotaFlow components instead of recreating visual markup in feature screens.

Generic UI components belong in `apps/frontend/src/components/ui/`.
Analytics components belong in `apps/frontend/src/components/analytics/`.

```vue
<BaseButton variant="primary">
  {{ $trans("common.actions.applyFilters") }}
</BaseButton>
```

Do not repeat button, card, badge, input, modal or tooltip markup in dashboard components.

## Icons

All icons must be rendered through `AppIcon.vue`.

```vue
<AppIcon name="filter" />
```

Do not place Material Symbols markup directly in feature components. Use semantic aliases from the icon registry when available.

Icon-only actions must have a translated accessible label:

```vue
<BaseButton
  variant="icon"
  icon="map"
  :aria-label="$trans('common.actions.viewMap')"
/>
```

Icons next to visible text must be hidden from assistive technology by the icon component.

## Data visualization

- Use `chart-series-*` tokens for categorical series.
- Use status colors only when the visualization represents an operational status.
- Every data widget must support loading, empty and error states.
- Do not communicate meaning through color alone.
- Keep chart configuration in analytics components or chart mappers, not generic UI components.

## Accessibility

- Target WCAG 2.2 AA.
- All interactive elements must be keyboard accessible.
- Use semantic HTML before adding ARIA roles.
- Prefer `<button>` or `<a>` over `div[role="button"]`.
- Use `aria-live="polite"` for normal data updates and `role="alert"` for critical errors.
- Provide an accessible alternative for charts and maps.

## Reference

For complete tokens, component variants and integration rules, read:

```text
docs/design-system/specification.md
docs/design-system/guidelines/
docs/design-system/integrations/
```
