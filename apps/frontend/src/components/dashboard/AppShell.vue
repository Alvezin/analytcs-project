<template>
  <div class="app-shell">
    <slot name="header" />
    <div class="app-shell__body">
      <aside v-if="$slots.sidebar" class="app-shell__sidebar">
        <slot name="sidebar" />
      </aside>
      <main class="app-shell__content">
        <slot />
      </main>
    </div>
  </div>
</template>

<script>
export default { name: "AppShell" };
</script>

<style scoped>
.app-shell { min-height: 100vh; background: var(--color-background); }
.app-shell__body { display: flex; min-height: calc(100vh - 64px); }
.app-shell__sidebar { flex: 0 0 240px; }
.app-shell__content { flex: 1; min-width: 0; padding: var(--space-lg); }
@media (max-width: 900px) { .app-shell__sidebar { display: none; } }
@media (max-width: 560px) { .app-shell__content { padding: var(--space-md); } }
</style>
