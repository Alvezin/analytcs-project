<template>
  <div class="filter-chips">
    <span v-for="chip in chips" :key="chip.label" class="filter-chips__chip">{{ chip.label }}</span>
    <span class="filter-chips__updated">{{ lastUpdated }}</span>
  </div>
</template>

<script>
export default { name: "FilterChips", props: { chips: { type: Array, required: true }, lastUpdated: { type: String, required: true } } };
</script>

<style scoped>
.filter-chips { display:flex; flex-wrap:wrap; align-items:center; gap:var(--space-sm); color:var(--color-on-surface-variant); font-size:12px; }
.filter-chips__chip { padding:4px 10px; background:var(--color-surface-container); border:1px solid var(--color-outline-variant); border-radius:var(--radius-full); }
.filter-chips__updated { margin-left:auto; font-family:var(--font-mono); }
</style>
