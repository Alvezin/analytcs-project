<template>
  <section class="analytics-grid" :aria-label="sectionLabel">
    <div class="analytics-grid__heading"><h2>{{ title }}</h2><p>{{ description }}</p></div>
    <div class="analytics-grid__cards">
      <ChartWidget v-for="widget in widgets" :key="widget.id || widget.title" v-bind="widget" :loading="loading || widget.loading" :error="error || widget.error">
        <template #chart>
          <ChartRenderer
            v-if="!widget.empty && widget.categories && widget.series"
            :kind="widget.kind"
            :categories="widget.categories"
            :series="widget.series"
          />
          <SkeletonLoader v-else variant="block" height="230px" />
        </template>
      </ChartWidget>
    </div>
  </section>
</template>

<script>
import ChartRenderer from "../analytics/ChartRenderer.vue";
import ChartWidget from "../analytics/ChartWidget.vue";
import SkeletonLoader from "../ui/SkeletonLoader.vue";
export default { name:"AnalyticsGrid", components:{ChartRenderer,ChartWidget,SkeletonLoader}, props:{title:{type:String,required:true},description:{type:String,required:true},sectionLabel:{type:String,required:true},widgets:{type:Array,required:true},loading:{type:Boolean,default:false},error:{type:String,default:null}} };
</script>

<style scoped>
.analytics-grid { display:flex; flex-direction:column; gap:var(--space-sm); }
.analytics-grid__heading { display:flex; align-items:center; justify-content:space-between; gap:var(--space-md); }
h2 { margin:0; font-family:var(--font-display); font-size:22px; line-height:28px; }
p { margin:0; color:var(--color-on-surface-variant); font-size:14px; }
.analytics-grid__cards { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:var(--space-md); }
@media (max-width:800px) { .analytics-grid__heading { align-items:flex-start; flex-direction:column; } .analytics-grid__cards { grid-template-columns:1fr; } }
</style>
