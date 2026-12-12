<template>
  <section class="analytics-grid" :aria-label="sectionLabel">
    <div class="analytics-grid__heading"><h2>{{ title }}</h2><p>{{ description }}</p></div>
    <div class="analytics-grid__cards">
      <ChartWidget v-for="widget in widgets" :key="widget.title" v-bind="widget">
        <template #chart><SkeletonLoader variant="block" height="230px" /></template>
      </ChartWidget>
    </div>
  </section>
</template>

<script>
import ChartWidget from "../analytics/ChartWidget.vue";
import SkeletonLoader from "../ui/SkeletonLoader.vue";
export default { name:"AnalyticsGrid", components:{ChartWidget,SkeletonLoader}, props:{title:{type:String,required:true},description:{type:String,required:true},sectionLabel:{type:String,required:true},widgets:{type:Array,required:true}} };
</script>

<style scoped>
.analytics-grid { display:flex; flex-direction:column; gap:var(--space-sm); }
.analytics-grid__heading { display:flex; align-items:center; justify-content:space-between; gap:var(--space-md); }
h2 { margin:0; font-family:var(--font-display); font-size:22px; line-height:28px; }
p { margin:0; color:var(--color-on-surface-variant); font-size:14px; }
.analytics-grid__cards { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:var(--space-md); }
@media (max-width:800px) { .analytics-grid__heading { align-items:flex-start; flex-direction:column; } .analytics-grid__cards { grid-template-columns:1fr; } }
</style>
