<template>
  <section :aria-label="sectionLabel" class="kpi-grid">
    <template v-if="loading">
      <div v-for="index in 4" :key="index" class="kpi-grid__skeleton"><SkeletonLoader variant="block" height="128px" /></div>
    </template>
    <template v-else>
      <KpiCard v-for="card in cards" :key="card.title" v-bind="card" />
    </template>
  </section>
</template>

<script>
import KpiCard from "../ui/KpiCard.vue";
import SkeletonLoader from "../ui/SkeletonLoader.vue";
export default { name:"KpiGrid", components:{KpiCard,SkeletonLoader}, props:{cards:{type:Array,required:true},sectionLabel:{type:String,required:true},loading:{type:Boolean,default:false}} };
</script>

<style scoped>
.kpi-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:var(--space-md); }
.kpi-grid__skeleton { min-width:0; }
@media (max-width:1000px) { .kpi-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (max-width:560px) { .kpi-grid { grid-template-columns:1fr; } }
</style>
