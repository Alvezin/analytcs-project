<template>
  <section :aria-label="sectionLabel" class="kpi-grid">
    <KpiCard v-for="card in cards" :key="card.title" v-bind="card" />
  </section>
</template>

<script>
import KpiCard from "../ui/KpiCard.vue";
export default { name:"KpiGrid", components:{KpiCard}, props:{cards:{type:Array,required:true},sectionLabel:{type:String,required:true}} };
</script>

<style scoped>
.kpi-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:var(--space-md); }
@media (max-width:1000px) { .kpi-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (max-width:560px) { .kpi-grid { grid-template-columns:1fr; } }
</style>
