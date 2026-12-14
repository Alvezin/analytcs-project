<template>
  <header class="app-header">
    <div class="app-header__brand">{{ brand }}</div>
    <nav class="app-header__nav" :aria-label="navigationLabel">
      <a v-for="item in navItems" :key="item.label" :href="item.href" class="app-header__link">
        <AppIcon :name="item.icon" :size="18" />
        <span>{{ item.label }}</span>
      </a>
    </nav>
    <div class="app-header__operator">
      <span class="app-header__telemetry"><span class="app-header__dot" />{{ telemetryLabel }}</span>
      <span class="app-header__initials">{{ operatorInitials }}</span>
      <span class="app-header__name">{{ operatorName }}</span>
    </div>
  </header>
</template>

<script>
import AppIcon from "../ui/AppIcon.vue";
export default { name: "AppHeader", components: { AppIcon }, props: {
  brand: { type: String, required: true }, navigationLabel: { type: String, required: true },
  navItems: { type: Array, required: true }, telemetryLabel: { type: String, required: true },
  operatorInitials: { type: String, required: true }, operatorName: { type: String, required: true }
} };
</script>

<style scoped>
.app-header { display:flex; align-items:center; gap:var(--space-xl); min-height:64px; padding:0 var(--space-lg); color:var(--color-on-surface); background:var(--color-surface); border-bottom:1px solid var(--color-outline-variant); }
.app-header__brand { color:var(--color-primary); font-family:var(--font-display); font-size:20px; font-weight:600; }
.app-header__nav { display:flex; gap:var(--space-lg); flex:1; }
.app-header__link { display:inline-flex; align-items:center; gap:var(--space-xs); color:var(--color-on-surface-variant); font-size:14px; text-decoration:none; }
.app-header__link:hover { color:var(--color-primary); }
.app-header__operator { display:flex; align-items:center; gap:var(--space-sm); font-size:13px; }
.app-header__telemetry { display:inline-flex; align-items:center; gap:var(--space-xs); color:var(--color-on-surface-variant); }
.app-header__dot { width:8px; height:8px; border-radius:var(--radius-full); background:var(--color-status-on-time); }
.app-header__initials { display:grid; place-items:center; width:32px; height:32px; color:var(--color-on-primary); background:var(--color-primary); border-radius:var(--radius-full); font-weight:600; }
@media (max-width:900px) { .app-header__nav { display:none; } .app-header__operator { margin-left:auto; } .app-header__name { display:none; } }
</style>
