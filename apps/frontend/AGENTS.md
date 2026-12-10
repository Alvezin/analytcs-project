# Frontend instructions

## Component conventions

- Use Vue 3 Options API.
- Use `<template>`, then `<script>`, then `<style scoped>` in every `.vue` file.
- Use existing components from `src/components/ui/` and `src/components/analytics/`.
- Do not duplicate visual component markup inside feature screens.
- Use `AppIcon.vue` for every icon.

## Internationalization

- Every user-facing string must use `vue-i18n`.
- Translation keys must use `snake_case`.
- Use `$trans("namespace.file.key")` in templates.
- Use `i18nService.trans()` in JavaScript modules.
- Add every key to both `src/translation/pt-BR/` and `src/translation/en-US/`.
- Translate accessible labels, placeholders, chart labels, table headers and error messages too.

## Styling

- Use tokens from `src/styles/tokens.css`.
- Do not hardcode colors, spacing, radius or typography when a token exists.
- Preserve Stitch component dimensions, borders and states.
- Respect focus-visible and reduced-motion requirements.

## Testing

- Add Vitest tests for component behavior and accessibility attributes.
- Test loading, disabled, empty and error states when applicable.
- Prefer behavior assertions over implementation-detail assertions.
